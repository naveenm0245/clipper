---
name: reel-cinematic
description: Cinematic short from a talking-head or story clip. A film colour grade (teal shadows, warm skin, vignette), slow push-ins that build with the story, quiet serif captions, the strongest line as a pull quote, and a low ambient score. Uses the reel-engine MCP tools. Use when the person asks for cinematic, filmic, emotional, documentary, moody or story-style edits.
---

# Cinematic short

The opposite of fast: the edit breathes, the camera moves slowly, the words stay out of the way.

1. Steps 1–4 of the reel-captions skill (open, transcribe, ask once about cuts, cut), with one change: cut pauses with `min_pause: 0.6`. Keep the short breaths, which carry the emotion. Do remove repeated takes and false starts.
2. **Grade.** `set_theme` with `grade: "cinematic"`. Use `"mono"` instead if the person asks for black and white, `"moody"` for a dark story, or `"matte"` for a soft, calm one.
3. **Captions.** `set_captions` with `style: "build"` (sentence case, words fade in, no plate), `position: 0.8`, `words_per_line: 5`, `highlight: "off"`. Use `style: "serif"` with `keywords` if the clip is advice rather than a story.
4. **Camera.** Plan on the transcript: split the video into 2–4 beats (setup, turn, payoff). `set_zooms` with:
   - a `push` across each beat that builds: 1.06 for setup, 1.1 for the turn, 1.14 for the payoff
   - nothing on the line right after a push, so it resets
   - no `punch` zooms unless the person asks for energy
5. **One quote.** `add_graphics` with a `quote` on the single strongest line (6–14 words), with 1–2 `accents`. Optionally a `title` for a one-line opener (3–6 words) if the first sentence is slow. Nothing else.
6. **Sound.** `set_sound` with `music: "ambient"`, `music_volume: 0.18`, `sfx: true`, and `effects`: one `riser` on the first word of the payoff beat. Nothing more. If the person has a track, use its path as `music`.
7. `look` at the start, inside each push near its end, and on the quote. Check:
   - the grade keeps skin natural (not orange, not grey)
   - captions read over dark areas
   - the face stays in frame at the end of the biggest push
8. `export`. Tell the person the beats you found and the line you quoted.
