---
name: reel-layercut
description: Layercut-style short from a raw talking-head clip, a cool silver edit in layers. Giant silver words sit behind the speaker's head, white line graphics (waves, a dial, a turning globe) move behind them, charcoal fluted-glass title scenes cut in on punchy lines with glass plates popping on the words that follow, a step timeline for a process, and stacked captions with a serif keyword. Uses the reel-engine MCP tools. Use when the person asks for Layercut, a silver look, layered graphics, or text behind my head with graphics.
---

# Layercut short

Do steps 1–4 of the reel-captions skill first (open, transcribe, ask once about cuts, cut).

5. `set_theme` with `preset: "silver"` (the footage stays nearly as filmed; the graphics are white and silver).
6. **Captions.** `set_captions` with `style: "stack"`, `position: 0.64`, `highlight: "off"`, and `keywords`: one per line, the word that carries it (it sets in big serif italic under the lead-in words).
7. **Big words.** `set_big_words` with `look: "block"`, `color: "#D4D8DE"`, `position: 0.36`, `overlap: true` (they sit behind the head on purpose), one word per speaker section that names the feeling or action ("CHANGE", "URGENT", "HOOKED"), every 5–8 s. The first call cuts the speaker out, which takes about twice the clip length, so tell the person it is working.
8. **Graphics.** `add_graphics`. Plan on the transcript; alternate speaker sections and scenes so something new lands every 2–3 s:
   - Speaker sections each get one line graphic behind the head: `waves` (an opening or emotional line), `gauge` (pressure, effort, a level rising), `globe` (the world, everyone, something big). Never two at once.
   - `title` on 2–4 punchy lines across the clip (the hook turn, the core claim, the fix): `kicker` = the run-up words, the main words are the 1–3 that hit. Set `until` to the last word of the next sentence so the scene holds while `chip` plates with `place: "low"` pop on that sentence's key phrases (2 per scene, 1–3 words each).
   - `chip` with `place: "low"` or `"beside"` on speaker sections too, naming the thing said (e.g. "Sit down", "Comfort").
   - `steps` when the speaker walks through a sequence or a cause → effect chain ("answer the urge, you stay stuck" → `["Answer","The urge","Stay stuck"]`).
   - Leave the speaker on screen at least half the time.
9. `look` at each title's middle and at every big word. Check:
   - titles read on one line or two
   - plates don't cover the title
   - each big word still reads around the head (if the head hides more than half, move it with `position`)

   Fix with `add_graphics` `clear: true` and re-add, then look again.
- **Sound, before exporting.** `set_sound` with `music: "pulse"`, `music_volume: 0.3`. Effects are on by default: whooshes on transitions, pops as graphics land, impacts on big words. If the person has their own track, pass its file path as `music` instead.
10. `export` and tell the person where the file is and what you did.
