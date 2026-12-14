---
name: reel-explainer
description: Explainer-style short from a raw talking-head or interview clip, an editorial page. The frame becomes a cream page where each sentence is set big in black as it is said, key words get a coral serif italic, a yellow marker or a hand-drawn circle, and the speaker sits in a small tilted photo card beside the text. Uses the reel-engine MCP tools. Use when the person asks for Explainer, an editorial or magazine look, text-first, or kinetic typography.
---

# Explainer short

Do steps 1–4 of the reel-captions skill first (open, transcribe, ask once about cuts, cut).

5. **The page.** `set_captions` with `style: "page"` and `keywords`: about one word per sentence, the one that carries it. Pick for the mark it will get:
   - Short words (2–3 letters, like "AI") get a hand-drawn circle.
   - Longer ones alternate coral serif italic and yellow marker.
   - Two adjacent key words share one mark ("Tony Stark").

   Sentences of 11+ words whose key word comes late put their run-up in a small grey line above.
6. The page replaces the shot, so skip big words and backgrounds. Graphics are optional: a `number` (`position` 0.7) when a figure matters.
7. `look` at 3–4 sentence middles. Check:
   - the text doesn't run into the card
   - the card shows a face (if the speaker sits off-centre, `set_framing` first)
- **Sound, before exporting.** `set_sound` with `music: "ambient"`, `music_volume: 0.15`. Effects are on by default: whooshes on transitions, pops as graphics land, impacts on big words. If the person has their own track, pass its file path as `music` instead.
8. `export` and tell the person where the file is and what you did.
