const FADE_SECONDS = 1.5;
const VOLUME = .25;

function addSoundscape(context, output) {
  const chord = context.createGain();
  const breath = context.createOscillator();
  const breathDepth = context.createGain();
  chord.gain.value = .76;
  breath.frequency.value = .086;
  breathDepth.gain.value = .15;
  breath.connect(breathDepth).connect(chord.gain);
  chord.connect(output);
  breath.start();

  // Open fifths and quiet, slightly inharmonic overtones evoke a resonating bowl.
  for (const [frequency, level, detune] of [
    [110, .23, 0], [164.81, .13, -2], [220, .085, 2],
    [261.63, .045, 0], [302.5, .029, -3], [441.3, .018, 3], [658.1, .009, -2],
  ]) {
    const tone = context.createOscillator();
    const gain = context.createGain();
    tone.frequency.value = frequency;
    tone.detune.value = detune;
    gain.gain.value = level;
    tone.connect(gain).connect(chord);
    tone.start();
  }

  const buffer = context.createBuffer(1, context.sampleRate * 5, context.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;

  const breeze = context.createBufferSource();
  const highPass = context.createBiquadFilter();
  const lowPass = context.createBiquadFilter();
  const breezeLevel = context.createGain();
  const gust = context.createOscillator();
  const gustDepth = context.createGain();
  breeze.buffer = buffer;
  breeze.loop = true;
  highPass.type = 'highpass';
  highPass.frequency.value = 260;
  lowPass.type = 'lowpass';
  lowPass.frequency.value = 1050;
  highPass.Q.value = lowPass.Q.value = .55;
  breezeLevel.gain.value = .085;
  gust.frequency.value = .127;
  gustDepth.gain.value = .024;
  gust.connect(gustDepth).connect(breezeLevel.gain);
  breeze.connect(highPass).connect(lowPass).connect(breezeLevel).connect(output);
  gust.start();
  breeze.start();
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
