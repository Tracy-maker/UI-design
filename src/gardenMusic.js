// Original, quiet piano-like garden music; no remote audio or autoplay.
const CHORDS = [
  [48, 55, 64, 67],
  [45, 52, 60, 64],
  [41, 48, 57, 64],
  [43, 50, 59, 62],
];
const MELODY = [
  76, null, 74, 72, null, 67, 69, null,
  72, null, 76, 74, null, 72, 67, null,
  69, null, 72, 76, null, 74, 72, null,
  71, null, 74, 67, null, 69, 72, null,
];
const HARMONICS = [[1, 1], [2, 0.12], [3, 0.035]];
const BEAT_SECONDS = 0.72;
const LOOKAHEAD_SECONDS = 0.25;
const SCHEDULE_INTERVAL_MS = 100;

export function createGardenMusic() {
  let context;
  let masterGain;
  let timer;
  let nextBeat = 0;
  let beatIndex = 0;
  const voices = new Set();

  function playNote(midiNote, time, duration, volume) {
    if (midiNote === null) return;

    const envelope = context.createGain();
    envelope.gain.setValueAtTime(0.0001, time);
    envelope.gain.exponentialRampToValueAtTime(volume, time + 0.025);
    envelope.gain.exponentialRampToValueAtTime(0.0001, time + duration);
    envelope.connect(masterGain);

    const frequency = 440 * 2 ** ((midiNote - 69) / 12);
    for (const [multiple, level] of HARMONICS) {
      const oscillator = context.createOscillator();
      const harmonicGain = context.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.value = frequency * multiple;
      harmonicGain.gain.value = level;
      oscillator.connect(harmonicGain);
      harmonicGain.connect(envelope);
      voices.add(oscillator);

      oscillator.onended = () => {
        voices.delete(oscillator);
        oscillator.disconnect();
        harmonicGain.disconnect();
        if (multiple === 1) envelope.disconnect();
      };

      oscillator.start(time);
      oscillator.stop(time + duration + 0.04);
    }
  }

  function scheduleBeat() {
    const chord = CHORDS[Math.floor(beatIndex / 8) % CHORDS.length];
    if (beatIndex % 8 === 0) {
      chord.forEach((note, index) => playNote(note, nextBeat + index * 0.12, 4.5, 0.028));
    }
    if (beatIndex % 8 === 4) {
      playNote(chord[1], nextBeat, 2.4, 0.022);
    }
    playNote(MELODY[beatIndex % MELODY.length], nextBeat, 1.9, 0.048);
    beatIndex++;
    nextBeat += BEAT_SECONDS;
  }

  function schedule() {
    if (!context || context.state !== 'running') return;
    if (nextBeat < context.currentTime - LOOKAHEAD_SECONDS) {
      nextBeat = context.currentTime + 0.05;
    }
    while (nextBeat < context.currentTime + LOOKAHEAD_SECONDS) {
      scheduleBeat();
    }
  }

  async function start() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) throw Error('Audio unsupported');

    if (!context) {
      context = new AudioContext();
      masterGain = context.createGain();
      masterGain.gain.value = 0.48;
      masterGain.connect(context.destination);
    }

    await context.resume();
    if (context.state !== 'running') throw Error('Audio blocked');

    nextBeat = context.currentTime + 0.05;
    if (!timer) timer = setInterval(schedule, SCHEDULE_INTERVAL_MS);
    schedule();
  }

  function stop() {
    clearInterval(timer);
    timer = null;
    voices.forEach(oscillator => {
      try {
        oscillator.stop();
      } catch {
        // A voice may already have finished.
      }
    });
    voices.clear();
    if (context?.state === 'running') context.suspend().catch(() => {});
  }

  function dispose() {
    stop();
    if (context && context.state !== 'closed') context.close().catch(() => {});
  }

  return { start, stop, dispose };
}
