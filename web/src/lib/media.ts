// Every image and video is live in the public reelgen-media R2 bucket (/k/cut.webp, /styles/wine.mp4 …). m() turns that path into a URL.
const MEDIA = (process.env.NEXT_PUBLIC_MEDIA_URL ?? "https://reelgen-media.fdrop.cc").replace(/\/$/, "");

export function m(path: string): string {
  return `${MEDIA}${path.startsWith("/") ? path : `/${path}`}`;
}

// Base URL itself, for scripts that build media paths at runtime.
export const MEDIA_BASE = MEDIA;
