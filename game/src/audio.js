let context;
export function sound(kind, enabled = true) {
  if (!enabled) return;
  try {
    context ??= new (window.AudioContext || window.webkitAudioContext)();
    void context.resume();
    const notes = kind === 'win' ? [523,659,784,1047] : kind === 'hit' ? [660,990] : kind === 'hint' ? [440,587] : [180];
    notes.forEach((frequency,i) => {
      const osc = context.createOscillator(), gain = context.createGain();
      const t = context.currentTime + i * .085;
      osc.type = 'sine'; osc.frequency.value = frequency;
      gain.gain.setValueAtTime(0,t);
      gain.gain.linearRampToValueAtTime(.085,t+.012);
      gain.gain.exponentialRampToValueAtTime(.001,t+.22);
      osc.connect(gain).connect(context.destination);
      osc.start(t); osc.stop(t+.24);
    });
  } catch { /* The game remains playable when audio is unavailable. */ }
}
