---
name: reel-captions
description: Turn a raw talking-head clip into a clean vertical short with dead air cut and word-by-word captions, using the reel-engine MCP tools. Use when the person gives a video file and asks for a short, reel, captions, or to tighten a clip.
---

# Captioned short

You edit with the `reel-engine` MCP tools. The video never leaves this computer.

1. `open_clip` with the path the person gave (expand `~`). Keep the project id.
2. `transcribe`. Read the transcript: phrases with word ids (w0, w1…), pauses marked.
3. Unless the person already said, ask once: "Cut the pauses and repeated takes first?"
4. If yes:
   - `cut` with `remove_pauses: true`.
   - Find repeated takes: the same sentence (or its start) said twice in a row. Keep the last, complete one. Remove the earlier attempt with `cut` `remove_words: ["w12-w20"]`.
   - Remove obvious false starts ("so the, the thing is" → keep "the thing is"). Do not cut deliberate repetition used for effect.
5. `set_captions`. Default to a designed style, picked by the clip's mood:
   - `serif`: a clean sans line with one gold italic-serif accent word. Premium and calm; the default for interviews, podcasts and advice.
   - `stack`: a small tracked uppercase line with the key phrase below it in a big gold serif. Editorial; for punchy statements and hooks.
   - `pill`: condensed uppercase in a dark pill, the keyword in gold. For busy or bright backgrounds, where text needs a plate.
   - `build`: sentence case that fades in word by word, no accent. Understated, for vlogs and storytelling.
   - `bold` (big outlined uppercase), `clean`, `karaoke` and `minimal` only when the person asks for that look.

   Choose the accent words yourself with `keywords`: about one per line, on the word that carries the meaning (a noun, number, or strong verb), never filler. Without it the engine guesses. Keep the default colours unless asked; `accent` changes the gold.

   If the person names a font or a brand typeface, pass it: `font` for the line and `accent_font` for the accent word take any Google Fonts family, with an optional weight ("Montserrat:800", "Playfair Display:700italic"). It downloads on first use.
6. `look` (about 6 stills). Check: captions readable and not covering the face, no caption cut mid-word, framing keeps the face in the picture. Fix with `set_captions` (position, words_per_line) and look again.
7. `export`. Tell the person the file path, the length before and after, and what you cut.

- **Sound (optional).** If the person wants music, `set_sound` with `music: "ambient"` (calm) or `"pulse"` (upbeat) and `music_volume: 0.2`, or their own file path.
Follow-ups ("make the captions smaller", "put back the intro") edit the same project: use `get_transcript`, `cut` (or `undo`), `set_captions`, then `look` and `export` again.
