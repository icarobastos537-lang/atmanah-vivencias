import React, {useCallback, useEffect, useRef, useState} from 'react';

// Faixa de cartões em perspectiva, inspirada no "perspective-gallery" (21st.dev / Caliper UI),
// reescrita no ritmo da Atmanah: transições lentas, sem giros bruscos, navegação por
// clique, setas, botões e deslizar no celular. Respeita prefers-reduced-motion via CSS.
export function PerspectiveGallery({items, label, tone = 'ivory'}) {
  const [active, setActive] = useState(0);
  const touch = useRef(null);
  const count = items.length;

  const go = useCallback(step => setActive(current => Math.min(count - 1, Math.max(0, current + step))), [count]);

  useEffect(() => setActive(index => Math.min(index, count - 1)), [count]);

  function onKeyDown(event) {
    if (event.key === 'ArrowRight') { event.preventDefault(); go(1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); go(-1); }
    if (event.key === 'Home') { event.preventDefault(); setActive(0); }
    if (event.key === 'End') { event.preventDefault(); setActive(count - 1); }
  }

  function onTouchStart(event) { touch.current = event.touches[0].clientX; }
  function onTouchEnd(event) {
    if (touch.current === null) return;
    const delta = event.changedTouches[0].clientX - touch.current;
    touch.current = null;
    if (Math.abs(delta) > 40) go(delta < 0 ? 1 : -1);
  }

  const current = items[active];

  return <div className={'pgallery pgallery-' + tone} role="region" aria-roledescription="galeria" aria-label={label}>
    <div className="pgallery-stage" tabIndex={0} onKeyDown={onKeyDown} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}
      aria-label={label + ': use as setas do teclado para navegar'}>
      {items.map((item, index) => {
        const offset = index - active;
        const distance = Math.abs(offset);
        return <button key={item.src} type="button" className="pgallery-card"
          aria-label={'Foto ' + (index + 1) + ' de ' + count + ': ' + item.title}
          aria-current={offset === 0 ? 'true' : undefined}
          tabIndex={-1}
          data-hidden={distance > 3 || undefined}
          style={{
            '--offset': offset,
            '--distance': distance,
            zIndex: 100 - distance,
          }}
          onClick={() => setActive(index)}>
          <img src={item.src} alt={item.alt} loading={distance <= 2 ? 'eager' : 'lazy'} decoding="async" draggable="false"/>
        </button>;
      })}
    </div>
    <div className="pgallery-footer">
      <button type="button" className="pgallery-nav" onClick={() => go(-1)} disabled={active === 0} aria-label="Foto anterior">←</button>
      <div className="pgallery-caption" aria-live="polite">
        <p className="pgallery-count">{String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</p>
        <p className="pgallery-title">{current.title}</p>
        {current.caption && <p className="pgallery-text">{current.caption}</p>}
      </div>
      <button type="button" className="pgallery-nav" onClick={() => go(1)} disabled={active === count - 1} aria-label="Próxima foto">→</button>
    </div>
  </div>;
}
