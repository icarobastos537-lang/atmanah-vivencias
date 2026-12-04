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
import './brincar.css';


import yogaHero from './fotos/estudio/yoga-1200.webp';
import yogaCompact from './fotos/estudio/yoga-850.webp';
import terapia from './fotos/estudio/terapia-1200.webp';
import terapiaCompact from './fotos/estudio/terapia-850.webp';
import cartas from './fotos/estudio/cartas-1200.webp';
import cartasCompact from './fotos/estudio/cartas-850.webp';
import balanco from './fotos/estudio/balanco-1200.webp';
import balancoCompact from './fotos/estudio/balanco-850.webp';



import gaby from './fotos/estudio/gaby-nunes-1087.webp';
import gabySmall from './fotos/estudio/gaby-nunes-640.webp';
import gabyLarge from './fotos/estudio/gaby-nunes-1600.webp';
import gabyRetina from './fotos/estudio/gaby-nunes-2174.webp';
import {JourneyGallery} from './components/journey-gallery.jsx';
import {PerspectiveGallery} from './components/perspective-gallery.jsx';
import {trackEvent} from './components/track.js';
import './components/perspective-gallery.css';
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
const media = file => import.meta.env.BASE_URL + 'media/' + file;
const heroVideo = media('hero-atmanah.mp4');
const heroPoster = media('hero-atmanah-poster.webp');
// Legendas editoriais: título · frase (CLAUDE.md). Ordem pensada como sequência de leitura.
const practiceGallery = [
  ['vivencia-cachoeira-postura-01.webp', 'Despertar do corpo à beira d’água', 'Prática de yoga e mobilidade na natureza.',
    'Prática de yoga à beira do lago: postura com um braço erguido em direção à copa das árvores'],
  ['vivencia-cachoeira-02.webp', 'Toque que acolhe', 'Massagem terapêutica e liberação de tensões ao ar livre.',
    'Terapeuta de manto laranja faz massagem em uma mulher deitada sobre uma canga azul, à beira do lago'],
  ['vivencia-cachoeira-postura-02.webp', 'Respiração e alinhamento', 'Cada gesto conduzido no tempo singular de cada corpo.',
    'Postura de yoga com o tronco inclinado à frente, sobre o tapete, diante do lago e da mata'],
  ['vivencia-cachoeira-04.webp', 'Equilíbrio entre força e leveza', 'Posturas em conexão direta com a terra.',
    'Postura de yoga com uma perna estendida para o alto, apoiada no tapete à beira do lago'],
  ['vivencia-cachoeira-03.webp', 'Escuta sensível', 'Condução individualizada durante as imersões da Atmanah.',
    'Terapeuta de pé segura as mãos de uma mulher deitada sobre as pedras, com a cachoeira ao fundo'],
  ['vivencia-cachoeira-01.webp', 'Pausa e entrega', 'O descanso profundo como parte essencial do cuidado.',
    'Mulher deitada sobre o tapete entre pedras e vegetação, de olhos fechados e mãos unidas sobre o peito'],
  ['vivencia-cachoeira-roda-terapia.webp', 'Presença compartilhada', 'Encontros que transformam o ritmo cotidiano.',
    'Terapeuta cuida de uma mulher deitada enquanto outras duas participantes acompanham ao fundo, perto da cachoeira'],
  ['vivencia-cachoeira-postura-03.webp', 'Natureza como templo', 'Memórias de jornadas guiadas por Gaby Nunes.',
    'Postura do cachorro olhando para baixo sobre o tapete, diante do lago cercado de mata'],
];
const practiceItems = practiceGallery.map(([file, title, caption, alt]) => ({src: media(file), title, caption, alt}));
const instagram = 'https://www.instagram.com/atmanah.vivencias/';
const linkInBio = 'https://linktr.ee/Atmanah';
const email = 'atmanahorg@gmail.com';
// Contatos oficiais da hospedagem (fonte: cantodejurema.com.br)
const jurema = {
  site: 'https://www.cantodejurema.com.br/',
  whatsapp: 'https://wa.me/5573991661599',
  instagram: 'https://www.instagram.com/cantodejuremacorumbau/',
};
const whatsappUrl = import.meta.env.VITE_WHATSAPP_URL?.trim();
const whatsappHref = /^https:\/\/(?:wa\.me|api\.whatsapp\.com)\//i.test(whatsappUrl ?? '') ? whatsappUrl : null;

const navSections = [
  ['inicio', 'Início'], ['sobre', 'Sobre'], ['vivencias', 'Práticas'],
  ['jornada', 'Jornada'], ['formatos', 'Formatos'], ['brincar', 'Brincar'], ['contato', 'Contato'],
];

const journeyGridSizes = '(min-width: 801px) and (min-resolution: 1.5dppx) 900px, (min-width: 801px) 1200px, 44vw';

const journeyScenes = [
  [
    'Massoterapia & Reiki',
    'Toque terapêutico e alinhamento energético para liberar tensões profundas.',
    'A massoterapia é integrada ao Reiki em uma sessão de cuidado corporal. A intensidade do toque é combinada com você, deixando espaço para perceber o corpo e descansar.',
    'Mulher deitada sobre um tapete entre pedras e vegetação',
    1600, [relaxamentoCompact, relaxamento, relaxamentoStudio, relaxamentoRetina],
  ],
  [
    'Yoga & Movimento Consciente',
    'Práticas corporais e respiração para despertar vitalidade e presença.',
    'Práticas guiadas de respiração, posturas e movimento consciente. As propostas podem ser adaptadas ao seu ritmo e à sua familiaridade com o yoga.',
    'Mulher praticando yoga junto à água',
    1600, [yogaCompact, yogaHero, yogaStudio, yogaRetina],
  ],
  [
    'Meditação & Silêncio',
    'Rodas de escuta interior e pausas contemplativas.',
    'Momentos guiados de meditação, silêncio e escuta em roda. Há tempo para observar a respiração e as sensações do corpo, com abertura para cada mulher participar no seu ritmo.',
    'Mulher sentada com as mãos acima da cabeça, refletida na água',
    2133, [meditacaoCompact, meditacao, meditacaoStudio, meditacaoRetina],
  ],
  [
    'Dança Circular & Oca',
    'Encontros coletivos na oca que celebram a troca genuína entre mulheres.',
    'Na oca terapêutica, a dança circular convida ao encontro por meio de passos compartilhados, música e atenção ao grupo. A roda acolhe quem está dançando pela primeira vez.',
    'Mão segurando cartas ilustradas ao ar livre',
    1600, [cartasCompact, cartas, cartasStudio, cartasRetina],
  ],
  [
    'Terapias Integrativas & Saúde Mental',
    'Sessões com convidados em ThetaHealing, Constelação Familiar e cristais.',
    'A rede de terapeutas convidados oferece espaços de escuta e reflexão sobre a saúde emocional. Conforme a programação, as sessões podem incluir ThetaHealing, Constelação Familiar e terapia com cristais.',
    'Duas mulheres durante uma vivência ao ar livre',
    1600, [terapiaCompact, terapia, terapiaStudio, terapiaRetina],
  ],
  [
    'Natureza & Passeios Terapêuticos',
    'Vivências entre falésias, banhos de rio e mar, Ponta do Corumbau e cultura ancestral Pataxó.',
    'Caminhadas, banhos de rio e mar e pausas para contemplar as falésias e a Ponta do Corumbau. Quando previstos na programação, encontros guiados por anfitriões locais aproximam o grupo da cultura ancestral Pataxó.',
    'Balanço de madeira voltado para as montanhas',
    1600, [balancoCompact, balanco, balancoStudio, balancoRetina],
  ],
].map(([title, caption, description, alt, height, sources]) => ({
  title, caption, description, alt, width: 1200, height, src: sources[0], fullSrc: sources[3],
  srcSet: sources.map((src, index) => src + ' ' + [850, 1200, 1800, 2400][index] + 'w').join(', '),
}));


const experiences = [
  ['terapia', 'Terapia', 'Um espaço de escuta para olhar com atenção para o que você está vivendo.',
    'porta-terapia.webp', 'Terapeuta com as mãos sobre o abdômen de uma mulher deitada à beira do lago, com outra participante ao fundo',
    'Escuta e cuidado', 'Toque terapêutico e liberação corporal guiados por Gaby Nunes.'],
  ['meditacao', 'Meditação', 'Práticas guiadas para observar pensamentos e sensações e voltar ao momento presente.',
    'porta-meditacao.webp', 'Mulher sentada sobre o tapete em torção suave, olhando para a cachoeira',
    'Silêncio ativo', 'Pausas guiadas para aquietar o ritmo mental na natureza.'],
  ['relaxamento', 'Relaxamento', 'Uma pausa guiada para desacelerar e perceber as sensações do corpo em repouso.',
    'porta-relaxamento.webp', 'Mulher em postura da criança sobre o tapete, entre pedras, à beira do lago',
    'Entrega profunda', 'Soltura muscular e restauração ao som da água e da mata.'],
];

// Revela cada [data-reveal] uma única vez ao entrar na tela; o CSS cuida da
// cascata (data-stagger), do assentamento das fotos e do prefers-reduced-motion.
function useScrollReveal(threshold = 0.14) {
  useEffect(() => {
    const root = document.documentElement;
    const elements = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      elements.forEach(element => element.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }, {threshold});
    elements.forEach(element => observer.observe(element));
    root.classList.add('motion-ready');
    return () => {
      observer.disconnect();
      root.classList.remove('motion-ready');
    };
  }, [threshold]);
}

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
      document.documentElement.style.setProperty('--scroll-progress', Math.min(1, Math.max(0, scroll / (scrollRange || 1))));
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
  const heroVideoEl = useRef(null);

  // O React não escreve o atributo `muted` no HTML; Safari/iOS e WebViews (Instagram)
  // exigem o atributo para liberar o autoplay. Forçamos aqui e pedimos o play().
  useEffect(() => {
    const video = heroVideoEl.current;
    if (!video) return;
    video.defaultMuted = true;
    video.muted = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');
    const attempt = video.play();
    if (attempt) attempt.catch(() => {});
  }, []);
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
        <video ref={heroVideoEl} className="hero-image object-cover object-center" src={heroVideo} poster={heroPoster}
          width="720" height="1280" autoPlay muted loop playsInline preload="auto" aria-hidden="true"/>
      </div>
    </figure>
    <div className="hero-veil" aria-hidden="true"/>
    <div className="hero-light" ref={light} aria-hidden="true"/>
    <HeroParticles containerRef={particles}/>
    {ripple && <span key={ripple.id} className="hero-ripple" aria-hidden="true"
      style={{left: ripple.x, top: ripple.y}} onAnimationEnd={() => setRipple(null)}/>}
    <div className="shell hero-content" data-reveal data-stagger>
      <p className="eyebrow">VIVÊNCIAS HOLÍSTICAS PARA MULHERES · CORUMBAU, BAHIA</p>
      <h1 id="hero-title"><span className="line"><span>RESPIRE.</span></span>{' '}
        <span className="line"><span>DESACELERE.</span></span>{' '}
        <span className="line accent"><span>Reconecte-se.</span></span></h1>
      <p className="hero-subtitle">Um refúgio em meio às falésias, rios e praias semidesertas de Corumbau para cuidar do corpo, silenciar a mente e equilibrar as emoções — sem dogmas, no seu ritmo.</p>
      <div className="hero-actions">
        <span className="hero-magnet" ref={magnet}>
          <a className="button hero-primary" href="#contato" onClick={() => trackEvent('consultar_agenda', {local: 'hero'})}>Consultar agenda de vivências <span aria-hidden="true">→</span></a>
        </span>
        <a className="hero-secondary" href="#sobre">Conhecer as vivências <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M8 2.5v10m-4-4 4 4 4-4"/></svg></a>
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
        trackEvent('pausa_concluida', {duracao_segundos: 60});
      }
    }, 200);
  }

  return <section className="pause" id="pausa" aria-labelledby="pause-title">
    <div className="shell split" data-reveal data-stagger>
      <div data-reveal data-stagger><h2 id="pause-title">Faça uma pausa <em>de um minuto.</em></h2><p>Acomode-se. Observe a respiração como ela está e deixe o ar entrar e sair naturalmente.</p></div>
      <div className="timer-card">
        <div className="timer-stage" data-active={active}>
          <span className="breath-halo" aria-hidden="true"/>
          <p className="timer" role="timer" aria-label="Tempo restante">{remaining === 60 ? '1:00' : '0:' + String(remaining).padStart(2, '0')}</p>
        </div>
        <p role="status">{message}</p>
        <ShimmerButton onClick={toggle}>{active ? 'Encerrar pausa' : 'Iniciar pausa'}</ShimmerButton>
      </div>
    </div>
  </section>;
}

const retreatFormats = [
  ['Imersão de 1 Dia & Workshops', 'Um encontro de um dia ou um workshop para experimentar uma prática e reservar tempo para o cuidado em Corumbau.'],
  ['Retiro de Fim de Semana (3 Dias)', 'Três dias para desacelerar e alternar práticas guiadas, convivência e tempo de descanso.'],
  ['Jornada Profunda (5 Dias)', 'Cinco dias de vivências em sequência, com tempo para aprofundar as práticas e integrar o que foi vivido.'],
];

const retreatQuestions = [
  ['Preciso ter experiência prévia?', 'Você pode participar mesmo que seja seu primeiro contato com as práticas. As propostas são guiadas e você pode acompanhar no seu ritmo.'],
  ['Preciso seguir alguma crença?', 'As práticas são conduzidas sem dogmas religiosos. Você pode participar com suas próprias convicções, no seu ritmo.'],
  ['O que está incluso?', 'Os formatos se referem às vivências conduzidas pela Atmanah. O que cada data inclui varia conforme a programação: consulte a proposta da data escolhida.'],
  ['A hospedagem está incluída?', 'Não. A hospedagem é contratada separadamente, diretamente com O Canto de Jurema, o espaço anfitrião em Corumbau. Pacotes que unem vivência e estadia ainda estão em definição.'],
];

function RetreatFormats() {
  return <section className="retreat-formats" id="formatos" aria-labelledby="formats-title">
    <div className="shell">
      <div data-reveal data-stagger>
        <p className="eyebrow">VIVÊNCIAS EM CORUMBAU</p>
        <h2 id="formats-title">Formatos de <em>vivência.</em></h2>
      </div>
      <ul className="retreat-options">
        {retreatFormats.map(([title, description]) => <li key={title} data-reveal data-stagger>
          <h3>{title}</h3>
          <p>{description}</p>
        </li>)}
      </ul>
      <p className="retreat-note" data-reveal>Os formatos se referem às vivências. A hospedagem não está incluída e é contratada separadamente, com O Canto de Jurema.</p>


      <div className="retreat-faq" aria-labelledby="faq-title">
        <h2 id="faq-title" data-reveal>Perguntas <em>essenciais.</em></h2>
        <div data-reveal data-stagger>
          {retreatQuestions.map(([question, answer]) => <details name="atmanah-faq" key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>)}
        </div>
      </div>
    </div>
  </section>;
}

function BrincarHome() {
  return <section className="brincar-home" id="brincar" aria-labelledby="brincar-title">
    <div className="shell brincar-home-grid">
      <img className="brincar-home-logo" data-reveal src="/brincar/logo-atmanah-brincar.svg" width="600" height="610" loading="lazy" decoding="async"
        alt="Logo Atmanah Brincar: a logo da Atmanah sob um arco-íris, com a frase vivências para mães e filhos"/>
      <div className="brincar-home-copy" data-reveal data-stagger>
        <p className="eyebrow">PARA MÃES E FILHOS</p>
        <h2 id="brincar-title">Atmanah <em>Brincar.</em></h2>
        <p>Práticas corporais e lúdicas conduzidas por Gaby Nunes para mães solo e suas crianças, em Corumbau, Bahia.</p>
        <p className="brincar-quote">Brincar, mover o corpo e descansar juntos, no ritmo da natureza.</p>
        <ul className="brincar-formats-mini" aria-label="Formatos do Atmanah Brincar">
          <li>Vivência de um dia</li>
          <li>Retiro mães &amp; filhos</li>
          <li>Colônia de férias <span>· em breve</span></li>
        </ul>
        <div className="brincar-home-actions">
          <a className="button" href="/brincar" onClick={() => trackEvent('brincar_conhecer', {local: 'home'})}>Conhecer o Atmanah Brincar <span aria-hidden="true">↗</span></a>
          <a className="text-link" href="/brincar#lista" onClick={() => trackEvent('brincar_interesse', {local: 'home'})}>Entrar na lista de interesse</a>
        </div>
        <div className="brincar-rainbow-line" aria-hidden="true"/>
      </div>
    </div>
  </section>;
}

function App() {
  useScrollReveal(0.14);

  return <>
    <div className="reading-progress" aria-hidden="true"/>
    <a className="skip" href="#conteudo">Ir para o conteúdo</a>
    <Header/>
    <main id="conteudo" tabIndex={-1}>
      <Hero/>
      <Marquee items={['Yoga', 'Terapia', 'Meditação', 'Relaxamento', 'Vivências', 'Corumbau']}/>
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
            <p className="eyebrow">SOBRE A ATMANAH · CONDUÇÃO GABY NUNES</p>
            <h2 id="about-title">Um movimento circular de vivências <em>para mulheres.</em></h2>
            <p>A Atmanah Vivências é idealizada e conduzida por Gaby Nunes. Nasceu de encontros matinais no Rio de Janeiro, ganhou forma na Chapada dos Veadeiros e hoje realiza seus encontros em Corumbau, no extremo sul da Bahia.</p>
            <p>Com a condução da Gaby e uma rede de terapeutas convidados, reunimos massoterapia integrada ao Reiki, ThetaHealing, Constelação Familiar, dança circular e terapia com cristais. São práticas de cuidado com o corpo, a mente e as emoções, conduzidas sem dogmas religiosos.</p>
            <a className="text-link" href="#vivencias">Conheça as práticas <span aria-hidden="true">↘</span></a>
          </div>
        </div>
      </section>
      <section className="quem-conduz" id="gaby" aria-labelledby="gaby-title">
        <div className="shell quem-conduz-grid" data-reveal data-stagger>
          <figure className="quem-conduz-photo">
            <img className="object-cover" src={gaby}
              srcSet={gabySmall + " 640w, " + gaby + " 1087w, " + gabyLarge + " 1600w, " + gabyRetina + " 2174w"}
              sizes="(min-width: 701px) 40vw, 90vw"
              width="1087" height="1359" loading="lazy" decoding="async"
              alt="Gaby Nunes sorri em um mirante da Chapada dos Veadeiros, com cachoeiras e mata ao fundo"/>
            <figcaption>Gaby Nunes · Chapada dos Veadeiros</figcaption>
          </figure>
          <div className="quem-conduz-copy" data-reveal data-stagger>
            <p className="eyebrow">QUEM CONDUZ A ATMANAH</p>
            <h2 id="gaby-title">Gaby <em>Nunes.</em></h2>
            <p className="quem-conduz-lead">Nascida no Rio de Janeiro, Gabriela se formou em educação física e saiu para viajar pelo Brasil para se especializar em terapias integrativas, conduzindo vivências e imersões por onde passa.</p>
            <p className="quem-conduz-lead">Com uma visão holística, Gaby cuida do corpo, da mente e da essência em cada atendimento e em cada vivência.</p>
            <p className="quem-conduz-label">Áreas de atuação</p>
            <ul className="quem-conduz-areas">
              <li>Professora de yoga</li>
              <li>Educação física com ênfase no <span className="nowrap">bem-estar</span></li>
              <li>Terapias corporais integrativas</li>
              <li>Massagem com liberação miofascial integrativa</li>
              <li>Retiros e imersões para grupos</li>
              <li>Projetos de <span className="nowrap">bem-estar</span> para grupos</li>
              <li>Psicomotricidade infantil e inclusiva</li>
            </ul>
            <p className="quem-conduz-close"><em>Corpo, mente e essência.</em></p>
          </div>
        </div>
      </section>
      <section className="shell practices" id="vivencias" aria-labelledby="practice-title">
        <h2 id="practice-title" data-reveal>Encontre a sua <em>prática.</em></h2>
        <BentoGrid>
          <article className="yoga-story" id="yoga" data-reveal data-stagger>
            <img className="object-cover" src={media('porta-yoga.webp')} width="1600" height="2133" loading="lazy" decoding="async" alt="Prática de yoga à beira do lago: postura lateral com o braço erguido e um sorriso sereno"/>
            <p className="practice-caption"><span>Corpo em presença</span> · Posturas que despertam força, fluidez e respiração.</p>
            <h3>Yoga</h3><p>Posturas e respiração em uma prática que convida a perceber o corpo em movimento.</p>
          </article>
          <div className="practice-notes">
            {experiences.map(([id, title, description, photo, alt, capTitle, capText]) => <article id={id} key={id} data-reveal data-stagger>
              <img className="practice-thumb object-cover" src={media(photo)} alt={alt} width="1600" height="2133" loading="lazy" decoding="async"/>
              <div><h3>{title}</h3><p>{description}</p><p className="practice-caption"><span>{capTitle}</span> · {capText}</p></div>
            </article>)}
          </div>
        </BentoGrid>
      </section>
      <section className="journeys-showcase" id="memorias" aria-labelledby="past-journeys-title">
        <div className="shell">
          <div className="past-journeys-head" data-reveal data-stagger>
            <p className="eyebrow">MEMÓRIAS DA ATMANAH</p>
            <h2 id="past-journeys-title">Jornadas &amp; vivências <em>anteriores.</em></h2>
            <p>Mulheres praticando, se cuidando e se reconectando em jornadas conduzidas pela Atmanah na natureza.</p>
          </div>
          <PerspectiveGallery items={practiceItems} label="Fotos de vivências anteriores na natureza"/>
        </div>
      </section>
      <JourneyGallery scenes={journeyScenes} gridSizes={journeyGridSizes} whatsappHref={whatsappHref}/>
      <Pause/>
      <RetreatFormats/>
      <BrincarHome/>
      <section className="cenario" id="cenario" aria-labelledby="cenario-title">
        <div className="shell">
          <div className="cenario-grid">
            <div data-reveal data-stagger>
              <p className="eyebrow">ONDE OS ENCONTROS ACONTECEM</p>
              <h2 id="cenario-title">O Cenário <em>· Corumbau, Bahia</em></h2>
              <p>Corumbau, no extremo sul da Bahia, é o cenário natural onde a Atmanah realiza suas práticas e encontros: falésias, rios, mata e praias semidesertas na região da Reserva Extrativista Marinha do Corumbau.</p>
              <p className="cenario-note">Os encontros são recebidos pelo Canto de Jurema, espaço anfitrião em Corumbau. A estadia é opcional e tratada diretamente com eles.</p>
            </div>
<div className="cenario-photos">
              <figure className="cenario-photo cenario-photo-wide" data-reveal>
                <img className="object-cover" src={media('corumbau-falesias.webp')} width="1600" height="900" loading="lazy" decoding="async"
                  alt="Vista aérea das falésias de Corumbau, com coqueiros, recifes e o mar aberto no horizonte"/>
                <figcaption><span>Corumbau, Sul da Bahia</span> · Mata atlântica, silêncio e horizonte aberto onde realizamos nossos encontros.</figcaption>
              </figure>
              <figure className="cenario-photo" data-reveal>
                <img className="object-cover" src={media('corumbau-oca-meditacao.webp')} width="1920" height="1280" loading="lazy" decoding="async"
                  alt="Mulher sentada em meditação dentro da oca, sob fitas coloridas e sobre tapetes listrados"/>
                <figcaption><span>O Canto de Jurema</span> · Cenário anfitrião em Corumbau que acolhe as vivências da Atmanah.</figcaption>
              </figure>
            </div>
          </div>
          <section className="arrival-guide" id="chegar" aria-labelledby="arrival-title">
            <div data-reveal data-stagger>
              <h3 id="arrival-title">Como <em>chegar</em></h3>
              <p>Corumbau fica no extremo sul da Bahia, entre Caraíva e Cumuruxatiba. Combine o trajeto com antecedência.</p>
            </div>
            <dl className="arrival-routes">
              <div data-reveal><dt>Via Caraíva</dt><dd>Siga de buggy até o Rio Corumbau. A travessia leva à Ponta do Corumbau. Combine o trecho final até a pousada com antecedência.</dd></div>
              <div data-reveal><dt>De avião</dt><dd>Os acessos são pelos aeroportos de Porto Seguro (cerca de 220 km) e Teixeira de Freitas (cerca de 140 km). O restante da viagem é de carro ou transfer.</dd></div>
              <div data-reveal><dt>De carro</dt><dd>Siga por Itamaraju em direção a Prado. No povoado de Guarani, entre na estrada de terra para Corumbau.</dd></div>
            </dl>
            {whatsappHref
              ? <a className="text-link" href={whatsappHref} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('whatsapp_click', {local: 'como_chegar'})}>Conversar no WhatsApp <span aria-hidden="true">↗</span></a>
              : <a className="text-link" href="#contato">Consultar orientações de chegada <span aria-hidden="true">↘</span></a>}
          </section>
        </div>
      </section>
      <section className="shell contact editorial-contact" data-reveal id="contato" tabIndex={-1} aria-labelledby="contact-title">
        <div data-reveal data-stagger>
          <h2 id="contact-title">Converse com <em>a Atmanah.</em></h2>
          <p>Agende sua vivência ou atendimento diretamente com a Atmanah.</p>
          <div className="contact-blocks">
            <article className="contact-block contact-block-main" aria-labelledby="contact-vivencias-title">
              <p className="eyebrow">ATMANAH VIVÊNCIAS</p>
              <h3 id="contact-vivencias-title">Vivências &amp; <em>atendimentos</em></h3>
              <p>Yoga, Terapia, Meditação e Relaxamento conduzidos por Gaby Nunes, em atendimentos e nas vivências em Corumbau, BA.</p>
              <ShimmerButton href={whatsappHref ?? linkInBio} onClick={() => trackEvent('consultar_agenda', {local: 'contato', canal: whatsappHref ? 'whatsapp' : 'linktree'})}><Globe/> Consultar agenda de vivências e atendimentos <span aria-hidden="true">↗</span></ShimmerButton>
              <ul className="contact-channels" aria-label="Canais da Atmanah">
                {whatsappHref && <li><a className="text-link" href={whatsappHref} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('whatsapp_click', {local: 'contato'})}>WhatsApp da Atmanah <span aria-hidden="true">↗</span></a></li>}
                <li><a className="text-link" href={instagram}>@atmanah.vivencias <span aria-hidden="true">↗</span></a></li>
                <li><a className="text-link" href={'mailto:' + email}>{email}</a></li>
                <li><a className="text-link" href={linkInBio} aria-label="Canais da Atmanah">Todos os canais <span aria-hidden="true">↗</span></a></li>
              </ul>
            </article>
            <p className="contact-brincar-mini">Quer saber do Atmanah Brincar? <a href="/brincar#lista" onClick={() => trackEvent('brincar_interesse', {local: 'contato'})}>Entre na lista de interesse.</a></p>
            <p className="contact-stay-mini">Hospedagem em Corumbau (opcional): tratada diretamente com o espaço anfitrião, <a href={jurema.site} target="_blank" rel="noopener noreferrer">O Canto de Jurema</a>.</p>
          </div>
        </div>
        <figure className="contact-photo" data-parallax><img className="object-cover" src={cartas} srcSet={cartasCompact + " 850w, " + cartas + " 1200w, " + cartasStudio + " 1800w, " + cartasRetina + " 2400w"} sizes="(max-width: 700px) 90vw, 45vw" width="1200" height="1600" loading="lazy" alt="Mão segurando cartas ilustradas ao ar livre"/></figure>
      </section>
    </main>
    <footer><div className="shell flex items-center justify-between gap-4"><Brand/><a className="text-link" href="#inicio">Voltar ao início ↑</a></div></footer>
    <AmbientSound/>
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);
