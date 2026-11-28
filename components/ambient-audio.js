const FADE_SECONDS = 1.5;
const VOLUME = .25;

function addSoundscape(context, output) {
  const lowPass = context.createBiquadFilter();
  lowPass.type = 'lowpass';
  lowPass.frequency.value = 400;
  lowPass.Q.value = 0;
  lowPass.connect(output);

  for (const [frequency, level] of [[174, .085], [216, .052], [324, .029]]) {
    const tone = context.createOscillator();
    const gain = context.createGain();
    tone.type = 'sine';
    tone.frequency.value = frequency;
    gain.gain.value = level;
    tone.connect(gain).connect(lowPass);
    tone.start();
  }
}

export function createAmbientAudio() {
  let context;
  let output;
  let player;
  let generated = false;
  let playing = false;
  let revision = 0;
  let stopTimer = 0;
  let volumeFrame = 0;
  let envelope = {start: 0, from: 0, to: 0};

  function fade(to) {
    if (output) {
      const now = context.currentTime;
      const progress = Math.min(1, (now - envelope.start) / FADE_SECONDS);
      const from = envelope.from + (envelope.to - envelope.from) * progress;
      output.gain.cancelScheduledValues(now);
      output.gain.setValueAtTime(from, now);
      output.gain.linearRampToValueAtTime(to, now + FADE_SECONDS);
      envelope = {start: now, from, to};
      return;
    }

    // Keep MP3 playback available in browsers that lack Web Audio.
    if (!player) return;
    cancelAnimationFrame(volumeFrame);
    const start = performance.now();
    const from = player.volume;
    function step(now) {
      const progress = Math.min(1, (now - start) / (FADE_SECONDS * 1000));
      player.volume = from + (to - from) * progress;
      if (progress < 1) volumeFrame = requestAnimationFrame(step);
    }
    volumeFrame = requestAnimationFrame(step);
  }

  function idle() {
    playing = false;
    player?.pause();
    if (context && context.state !== 'closed') void context.suspend().catch(() => {});
  }

  return {
    async start() {
      const request = ++revision;
      clearTimeout(stopTimer);
      const Context = window.AudioContext ?? window.webkitAudioContext;
      if (!context && Context) {
        context = new Context();
        output = context.createGain();
        output.gain.value = 0;
        output.connect(context.destination);
      }
      const ready = context?.resume() ?? Promise.resolve();

      if (!generated) {
        try {
          if (!player) {
            player = new Audio();
            player.loop = true;
            player.preload = 'none';
            player.volume = output ? 1 : 0;
            if (output) context.createMediaElementSource(player).connect(output);
            player.src = import.meta.env.BASE_URL + 'audio/ambiente.mp3';
          }
          await Promise.all([ready, player.play()]);
        } catch (error) {
          if (request !== revision) return false;
          await ready;
          if (request !== revision) return false;
          if (!output) throw error;
          player.pause();
          addSoundscape(context, output);
          generated = true;
        }
      } else {
        await ready;
      }

      if (request !== revision) return false;
      playing = true;
      fade(VOLUME);
      return true;
    },
    stop() {
      revision++;
      clearTimeout(stopTimer);
      if (!playing) {
        idle();
        return;
      }
      fade(0);
      stopTimer = setTimeout(idle, FADE_SECONDS * 1000 + 30);
    },
    dispose() {
      revision++;
      clearTimeout(stopTimer);
      cancelAnimationFrame(volumeFrame);
      player?.pause();
      if (context && context.state !== 'closed') void context.close().catch(() => {});
    },
  };
}
