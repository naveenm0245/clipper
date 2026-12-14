// "2d 4h 05m" past a day, "4h 05m 09s" under it.
export function formatLeft(ms: number): string {
  const r = Math.max(0, ms);
  const pad = (n: number) => String(n).padStart(2, "0");
  const d = Math.floor(r / 864e5);
  const h = Math.floor((r % 864e5) / 36e5);
  const m = Math.floor((r % 36e5) / 6e4);
  const s = Math.floor((r % 6e4) / 1e3);
  return d > 0 ? `${d}d ${h}h ${pad(m)}m` : `${h}h ${pad(m)}m ${pad(s)}s`;
}
