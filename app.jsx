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
import {gsap} from 'gsap';

import {MotionConfig, useReducedMotion} from 'motion/react';
import {BackgroundBeams, BentoGrid, Globe, Marquee, ShimmerButton, TextReveal} from './components/landing.jsx';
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

    function update() {
      frame = 0;
      const threshold = header.current.getBoundingClientRect().bottom + 24;
      const atPageEnd = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2;
      const current = atPageEnd ? sections.at(-1) : sections.findLast(section => section.getBoundingClientRect().top <= threshold);
      setActive(current?.id ?? 'inicio');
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

function Hero() {
  const hero = useRef(null);
  const reduce = useReducedMotion();

  useLayoutEffect(() => {
    if (reduce) return;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const intro = gsap.timeline({defaults: {ease: 'power3.out'}});
      intro.fromTo('.hero-image', {opacity: .72, scale: 1.06}, {opacity: 1, scale: 1, duration: 1.75, clearProps: 'opacity'})
        .from('.line > span', {yPercent: 105, duration: .75, stagger: .10}, .1)
        .from('.hero-detail', {opacity: 0, y: 12, duration: .55, stagger: .08}, .52);
    }, hero);
    media.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const section = hero.current;
      const photo = section.querySelector('.photo-pan');
      const atmosphere = section.querySelector('.hero-atmosphere');
      const xPhoto = gsap.quickTo(photo, 'x', {duration: .65, ease: 'power3.out'});
      const yPhoto = gsap.quickTo(photo, 'y', {duration: .65, ease: 'power3.out'});
      const xAtmosphere = gsap.quickTo(atmosphere, 'x', {duration: .9, ease: 'power3.out'});
      const yAtmosphere = gsap.quickTo(atmosphere, 'y', {duration: .9, ease: 'power3.out'});

      function move(event) {
        if (event.pointerType !== 'mouse') return;
        const rect = section.getBoundingClientRect();
        const x = 2 * (event.clientX - rect.left) / rect.width - 1;
        const y = 2 * (event.clientY - rect.top) / rect.height - 1;
        xPhoto(-x * 23);
        yPhoto(-y * 16);
        xAtmosphere(x * 32);
        yAtmosphere(y * 22);
      }
      function reset() {
        xPhoto(0);
        yPhoto(0);
        xAtmosphere(0);
        yAtmosphere(0);
      }

      section.addEventListener('pointermove', move);
      section.addEventListener('pointerleave', reset);
      return () => {
        section.removeEventListener('pointermove', move);
        section.removeEventListener('pointerleave', reset);
      };
    }, hero);
    return () => media.revert();
  }, [reduce]);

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
    <BackgroundBeams/>
    <div className="shell hero-content">
      <p className="eyebrow hero-detail">VIVÊNCIAS PARA MULHERES</p>
      <h1 id="hero-title"><span className="line"><span>RESPIRE.</span></span>{' '}
        <span className="line"><span>CONECTE-SE.</span></span>{' '}
        <span className="line accent"><span>Floresça.</span></span></h1>
      <p className="hero-detail hero-subtitle">Um encontro com seu corpo, sua natureza e sua essência.</p>
      <div className="hero-detail">
        <ShimmerButton href="#jornada">
          Explore a jornada <span aria-hidden="true">→</span>
        </ShimmerButton>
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
    <div className="shell split" data-reveal>
      <div><h2 id="pause-title">Faça uma pausa <em>de um minuto.</em></h2><p>Acomode-se. Observe a respiração como ela está e deixe o ar entrar e sair naturalmente.</p></div>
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

  return <MotionConfig reducedMotion="user">
    <a className="skip" href="#conteudo">Ir para o conteúdo</a>
    <Header/>
    <main id="conteudo" tabIndex={-1}>
      <Hero/>
      <Marquee items={['Yoga', 'Terapia', 'Meditação', 'Relaxamento', 'Imersões', 'Hospedagem']}/>
      <section className="manifesto" id="sobre" aria-labelledby="about-title">
        <div className="shell split" data-reveal>
          <figure className="manifesto-photo">
            <img className="object-cover" src={terapia}
              srcSet={terapia + " 1200w, " + terapiaStudio + " 1800w, " + terapiaRetina + " 2400w"}
              sizes="(min-width: 701px) and (min-resolution: 1.5dppx) 900px, (min-width: 701px) 1200px, 90vw"
              width="1200" height="1600" loading="lazy"
              alt="Duas mulheres se apoiam pelas mãos junto a uma cachoeira"/>
          </figure>
          <div><p className="eyebrow">SOBRE A ATMANAH</p><h2 id="about-title">Um movimento circular de vivências <em>para mulheres.</em></h2><p>A Atmanah reúne vivências, imersões e hospedagem. O movimento, a escuta e o silêncio têm espaço nas experiências presenciais e online.</p><a className="text-link" href="#vivencias">Conheça as práticas <span aria-hidden="true">↘</span></a></div>
        </div>
      </section>
      <section className="shell practices" id="vivencias" aria-labelledby="practice-title">
        <TextReveal id="practice-title">Encontre a sua <em>prática.</em></TextReveal>
        <BentoGrid>
          <article className="yoga-story" id="yoga">
            <img className="object-cover" src={yogaHero} srcSet={yogaCompact + " 850w, " + yogaHero + " 1200w, " + yogaStudio + " 1800w, " + yogaRetina + " 2400w"} sizes="(max-width: 700px) 90vw, 52vw" width="1200" height="1600" loading="lazy" alt="Mulher praticando yoga à beira da água"/>
            <h3>Yoga</h3><p>Posturas e respiração em uma prática que convida a perceber o corpo em movimento.</p>
          </article>
          <div className="practice-notes">
            {experiences.map(([id, title, description]) => <article id={id} key={id}><h3>{title}</h3><p>{description}</p></article>)}
          </div>
        </BentoGrid>
      </section>
      <JourneyGallery scenes={journeyScenes} gridSizes={journeyGridSizes}/>
      <section className="immersions" id="imersoes" aria-labelledby="immersions-title">
        <figure className="immersions-photo"><img className="object-cover" src={terapia} srcSet={terapiaCompact + " 850w, " + terapia + " 1200w, " + terapiaStudio + " 1800w, " + terapiaRetina + " 2400w"} sizes="(max-width: 700px) 100vw, 55vw" width="1200" height="1600" loading="lazy" alt="Duas mulheres durante uma vivência ao ar livre"/></figure>
        <div className="shell immersions-copy" data-reveal>
          <div><h2 id="immersions-title">Imersões e <em>hospedagem.</em></h2><p>Experiências para mulheres que querem reservar mais tempo para o movimento, a escuta e a pausa.</p><a className="button" href="#contato">Planejar minha reserva <span aria-hidden="true">→</span></a></div>
        </div>
      </section>
      <Pause/>
      <section className="shell contact editorial-contact" data-reveal id="contato" aria-labelledby="contact-title">
        <div><TextReveal id="contact-title">Converse com <em>a Atmanah.</em></TextReveal><p>Consulte datas, disponibilidade e formas de reservar sua vivência.</p><div className="contact-links">{whatsappHref && <a className="button" href={whatsappHref} target="_blank" rel="noopener noreferrer">Reservas pelo WhatsApp <span aria-hidden="true">↗</span></a>}<ShimmerButton href={linkInBio}><Globe/> Consultar datas e reservas <span aria-hidden="true">↗</span></ShimmerButton><a className="text-link" href={instagram}>@atmanah.vivencias <span aria-hidden="true">↗</span></a></div></div>
        <img className="object-cover" src={cartas} srcSet={cartasCompact + " 850w, " + cartas + " 1200w, " + cartasStudio + " 1800w, " + cartasRetina + " 2400w"} sizes="(max-width: 700px) 90vw, 45vw" width="1200" height="1600" loading="lazy" alt="Mão segurando cartas ilustradas ao ar livre"/>
      </section>
    </main>
    <footer><div className="shell flex items-center justify-between gap-4"><Brand/><a className="text-link" href="#inicio">Voltar ao início ↑</a></div></footer>
  </MotionConfig>;
}

createRoot(document.getElementById('root')).render(<App/>);
