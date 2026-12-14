---
name: reel-aurora
description: Aurora-style short from a raw talking-head clip, a warm premium edit in gold and amber. Gold words behind the speaker, karaoke captions in a dark pill with one gold keyword, the speaker framed under a gold title, pull quotes over a blurred shot, numbers that roll up, and amber title scenes between lines. Uses the reel-engine MCP tools. Use when the person asks for Aurora, a gold look, or a premium warm edit.
---

# Aurora short

Do steps 1–4 of the reel-captions skill first (open, transcribe, ask once about cuts, cut).

5. `set_theme` with `preset: "gold"`.
6. **Big words.** `set_big_words` with `look: "block"` and one word per thought, every 4–6 s, on the lines where the speaker stays on screen. The first call cuts the speaker out, which takes about twice the clip length, so tell the person it is working.
7. **Captions.** `set_captions` with `style: "pill"`, `position: 0.86` and `keywords`: one gold word per line, on the word that carries the meaning. The word being said lights up as it is spoken.
8. **Graphics.** `add_graphics`, about one every 5–8 s and never two at once. Plan them on the transcript first:
   - `frame` for most speaker sections (the opening thought, then each new section): the room blurs and darkens, the speaker gets a soft gold glow, and a 3–5 word title stays pinned at the top, with its key word in `accent` (e.g. "Ten years of work" with accent "Ten years").
   - `quote` on the single strongest line (6–14 words), with 1–2 `accents`.
   - `title` on a short punchy line (3–8 words) between sections, with `kicker` 1–3 for the run-up words and an optional `chip` tag.
   - `number` whenever a figure is said that matters ("10 pieces of advice", "$5M"), with a short `label`.
   - Leave the speaker on screen at least half of the time.
9. `look` at every graphic's start and middle, and at the big words. Check:
   - titles and quotes read fully
   - numbers aren't hidden by the head (move with `position`)
   - nothing collides

   Fix with `add_graphics` `clear: true` and re-add, then look again.
- **Sound, before exporting.** `set_sound` with `music: "ambient"`, `music_volume: 0.2`. Effects are on by default: whooshes on transitions, pops as graphics land, impacts on big words. If the person has their own track, pass its file path as `music` instead.
10. `export` and tell the person where the file is and what you did.
