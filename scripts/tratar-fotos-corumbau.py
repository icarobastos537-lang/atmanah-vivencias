"""Tratamento editorial das fotos do Canto de Jurema (public/fotos/corumbau).

Uso: python scripts/tratar-fotos-corumbau.py <pasta-originais> <pasta-destino>

1. Remove por clonagem de textura (ou inpainting) os ícones de interface do Instagram (setas do carrossel,
   bolinhas de paginação e avatar do canto) e apara filetes escuros de borda.
2. Aplica color grading quente: luz dourada +5% nas altas luzes, contraste +6%,
   saturação +4% nos verdes da mata e nos tons terrosos, nitidez sutil.
"""
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter

# Clonagem com borda suave: ((cx, cy, raio) ou (x0, y0, x1, y1), (dx, dy)) copia a
# textura deslocada em (dx, dy) sobre o ícone. Inpainting fica para fundos lisos.
# 'aparar' = (esquerda, topo, direita, base) em px.
RETOQUES = {
    'chale-glamping.jpg': {
        'clones': [((835, 294, 18), (0, -42)), ((32, 555, 21), (0, -44)),
                   ((404, 557, 456, 572), (62, 0))],
        'aparar': (3, 0, 0, 0),
    },
    'piscina-pedra.jpg': {
        'clones': [((24, 424, 17), (42, 0)), ((690, 424, 17), (-42, 0))],
        'aparar': (0, 0, 0, 32),
    },
    'oca-cerimonial.jpg': {
        'clones': [((689, 422, 17), (-42, 0)), ((330, 826, 386, 842), (72, 0))],
    },
    'chales-internos.jpg': {
        'inpaint': [(27, 829, 19)],
    },
    'espaco-jurema.jpg': {
        'aparar': (3, 0, 0, 0),
    },
    'piscina-pedra-2.jpg': {},
}


def forma(mascara, area):
    if len(area) == 3:
        cv2.circle(mascara, area[:2], area[2], 255, -1)
    else:
        cv2.rectangle(mascara, area[:2], area[2:], 255, -1)


def limpar(imagem, ajustes):
    rgb = np.asarray(imagem).astype(np.float32)
    for area, (dx, dy) in ajustes.get('clones', []):
        mascara = np.zeros(rgb.shape[:2], np.uint8)
        forma(mascara, area)
        alpha = cv2.GaussianBlur(cv2.dilate(mascara, np.ones((5, 5), np.uint8)).astype(np.float32) / 255, (0, 0), 2.5)
        fonte = np.roll(rgb, (-dy, -dx), axis=(0, 1))
        alpha = np.maximum(alpha, mascara.astype(np.float32) / 255)[..., None]
        rgb = rgb * (1 - alpha) + fonte * alpha
    bgr = cv2.cvtColor(np.clip(rgb, 0, 255).astype(np.uint8), cv2.COLOR_RGB2BGR)
    mascara = np.zeros(bgr.shape[:2], np.uint8)
    for area in ajustes.get('inpaint', []):
        forma(mascara, area)
    if mascara.any():
        bgr = cv2.inpaint(bgr, cv2.dilate(mascara, np.ones((3, 3), np.uint8)), 6, cv2.INPAINT_TELEA)
    imagem = Image.fromarray(cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB))
    esquerda, topo, direita, base = ajustes.get('aparar', (0, 0, 0, 0))
    largura, altura = imagem.size
    return imagem.crop((esquerda, topo, largura - direita, altura - base))


def graduar(imagem):
    rgb = np.asarray(imagem).astype(np.float32) / 255

    # Luz dourada suave (+5%), mais presente nas altas luzes.
    luma = rgb @ np.array([.2126, .7152, .0722], np.float32)
    peso = (.35 + .65 * luma)[..., None]
    rgb = rgb * (1 + peso * np.array([.05, .025, -.04], np.float32))
    imagem = Image.fromarray((np.clip(rgb, 0, 1) * 255 + .5).astype(np.uint8))

    # Contraste equilibrado (+6%).
    imagem = ImageEnhance.Contrast(imagem).enhance(1.06)

    # Saturação natural: +4% em verdes e tons terrosos, +1% no restante.
    hsv = cv2.cvtColor(np.asarray(imagem), cv2.COLOR_RGB2HSV_FULL).astype(np.float32)
    matiz = hsv[..., 0] * 360 / 255

    def faixa(centro, largura):
        distancia = np.abs((matiz - centro + 180) % 360 - 180)
        return np.clip(1 - distancia / largura, 0, 1)

    alvo = np.maximum(faixa(105, 55), faixa(30, 22))
    hsv[..., 1] = np.clip(hsv[..., 1] * (1.01 + .03 * alvo), 0, 255)
    imagem = Image.fromarray(cv2.cvtColor(hsv.astype(np.uint8), cv2.COLOR_HSV2RGB_FULL))

    # Nitidez sutil.
    return imagem.filter(ImageFilter.UnsharpMask(radius=1.1, percent=38, threshold=3))


def main(origem, destino):
    origem, destino = Path(origem), Path(destino)
    destino.mkdir(parents=True, exist_ok=True)
    for nome, ajustes in RETOQUES.items():
        imagem = Image.open(origem / nome).convert('RGB')
        tratada = graduar(limpar(imagem, ajustes))
        tratada.save(destino / nome, quality=90, optimize=True, progressive=True, subsampling=0)
        print(f'{nome}: {imagem.size} -> {tratada.size}')


if __name__ == '__main__':
    main(*sys.argv[1:3])
