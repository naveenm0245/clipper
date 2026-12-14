---
name: reel-eclipse
description: Eclipse-style short from a raw talking-head clip, one continuous shot that never cuts away. Giant cobalt words slam in behind the speaker and drift like a marquee, captions pop on screen with the keyword on a glowing blue block, small chips pop at the top, and the camera keeps moving. Uses the reel-engine MCP tools. Use when the person asks for Eclipse, blue words behind me, or a marquee look.
---

# Eclipse short

Do steps 1–4 of the reel-captions skill first (open, transcribe, ask once about cuts, cut). Eclipse works best at 10–30 s: offer to keep only the strongest stretch if the clip is longer.

5. `set_theme` with `preset: "cobalt"`. If the person has a brand colour, pass it as `accent`.
6. **Big words.** `set_big_words` with `look: "marquee"` and one word per thought, about every 3–5 s: the noun or verb the line is about, never filler, never the same word twice. Each one slams in, drifts, and stays until the next one lands. The first call cuts the speaker out, which takes about twice the clip length, so tell the person it is working.
7. **Captions.** `set_captions` with `style: "block"` and `keywords`: one or two words per line set on the blue block. Pick different words from the big words.
8. **Chips.** `add_graphics` with 1–3 `chip` items, each on the word it belongs to: a short topic tag (2–3 words: "explorer page", "YC slogan", "the 800th podcast").
9. `look` at 6–8 moments: the instant each big word lands, and between them. Check:
   - the big word reads around the head
   - captions don't cover the mouth
   - chips don't collide with anything

   If the head hides most of a word, try `position` 0.12–0.3 or a shorter word.
- **Sound, before exporting.** `set_sound` with `music: "pulse"`, `music_volume: 1.0`. Effects are on by default: whooshes on transitions, pops as graphics land, impacts on big words. If the person has their own track, pass its file path as `music` instead.
10. `export` and tell the person where the file is and what you did.

No title scenes, quotes or cutaways: Eclipse never leaves the speaker.
