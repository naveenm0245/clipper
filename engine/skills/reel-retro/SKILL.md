---
name: reel-retro
description: Retro-style short from a raw talking-head or interview clip, a loud vintage-poster edit. Every key phrase swaps the room behind the speaker for a new printed pattern (flat colour, sunburst, target rings, checkerboard, stripes, grid, halftone, spotlight) with film grain, and the key words land as chunky 3D condensed titles above the head with the run-up in small serif. Small condensed caps captions. Uses the reel-engine MCP tools. Use when the person asks for Retro, vintage, 70s, poster, or a loud colourful edit.
---

# Retro short

Do steps 1–4 of the reel-captions skill first (open, transcribe, ask once about cuts, cut).

5. `set_theme` with `preset: "film"` (warm grade with grain).
6. **Titles.** `set_big_words` with `look: "retro"` and one key phrase every 2–4 s across the whole clip. Each one gets a new pattern, so the pace of the edit is the pace of these picks. Use `{id, text}` for 1–3 word titles in caps that sum up the phrase ("10 YEARS", "TONY STARK", "GENERATIVE AI", "WHY?"). The words said just before land in small serif above. The first call cuts the speaker out, which takes about twice the clip length, so tell the person it is working.
7. **Captions.** `set_captions` with `style: "minimal"`, `font: "Oswald:500"`, `uppercase: true`, `position: 0.82` (0.74 if the clip has black bars top and bottom).
8. `look` at 4–5 title moments. Check:
   - each title reads above the head and fits the width
   - the cut-out holds (if a frame shows the old room around the speaker, move that title a word later)
- **Sound, before exporting.** `set_sound` with `music: "retro"`, `music_volume: 0.2`. Effects are on by default: whooshes on transitions, pops as graphics land, impacts on big words. If the person has their own track, pass its file path as `music` instead.
9. `export` and tell the person where the file is and what you did.

Letterboxed sources (black bars) keep their bars: patterns, titles and the speaker stay inside the picture.
