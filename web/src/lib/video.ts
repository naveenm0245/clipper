// React renders `muted` as a property, not an attribute, so the browser's autoplay check
// sees an unmuted video. The converter marks those videos with data-muted; mute them
// explicitly and start the ones marked autoplay.
export function muteMarkedVideos() {
  for (const v of document.querySelectorAll<HTMLVideoElement>("video[data-muted]")) {
    v.muted = true;
    v.defaultMuted = true;
    if (v.autoplay) v.play().catch(() => {});
  }
}
