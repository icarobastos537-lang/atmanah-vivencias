import React from 'react';
import {createRoot} from 'react-dom/client';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-500-italic.css';
import '@fontsource-variable/instrument-sans';
import '../atmanah.css';
import '../components/perspective-gallery.css';
import {PerspectiveGallery} from '../components/perspective-gallery.jsx';

// Página de teste isolada: não está no menu e não altera a home.
const media = file => '/media/' + file;

const jurema = [
  ['corumbau-chale-glamping.webp', 'O chalé', 'Chalés integrados à mata nativa', 'Chalé de madeira cercado de vegetação, com uma rede vermelha na varanda'],
  ['corumbau-oca-cerimonial.webp', 'A oca', 'Oca cerimonial para práticas e silêncio', 'Interior da oca com fitas coloridas, almofadas e velas acesas'],
  ['corumbau-piscina-pedra-deck.webp', 'A piscina', 'Piscina natural de pedra e deck de madeira', 'Piscina de pedra natural cercada de mata, com deck de madeira e espreguiçadeiras'],
  ['corumbau-piscina-pedra-leitura.webp', 'O descanso', 'Leitura e descanso à beira da piscina', 'Mão segurando um livro aberto numa poltrona de vime, diante da piscina de pedra'],
].map(([file, title, caption, alt]) => ({src: media(file), title, caption, alt}));

const vivencias = [
  ['vivencia-cachoeira-01.webp', 'Relaxamento', 'Mulher de roupa branca deitada sobre um tapete de yoga entre pedras e vegetação, com as mãos unidas sobre o peito'],
  ['vivencia-cachoeira-02.webp', 'Cuidado terapêutico', 'Terapeuta de manto laranja cuida de uma mulher deitada sobre uma canga azul, à beira de um lago na mata'],
  ['vivencia-cachoeira-03.webp', 'Escuta e apoio', 'Terapeuta de pé segura as mãos de uma mulher deitada sobre as pedras, com uma cachoeira ao fundo'],
  ['vivencia-cachoeira-04.webp', 'Yoga à beira d’água', 'Mulher de calça branca em postura de yoga sobre um tapete, à beira de um lago cercado de mata'],
  ['vivencia-cachoeira-postura-01.webp', 'Postura e respiração', 'Mulher de roupa branca em postura de yoga com um braço erguido, sobre um tapete à beira de um lago na mata'],
  ['vivencia-cachoeira-postura-02.webp', 'Movimento consciente', 'Mulher de roupa branca em postura de yoga com o tronco inclinado à frente, sobre um tapete à beira de um lago'],
  ['vivencia-cachoeira-postura-03.webp', 'Alongar e soltar', 'Mulher de roupa branca em postura do cachorro olhando para baixo, sobre um tapete diante do lago'],
  ['vivencia-cachoeira-roda-terapia.webp', 'Roda de cuidado', 'Terapeuta cuida de uma mulher deitada sobre uma canga azul enquanto outras duas participantes acompanham ao fundo, perto da cachoeira'],
].map(([file, title, alt]) => ({src: media(file), title, alt}));

function Page() {
  return <>
    <header className="tg-header">
      <div className="shell tg-bar">
        <a className="brand" href="/"><img src="/logo-atmanah.svg" alt="" width="44" height="44"/><span>ATMANAH<small>VIVÊNCIAS</small></span></a>
        <a className="text-link" href="/">Voltar ao site ↗</a>
      </div>
    </header>
    <main>
      <section className="shell tg-intro">
        <p className="eyebrow">PÁGINA DE TESTE · FORA DO MENU</p>
        <h1>Galeria em <em>perspectiva.</em></h1>
        <p>Toque numa foto, use as setas ou deslize para o lado no celular. As duas galerias ficam separadas: o espaço atual em Corumbau e as jornadas anteriores.</p>
      </section>
      <section className="tg-block tg-forest" aria-labelledby="tg-jurema">
        <div className="shell">
          <p className="eyebrow">O ESPAÇO ANFITRIÃO · CORUMBAU, BA</p>
          <h2 id="tg-jurema">O Canto de <em>Jurema</em></h2>
          <p className="tg-note">Hospedagem contratada separadamente, diretamente com O Canto de Jurema.</p>
          <PerspectiveGallery items={jurema} label="Fotos do Canto de Jurema" tone="forest"/>
        </div>
      </section>
      <section className="tg-block" aria-labelledby="tg-vivencias">
        <div className="shell">
          <p className="eyebrow">MEMÓRIAS DA ATMANAH</p>
          <h2 id="tg-vivencias">Jornadas &amp; vivências <em>anteriores</em></h2>
          <p className="tg-note">Registros de práticas na natureza em jornadas passadas, antes da nossa base em Corumbau.</p>
          <PerspectiveGallery items={vivencias} label="Fotos de vivências anteriores na natureza"/>
        </div>
      </section>
    </main>
  </>;
}

createRoot(document.getElementById('root')).render(<Page/>);
