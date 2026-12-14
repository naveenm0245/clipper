import { bin } from "./config.ts";
import { run } from "./exec.ts";
import type { Range } from "./timeline.ts";

export type MediaInfo = {
  duration: number;
  width: number;
  height: number;
  fps: number;
  hasAudio: boolean;
};

type Stream = {
  codec_type: string;
  width?: number;
  height?: number;
  avg_frame_rate?: string;
  r_frame_rate?: string;
  tags?: Record<string, string>;
  side_data_list?: { rotation?: number }[];
};

function rate(s?: string): number {
  if (!s) return 0;
  const [a, b] = s.split("/").map(Number);
  return b ? a / b : a;
}

export async function probe(path: string): Promise<MediaInfo> {
  const { stdout } = await run(bin.ffprobe, [
    "-v", "error", "-print_format", "json", "-show_streams", "-show_format", path,
  ]);
  const j = JSON.parse(stdout.toString()) as { streams: Stream[]; format: { duration?: string } };
  const v = j.streams.find((s) => s.codec_type === "video");
  if (!v?.width || !v.height) throw new Error("This file has no video track.");
  const rotation = v.side_data_list?.find((d) => d.rotation != null)?.rotation ?? Number(v.tags?.rotate ?? 0);
  const turned = Math.abs(rotation) % 180 === 90;
  const fps = rate(v.avg_frame_rate) || rate(v.r_frame_rate) || 30;
  return {
    duration: Number(j.format.duration ?? 0),
    width: turned ? v.height : v.width,
    height: turned ? v.width : v.height,
    fps: Math.round(fps * 1000) / 1000,
    hasAudio: j.streams.some((s) => s.codec_type === "audio"),
  };
}

/** 16 kHz mono WAV: what whisper.cpp wants, and cheap to scan for silence. */
export async function extractWav(src: string, dst: string) {
  await run(bin.ffmpeg, ["-v", "error", "-y", "-i", src, "-vn", "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le", dst]);
}

/** Quiet stretches, with the threshold set relative to how loud this clip is. */
export async function detectSilences(wav: string, minDur = 0.25): Promise<Range[]> {
  const vol = await run(bin.ffmpeg, ["-hide_banner", "-nostats", "-i", wav, "-af", "volumedetect", "-f", "null", "-"]);
  const mean = Number(/mean_volume: (-?[\d.]+) dB/.exec(vol.stderr)?.[1] ?? -25);
  const noise = Math.max(-55, Math.min(-28, mean - 16));
  const { stderr } = await run(bin.ffmpeg, [
    "-hide_banner", "-nostats", "-i", wav, "-af", `silencedetect=noise=${noise.toFixed(1)}dB:d=${minDur}`, "-f", "null", "-",
  ]);
  const out: Range[] = [];
  let start: number | null = null;
  for (const line of stderr.split("\n")) {
    const s = /silence_start: (-?[\d.]+)/.exec(line);
    if (s) start = Math.max(0, Number(s[1]));
    const e = /silence_end: ([\d.]+)/.exec(line);
    if (e && start != null) {
      out.push({ start, end: Number(e[1]) });
      start = null;
    }
  }
  return out;
}
