---
name: reel-spiral
description: Spiral-style short from a raw talking-head clip, a lime product-explainer edit. Dark graded footage, a glowing lime ribbon spiralling behind the speaker, big serif-italic words behind the head, lime fluted-glass scenes with UI pieces (a search bar that types, numbered cards stacking up, a button a cursor clicks), a paper note with a ticking checklist, and captions with the run-up in a small pill over a sans + serif key phrase. Uses the reel-engine MCP tools. Use when the person asks for Spiral, a lime look, a product or app explainer, or UI-style graphics.
---

# Spiral short

Do steps 1–4 of the reel-captions skill first (open, transcribe, ask once about cuts, cut). Cut pauses: this look moves fast.

5. `set_theme` with `preset: "lime"`.
6. **Captions.** `set_captions` with `style: "tag"`, `position: 0.7`, `accent: "#FFFFFF"`, `words_per_line: 3`, and `keywords`: one per sentence, the word that lands it (it sets in big serif italic at the end of the key phrase).
7. **Big words.** `set_big_words` with `look: "glow"`, `font: "Playfair Display:700italic"`, `color: "#DFF5A0"`, `position: 0.22`, `transitions: false`, on 1–3 words: the product or the thing named in the hook ("coffee", "Fuse"). The word said just before it types in small above. The first call cuts the speaker out, which takes about twice the clip length, so tell the person it is working.
8. **Graphics.** `add_graphics`. Plan on the transcript; alternate speaker sections and scenes, about every 2–4 s:
   - Scenes: `scene` from..to on a short line (3–8 words), with `ribbon` over the same range and one UI piece on top:
     - `search` at the scene's first word, with the line as typed text (a question, a "maybe it's…" turn).
     - `cards` with 2–3 short items (stages, reasons, the parts of a struggle).
     - `button` at the product name or the call to action.
   - Speaker sections: `ribbon` behind the head on the longest one, and `note` (top left) whenever the speaker states a habit, a want or a rule: title 2 words ("Every day", "Want more"), 1–3 items that tick as the section plays.
   - Never two UI pieces at once. Leave the speaker on screen at least half the time.
9. `look` at each scene's middle and at every big word. Check:
   - the typed search text fits
   - cards don't run off the top
   - the note doesn't cover the face
   - big words read around the head

   Fix with `add_graphics` `clear: true` and re-add, then look again.
- **Sound, before exporting.** `set_sound` with `music: "pulse"`, `music_volume: 0.7`. Effects are on by default: whooshes on transitions, pops as graphics land, impacts on big words. If the person has their own track, pass its file path as `music` instead.
10. `export` and tell the person where the file is and what you did.
