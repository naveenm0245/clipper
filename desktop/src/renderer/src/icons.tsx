import type { ReactNode } from "react";

/** Small stroke icons, drawn on a 24 grid. */
function Icon({ children, size = 18 }: { children: ReactNode; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

type P = { size?: number };

export const Grid = (p: P) => (
  <Icon {...p}>
    <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
    <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
    <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
    <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
  </Icon>
);
export const Folder = (p: P) => (
  <Icon {...p}>
    <path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2.2h7a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" />
  </Icon>
);
export const Palette = (p: P) => (
  <Icon {...p}>
    <path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.2 0 1.8-.8 1.8-1.7 0-1.2-1-1.6-1-2.7 0-1 .8-1.6 1.8-1.6h2.3a3.6 3.6 0 0 0 3.6-3.6C20.5 6.8 16.7 3.5 12 3.5z" />
    <circle cx="7.6" cy="11.5" r="1" />
    <circle cx="10" cy="7.6" r="1" />
    <circle cx="14.6" cy="7.6" r="1" />
  </Icon>
);
export const Clock = (p: P) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </Icon>
);
export const Gear = (p: P) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 13.5a7.6 7.6 0 0 0 0-3l2-1.5-2-3.4-2.3 1a7.6 7.6 0 0 0-2.6-1.5L14.2 2.6h-4l-.4 2.5a7.6 7.6 0 0 0-2.6 1.5l-2.3-1-2 3.4 2 1.5a7.6 7.6 0 0 0 0 3l-2 1.5 2 3.4 2.3-1a7.6 7.6 0 0 0 2.6 1.5l.4 2.5h4l.3-2.5a7.6 7.6 0 0 0 2.6-1.5l2.3 1 2-3.4z" />
  </Icon>
);
export const Search = (p: P) => (
  <Icon {...p}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4 4" />
  </Icon>
);
export const Plus = (p: P) => (
  <Icon {...p}>
    <path d="M12 5v14M5 12h14" />
  </Icon>
);
export const Close = (p: P) => (
  <Icon {...p}>
    <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
  </Icon>
);
export const ArrowUp = (p: P) => (
  <Icon {...p}>
    <path d="M12 19V5M6 11l6-6 6 6" />
  </Icon>
);
export const Square = (p: P) => (
  <Icon {...p}>
    <rect x="7" y="7" width="10" height="10" rx="1.5" fill="currentColor" />
  </Icon>
);
export const Paperclip = (p: P) => (
  <Icon {...p}>
    <path d="m20 11.5-7.8 7.8a5 5 0 0 1-7.1-7.1l8.2-8.2a3.4 3.4 0 0 1 4.8 4.8l-8.1 8.1a1.7 1.7 0 0 1-2.4-2.4l7.4-7.4" />
  </Icon>
);
export const Upload = (p: P) => (
  <Icon {...p}>
    <path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M4.5 15v3a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3" />
  </Icon>
);
export const Film = (p: P) => (
  <Icon {...p}>
    <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
    <path d="M3.5 9h17M3.5 15h17M8 4.5v15M16 4.5v15" />
  </Icon>
);
export const Music = (p: P) => (
  <Icon {...p}>
    <path d="M9 18V6l10-2v12" />
    <circle cx="6.5" cy="18" r="2.5" />
    <circle cx="16.5" cy="16" r="2.5" />
  </Icon>
);
export const Captions = (p: P) => (
  <Icon {...p}>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
    <path d="M7 11h4M13 11h4M7 14.5h7M16 14.5h1" />
  </Icon>
);
export const Shapes = (p: P) => (
  <Icon {...p}>
    <circle cx="9" cy="9" r="5" />
    <rect x="11" y="11" width="9" height="9" rx="1.5" />
  </Icon>
);
export const Play = (p: P) => (
  <Icon {...p}>
    <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
  </Icon>
);
export const Pause = (p: P) => (
  <Icon {...p}>
    <rect x="7" y="5.5" width="3.5" height="13" rx="1" fill="currentColor" />
    <rect x="13.5" y="5.5" width="3.5" height="13" rx="1" fill="currentColor" />
  </Icon>
);
export const SkipStart = (p: P) => (
  <Icon {...p}>
    <path d="M6.5 5.5v13M18 6l-8.5 6 8.5 6z" />
  </Icon>
);
export const SkipEnd = (p: P) => (
  <Icon {...p}>
    <path d="M17.5 5.5v13M6 6l8.5 6L6 18z" />
  </Icon>
);
export const ZoomIn = (p: P) => (
  <Icon {...p}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4 4M8.5 11h5M11 8.5v5" />
  </Icon>
);
export const ZoomOut = (p: P) => (
  <Icon {...p}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4 4M8.5 11h5" />
  </Icon>
);
export const Download = (p: P) => (
  <Icon {...p}>
    <path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M4.5 15v3a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3" />
  </Icon>
);
export const Sun = (p: P) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
  </Icon>
);
export const Moon = (p: P) => (
  <Icon {...p}>
    <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z" />
  </Icon>
);
export const Phone = (p: P) => (
  <Icon {...p}>
    <rect x="7" y="3" width="10" height="18" rx="2" />
  </Icon>
);
export const Chevron = (p: P & { dir?: "right" | "down" | "left" }) => (
  <Icon size={p.size}>
    <path d={p.dir === "down" ? "m6.5 9.5 5.5 5.5 5.5-5.5" : p.dir === "left" ? "m14.5 6-6 6 6 6" : "m9.5 6 6 6-6 6"} />
  </Icon>
);
export const Spinner = ({ size = 15 }: P) => (
  <svg className="spinner" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
    <path d="M12 3a9 9 0 1 1-9 9" />
  </svg>
);
export const Steps = (p: P) => (
  <Icon {...p}>
    <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
    <path d="m7.5 9.5 2.5 2.5-2.5 2.5M12.5 14.5h4" />
  </Icon>
);
export const Scissors = (p: P) => (
  <Icon {...p}>
    <circle cx="6.5" cy="6.5" r="2.5" />
    <circle cx="6.5" cy="17.5" r="2.5" />
    <path d="M8.6 8 19 18M8.6 16 19 6" />
  </Icon>
);
export const Sparkle = (p: P) => (
  <Icon {...p}>
    <path d="M12 3.5 13.8 9l5.7 1.8-5.7 1.8L12 18.5l-1.8-5.9-5.7-1.8L10.2 9z" />
    <path d="M19 3.5v3M17.5 5h3" />
  </Icon>
);
export const Bolt = (p: P) => (
  <Icon {...p}>
    <path d="M13 3 5 13.5h6L10.5 21 19 10h-6z" />
  </Icon>
);

/** Our mark: an orbit around a dot. */
export const Mark = ({ size = 26 }: P) => (
  <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
    <defs>
      <linearGradient id="mk" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#8B7CFF" />
        <stop offset="1" stopColor="#4C6FFF" />
      </linearGradient>
    </defs>
    <rect width="32" height="32" rx="9" fill="url(#mk)" />
    <ellipse cx="16" cy="16" rx="10.5" ry="5" fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth="1.8" transform="rotate(-28 16 16)" />
    <circle cx="16" cy="16" r="3.4" fill="#fff" />
    <circle cx="24.6" cy="11.4" r="1.6" fill="#fff" />
  </svg>
);
