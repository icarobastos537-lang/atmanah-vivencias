import React, {useLayoutEffect, useRef, useState} from 'react';

export function JourneyGallery({scenes, gridSizes, whatsappHref}) {
  const [index, setIndex] = useState(null);
  const dialog = useRef(null);
  const trigger = useRef(null);
  const touch = useRef(null);
  const scene = scenes[index];
  const isOpen = index !== null;

  useLayoutEffect(() => {
    if (isOpen) dialog.current.showModal();
  }, [isOpen]);

  function move(step) {
    setIndex(current => current === null ? null : (current + step + scenes.length) % scenes.length);
  }

  function onKeyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  return <section className="journey" id="jornada" aria-labelledby="journey-title">
    <div className="shell">
      <div className="journey-heading" data-reveal data-stagger>
        <p className="eyebrow">ATMANAH EM IMAGENS</p>
        <h2 id="journey-title">Jornada das <em>Vivências.</em></h2>
      </div>
      <div className="journey-grid">
        {scenes.map((item, position) => <button className="journey-card" type="button" data-reveal
          key={item.title} aria-haspopup="dialog" aria-label={'Explorar cena: ' + item.title}
          onClick={event => { trigger.current = event.currentTarget; setIndex(position); }}>
          <span className="journey-card-photo" data-parallax>
            <img src={item.src} srcSet={item.srcSet} sizes={gridSizes}
              alt="" width={item.width} height={item.height} loading="lazy" decoding="async"/>
            <span className="journey-badge" aria-hidden="true">Explorar cena ↗</span>
          </span>
          <span className="journey-card-copy"><strong>{item.title}</strong></span>
          <span className="journey-caption">{item.caption}</span>
        </button>)}
      </div>
      <a className="button" href="#contato">Consultar datas e reservas <span aria-hidden="true">→</span></a>
    </div>
    <dialog ref={dialog} className="journey-dialog" aria-labelledby="journey-photo-title"
      onKeyDown={onKeyDown} onClose={() => {
        touch.current = null;
        setIndex(null);
        trigger.current?.focus({preventScroll: true});
      }}>
      {scene && <>
        <header>
          <span aria-live="polite">{index + 1} de {scenes.length}</span>
          <button type="button" autoFocus className="journey-control" aria-label="Fechar galeria"
            onClick={() => dialog.current.close()}>×</button>
        </header>
        <figure className="journey-stage"
          onPointerDown={event => {
            if (event.pointerType !== 'touch' || !event.isPrimary) return;
            touch.current = {x: event.clientX, y: event.clientY};
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerCancel={() => { touch.current = null; }}
          onPointerUp={event => {
            if (!touch.current || event.pointerType !== 'touch' || !event.isPrimary) return;
            const dx = event.clientX - touch.current.x;
            const dy = event.clientY - touch.current.y;
            touch.current = null;
            if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
          }}>
          <img key={scene.title} src={scene.fullSrc}
            alt={scene.alt} width={scene.width} height={scene.height} decoding="async" draggable="false"/>
        </figure>
        <div className="journey-dialog-footer">
          <button type="button" className="journey-control" aria-label="Foto anterior" onClick={() => move(-1)}>←</button>
          <div className="journey-dialog-description">
            <div aria-live="polite" aria-atomic="true">
              <h3 id="journey-photo-title">{scene.title}</h3>
              <p>{scene.description}</p>
            </div>
            {whatsappHref
              ? <a className="journey-date-link" href={whatsappHref} target="_blank" rel="noopener noreferrer">
                Consultar datas no WhatsApp <span aria-hidden="true">↗</span>
              </a>
              : <a className="journey-date-link" href="#contato" onClick={() => {
                trigger.current = null;
                dialog.current.close();
              }}>
                Consultar datas <span aria-hidden="true">↗</span>
              </a>}
          </div>
          <button type="button" className="journey-control" aria-label="Próxima foto" onClick={() => move(1)}>→</button>
        </div>
      </>}
    </dialog>
  </section>;
}
