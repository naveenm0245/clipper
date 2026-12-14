/**
 * The edit is a list of kept ranges of the source clip ("segments"), in source seconds.
 * The output timeline is those ranges played back to back.
 */
export type Range = { start: number; end: number };

export const MIN_SEGMENT = 0.12;

export function totalLength(segs: Range[]): number {
  return segs.reduce((a, s) => a + (s.end - s.start), 0);
}

/** Source time to output time, or null if that moment was cut. */
export function srcToOut(segs: Range[], t: number): number | null {
  let acc = 0;
  for (const s of segs) {
    if (t < s.start) return null;
    if (t <= s.end) return acc + (t - s.start);
    acc += s.end - s.start;
  }
  return null;
}

export function outToSrc(segs: Range[], t: number): number {
  let acc = 0;
  for (const s of segs) {
    const len = s.end - s.start;
    if (t <= acc + len) return s.start + (t - acc);
    acc += len;
  }
  return segs.length ? segs[segs.length - 1].end : 0;
}

/** Removes `cut` from every segment. */
export function subtract(segs: Range[], cut: Range): Range[] {
  const out: Range[] = [];
  for (const s of segs) {
    if (cut.end <= s.start || cut.start >= s.end) {
      out.push(s);
      continue;
    }
    if (cut.start > s.start) out.push({ start: s.start, end: cut.start });
    if (cut.end < s.end) out.push({ start: cut.end, end: s.end });
  }
  return out;
}

/**
 * Snaps cut points to source frame boundaries, so each segment's video and audio are the same
 * length and sound stays in sync after many cuts. Drops slivers.
 */
export function normalize(segs: Range[], fps: number, duration: number): Range[] {
  const f = (t: number) => Math.round(t * fps) / fps;
  const sorted = segs
    .map((s) => ({ start: Math.max(0, f(s.start)), end: Math.min(f(duration), f(s.end)) }))
    .filter((s) => s.end - s.start >= MIN_SEGMENT)
    .sort((a, b) => a.start - b.start);
  const merged: Range[] = [];
  for (const s of sorted) {
    const last = merged[merged.length - 1];
    if (last && s.start <= last.end + 1e-6) last.end = Math.max(last.end, s.end);
    else merged.push({ ...s });
  }
  return merged;
}
