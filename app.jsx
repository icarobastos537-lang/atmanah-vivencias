import cartasStudio from './fotos/estudio/cartas-1800.webp';
import terapiaStudio from './fotos/estudio/terapia-1800.webp';
import balancoStudio from './fotos/estudio/balanco-1800.webp';
import yogaStudio from './fotos/estudio/yoga-1800.webp';
import cartasRetina from './fotos/estudio/cartas-2400.webp';
import terapiaRetina from './fotos/estudio/terapia-2400.webp';
import balancoRetina from './fotos/estudio/balanco-2400.webp';
import yogaRetina from './fotos/estudio/yoga-2400.webp';
import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {BentoGrid, Globe, Marquee, ShimmerButton} from './components/landing.jsx';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-500-italic.css';
import '@fontsource-variable/instrument-sans';
import './atmanah.css';
import logo from './fotos/atmanah-mark.svg';

import yogaHero from './fotos/estudio/yoga-1200.webp';
import yogaCompact from './fotos/estudio/yoga-850.webp';
import terapia from './fotos/estudio/terapia-1200.webp';
import terapiaCompact from './fotos/estudio/terapia-850.webp';
import cartas from './fotos/estudio/cartas-1200.webp';
import cartasCompact from './fotos/estudio/cartas-850.webp';
import balanco from './fotos/estudio/balanco-1200.webp';
import balancoCompact from './fotos/estudio/balanco-850.webp';



import {JourneyGallery} from './components/journey-gallery.jsx';
import {AmbientSound} from './components/ambient-sound.jsx';
import meditacaoCompact from './fotos/estudio/meditacao-850.webp';
import meditacao from './fotos/estudio/meditacao-1200.webp';
import meditacaoStudio from './fotos/estudio/meditacao-1800.webp';
import meditacaoRetina from './fotos/estudio/meditacao-2400.webp';
import relaxamentoCompact from './fotos/estudio/relaxamento-850.webp';
import relaxamento from './fotos/estudio/relaxamento-1200.webp';
import relaxamentoStudio from './fotos/estudio/relaxamento-1800.webp';
import relaxamentoRetina from './fotos/estudio/relaxamento-2400.webp';

const instagram = 'https://www.instagram.com/atmanah.vivencias/';
const linkInBio = 'https://linktr.ee/Atmanah';
const whatsappUrl = import.meta.env.VITE_WHATSAPP_URL?.trim();
const whatsappHref = /^https:\/\/(?:wa\.me|api\.whatsapp\.com)\//i.test(whatsappUrl ?? '') ? whatsappUrl : null;

const navSections = [
  ['inicio', 'Início'], ['sobre', 'Sobre'], ['vivencias', 'Práticas'],
  ['jornada', 'Jornada'], ['imersoes', 'Imersões'], ['contato', 'Contato'],
];

const journeyGridSizes = '(min-width: 801px) and (min-resolution: 1.5dppx) 900px, (min-width: 801px) 1200px, 44vw';

const journeyScenes = [
  ['Yoga', 'O corpo encontra o ritmo da água.', 'Mulher praticando yoga junto à água', 1600, [yogaCompact, yogaHero, yogaStudio, yogaRetina]],
  ['Balanço', 'O horizonte embala a pausa.', 'Balanço de madeira voltado para as montanhas', 1600, [balancoCompact, balanco, balancoStudio, balancoRetina]],
  ['Meditação', 'Uma respiração de cada vez.', 'Mulher sentada com as mãos acima da cabeça, refletida na água', 2133, [meditacaoCompact, meditacao, meditacaoStudio, meditacaoRetina]],
  ['Relaxamento', 'O descanso também tem seu tempo.', 'Mulher deitada sobre um tapete entre pedras e vegetação', 1600, [relaxamentoCompact, relaxamento, relaxamentoStudio, relaxamentoRetina]],
  ['Terapia', 'Há espaço para o que se sente.', 'Duas mulheres durante uma vivência ao ar livre', 1600, [terapiaCompact, terapia, terapiaStudio, terapiaRetina]],
  ['Cartas', 'Uma imagem abre espaço para a pergunta.', 'Mão segurando cartas ilustradas ao ar livre', 1600, [cartasCompact, cartas, cartasStudio, cartasRetina]],
].map(([title, caption, alt, height, sources]) => ({
  title, caption, alt, width: 1200, height, src: sources[0], fullSrc: sources[3],
  srcSet: sources.map((src, index) => src + ' ' + [850, 1200, 1800, 2400][index] + 'w').join(', '),
}));

const experiences = [
  ['terapia', 'Terapia', 'Um espaço de escuta para olhar com atenção para o que você está vivendo.'],
  ['meditacao', 'Meditação', 'Práticas guiadas para observar pensamentos e sensações e voltar ao momento presente.'],
  ['relaxamento', 'Relaxamento', 'Uma pausa guiada para desacelerar e perceber as sensações do corpo em repouso.'],
];

function Brand() {
  return <a className="brand" href="#inicio"><img src={logo} alt="" width="54" height="54"/><span>ATMANAH<small>VIVÊNCIAS</small></span></a>;
}

function Header() {
  const header = useRef(null);
  const [active, setActive] = useState('inicio');

  useEffect(() => {
    const sections = navSections.map(([id]) => document.getElementById(id));
    let frame = 0;
    let activeSection = 'inicio';
    const visibleArcs = new Set();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visibleArcs.add(entry.target);
        else visibleArcs.delete(entry.target);
      }
      schedule();
    });
    document.querySelectorAll('[data-parallax]').forEach(arc => observer.observe(arc));

    function update() {
      frame = 0;
      const threshold = header.current.getBoundingClientRect().bottom + 24;
      const scroll = window.scrollY;
      const viewportHeight = window.innerHeight;
      const scrollRange = document.documentElement.scrollHeight - viewportHeight;
      const atPageEnd = scrollRange > 0 && Math.ceil(scroll) >= scrollRange - 2;
      const current = atPageEnd ? sections.at(-1) : sections.findLast(section => section.getBoundingClientRect().top <= threshold);
      const offsets = reduce.matches ? [] : Array.from(visibleArcs, arc => {
        const bounds = arc.getBoundingClientRect();
        const position = (viewportHeight / 2 - bounds.top - bounds.height / 2) / viewportHeight;
        const limit = Math.min(8, bounds.height * .02);
        return [arc, Math.max(-limit, Math.min(limit, position * 14))];
      });
      header.current.style.setProperty('--scroll-progress', Math.min(1, Math.max(0, scroll / (scrollRange || 1))));
      for (const [arc, offset] of offsets) arc.style.setProperty('--arc-offset', offset.toFixed(2) + 'px');
      const currentId = current?.id ?? 'inicio';
      if (currentId !== activeSection) {
        activeSection = currentId;
        setActive(currentId);
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const resize = new ResizeObserver(schedule);
    resize.observe(header.current);
    update();
    window.addEventListener('scroll', schedule, {passive: true});
    window.addEventListener('resize', schedule);
    return () => {
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return <header className="hero-header" ref={header}>
    <div className="shell flex items-center justify-between">
      <Brand/>
      <nav aria-label="Principal">
        {navSections.map(([id, label]) => <a href={'#' + id} key={id}
          aria-current={active === id ? 'location' : undefined}>{label}</a>)}
      </nav>
    </div>
  </header>;
}

function HeroParticles() {
  return <div className="hero-particles" aria-hidden="true">
    <svg className="hero-particle particle-leaf" viewBox="0 0 24 24" focusable="false"><path d="M4 20C5 9 10 4 21 3c-1 10-7 16-17 17Zm0 0L16 8"/></svg>
    <svg className="hero-particle particle-spark" viewBox="0 0 24 24" focusable="false"><path d="M12 3c.5 6 3 8.5 9 9-6 .5-8.5 3-9 9-.5-6-3-8.5-9-9 6-.5 8.5-3 9-9Z"/></svg>
    <svg className="hero-particle particle-seed" viewBox="0 0 24 24" focusable="false"><path d="M12 21c-3-6-2-11 3-17m-4 11c-5-2-7-5-8-9 5 1 8 4 8 9Zm1-3c3-5 6-5 10-5-2 4-5 6-10 5Z"/></svg>
    <svg className="hero-particle particle-dust" viewBox="0 0 24 24" focusable="false"><circle cx="12" cy="12" r="3"/><circle cx="19" cy="5" r="1"/></svg>
    <svg className="hero-particle particle-petal" viewBox="0 0 24 24" focusable="false"><path d="M5 5c8-1 14 3 14 12C11 19 6 14 5 5Zm14 12 2 3"/></svg>
  </div>;
}

function Hero() {
  const hero = useRef(null);
  const magnet = useRef(null);
  const light = useRef(null);

  useEffect(() => {
    const section = hero.current;
    const media = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const observer = new IntersectionObserver(([entry]) => {
      section.dataset.inView = String(entry.isIntersecting);
    });
    observer.observe(section);

    let frame = 0;
    let pointer = null;
    let x = 0, y = 0, mx = 0, my = 0;
    let lightX = 0;
    let lightY = 0;
    let buttonX = 0;
    let buttonY = 0;

    function render() {
      frame = 0;
      if (pointer) {
        const bounds = section.getBoundingClientRect();
        const anchor = magnet.current.getBoundingClientRect();
        x = (pointer.x - bounds.left - bounds.width * .62) * .62;
        y = (pointer.y - bounds.top - bounds.height * .48) * .62;
        const dx = pointer.x - anchor.left - anchor.width / 2;
        const dy = pointer.y - anchor.top - anchor.height / 2;
        mx = 0;
        my = 0;
        if (Math.abs(dx) < anchor.width / 2 + 14 && Math.abs(dy) < anchor.height / 2 + 14) {
          mx = Math.max(-7, Math.min(7, dx * .13));
          my = Math.max(-5, Math.min(5, dy * .16));
        }
        pointer = null;
      }
      lightX += (x - lightX) * .09;
      lightY += (y - lightY) * .09;
      buttonX += (mx - buttonX) * .19;
      buttonY += (my - buttonY) * .19;
      light.current.style.setProperty('--light-x', lightX.toFixed(2) + 'px');
      light.current.style.setProperty('--light-y', lightY.toFixed(2) + 'px');
      magnet.current.style.setProperty('--magnet-x', buttonX.toFixed(2) + 'px');
      magnet.current.style.setProperty('--magnet-y', buttonY.toFixed(2) + 'px');

      if (Math.max(Math.abs(x - lightX), Math.abs(y - lightY), Math.abs(mx - buttonX), Math.abs(my - buttonY)) > .12) {
        frame = requestAnimationFrame(render);
      }
    }

    function move(event) {
      if (!media.matches || event.pointerType !== 'mouse') return;
      pointer = {x: event.clientX, y: event.clientY};
      if (!frame) frame = requestAnimationFrame(render);
    }
    function reset() {
      pointer = null;
      x = y = mx = my = 0;
      if (!frame) frame = requestAnimationFrame(render);
    }

    section.addEventListener('pointermove', move, {passive: true});
    section.addEventListener('pointerleave', reset);
    media.addEventListener('change', reset);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      section.removeEventListener('pointermove', move);
      section.removeEventListener('pointerleave', reset);
      media.removeEventListener('change', reset);
    };
  }, []);

  return <section className="hero" id="inicio" ref={hero} aria-labelledby="hero-title">
    <figure className="hero-photo">
      <div className="photo-pan">
        <img className="hero-image object-cover" src={relaxamento}
          srcSet={relaxamento + " 1200w, " + relaxamentoStudio + " 1800w, " + relaxamentoRetina + " 2400w"}
          sizes="(max-width: 700px) max(100vw, 75svh), (max-width: 900px) 85vw, 80vw"
          alt="Mulher deitada sobre um tapete de mandala, entre pedras e vegetação"
          width="1200" height="1600" fetchPriority="high"/>
      </div>
    </figure>
    <div className="hero-veil" aria-hidden="true"/>
    <div className="hero-light" ref={light} aria-hidden="true"/>
    <HeroParticles/>
    <div className="shell hero-content" data-reveal data-stagger>
      <p className="eyebrow">VIVÊNCIAS PARA MULHERES</p>
      <h1 id="hero-title"><span className="line"><span>RESPIRE.</span></span>{' '}
        <span className="line"><span>CONECTE-SE.</span></span>{' '}
        <span className="line accent"><span>Floresça.</span></span></h1>
      <p className="hero-subtitle">Um encontro com seu corpo, sua natureza e sua essência.</p>
      <div className="hero-actions">
        <span className="hero-magnet" ref={magnet}>
          <a className="button hero-primary" href="#contato">Planejar uma vivência <span aria-hidden="true">→</span></a>
        </span>
        <a className="hero-secondary" href="#jornada">Conhecer a jornada <span aria-hidden="true">↘</span></a>
      </div>
    </div>
  </section>;
}

function Pause() {
  const [remaining, setRemaining] = useState(60);
  const [message, setMessage] = useState('Comece quando estiver à vontade.');
  const [active, setActive] = useState(false);
  const interval = useRef(null);
  useLayoutEffect(() => () => clearInterval(interval.current), []);

  function toggle() {
    if (active) {
      clearInterval(interval.current);
      setActive(false);
      setRemaining(60);
      setMessage('Pausa interrompida. Você pode recomeçar quando quiser.');
      return;
    }

    const deadline = performance.now() + 60_000;
    setRemaining(60);
    setActive(true);
    setMessage('Perceba o movimento da respiração.');
    interval.current = setInterval(() => {
      const seconds = Math.max(0, Math.ceil((deadline - performance.now()) / 1000));
      setRemaining(seconds);
      if (seconds === 0) {
        clearInterval(interval.current);
        setActive(false);
        setMessage('Pausa concluída. Retome o seu dia no seu ritmo.');
      }
    }, 200);
  }

  return <section className="pause" id="pausa" aria-labelledby="pause-title">
    <div className="shell split" data-reveal data-stagger>
      <div data-reveal data-stagger><h2 id="pause-title">Faça uma pausa <em>de um minuto.</em></h2><p>Acomode-se. Observe a respiração como ela está e deixe o ar entrar e sair naturalmente.</p></div>
      <div className="timer-card">
        <p className="timer" role="timer" aria-label="Tempo restante">{remaining === 60 ? '1:00' : '0:' + String(remaining).padStart(2, '0')}</p>
        <p role="status">{message}</p>
        <ShimmerButton onClick={toggle}>{active ? 'Encerrar pausa' : 'Iniciar pausa'}</ShimmerButton>
      </div>
    </div>
  </section>;
}

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }, {threshold: 0.12});
    document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return <>
    <a className="skip" href="#conteudo">Ir para o conteúdo</a>
    <Header/>
    <main id="conteudo" tabIndex={-1}>
      <Hero/>
      <Marquee items={['Yoga', 'Terapia', 'Meditação', 'Relaxamento', 'Imersões', 'Hospedagem']}/>
      <section className="manifesto" id="sobre" aria-labelledby="about-title">
        <div className="shell split" data-reveal data-stagger>
          <figure className="manifesto-photo" data-parallax>
            <img className="object-cover" src={terapia}
              srcSet={terapia + " 1200w, " + terapiaStudio + " 1800w, " + terapiaRetina + " 2400w"}
              sizes="(min-width: 701px) and (min-resolution: 1.5dppx) 900px, (min-width: 701px) 1200px, 90vw"
              width="1200" height="1600" loading="lazy"
              alt="Duas mulheres se apoiam pelas mãos junto a uma cachoeira"/>
          </figure>
          <div data-reveal data-stagger><p className="eyebrow">SOBRE A ATMANAH</p><h2 id="about-title">Um movimento circular de vivências <em>para mulheres.</em></h2><p>A Atmanah reúne vivências, imersões e hospedagem. O movimento, a escuta e o silêncio têm espaço nas experiências presenciais e online.</p><a className="text-link" href="#vivencias">Conheça as práticas <span aria-hidden="true">↘</span></a></div>
        </div>
      </section>
      <section className="shell practices" id="vivencias" aria-labelledby="practice-title">
        <h2 id="practice-title" data-reveal>Encontre a sua <em>prática.</em></h2>
        <BentoGrid>
          <article className="yoga-story" id="yoga" data-reveal data-stagger>
            <img className="object-cover" src={yogaHero} srcSet={yogaCompact + " 850w, " + yogaHero + " 1200w, " + yogaStudio + " 1800w, " + yogaRetina + " 2400w"} sizes="(max-width: 700px) 90vw, 52vw" width="1200" height="1600" loading="lazy" alt="Mulher praticando yoga à beira da água"/>
            <h3>Yoga</h3><p>Posturas e respiração em uma prática que convida a perceber o corpo em movimento.</p>
          </article>
          <div className="practice-notes">
            {experiences.map(([id, title, description]) => <article id={id} key={id} data-reveal data-stagger><h3>{title}</h3><p>{description}</p></article>)}
          </div>
        </BentoGrid>
      </section>
      <JourneyGallery scenes={journeyScenes} gridSizes={journeyGridSizes}/>
      <section className="immersions" id="imersoes" aria-labelledby="immersions-title">
        <figure className="immersions-photo"><img className="object-cover" src={terapia} srcSet={terapiaCompact + " 850w, " + terapia + " 1200w, " + terapiaStudio + " 1800w, " + terapiaRetina + " 2400w"} sizes="(max-width: 700px) 100vw, 55vw" width="1200" height="1600" loading="lazy" alt="Duas mulheres durante uma vivência ao ar livre"/></figure>
        <div className="shell immersions-copy">
          <div data-reveal data-stagger><h2 id="immersions-title">Imersões e <em>hospedagem.</em></h2><p>Experiências para mulheres que querem reservar mais tempo para o movimento, a escuta e a pausa.</p><a className="button" href="#contato">Planejar minha reserva <span aria-hidden="true">→</span></a></div>
        </div>
      </section>
      <Pause/>
      <section className="shell contact editorial-contact" data-reveal id="contato" aria-labelledby="contact-title">
        <div data-reveal data-stagger><h2 id="contact-title">Converse com <em>a Atmanah.</em></h2><p>Consulte datas, disponibilidade e formas de reservar sua vivência.</p><div className="contact-links">{whatsappHref && <a className="button" href={whatsappHref} target="_blank" rel="noopener noreferrer">Reservas pelo WhatsApp <span aria-hidden="true">↗</span></a>}<ShimmerButton href={linkInBio}><Globe/> Consultar datas e reservas <span aria-hidden="true">↗</span></ShimmerButton><a className="text-link" href={instagram}>@atmanah.vivencias <span aria-hidden="true">↗</span></a></div></div>
        <img className="object-cover" src={cartas} srcSet={cartasCompact + " 850w, " + cartas + " 1200w, " + cartasStudio + " 1800w, " + cartasRetina + " 2400w"} sizes="(max-width: 700px) 90vw, 45vw" width="1200" height="1600" loading="lazy" alt="Mão segurando cartas ilustradas ao ar livre"/>
      </section>
    </main>
    <footer><div className="shell flex items-center justify-between gap-4"><Brand/><a className="text-link" href="#inicio">Voltar ao início ↑</a></div></footer>
    <AmbientSound/>
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);
