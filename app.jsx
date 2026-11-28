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

const logo = import.meta.env.BASE_URL + 'logo-atmanah.svg';
const instagram = 'https://www.instagram.com/atmanah.vivencias/';
const linkInBio = 'https://linktr.ee/Atmanah';
const whatsappUrl = import.meta.env.VITE_WHATSAPP_URL?.trim();
const whatsappHref = /^https:\/\/(?:wa\.me|api\.whatsapp\.com)\//i.test(whatsappUrl ?? '') ? whatsappUrl : null;

const navSections = [
  ['inicio', 'Início'], ['sobre', 'Sobre'], ['vivencias', 'Práticas'],
  ['jornada', 'Jornada'], ['formatos', 'Formatos'], ['contato', 'Contato'],
];

const journeyGridSizes = '(min-width: 801px) and (min-resolution: 1.5dppx) 900px, (min-width: 801px) 1200px, 44vw';

const journeyScenes = [
  [
    'Massoterapia & Reiki',
    'Toque cuidadoso e um tempo para soltar as tensões.',
    'Massoterapia integrada ao Reiki em uma sessão de cuidado corporal. O toque é ajustado ao seu conforto, com tempo para perceber o corpo e descansar.',
    'Mulher deitada sobre um tapete entre pedras e vegetação',
    1600, [relaxamentoCompact, relaxamento, relaxamentoStudio, relaxamentoRetina],
  ],
  [
    'Yoga & Movimento Consciente',
    'Respiração e movimento no ritmo do seu corpo.',
    'Práticas guiadas de respiração, posturas e movimento consciente. As propostas podem ser adaptadas ao seu ritmo e à sua familiaridade com o yoga.',
    'Mulher praticando yoga junto à água',
    1600, [yogaCompact, yogaHero, yogaStudio, yogaRetina],
  ],
  [
    'Meditação & Silêncio',
    'Uma pausa para ouvir o que o dia costuma encobrir.',
    'Meditação guiada e momentos de silêncio para observar a respiração, as sensações do corpo e o que está presente, com espaço para cada mulher encontrar seu modo de participar.',
    'Mulher sentada com as mãos acima da cabeça, refletida na água',
    2133, [meditacaoCompact, meditacao, meditacaoStudio, meditacaoRetina],
  ],
  [
    'Dança Circular & Oca',
    'Movimento em roda e encontro na oca terapêutica.',
    'Na oca terapêutica, a dança circular convida ao encontro por meio de passos compartilhados, música e atenção ao grupo. A roda acolhe quem está dançando pela primeira vez.',
    'Mão segurando cartas ilustradas ao ar livre',
    1600, [cartasCompact, cartas, cartasStudio, cartasRetina],
  ],
  [
    'Terapias Integrativas & Saúde Mental',
    'ThetaHealing e Constelação Familiar em práticas de escuta e reflexão.',
    'Encontros com terapeutas convidados voltados à escuta e à saúde emocional. Conforme a programação, as vivências podem incluir ThetaHealing e Constelação Familiar.',
    'Duas mulheres durante uma vivência ao ar livre',
    1600, [terapiaCompact, terapia, terapiaStudio, terapiaRetina],
  ],
  [
    'Passeios Terapêuticos & Natureza',
    'Tempo ao ar livre para caminhar, observar e fazer uma pausa.',
    'Passeios em meio à natureza de Corumbau, com caminhadas e pausas para observar a paisagem e perceber o entorno. O percurso depende da proposta de cada encontro.',
    'Balanço de madeira voltado para as montanhas',
    1600, [balancoCompact, balanco, balancoStudio, balancoRetina],
  ],
].map(([title, caption, description, alt, height, sources]) => ({
  title, caption, description, alt, width: 1200, height, src: sources[0], fullSrc: sources[3],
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

function HeroParticles({containerRef}) {
  return <div className="hero-particles" ref={containerRef} aria-hidden="true">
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
  const photo = useRef(null);
  const particles = useRef(null);
  const interaction = useRef(null);
  const rippleId = useRef(0);
  const [ripple, setRipple] = useState(null);

  useEffect(() => {
    const section = hero.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(([entry]) => {
      section.dataset.inView = String(entry.isIntersecting);
    });
    observer.observe(section);

    const rest = [0, 0, 0, 0, 0, 0];
    const current = [...rest];
    let goal = rest;
    let pending = null;
    let pressed = null;
    let frame = 0;

    function render() {
      frame = 0;
      if (pending) {
        const bounds = section.getBoundingClientRect();
        const x = Math.max(0, Math.min(bounds.width, pending.x - bounds.left));
        const y = Math.max(0, Math.min(bounds.height, pending.y - bounds.top));
        const horizontal = 2 * x / (bounds.width || 1) - 1;
        const vertical = 2 * y / (bounds.height || 1) - 1;
        let magnetX = 0;
        let magnetY = 0;
        if (pending.mouse) {
          const anchor = magnet.current.getBoundingClientRect();
          const dx = pending.x - anchor.left - anchor.width / 2;
          const dy = pending.y - anchor.top - anchor.height / 2;
          if (Math.abs(dx) < anchor.width / 2 + 14 && Math.abs(dy) < anchor.height / 2 + 14) {
            magnetX = Math.max(-7, Math.min(7, dx * .13));
            magnetY = Math.max(-5, Math.min(5, dy * .16));
          }
        }
        goal = [x - light.current.offsetLeft, y - light.current.offsetTop, horizontal, vertical, magnetX, magnetY];
        pending = null;
      }

      let moving = false;
      for (let i = 0; i < current.length; i++) {
        const difference = goal[i] - current[i];
        if (Math.abs(difference) > (i === 2 || i === 3 ? .004 : .12)) {
          current[i] += difference * (i >= 4 ? .19 : .12);
          moving = true;
        } else {
          current[i] = goal[i];
        }
      }

      const [lightX, lightY, dx, dy, magnetX, magnetY] = current;
      light.current.style.translate = lightX.toFixed(2) + 'px ' + lightY.toFixed(2) + 'px';
      photo.current.style.translate = (dx * 10).toFixed(2) + 'px ' + (dy * 10).toFixed(2) + 'px';
      particles.current.style.translate = (dx * 22).toFixed(2) + 'px ' + (dy * 22).toFixed(2) + 'px';
      magnet.current.style.setProperty('--magnet-x', magnetX.toFixed(2) + 'px');
      magnet.current.style.setProperty('--magnet-y', magnetY.toFixed(2) + 'px');
      if (moving) schedule();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(render);
    }

    function track(event) {
      pending = {x: event.clientX, y: event.clientY, mouse: event.pointerType === 'mouse'};
      schedule();
    }

    function reset(event) {
      if (event && pressed !== null && event.pointerId !== pressed) return;
      pressed = null;
      pending = null;
      goal = rest;
      schedule();
    }

    function preferenceChanged() {
      reset();
      if (reduce.matches) setRipple(null);
    }

    interaction.current = {
      move(event) {
        if (reduce.matches || !event.isPrimary) return;
        if (event.pointerType === 'mouse' || event.pointerId === pressed) track(event);
      },
      down(event) {
        if (reduce.matches || !event.isPrimary || event.button !== 0) return;
        if (event.target.closest('a, button, input, select, textarea, summary, [role="button"]')) return;
        pressed = event.pointerId;
        if (event.pointerType !== 'mouse') section.setPointerCapture(event.pointerId);
        const bounds = section.getBoundingClientRect();
        setRipple({id: ++rippleId.current, x: event.clientX - bounds.left, y: event.clientY - bounds.top});
        track(event);
      },
      reset,
    };

    reduce.addEventListener('change', preferenceChanged);
    return () => {
      interaction.current = null;
      observer.disconnect();
      cancelAnimationFrame(frame);
      reduce.removeEventListener('change', preferenceChanged);
    };
  }, []);

  return <section className="hero" id="inicio" ref={hero} aria-labelledby="hero-title"
    onPointerMove={event => interaction.current?.move(event)}
    onPointerDown={event => interaction.current?.down(event)}
    onPointerUp={event => interaction.current?.reset(event)}
    onPointerLeave={event => interaction.current?.reset(event)}
    onPointerCancel={event => interaction.current?.reset(event)}
    onLostPointerCapture={event => interaction.current?.reset(event)}>
    <figure className="hero-photo">
      <div className="photo-pan" ref={photo}>
        <img className="hero-image object-cover" src={relaxamento}
          srcSet={relaxamento + " 1200w, " + relaxamentoStudio + " 1800w, " + relaxamentoRetina + " 2400w"}
          sizes="(max-width: 700px) max(100vw, 75svh), (max-width: 900px) 85vw, 80vw"
          alt="Mulher deitada sobre um tapete de mandala, entre pedras e vegetação"
          width="1200" height="1600" fetchPriority="high"/>
      </div>
    </figure>
    <div className="hero-veil" aria-hidden="true"/>
    <div className="hero-light" ref={light} aria-hidden="true"/>
    <HeroParticles containerRef={particles}/>
    {ripple && <span key={ripple.id} className="hero-ripple" aria-hidden="true"
      style={{left: ripple.x, top: ripple.y}} onAnimationEnd={() => setRipple(null)}/>}
    <div className="shell hero-content" data-reveal data-stagger>
      <p className="eyebrow">SPA HOLÍSTICO &amp; IMERSÕES PARA MULHERES · CORUMBAU, BAHIA</p>
      <h1 id="hero-title"><span className="line"><span>RESPIRE.</span></span>{' '}
        <span className="line"><span>DESACELERE.</span></span>{' '}
        <span className="line accent"><span>Reconecte-se.</span></span></h1>
      <p className="hero-subtitle">Um refúgio em meio à natureza de Corumbau para cuidar do corpo, silenciar a mente e equilibrar as emoções — sem dogmas, no seu ritmo.</p>
      <div className="hero-actions">
        <span className="hero-magnet" ref={magnet}>
          <a className="button hero-primary" href="#contato">Quero viver essa imersão <span aria-hidden="true">→</span></a>
        </span>
        <a className="hero-secondary" href="#jornada">Conhecer as vivências <span aria-hidden="true">↓</span></a>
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

const retreatFormats = [
  ['Imersão de 1 Dia & Workshops', 'Um encontro de um dia ou um workshop para experimentar uma prática e reservar tempo para o cuidado em Corumbau.'],
  ['Retiro de 3 Dias', 'Três dias para desacelerar e alternar práticas guiadas, convivência e tempo de descanso.'],
  ['Jornada Profunda de 5 Dias', 'Cinco dias de vivências em Corumbau, com hospedagem e pensão completa.'],
];

const retreatQuestions = [
  ['Preciso ter experiência prévia?', 'Você pode participar mesmo que seja seu primeiro contato com as práticas. As propostas são guiadas e você pode acompanhar no seu ritmo.'],
  ['Preciso seguir alguma crença?', 'As atividades são conduzidas sem dogmas. Você pode participar com suas próprias convicções, no seu ritmo.'],
  ['O que está incluso?', 'A Jornada Profunda de 5 Dias inclui hospedagem e pensão completa. Para a imersão de um dia, os workshops e o retiro de três dias, consulte a programação e os itens incluídos na data escolhida.'],
  ['Onde acontecem as vivências?', 'A base da Atmanah fica em Corumbau, no sul da Bahia, em parceria com uma pousada que conta com uma oca terapêutica. O ponto de encontro e as orientações de chegada são compartilhados na consulta da data.'],
];

function RetreatFormats() {
  return <section className="retreat-formats" id="formatos" aria-labelledby="formats-title">
    <div className="shell">
      <div data-reveal data-stagger>
        <p className="eyebrow">IMERSÕES EM CORUMBAU</p>
        <h2 id="formats-title">Formatos de <em>vivência.</em></h2>
      </div>
      <ul className="retreat-options">
        {retreatFormats.map(([title, description]) => <li key={title} data-reveal data-stagger>
          <h3>{title}</h3>
          <p>{description}</p>
        </li>)}
      </ul>

      <div className="retreat-faq" aria-labelledby="faq-title">
        <h2 id="faq-title" data-reveal>Perguntas <em>essenciais.</em></h2>
        <div>
          {retreatQuestions.map(([question, answer]) => <details name="atmanah-faq" key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>)}
        </div>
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
          <div className="manifesto-copy" data-reveal data-stagger>
            <p className="eyebrow">SOBRE A ATMANAH</p>
            <h2 id="about-title">Um movimento circular de vivências <em>para mulheres.</em></h2>
            <p>A Atmanah começou com encontros no Rio de Janeiro e ganhou uma nova forma na Chapada dos Veadeiros, com a experiência de hospedagem terapêutica. Hoje, tem base em Corumbau, na Bahia, em parceria com uma pousada com oca terapêutica e uma rede de terapeutas convidados.</p>
            <p>As vivências integram corpo, mente e emoções. Entre as especialidades estão massoterapia integrada ao Reiki, ThetaHealing, movimento consciente, dança circular e práticas voltadas à saúde emocional.</p>
            <a className="text-link" href="#jornada">Conheça as vivências <span aria-hidden="true">↘</span></a>
          </div>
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
      <JourneyGallery scenes={journeyScenes} gridSizes={journeyGridSizes} whatsappHref={whatsappHref}/>
      <section className="immersions" id="imersoes" aria-labelledby="immersions-title">
        <figure className="immersions-photo"><img className="object-cover" src={terapia} srcSet={terapiaCompact + " 850w, " + terapia + " 1200w, " + terapiaStudio + " 1800w, " + terapiaRetina + " 2400w"} sizes="(max-width: 700px) 100vw, 55vw" width="1200" height="1600" loading="lazy" alt="Duas mulheres durante uma vivência ao ar livre"/></figure>
        <div className="shell immersions-copy">
          <div data-reveal data-stagger><h2 id="immersions-title">Imersões em <em>Corumbau.</em></h2><p>Na oca terapêutica e em meio à natureza, as práticas de movimento, escuta e pausa ganham tempo para acontecer.</p><a className="button" href="#formatos">Ver os formatos <span aria-hidden="true">→</span></a></div>
        </div>
      </section>
      <Pause/>
      <RetreatFormats/>
      <section className="shell contact editorial-contact" data-reveal id="contato" tabIndex={-1} aria-labelledby="contact-title">
        <div data-reveal data-stagger><h2 id="contact-title">Converse com <em>a Atmanah.</em></h2><p>Consulte datas, disponibilidade e formas de reservar sua vivência.</p><div className="contact-links">{whatsappHref && <a className="button" href={whatsappHref} target="_blank" rel="noopener noreferrer">Reservas pelo WhatsApp <span aria-hidden="true">↗</span></a>}<ShimmerButton href={linkInBio}><Globe/> Consultar datas e reservas <span aria-hidden="true">↗</span></ShimmerButton><a className="text-link" href={instagram}>@atmanah.vivencias <span aria-hidden="true">↗</span></a></div></div>
        <img className="object-cover" src={cartas} srcSet={cartasCompact + " 850w, " + cartas + " 1200w, " + cartasStudio + " 1800w, " + cartasRetina + " 2400w"} sizes="(max-width: 700px) 90vw, 45vw" width="1200" height="1600" loading="lazy" alt="Mão segurando cartas ilustradas ao ar livre"/>
      </section>
    </main>
    <footer><div className="shell flex items-center justify-between gap-4"><Brand/><a className="text-link" href="#inicio">Voltar ao início ↑</a></div></footer>
    <AmbientSound/>
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);
