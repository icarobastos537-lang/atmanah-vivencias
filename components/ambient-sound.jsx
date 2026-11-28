import React, {useEffect, useRef, useState} from 'react';
import {createAmbientAudio} from './ambient-audio.js';

export function AmbientSound() {
  const audio = useRef(null);
  const wanted = useRef(false);
  const attempt = useRef(0);
  const [state, setState] = useState('off');

  useEffect(() => () => {
    wanted.current = false;
    audio.current?.dispose();
    audio.current = null;
  }, []);

  async function toggle() {
    const request = ++attempt.current;
    if (wanted.current) {
      wanted.current = false;
      audio.current?.stop();
      setState('off');
      return;
    }

    wanted.current = true;
    setState('loading');
    const engine = audio.current ??= createAmbientAudio();
    try {
      if (await engine.start()) setState('on');
    } catch {
      if (request !== attempt.current || !wanted.current || audio.current !== engine) return;
      wanted.current = false;
      engine.stop();
      setState('error');
    }
  }

  const enabled = state === 'on' || state === 'loading';
  return <div className="ambient-sound">
    {state === 'error' && <p className="ambient-message" role="status">Som indisponível. Toque para tentar novamente.</p>}
    <button type="button" className="ambient-toggle" aria-pressed={enabled} data-playing={state === 'on'}
      onClick={toggle}>
      <span className="ambient-wave" aria-hidden="true"><i/><i/><i/></span>
      <span>Som ambiente</span>
    </button>
  </div>;
}
