import React, {useState} from 'react';
export function ShimmerButton({href, children, ...props}) {
  const Component = href ? 'a' : 'button';
  return <Component {...props} {...(href ? {href} : {type: 'button'})}
    className="button shimmer-button relative isolate">{children}</Component>;
}

export function BentoGrid({children}) {
  return <div className="practice-stories grid min-w-0">{children}</div>;
}

export function Marquee({items}) {
  const [paused, setPaused] = useState(false);

  return <div className="marquee relative overflow-hidden">
    <ul className="sr-only">{items.map(item => <li key={item}>{item}</li>)}</ul>
    <div className="marquee-track flex w-max" data-paused={paused} aria-hidden="true">
      {[0, 1].map(copy => <div className="marquee-row flex shrink-0" key={copy}>
        {items.map(item => <span key={item}>{item}</span>)}
      </div>)}
    </div>
    <button
      className="marquee-toggle absolute inset-y-0 right-0 px-3 motion-reduce:hidden"
      type="button"
      aria-label={paused ? 'Retomar faixa de vivências' : 'Pausar faixa de vivências'}
      onClick={() => setPaused(!paused)}
    ><span aria-hidden="true">{paused ? '▶' : 'Ⅱ'}</span></button>
  </div>;
}

export function Globe() {
  return <span className="globe relative inline-block shrink-0 rounded-full" aria-hidden="true">
    <span className="globe-meridian absolute rounded-full" />
    <span className="globe-latitude absolute rounded-full" />
  </span>;
}
