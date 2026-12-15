// Original eight-bar miniature, played locally with two synthesized timbres.
const chords = [
  [50, 57, 62, 66],
  [47, 54, 59, 62],
  [43, 50, 59, 62],
  [45, 52, 57, 64],
  [42, 49, 57, 61],
  [47, 54, 59, 62],
  [43, 50, 57, 59],
  [45, 52, 59, 61],
];
const tune = [
  [74, 78, 81, 0],
  [78, 76, 74, 71],
  [69, 71, 74, 0],
  [76, 0, 73, 69],
  [69, 73, 76, 78],
  [81, 78, 0, 74],
  [71, 74, 76, 71],
  [69, 73, 74, 0],
];
export function soundtrack(pref) {
  pref.music ??= 1;
  pref.nature ??= 1;
  let ctx,
    music,
    nature,
    rain,
    water,
    beat = 0,
    next = 0,
    bird = 0,
    wet = false,
    night = false,
    near = 0;
  function gain(out, v) {
    const g = ctx.createGain();
    g.gain.value = v;
    g.connect(out);
    return g;
  }
  function stream(freq, q) {
    const src = ctx.createBufferSource(),
      filter = ctx.createBiquadFilter();
    src.buffer = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
    const data = src.buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    src.loop = true;
    filter.type = "bandpass";
    filter.frequency.value = freq;
    filter.Q.value = q;
    src.connect(filter);
    const output = gain(nature, 0);
    filter.connect(output);
    src.start();
    return output;
  }
  function voice(hz, at, len, amp, bus, end, attack = 0.012) {
    const osc = ctx.createOscillator(),
      env = gain(bus, 0);
    osc.frequency.value = hz;
    if (end) osc.frequency.exponentialRampToValueAtTime(end, at + len * 0.77);
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(amp, at + attack);
    env.gain.exponentialRampToValueAtTime(0.00001, at + len);
    osc.connect(env);
    osc.start(at);
    osc.stop(at + len + 0.01);
  }
  function note(key, at, piano) {
    const f = 440 * 2 ** ((key - 69) / 12);
    const parts = piano
      ? [0.102, 0.029, 0.009]
      : [0.066, 0.033, 0.018, 0.008, 0.004];
    parts.forEach((a, i) =>
      voice(
        f * (1 + i) * (1 + 0.00024 * i * i),
        at,
        (piano ? 3.6 : 2.45) / (1 + i * 0.81),
        a,
        music,
        null,
        piano ? 0.026 : 0.006,
      ),
    );
  }
  function schedule() {
    if (ctx.state !== "running" || document.hidden) return;
    const t = ctx.currentTime;
    if (next < t) next = t + 0.045;
    while (next < t + 0.38) {
      const bar = Math.floor(beat / 8) % 8,
        k = beat % 8;
      if (pref.music) {
        if (k !== 7) note(chords[bar][[0, 1, 2, 3, 1, 2, 3][k]], next, false);
        if (k % 2 === 0 && tune[bar][k / 2])
          note(tune[bar][k / 2], next + 0.043, true);
      }
      beat++;
      next += night ? 0.513 : 0.426;
    }
    if (pref.nature && near > 0.45 && Math.random() < 0.49) {
      const pitch = 530 + Math.random() * 460;
      voice(pitch, t + 0.012, 0.104, 0.016 * near, nature, pitch * 1.47, 0.005);
    }
    if (pref.nature && t > bird && !wet && !night) {
      const base = 1750 + Math.random() * 440;
      for (let i = 0; i < 3; i++)
        voice(
          base + i * 230,
          t + 0.03 + i * 0.161,
          0.143,
          0.012,
          nature,
          base * (i === 2 ? 0.85 : 1.63),
        );
      bird = t + 5 + Math.random() * 8;
    }
  }
  function update() {
    if (!ctx) return;
    for (const [g, value] of [
      [music, pref.music * 0.68],
      [nature, pref.nature * 0.79],
      [rain, wet ? 0.25 : 0],
      [water, 0.029 + 0.145 * near],
    ]) {
      g.gain.setTargetAtTime(value, ctx.currentTime, 0.16);
    }
  }
  function start() {
    if (!pref.music && !pref.nature) {
      ctx?.suspend();
      return;
    }
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    if (!ctx) {
      ctx = new Audio();
      music = gain(ctx.destination, 0);
      nature = gain(ctx.destination, 0);
      rain = stream(2700, 0.67);
      water = stream(860, 1.43);
      update();
      setInterval(schedule, 130);
    }
    if (ctx.state !== "running") ctx.resume().catch(() => {});
  }
  for (const event of ["pointerup", "keydown", "change"])
    document.addEventListener(event, start);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) ctx?.suspend();
    else if (ctx) start();
  });
  return (clock, proximity) => {
    wet = clock.weather === 1;
    night = clock.night;
    near = proximity;
    update();
  };
}
