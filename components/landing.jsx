import React, {useState} from 'react';
import {motion, useReducedMotion} from 'motion/react';

export function BackgroundBeams() {
  return <div className="hero-atmosphere" aria-hidden="true">
    <div className="background-beams absolute inset-0" />
  </div>;
}

export function ShimmerButton({href, children, ...props}) {
  const reduced = useReducedMotion();
  const Component = href ? motion.a : motion.button;

  return <Component
    {...props}
    {...(href ? {href} : {type: 'button'})}
    className="button shimmer-button relative isolate"
    whileTap={reduced ? undefined : {scale: .97}}
    transition={{duration: .16}}
  >{children}</Component>;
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

export function TextReveal({id, children}) {
  const reduced = useReducedMotion();

  return <motion.h2
    id={id}
    initial={false}
    whileInView={reduced ? undefined : {y: [10, 0]}}
    viewport={{once: true, amount: .4}}
    transition={{duration: .65, ease: 'easeOut'}}
  >{children}</motion.h2>;
}
