import { spawn } from "node:child_process";
import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { bin } from "../config.ts";
import { tail } from "../exec.ts";

/**
 * Sound design for an export: short effects on every transition and graphic entrance (synthesised
 * here, so there is nothing to license), a music bed (generated, or the person's own file) that ducks
 * under the voice, and the voice on top.
 */

const SR = 48000;

export type SfxKind = "whoosh" | "swish" | "impact" | "pop" | "click" | "tick" | "riser";
export type SfxCue = { t: number; kind: SfxKind; gain?: number };
export type MusicPreset = "pulse" | "ambient" | "retro";
export const MUSIC_PRESETS: Record<MusicPreset, string> = {
  pulse: "minimal electronic, 112 bpm: four-on-the-floor kick, off-beat hats, pulsing bass, soft pad (Eclipse, Layercut, Spiral)",
  ambient: "warm pad chords and a slow bass, no drums (Aurora, Wine, Explainer)",
  retro: "96 bpm boom-bap with electric-piano chords (Retro)",
};

// Deterministic noise, so an export sounds the same every time.
function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return ((s >>> 0) / 4294967296) * 2 - 1;
  };
}

/** Two-pole band-pass (RBJ) with a centre that can move per sample. */
function bandpass(x: Float32Array, centre: (i: number) => number, q: number) {
  const y = new Float32Array(x.length);
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  for (let i = 0; i < x.length; i++) {
    const w = (2 * Math.PI * centre(i)) / SR;
    const al = Math.sin(w) / (2 * q);
    const a0 = 1 + al;
    const b0 = al / a0, b2 = -al / a0, a1 = (-2 * Math.cos(w)) / a0, a2 = (1 - al) / a0;
    const v = b0 * x[i] + b2 * x2 - a1 * y1 - a2 * y2;
    x2 = x1; x1 = x[i]; y2 = y1; y1 = v;
    y[i] = v;
  }
  return y;
}

function noise(n: number, seed: number) {
  const r = rng(seed);
  const a = new Float32Array(n);
  for (let i = 0; i < n; i++) a[i] = r();
  return a;
}

function normalise(a: Float32Array, peak: number) {
  let m = 0;
  for (const v of a) m = Math.max(m, Math.abs(v));
  if (m > 0) for (let i = 0; i < a.length; i++) a[i] *= peak / m;
  return a;
}

/** One effect, as samples. */
function synth(kind: SfxKind, seed: number): Float32Array {
  if (kind === "whoosh" || kind === "swish" || kind === "riser") {
    // Band-passed noise whose centre sweeps up then down; a swish is short and bright.
    const dur = kind === "whoosh" ? 0.38 : kind === "swish" ? 0.14 : 0.9;
    const n = Math.round(dur * SR);
    const lo = kind === "swish" ? 1200 : 350;
    const hi = kind === "swish" ? 4200 : kind === "riser" ? 5200 : 2800;
    const peakAt = kind === "riser" ? 0.92 : 0.55;
    const y = bandpass(noise(n, seed), (i) => {
      const u = i / n;
      const p = u < peakAt ? u / peakAt : 1 - (u - peakAt) / (1 - peakAt);
      return lo + (hi - lo) * p * p;
    }, 1.1);
    for (let i = 0; i < n; i++) {
      const u = i / n;
      const env = u < peakAt ? Math.pow(u / peakAt, 1.6) : Math.pow(1 - (u - peakAt) / (1 - peakAt), 2.2);
      y[i] *= env;
    }
    return normalise(y, 1);
  }
  if (kind === "impact") {
    // A pitch-dropping sine thump plus a click of noise.
    const n = Math.round(0.55 * SR);
    const y = new Float32Array(n);
    const r = rng(seed);
    let ph = 0;
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      const f = 45 + 95 * Math.exp(-t * 22);
      ph += (2 * Math.PI * f) / SR;
      y[i] = Math.sin(ph) * Math.exp(-t * 6.5) + r() * 0.5 * Math.exp(-t * 60);
    }
    return normalise(y, 1);
  }
  if (kind === "pop") {
    const n = Math.round(0.09 * SR);
    const y = new Float32Array(n);
    let ph = 0;
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      const f = 700 + 900 * Math.min(1, t / 0.03);
      ph += (2 * Math.PI * f) / SR;
      y[i] = Math.sin(ph) * Math.exp(-t * 45) * Math.min(1, t / 0.002);
    }
    return normalise(y, 1);
  }
  // click / tick: a few milliseconds of filtered noise.
  const dur = kind === "click" ? 0.035 : 0.02;
  const n = Math.round(dur * SR);
  const y = bandpass(noise(n, seed), () => (kind === "click" ? 2600 : 5200), 2);
  for (let i = 0; i < n; i++) y[i] *= Math.exp((-i / SR) * (kind === "click" ? 140 : 260));
  return normalise(y, 1);
}

const KIND_GAIN: Record<SfxKind, number> = { whoosh: 0.55, swish: 0.5, impact: 0.8, pop: 0.32, click: 0.35, tick: 0.18, riser: 0.4 };

/** All cues mixed into one track. Cues closer than 0.1 s to a louder one are dropped. */
export function sfxTrack(cues: SfxCue[], duration: number, volume: number): Float32Array {
  const out = new Float32Array(Math.ceil(duration * SR) + SR);
  const sorted = [...cues].filter((c) => c.t >= 0 && c.t < duration).sort((a, b) => a.t - b.t);
  const kept: SfxCue[] = [];
  for (const c of sorted) {
    const prev = kept[kept.length - 1];
    if (prev && c.t - prev.t < 0.1 && c.kind !== "tick") {
      if (KIND_GAIN[c.kind] > KIND_GAIN[prev.kind]) kept[kept.length - 1] = c;
      continue;
    }
    kept.push(c);
  }
  const cache = new Map<string, Float32Array>();
  kept.forEach((c, k) => {
    const key = `${c.kind}${k % 4}`;
    let s = cache.get(key);
    if (!s) cache.set(key, (s = synth(c.kind, 7 + k % 4)));
    // Whooshes peak a little after they start: lead them so the peak lands on the cue.
    const lead = c.kind === "whoosh" ? 0.2 : c.kind === "riser" ? 0.8 : c.kind === "swish" ? 0.07 : 0;
    const at = Math.round((c.t - lead) * SR);
    const g = KIND_GAIN[c.kind] * (c.gain ?? 1) * volume;
    for (let i = 0; i < s.length; i++) {
      const j = at + i;
      if (j >= 0 && j < out.length) out[j] += s[i] * g;
    }
  });
  return out.subarray(0, Math.ceil(duration * SR));
}

// ---------- music beds ----------

const midi = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
// A minor: Am - F - C - G, one bar each. Chord tones as MIDI notes.
const CHORDS = [
  [57, 60, 64, 69],
  [53, 57, 60, 65],
  [48, 52, 55, 60],
  [55, 59, 62, 67],
];
const ROOTS = [45, 41, 48, 43];

export function musicTrack(preset: MusicPreset, duration: number): Float32Array {
  const bpm = preset === "pulse" ? 112 : preset === "retro" ? 96 : 76;
  const beat = 60 / bpm;
  const bar = beat * 4;
  const n = Math.ceil(duration * SR);
  const out = new Float32Array(n);
  const r = rng(99);
  // Pad (or electric piano for retro): each chord tone as a few detuned harmonics.
  let lp = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const b = Math.floor(t / bar);
    const inBar = t - b * bar;
    const ch = CHORDS[b % 4];
    let v = 0;
    for (const m of ch) {
      const f = midi(m);
      for (const d of [0.997, 1.003]) {
        const w = 2 * Math.PI * f * d * t;
        v += Math.sin(w) + 0.25 * Math.sin(2 * w) + 0.08 * Math.sin(3 * w);
      }
    }
    let env: number;
    if (preset === "retro") {
      // Electric piano: struck on beats 1 and 3, decaying, with tremolo.
      const hit = inBar % (beat * 2);
      env = Math.exp(-hit * 2.2) * (0.85 + 0.15 * Math.sin(2 * Math.PI * 5 * t));
    } else {
      // Pad: swells in each bar, never fully silent.
      env = 0.55 + 0.45 * Math.min(1, inBar / 0.6) * Math.exp(-Math.max(0, inBar - bar + 0.3) * 4);
    }
    lp += (v * env - lp) * (preset === "pulse" ? 0.05 : 0.07);
    out[i] = lp * 0.028;
  }
  // Bass.
  let bph = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const b = Math.floor(t / bar);
    const f = midi(ROOTS[b % 4] - 12);
    bph += (2 * Math.PI * f) / SR;
    let env: number;
    if (preset === "pulse") {
      const e = t % (beat / 2);
      env = Math.exp(-e * 9);
    } else if (preset === "retro") {
      const e = t % beat;
      env = Math.exp(-e * 3);
    } else env = 0.8;
    out[i] += Math.sin(bph) * 0.55 * env + Math.sin(2 * bph) * 0.12 * env;
  }
  // Drums.
  if (preset !== "ambient") {
    const kicks: number[] = [];
    const snares: number[] = [];
    const hats: number[] = [];
    for (let t = 0; t < duration; t += beat) {
      const k = Math.round(t / beat) % 4;
      if (preset === "pulse") {
        kicks.push(t);
        hats.push(t + beat / 2);
      } else {
        if (k === 0 || k === 2) kicks.push(t);
        if (k === 1) kicks.push(t + beat * 0.75);
        if (k === 1 || k === 3) snares.push(t);
        hats.push(t, t + beat / 2);
      }
    }
    const add = (at: number, len: number, f: (u: number, i: number) => number) => {
      const s = Math.round(at * SR);
      for (let i = 0; i < len * SR && s + i < n; i++) out[s + i] += f(i / SR, i);
    };
    for (const k of kicks)
      add(k, 0.35, (u) => {
        const ph = 2 * Math.PI * (45 * u + (95 / 22) * (1 - Math.exp(-u * 22)));
        return Math.sin(ph) * Math.exp(-u * 8) * 0.95;
      });
    for (const s of snares) add(s, 0.2, (u) => (r() * 0.6 + Math.sin(2 * Math.PI * 185 * u) * 0.4) * Math.exp(-u * 18) * 0.3);
    let hp = 0;
    for (const h of hats)
      add(h, 0.04, (u) => {
        const x = r();
        const v = x - hp;
        hp = x;
        return v * Math.exp(-u * 120) * 0.06;
      });
  }
  // Fade in and out.
  const fi = Math.round(0.6 * SR);
  const fo = Math.round(1.2 * SR);
  for (let i = 0; i < fi && i < n; i++) out[i] *= i / fi;
  for (let i = 0; i < fo && i < n; i++) out[n - 1 - i] *= i / fo;
  // Same loudness for every preset (RMS -16 dBFS), peaks softly limited.
  let ss = 0;
  for (const v of out) ss += v * v;
  const g = 0.16 / Math.sqrt(ss / Math.max(1, n) + 1e-12);
  for (let i = 0; i < n; i++) out[i] = Math.tanh(out[i] * g * 1.2) / 1.2;
  return out;
}

async function writeWav(path: string, a: Float32Array) {
  const buf = Buffer.alloc(44 + a.length * 2);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + a.length * 2, 4);
  buf.write("WAVEfmt ", 8);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(a.length * 2, 40);
  for (let i = 0; i < a.length; i++) buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, a[i])) * 32767), 44 + i * 2);
  await writeFile(path, buf);
}

export type Sound = { music: MusicPreset | string | null; musicVolume: number; sfx: boolean; sfxVolume: number };

/**
 * Mixes voice (from the cut video), music (ducked under the voice) and effects into one AAC-ready
 * WAV in dir. Returns its path.
 */
export async function buildSoundtrack(opts: {
  sound: Sound;
  cues: SfxCue[];
  voice: string | null;
  duration: number;
  dir: string;
}): Promise<string> {
  const { sound, cues, voice, duration, dir } = opts;
  const out = join(dir, `mix-${Date.now()}.wav`);
  const fxPath = join(dir, "sfx.wav");
  await writeWav(fxPath, sound.sfx ? sfxTrack(cues, duration, sound.sfxVolume) : new Float32Array(Math.ceil(duration * SR)));
  let musicArgs: string[] = [];
  if (sound.music) {
    if (sound.music in MUSIC_PRESETS) {
      const mPath = join(dir, `music-${sound.music}.wav`);
      await writeWav(mPath, musicTrack(sound.music as MusicPreset, duration));
      musicArgs = ["-i", mPath];
    } else musicArgs = ["-stream_loop", "-1", "-i", sound.music];
  }
  const inputs: string[] = [];
  const parts: string[] = [];
  const mixIn: string[] = [];
  let k = 0;
  const fmt = "aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo";
  if (voice) {
    inputs.push("-i", voice);
    parts.push(`[${k}:a]${fmt},asplit=2[voice][key]`);
    mixIn.push("[voice]");
    k++;
  }
  if (musicArgs.length) {
    inputs.push(...musicArgs);
    const vol = sound.musicVolume.toFixed(3);
    const fade = `afade=t=in:d=0.6,afade=t=out:st=${Math.max(0, duration - 1.2).toFixed(2)}:d=1.2`;
    parts.push(`[${k}:a]${fmt},atrim=0:${duration.toFixed(3)},${fade},volume=${vol}[mus]`);
    if (voice) {
      // The music dips while someone is talking and comes back up in the gaps.
      parts.push(`[mus][key]sidechaincompress=threshold=0.05:ratio=3:attack=40:release=500:makeup=1[duck]`);
      mixIn.push("[duck]");
    } else mixIn.push("[mus]");
    k++;
  } else if (voice) parts.push("[key]anullsink");
  inputs.push("-i", fxPath);
  parts.push(`[${k}:a]${fmt}[fx]`);
  mixIn.push("[fx]");
  parts.push(`${mixIn.join("")}amix=inputs=${mixIn.length}:normalize=0:duration=longest,atrim=0:${duration.toFixed(3)},alimiter=limit=0.95[out]`);
  await new Promise<void>((resolve, reject) => {
    const p = spawn(bin.ffmpeg, ["-v", "error", "-y", ...inputs, "-filter_complex", parts.join(";"), "-map", "[out]", "-ar", "48000", out], {
      stdio: ["ignore", "ignore", "pipe"],
    });
    let err = "";
    p.stderr.on("data", (d) => (err += d));
    p.on("close", (c) => (c === 0 ? resolve() : reject(new Error(`Mixing the sound failed: ${tail(err)}`))));
  });
  return out;
}
