import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-500-italic.css';
import '@fontsource-variable/instrument-sans';
import './atmanah.css';
import './brincar.css';
import {trackEvent} from './components/track.js';

// Página dedicada do Atmanah Brincar (www.atmanahvivencias.com/brincar).
// Sem datas, valores ou faixa etária definidos: a chamada é a lista de interesse.
const site = 'https://www.atmanahvivencias.com/';
const instagram = 'https://www.instagram.com/atmanah.vivencias/';
const email = 'atmanahorg@gmail.com';
const jurema = 'https://www.cantodejurema.com.br/';
const whatsappUrl = import.meta.env.VITE_WHATSAPP_URL?.trim();
const whatsappHref = /^https:\/\/(?:wa\.me|api\.whatsapp\.com)\//i.test(whatsappUrl ?? '') ? whatsappUrl : null;

const nav = [
  ['/#inicio', 'Início'], ['/#sobre', 'Sobre'], ['/#vivencias', 'Práticas'],
  ['/#jornada', 'Jornada'], ['/#formatos', 'Formatos'], ['/brincar', 'Brincar'], ['/#contato', 'Contato'],
];

const moments = [
  ['Movimento lúdico', 'O corpo volta a brincar: caminhar, rolar, equilibrar e dançar, em dupla e em roda.'],
  ['Respiração brincante', 'Jogos de respiração para acalmar e perceber o corpo, no tempo da criança.'],
  ['Jogos de presença', 'Brincadeiras de atenção, escuta e cuidado entre mãe e filho, perto da natureza.'],
  ['Descanso compartilhado', 'Um momento de pausa juntos, para o corpo assentar depois de brincar.'],
];

const formats = [
  ['Vivência de um dia', 'Manhã ou tarde de práticas lúdicas e corporais para mães e filhos: movimento, respiração brincante, jogos de presença e um momento de descanso juntos.', '#d98c6f', false],
  ['Retiro mães & filhos', 'Alguns dias de encontros em Corumbau alternando atividades em dupla (mãe e criança) com momentos de cuidado só para a mãe, enquanto as crianças brincam com acompanhamento.', '#dda74a', false],
  ['Colônia de férias', 'Proposta futura de colônia de férias em Corumbau, com brincadeiras na natureza e práticas corporais adaptadas às crianças.', '#9db08a', true],
];

const questions = [
  ['Já existem datas e valores?', 'Ainda não. Estamos montando as primeiras datas. Quem entra na lista de interesse recebe as novidades primeiro.'],
  ['Para qual idade é?', 'A faixa etária de cada formato ainda está em definição. Conte na lista de interesse a idade da sua criança: isso nos ajuda a planejar os encontros.'],
  ['Preciso ter experiência com yoga ou meditação?', 'Não. As práticas são guiadas por Gaby Nunes e respeitam a idade e o ritmo de cada criança e de cada mãe, sem cobrança de desempenho e sem dogmas.'],
  ['A hospedagem está incluída?', 'Não. Como nas demais vivências, a estadia em Corumbau é opcional e tratada diretamente com o espaço anfitrião, O Canto de Jurema. Nenhum formato inclui hospedagem.'],
];

function Header() {
  return <header className="hero-header">
    <div className="shell flex items-center justify-between">
      <a className="brand" href="/"><img src="/logo-atmanah.svg" alt="" width="54" height="54"/><span>ATMANAH<small>VIVÊNCIAS</small></span></a>
      <nav aria-label="Principal">
        {nav.map(([href, label]) => <a href={href} key={href} aria-current={href === '/brincar' ? 'page' : undefined}>{label}</a>)}
      </nav>
    </div>
  </header>;
}

function InterestForm() {
  const [status, setStatus] = useState('');
  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = [
      'Olá, Atmanah! Quero entrar na lista de interesse do Atmanah Brincar.',
      '',
      'Nome: ' + (data.get('nome') || ''),
      'Cidade: ' + (data.get('cidade') || ''),
      'Idade da(s) criança(s): ' + (data.get('idades') || ''),
      'Formato de interesse: ' + (data.get('formato') || ''),
      'Mensagem: ' + (data.get('mensagem') || ''),
    ];
    const href = 'mailto:' + email + '?subject=' + encodeURIComponent('Lista de interesse · Atmanah Brincar') + '&body=' + encodeURIComponent(lines.join('\n'));
    trackEvent('brincar_lista_interesse_envio', {formato: String(data.get('formato') || ''), tem_cidade: Boolean(data.get('cidade'))});
    window.location.href = href;
    setStatus('Abrimos o seu aplicativo de e-mail com a mensagem pronta. É só enviar.');
  }
  return <form className="brincar-form" onSubmit={submit} aria-describedby="brincar-form-help">
    <div className="brincar-form-row">
      <label>Seu nome<input name="nome" autoComplete="name" required/></label>
      <label>Cidade<input name="cidade" autoComplete="address-level2"/></label>
    </div>
    <div className="brincar-form-row">
      <label>Idade da(s) criança(s)<input name="idades" placeholder="ex.: 4 e 7 anos"/></label>
      <label>Formato de interesse
        <select name="formato" defaultValue="Ainda não sei">
          <option>Vivência de um dia</option>
          <option>Retiro mães &amp; filhos</option>
          <option>Colônia de férias</option>
          <option>Ainda não sei</option>
        </select>
      </label>
    </div>
    <label>Mensagem (opcional)<textarea name="mensagem"/></label>
    <button className="hero-primary-like" type="submit">Entrar na lista de interesse <span aria-hidden="true">↗</span></button>
    <p className="brincar-form-help" id="brincar-form-help">O envio abre o seu e-mail com a mensagem pronta para <a href={'mailto:' + email}>{email}</a>. Você também pode falar com a gente pelo <a href={instagram} target="_blank" rel="noopener noreferrer">Instagram</a>.</p>
    <p className="brincar-form-status" role="status">{status}</p>
  </form>;
}

function Page() {
  return <>
    <a className="skip" href="#conteudo">Ir para o conteúdo</a>
    <Header/>
    <main id="conteudo" tabIndex={-1}>
      <section className="shell brincar-hero" aria-labelledby="brincar-page-title">
        <img className="brincar-hero-logo" src="/brincar/logo-atmanah-brincar.svg" width="600" height="610"
          alt="Logo Atmanah Brincar: a logo da Atmanah sob um arco-íris, com a frase vivências para mães e filhos"/>
        <p className="eyebrow">ATMANAH BRINCAR · MÃES E FILHOS</p>
        <h1 id="brincar-page-title">Brincar também <em>é cuidar.</em></h1>
        <p>Vivências para mães e filhos: brincar, mover o corpo e descansar juntos, no ritmo da natureza. Práticas corporais e lúdicas conduzidas por Gaby Nunes para mães solo e suas crianças, em Corumbau, Bahia.</p>
        <div className="brincar-hero-actions">
          <a className="button" href="#lista" onClick={() => trackEvent('brincar_interesse', {local: 'brincar_topo'})}>Entrar na lista de interesse <span aria-hidden="true">↘</span></a>
          <a className="text-link" href="#formatos-brincar">Ver os formatos</a>
        </div>
        <div className="brincar-rainbow-line" aria-hidden="true"/>
      </section>

      <section className="brincar-about" aria-labelledby="brincar-about-title">
        <div className="shell brincar-about-grid">
          <div className="brincar-about-copy">
            <p className="eyebrow">A PROPOSTA · CONDUÇÃO GABY NUNES</p>
            <h2 id="brincar-about-title">Para mães solo e <em>suas crianças.</em></h2>
            <p>O Atmanah Brincar nasce do mesmo cuidado que guia as nossas vivências, agora aberto para mães e filhos. São encontros em que o corpo volta a brincar: movimento, respiração, jogos de presença e momentos de descanso compartilhado, pensados para que a mãe também seja cuidada enquanto vive esse tempo junto com a criança.</p>
            <p>Conduzidas por Gaby Nunes, as práticas respeitam a idade e o ritmo de cada criança e de cada mãe, sem cobrança de desempenho e sem dogmas.</p>
          </div>
          <div>
            <p className="eyebrow">O QUE ACONTECE NOS ENCONTROS</p>
            <ul className="brincar-moments">
              {moments.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
              <li><h3>Um tempo <em>só seu</em></h3><p>Momentos de cuidado para a mãe enquanto as crianças brincam com acompanhamento.</p></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="shell brincar-formats" id="formatos-brincar" aria-labelledby="brincar-formats-title">
        <p className="eyebrow">VIVÊNCIAS EM CORUMBAU, BAHIA</p>
        <h2 id="brincar-formats-title">Três <em>formatos.</em></h2>
        <ul className="brincar-format-list">
          {formats.map(([title, text, color, soon]) => <li key={title} style={{'--c': color}}>
            <h3>{title}{soon && <span className="brincar-soon">EM BREVE</span>}</h3>
            <p>{text}</p>
          </li>)}
        </ul>
        <p className="brincar-note">Hospedagem: como nas demais vivências, a estadia em Corumbau é opcional e tratada diretamente com o espaço anfitrião, <a className="underline underline-offset-4" href={jurema} target="_blank" rel="noopener noreferrer">O Canto de Jurema</a>. Nenhum formato inclui hospedagem.</p>
      </section>

      <section className="shell brincar-faq" aria-labelledby="brincar-faq-title">
        <div className="retreat-faq">
          <h2 id="brincar-faq-title">Perguntas <em>essenciais.</em></h2>
          <div>
            {questions.map(([q, a]) => <details name="brincar-faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </div>
      </section>

      <section className="brincar-interest" id="lista" tabIndex={-1} aria-labelledby="brincar-interest-title">
        <div className="shell brincar-interest-grid">
          <div className="brincar-interest-copy">
            <img className="brincar-interest-logo" src="/brincar/logo-atmanah-brincar-invertida.svg" width="600" height="610" loading="lazy" alt=""/>
            <p className="eyebrow">LISTA DE INTERESSE</p>
            <h2 id="brincar-interest-title">Entre na <em>lista de interesse.</em></h2>
            <p>Estamos montando as primeiras datas do Atmanah Brincar. Deixe seu contato e conte um pouco sobre vocês: avisamos assim que as vivências estiverem abertas.</p>
            <div className="brincar-interest-channels">
              {whatsappHref && <a href={whatsappHref} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('whatsapp_click', {local: 'brincar'})}>WhatsApp da Atmanah ↗</a>}
              <a href={instagram} target="_blank" rel="noopener noreferrer">@atmanah.vivencias ↗</a>
              <a href={site}>www.atmanahvivencias.com</a>
            </div>
          </div>
          <InterestForm/>
        </div>
      </section>
    </main>
    <footer><div className="shell flex items-center justify-between gap-4">
      <a className="brand" href="/"><img src="/logo-atmanah.svg" alt="" width="54" height="54"/><span>ATMANAH<small>VIVÊNCIAS</small></span></a>
      <a className="text-link" href="/">Voltar ao site ↑</a>
    </div></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<Page/>);
