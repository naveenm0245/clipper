import { useEffect, useRef, useState } from "react";
import type { Clip, TimelineView } from "../../shared/types";
import * as I from "./icons";
import { clock, timecode } from "./state";

const HEAD = 200; // track names column, px

/** The edit laid out on tracks. Read-only: changes are asked for in the chat. */
export function Timeline(p: {
  view: TimelineView | null;
  time: number;
  playing: boolean;
  canPlay: boolean;
  seek: (t: number) => void;
  toggle: () => void;
}) {
  const duration = p.view?.duration ?? 0;
  const area = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(800);
  const [zoom, setZoom] = useState(1); // 1 = the whole video fits

  useEffect(() => {
    const el = area.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const fitPx = Math.max(4, (width - 40) / Math.max(duration, 10));
  const pps = fitPx * zoom;
  const total = Math.max(duration, 10) * pps + 40;
  const step = [1, 2, 5, 10, 15, 30, 60].find((s) => s * pps >= 70) ?? 60;

  function seekAt(clientX: number) {
    const el = area.current;
    if (!el || !duration) return;
    const x = clientX - el.getBoundingClientRect().left + el.scrollLeft;
    p.seek(Math.min(duration, Math.max(0, x / pps)));
  }
  function drag(e: React.PointerEvent) {
    seekAt(e.clientX);
    const move = (ev: PointerEvent) => seekAt(ev.clientX);
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  }

  const place = (c: Clip) => ({ left: c.t0 * pps, width: Math.max(4, (c.t1 - c.t0) * pps - 2) });

  return (
    <section className="timeline">
      <div className="tl-bar">
        <span className="tl-time">
          {clock(p.time)} <span>/ {clock(duration)}</span>
        </span>
        <span className="grow" />
        <div className="transport">
          <button title="To the start" onClick={() => p.seek(0)} disabled={!duration}>
            <I.SkipStart />
          </button>
          <button className="play" title={p.canPlay ? "Play" : "Plays once the video is exported"} onClick={p.toggle} disabled={!p.canPlay}>
            {p.playing ? <I.Pause /> : <I.Play />}
          </button>
          <button title="To the end" onClick={() => p.seek(duration)} disabled={!duration}>
            <I.SkipEnd />
          </button>
        </div>
        <span className="grow" />
        <div className="zoom">
          <button onClick={() => setZoom((z) => Math.max(1, z / 1.5))} title="Zoom out">
            <I.ZoomOut />
          </button>
          <input type="range" min={1} max={12} step={0.1} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} />
          <button onClick={() => setZoom((z) => Math.min(12, z * 1.5))} title="Zoom in">
            <I.ZoomIn />
          </button>
        </div>
      </div>

      <div className="tl-body">
        <div className="tl-heads" style={{ width: HEAD }}>
          <div className="tl-code">{timecode(p.time)}</div>
          <div className="tl-head h-cap">
            <I.Captions size={16} /> Captions
          </div>
          <div className="tl-head h-gfx">
            <I.Shapes size={16} /> Graphics
          </div>
          <div className="tl-head h-vid">
            <I.Film size={16} /> Video
          </div>
          <div className="tl-head h-mus">
            <I.Music size={16} /> Music
          </div>
        </div>

        <div className="tl-area" ref={area} onPointerDown={drag}>
          <div className="tl-inner" style={{ width: total }}>
            <div className="tl-ruler">
              {Array.from({ length: Math.floor(Math.max(duration, 10) / step) + 1 }, (_, k) => (
                <span key={k} style={{ left: k * step * pps }}>
                  {k * step}s
                </span>
              ))}
            </div>
            <div className="tl-track t-cap">
              {p.view?.captions.map((c, k) => (
                <span key={k} className="clip cap" style={place(c)} title={c.label}>
                  {c.label}
                </span>
              ))}
            </div>
            <div className="tl-track t-gfx">
              {p.view?.graphics.map((c, k) => (
                <span key={k} className="clip gfx" style={place(c)} title={c.label}>
                  {c.label}
                </span>
              ))}
            </div>
            <div className="tl-track t-vid">
              {p.view?.video.map((c, k) => (
                <span key={k} className="clip vid" style={place(c)} title={c.label}>
                  {c.label}
                </span>
              ))}
            </div>
            <div className="tl-track t-mus">
              {p.view?.music && (
                <span className="clip mus" style={place(p.view.music)}>
                  {p.view.music.label}
                </span>
              )}
            </div>
            {!p.view && <div className="tl-empty">Your edit shows up here as it's made.</div>}
            {duration > 0 && (
              <div className="playhead" style={{ left: p.time * pps }}>
                <span />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
