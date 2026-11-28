# CLAUDE.md — Atmanah Vivências

Guia para qualquer pessoa ou agente que trabalhe neste repositório ou crie
materiais da marca. A **identidade visual abaixo é a oficial** e vale tanto
para o site quanto para o Instagram **@atmanah.vivencias**.

> **Regras de trabalho neste repositório**
> - Não altere o código do site (`app.jsx`, `atmanah.css`, `components/`,
>   `public/`) sem um pedido explícito.
> - Nunca rode `git push` sem autorização explícita da responsável pelo projeto.
> - Nunca redesenhe, retrace ou "melhore" a logo: use sempre o arquivo vetorial
>   original (`public/logo-atmanah.svg`).

---

## 1. Sobre a marca

Atmanah Vivências é um spa holístico e um movimento circular de imersões
**para mulheres**, idealizado e conduzido por **Gaby Nunes**, com encontros
em Corumbau, no extremo sul da Bahia, onde O Canto de Jurema é o espaço
anfitrião. O tom é acolhedor, sem dogmas religiosos e no ritmo de cada mulher.

**Vivências × hospedagem:** ainda **não existe pacote fechado** unindo
hospedagem e vivências. A Atmanah vende as vivências e atendimentos; a
hospedagem é contratada **separadamente, diretamente com O Canto de Jurema**
(espaço anfitrião). Pacotes integrados estão em definição. Nenhum texto do
site ou dos materiais pode sugerir que valor ou agendamento inclui estadia.

Assinatura do site: **"RESPIRE. DESACELERE. *Reconecte-se.*"**

## 2. Paleta oficial

| Cor | Hex | Papel | No código |
| --- | --- | --- | --- |
| **Marfim** | `#f7f3ea` | Fundo principal, respiro, papel | `--ivory` em `atmanah.css` |
| **Verde-Floresta** | `#123c2d` | Texto principal, fundos escuros, botões | `--forest` em `atmanah.css` |
| **Dourado** | `#E5C896` | Destaques sobre o verde: traços da logo, eyebrows, itálicos, CTA principal, linhas finas | usado direto como `#e5c896` (com transparências) |

Regras de uso:
- Combinações aprovadas: **Verde-Floresta sobre Marfim** (texto) e
  **Dourado sobre Verde-Floresta** (destaques, logo, CTA).
- **Não use Dourado sobre Marfim** para texto: o contraste é insuficiente.
  Sobre fundos claros, o destaque é o oliva `#56613d` (`--olive`), como no site.
- Botão principal sobre fundo escuro: fundo Dourado `#e5c896` com texto
  verde-escuro `#16261e` (como `.hero-primary`).
- Linhas e bordas finas em Dourado com transparência (ex.: `#e5c89642`) são
  parte da linguagem; evite blocos grandes de dourado chapado.

Tons de apoio já presentes no site (usar com moderação, nunca como cor
principal): `--paper #faf7ef`, `--sage #eee5d3`, `--line #d6c3a4`,
`--olive #56613d`, verde do cabeçalho `#103327`.

## 3. Tipografia

- **Cormorant Garamond** (peso 500, regular e *itálico*) — fonte de marca.
  Usada no wordmark "ATMANAH", títulos `h1`/`h2`/`h3` e números de destaque.
  No site vem de `@fontsource/cormorant-garamond` (`--serif`).
  - Títulos grandes com entrelinha apertada (~0.9–1) e espaçamento negativo
    (−0.03em a −0.055em).
  - A segunda parte do título costuma ir em *itálico* com cor de destaque
    (ex.: "Encontre a sua *prática.*", "Formatos de *vivência.*").
- **Instrument Sans** (`--sans`) — fonte de apoio para texto corrido, botões,
  navegação e eyebrows. Eyebrows em caixa alta, peso 700, tamanho pequeno e
  espaçamento largo (~0.16em), ex.: "SOBRE A ATMANAH".
- Wordmark: "ATMANAH" em Cormorant Garamond 500 com espaçamento ~0.045em e,
  abaixo, "VIVÊNCIAS" em sans pequena, caixa alta, espaçamento ~0.28em
  (ver `.brand` em `atmanah.css`).

## 4. Logo — a mulher-trevo

Arquivo oficial: **`public/logo-atmanah.svg`** (vetorial, `viewBox 0 0 172 172`).
Também existe `public/logo-atmanah.png` para usos que não aceitam SVG.

**Simbolismo:** a logo é um **trevo de quatro folhas original** — símbolo que
atrai sorte — desenhado em traço contínuo dourado sobre um círculo
verde-escuro. No centro do trevo surge uma **silhueta feminina**: a folha de
cima abriga a cabeça inclinada e o movimento do cabelo, as folhas laterais são
os braços abertos (com as mãos) e a folha de baixo, em forma de coração, se
desenha nas linhas curvas da saia. A mulher e o trevo são uma coisa só: a
mulher que se reconecta é a própria sorte que floresce.

**As 4 folhas são as 4 portas de entrada da Atmanah:**

1. **Yoga**
2. **Terapia**
3. **Meditação**
4. **Relaxamento**

(São as mesmas práticas que abrem o letreiro/marquee do site e a seção
"Encontre a sua prática".)

Regras da logo:
- Use **sempre** o SVG original, sem redesenhar, retraçar, gerar por IA,
  distorcer, girar, trocar cores, adicionar sombras ou contornos.
- Mantenha o círculo e o traço como estão no arquivo; observe que o SVG usa
  internamente `#123319` (círculo) e `#D8C79B` (traço), tons do próprio
  desenho original — **não "corrija" esses valores** para os hex da paleta.
- Dê respiro ao redor da logo (no mínimo ~¼ do diâmetro dela).
- Tamanho mínimo legível: ~40 px de diâmetro em tela (o site usa 40–54 px no
  cabeçalho).
- Sobre fotos, posicione a logo em área limpa e calma da imagem, ou sobre uma
  faixa/canto em Verde-Floresta ou Marfim.
- `fotos/atmanah-mark.svg` é um ícone simplificado antigo; **não** o use como
  logo em materiais de divulgação.

## 5. Linguagem visual

- Editorial, minimalista e com muito respiro: fundos Marfim, blocos em
  Verde-Floresta, detalhes finos em Dourado.
- Fotografia natural e luminosa, sem filtros pesados: mulheres em prática,
  água, pedras, mata, falésias, a oca e o Canto de Jurema. As fotos do site
  ficam em `fotos/estudio/` (yoga, terapia, meditação, relaxamento, cartas,
  balanço) e `public/fotos/corumbau/`.
- **Hierarquia do site:** a protagonista é a **Atmanah Vivências e a condução
  da Gaby Nunes**. Ordem da home: Hero → proposta da Atmanah/Gaby → Quatro
  Portas (fotos reais das práticas) → "Jornadas & vivências anteriores"
  (galeria em perspectiva, vitrine principal) → Jornada → Pausa → Formatos →
  Atmanah Brincar (bloco compacto) → "O Cenário · Corumbau, Bahia" → Contato.
  Menu: Início · Sobre · Práticas · Jornada · Formatos · Brincar · Contato.
- **Curadoria de locais:** Corumbau aparece **só como cenário**, num bloco
  compacto com no máximo 2 fotos amplas de natureza. Nada de vitrine de
  hotelaria (chalés, quartos, banheiro, piscina, café) no site. O Canto de
  Jurema é citado apenas como espaço anfitrião, com nota discreta de que a
  estadia é opcional e tratada diretamente com eles. Fotos internas do
  espaço anterior da Gaby na Chapada (feitas para Airbnb) **não** podem ser
  usadas no site nem nos materiais.
- Elementos de apoio delicados (folhas, sementes, pétalas, brilhos em traço
  fino), sempre discretos.
- Textos curtos, acolhedores e em português do Brasil, sem promessas de cura
  e sem dogmas.

---

## 5.1 Atmanah Brincar — vivências para mães e filhos

Extensão da Atmanah para **mães solo e suas crianças**: práticas corporais e
lúdicas conduzidas por Gaby Nunes em Corumbau, Bahia. Frase de apoio:
"Vivências para mães e filhos: brincar, mover o corpo e descansar juntos, no
ritmo da natureza."

- **No site:** bloco compacto na home (depois de Formatos, `#brincar`) e página
  própria `/brincar` (`brincar/index.html` + `brincar.jsx` + `brincar.css`).
  Três formatos: *Vivência de um dia*, *Retiro mães & filhos* e *Colônia de
  férias* (em breve). Sem datas, valores ou faixa etária definidos: a chamada
  é sempre **"Lista de interesse"**, nunca reserva. Nenhum formato inclui
  hospedagem.
- **Logo oficial aprovada (v2, arco-íris colorido):** `public/brincar/`
  - `logo-atmanah-brincar.svg` / `.png` — versão para fundo claro (Marfim).
  - `logo-atmanah-brincar-invertida.svg` / `.png` — versão para fundo
    `#132e1a`/Verde-Floresta (anel fino dourado no medalhão).
  - A logo da Atmanah entra **sem alterações** dentro do arco-íris; textos em
    contorno (ATMANAH em Cormorant 500, *Brincar* em itálico, "VIVÊNCIAS PARA
    MÃES E FILHOS" em Instrument Sans). Não redesenhe nem troque as cores.
- **Cores de apoio do Brincar** (só no arco-íris e em detalhes finos, nunca
  como fundo ou texto): terracota `#D98C6F`, ocre `#DDA74A`, sálvia `#9DB08A`,
  azul-lilás `#9FA9CB`. As cores principais continuam Marfim, Verde-Floresta e
  Dourado.
- **Imagens de crianças:** só com autorização por escrito de quem tem a
  guarda. Até lá, apenas imagens sem rosto (mãos, pés, brinquedos, natureza)
  ou a própria logo.
- 6ª capa de destaque do Instagram: **Brincar** (arco-íris colorido no mesmo
  medalhão das outras capas).

## 6. Regras para materiais do Instagram @atmanah.vivencias

### Formatos

| Uso | Tamanho | Proporção |
| --- | --- | --- |
| **Feed e carrossel** | **1080 × 1350 px** | 4:5 |
| **Reels e stories** | **1080 × 1920 px** | 9:16 |

- Em reels/stories, mantenha textos, logo e CTA dentro da área segura
  (deixe livres ~250 px no topo e ~340 px na base, onde ficam a interface e a
  legenda do Instagram).
- No feed/carrossel, mantenha margens internas de pelo menos ~80 px.
- Exporte em PNG ou JPG de alta qualidade (sRGB); vídeos em MP4.

### Logo

- **Toda peça usa a logo vetorial original** (`public/logo-atmanah.svg`),
  seguindo as regras da seção 4. Nunca recrie a logo em ferramentas de design
  ou com IA; importe o arquivo.

### Ritmo do feed: fotos limpas × cards editoriais

Alterne sempre os dois tipos de peça, para o grid respirar:

1. **Fotos limpas** — a fotografia ocupa a peça inteira, sem texto ou com no
   máximo uma linha curta; apenas a logo pequena num canto calmo. Sem molduras,
   stickers ou excesso de elementos.
2. **Cards editoriais minimalistas** — fundo Marfim (`#f7f3ea`) ou
   Verde-Floresta (`#123c2d`), título em Cormorant Garamond com a parte final
   em *itálico*, eyebrow em sans caixa alta, detalhes finos em Dourado
   (`#E5C896`) e muito espaço vazio. Uma ideia por card.

Em carrosséis, abra com uma foto limpa ou um card de título forte, desenvolva
em cards editoriais e feche com um card de chamada (ex.: "Consulte datas e
reservas" · link na bio · @atmanah.vivencias).

### Checklist antes de publicar

- [ ] Tamanho correto (1080×1350 feed/carrossel ou 1080×1920 reels/stories)
- [ ] Logo vetorial original, sem alterações e com respiro
- [ ] Apenas Marfim, Verde-Floresta e Dourado como cores principais
- [ ] Títulos em Cormorant Garamond; texto de apoio em sans
- [ ] Nada de texto dourado sobre fundo marfim
- [ ] A peça alterna corretamente com a anterior (foto limpa ↔ card editorial)
- [ ] Texto curto, acolhedor, sem dogmas e sem promessas de cura

### Regra de produção: uma peça por vez

- Gere **apenas uma peça por vez**, mostre a imagem e **aguarde a aprovação
  explícita** da responsável antes de criar a próxima.
- Ajustes pedidos numa peça são feitos e reapresentados antes de seguir.
- Não gere lotes nem antecipe peças futuras do calendário sem pedido.
- Artes geradas não entram no repositório do site; nenhum arquivo do site é
  alterado para produzi-las.

### Detalhes já aprovados

- Nos cards de fundo Verde-Floresta, a logo recebe um anel fino dourado
  (1px `#D8C79B`, 3px de respiro), sem caixa atrás e sem alterar o SVG.

### Calendário editorial

Instagram **@atmanah.vivencias** · 3 posts por semana: **segunda, quarta e
sexta**. Produza na ordem pedida pela responsável, uma peça por vez, e
atualize o status aqui a cada aprovação. Não invente entradas novas.

Status: **Aprovado** (liberado pela responsável) · **Em aprovação** (gerado,
aguardando avaliação) · **Pendente** (ainda não produzido).

#### Semana 1 — Reposicionamento Corumbau

| Post | Dia | Formato | Conteúdo | Observação | Status |
| --- | --- | --- | --- | --- | --- |
| 01 | Seg | Carrossel 4 slides (1080×1350) | Capa Verde-Floresta "A Atmanah agora *em Corumbau.*" + 02 yoga à beira d'água "Corpo em presença." + 03 terapia "Escuta e cuidado." + 04 falésias "O cenário mudou. O cuidado continua." · www.atmanahvivencias.com | Práticas e Gaby no centro, sem vitrine da pousada; logo com anel dourado na capa | Aprovado (roteiro) · arte em aprovação |
| 02 | Qua | Card editorial Verde-Floresta (1080×1350) | "Desacelerar não é parar *de viver.*" | Logo com anel dourado de 1px | Aprovado |
| 03 | Sex | Carrossel 5 slides (1080×1350) | Capa "Quatro portas de entrada *para o corpo.*" + Yoga, Terapia, Meditação, Relaxamento | Capa Marfim com detalhe Verde-Oliva | Aprovado |

#### Semana 2 — Autoridade & Gaby Nunes

| Post | Dia | Formato | Conteúdo | Observação | Status |
| --- | --- | --- | --- | --- | --- |
| 04 | Seg | Foto única limpa (1080×1350) | Gaby Nunes na natureza + legenda de propósito | Foto real (a ser fornecida) | Pendente |
| 05 | Qua | Card editorial Marfim (1080×1350) | "Você não precisa estar pronta para começar. *Só precisa chegar.*" | Itálico Verde-Oliva, sem dourado | Aprovado |
| 06 | Sex | Capa de Reels 9:16 (1080×1920) | "Respire comigo por 15 segundos" | Respeitar áreas seguras do Reels | Pendente |

#### Semana 3 — Rotina de Imersão & Simbolismo

| Post | Dia | Formato | Conteúdo | Observação | Status |
| --- | --- | --- | --- | --- | --- |
| 07 | Seg | Carrossel SCRL 4 slides (panorama 4320×1350 fatiado em 4 × 1080×1350) | "Um dia de vivência *com a Atmanah*": 01 · Manhã (respiração e movimento, postura à beira do lago), 02 · Tarde (escuta, toque terapêutico e descanso), 03 · Entardecer (roda de partilha, oca com meditação) | Nova versão: práticas e Gaby no centro; fotos e linha de percurso cruzam os cortes; fundo passa de Marfim a Verde-Floresta; logo com anel dourado de 1px | Aprovado (roteiro) · arte em aprovação |
| 08 | Qua | Card editorial Verde-Floresta (1080×1350) | "Sorte é abrir espaço para o que faz *a alma florescer.*" (simbolismo do trevo) | Logo com anel dourado de 1px | Em aprovação |
| 09 | Sex | Capa de Reels 9:16 (1080×1920) | "Respire com a gente · *um tour sensorial pela Atmanah*" | Cenas: mãos no tapete, respiração, yoga junto à água, toque terapêutico, falésias; áreas seguras do Reels | Aprovado (roteiro) · capa em aprovação |

#### Semana 4 — Prova Social & Convite

| Post | Dia | Formato | Conteúdo | Observação | Status |
| --- | --- | --- | --- | --- | --- |
| 10 | Seg | Foto de prática em grupo (1080×1350) | Relato real de participante | Foto e relato reais (a serem fornecidos) | Pendente |
| 11 | Qua | Carrossel tira-dúvidas 5 slides: capa + 4 respostas (1080×1350) | Capa "Vai viajar sozinha para *uma imersão?*" + 01 · Como chegar ao refúgio?, 02 · Preciso ter experiência?, 03 · Como é a hospedagem?, 04 · O que está incluso? | Mesmo padrão do Post 03, alternando Marfim e Verde-Floresta; fotos: falésias, meditação, oca, terapia; resposta da hospedagem: opcional e contratada à parte, direto com O Canto de Jurema (sem prometer hospedagem); logo com anel dourado nos fundos escuros | Aprovado (revisado) · arte em aprovação |
| 12 | Sex | Foto da oca com velas (1080×1350) | Convite oficial para a próxima imersão | Foto real | Pendente |

---

#### Extra — Atmanah Brincar

| Post | Dia | Formato | Conteúdo | Observação | Status |
| --- | --- | --- | --- | --- | --- |
| B1 | A definir | Carrossel 6 slides (1080×1350) | Capa Marfim "Brincar também *é cuidar.*" + Para mães solo e suas crianças · O que acontece nos encontros · Um tempo só seu · Formatos · CTA Verde-Floresta "Entre na *lista de interesse.*" | Logo oficial do Atmanah Brincar; sem fotos de crianças com rosto; www.atmanahvivencias.com | Aprovado (roteiro) · arte em aprovação |

Em todas as legendas e stories, a chamada é "Conheça as vivências em
www.atmanahvivencias.com" (link principal da bio). Localização dos posts:
"Corumbau, Bahia"; O Canto de Jurema aparece só como espaço anfitrião.

## 7. Referências técnicas do site

- Stack: React + Vite + Tailwind v4 (`package.json`, `vite.config.js`).
- Página: `app.jsx`; estilos e tokens de cor: `atmanah.css` (`:root`).
- Componentes: `components/` (galerias, marquee, som ambiente).
- Domínio oficial: `https://www.atmanahvivencias.com` (use em `canonical`,
  `og:url`, `og:image`, `sitemap.xml` e `robots.txt`). O domínio sem `www` e
  `*.vercel.app` redirecionam para ele (`vercel.json`).
- Imagem de compartilhamento (`og:image` / `twitter:image`): `public/og-atmanah.jpg`
  (1200×630, sRGB, foto da Hero com véu `#132e1a`, logo e "Respire. Desacelere.
  Reconecte-se." · Corumbau · Bahia), usada na home e em `/brincar`.
- Página do Atmanah Brincar: `https://www.atmanahvivencias.com/brincar`
  (entrada extra do Vite em `vite.config.js`).
- Links oficiais: Instagram `https://www.instagram.com/atmanah.vivencias/`,
  link principal da bio `https://www.atmanahvivencias.com` (Linktree
  `https://linktr.ee/Atmanah` como opção secundária); WhatsApp via variável
  `VITE_WHATSAPP_URL`.
- Testes: Playwright (`tests/`, `playwright.config.js`).
