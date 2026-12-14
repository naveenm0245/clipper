---
name: reel-punchy
description: Punchy short from a raw talking-head clip, the fast high-retention edit of business and creator shorts. Every pause and stumble cut tight, big bold captions two or three words at a time with the key word in yellow, punch-in zooms on the key lines, pops and whooshes, vivid colour. Uses the reel-engine MCP tools. Use when the person asks for punchy, fast, high-energy, Hormozi-style or viral talking-head edits.
---

# Punchy short

The goal is retention: something changes on screen every 2–4 seconds, and nothing slow survives.

1. `open_clip` with the path the person gave, then `transcribe`.
2. **Cut tight without asking** (this style is the cut). `cut` with `remove_pauses: true` and `min_pause: 0.25`. Then read the transcript and remove, with `remove_words`:
   - every earlier attempt of a repeated take (keep the last, complete one)
   - false starts and restarts ("so the, the thing is" → "the thing is")
   - fillers on their own: um, uh, er, "you know", "like" used as filler, "basically", "I mean" at the start of a line
   - a slow opening: the video starts on the first line that says something. If the best hook is later in the clip and stands alone, say so in your final message, but don't reorder.
3. **Captions.** `set_captions` with `style: "bold"`, `words_per_line: 2` (3 for short words), `position: 0.62`, `uppercase: true`, `accent: "#FFE14D"`. The spoken word lights up yellow.
4. **Colour.** `set_theme` with `grade: "vivid"`.
5. **Zooms.** Plan on the transcript first: one zoom every 2–4 sentences, never two in a row, never on more than 40% of the video.
   - `punch` at 1.15–1.2 on a key line, a number or a strong claim
   - 1.25–1.3 on the punchline or the single most important sentence
   - the lines between stay at normal size, so the jumps read
   - `set_zooms` with all of them in one call
6. **Graphics, a few.** `add_graphics`: a `number` when a figure matters ("$10k", "3 steps"), a `chip` with a 2–3 word topic tag when the subject changes. At most one every 6 s. Skip graphics on clips under 20 s, except numbers.
7. **Sound.** `set_sound` with `music: "pulse"`, `music_volume: 0.12`, and `effects`:
   - a `whoosh` on the first word of each punch zoom
   - a `pop` on 3–6 stressed words between them (numbers, the key word of a claim)
   - an `impact` on the punchline
   - not more than one effect every 1.5 s
8. `look` at 6–8 times, including each zoom. Check:
   - the face stays in the frame when zoomed in (lower `scale` if the top of the head or chin is cut hard)
   - the captions never cover the mouth (move `position`)
   - no caption line has more than 3 words
9. `export`. Tell the person how long it was before and after, what you cut (in plain words), and where the zooms land.

Follow-ups: "less zooming" → fewer or smaller zooms; "slower" → `min_pause: 0.4` and drop some cuts with `undo`; "no music" → `set_sound` with `music: "none"`.
