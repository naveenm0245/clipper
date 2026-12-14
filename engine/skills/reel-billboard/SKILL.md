---
name: reel-billboard
description: Billboard-style short from a raw talking-head clip, with key words behind the speaker (lead-in words type in small, the key word streaks in with a glow), checklists when the speaker lists things, and blur transitions, using the reel-engine MCP tools. Use when the person asks for billboard, big words behind me, or text behind my head.
---

# Billboard short

Do steps 1–4 of the reel-captions skill first (open, transcribe, ask once about cuts, cut).

Also cut what a viewer doesn't need: series labels and channel plugs, "so, um, anyway", a sign-off after the point is made. Keep the opening hook.

5. **Pick the moments, not every phrase.** Choose 4–8 key words for a 20–40 s clip, about one every 3–5 seconds, on the lines that carry the message. The key word is the noun or verb the line is about ("you have to **ship**", "the real **problem**", "nobody tells you about **pricing**", "Hi, I'm **Maya**"). Never filler. The words just before it type in small above it automatically, so pick a key word that ends a short run-up.
   - Show a number as digits with `{id: "w40", text: "10"}`.
   - Names and proper nouns keep their capital; everything else is lowercase.
   - `font` takes any Google Fonts family for the big words if the person wants a different look ("Syne:800", "Bebas Neue", "Playfair Display:900italic").
6. `set_big_words` with those ids (the default glow look). The first call cuts the speaker out, about twice the clip length: tell the person it is working.
7. **Lists.** When the speaker lists 2–5 things in a row (qualities, steps, reasons), `add_list` with the id of each item (shorten with `text` if needed). Don't put a big word on the same moment as a list item.
8. **Captions.** `set_captions` with `style: "serif"`, `accent` set to the big-word colour (`#CFE2FF` for the default glow), and `keywords` on 1 word per line that isn't already a big word. They step aside while a list is on screen. Use `build` for a quieter look, `off` if the person wants it clean.
9. `look` at the moments of each big word and list (6–8 stills). Check: each key word reads (the head may cover its lower part, never most of it), lead-in words aren't left alone on screen for long, lists don't collide with anything. If the head hides a word, use a shorter word or `position` (0.12–0.3). Look again after changes.
- **Sound, before exporting.** `set_sound` with `music: "pulse"`, `music_volume: 0.8`. Effects are on by default: whooshes on transitions, pops as graphics land, impacts on big words. If the person has their own track, pass its file path as `music` instead.
10. `export` and tell the person where the file is and what you did.

For the older look (one giant uppercase word per phrase), use `look: "block"` with `position` 0.3 and `bold` captions at 0.8.
