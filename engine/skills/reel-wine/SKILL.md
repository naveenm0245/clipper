---
name: reel-wine
description: Wine-style short from a raw talking-head clip, a deep wine-red course or brand intro. The room behind the speaker is replaced with a wine-red glow and the shot pushed in, a glass phone with the course or product name stands behind the head, gold chips pop beside them, dark scenes cut in with a crashing or rising line chart or a ring of ideas orbiting a glowing sphere, the speaker's name lands big behind the head, and captions set one word in gold script. Uses the reel-engine MCP tools. Use when the person asks for Wine, a red look, a course or masterclass intro, or a personal-brand intro.
---

# Wine short

Do steps 1–4 of the reel-captions skill first (open, transcribe, ask once about cuts, cut).

5. `set_theme` with `preset: "wine"` and `backdrop: true`. The room is replaced, so this works best on plain or busy backgrounds alike. The first call cuts the speaker out, which takes about twice the clip length, so tell the person it is working.
6. **Captions.** `set_captions` with `style: "serif"`, `position: 0.73`, `accent: "#E9B949"`, `accent_font: "Dancing Script:700"`, `highlight: "off"`, `words_per_line: 3`, and `keywords`: one per sentence (the course name, the promise word, the feeling).
7. **Big words.** `set_big_words` with `look: "glow"`, `font: "Inter:800"`, `color: "#E4E4EA"`, `position: 0.17`, `overlap: true`, `transitions: false`, on the speaker's name or the one word the clip is about (use `{id, text}` to fix a misheard name). The words said before it type in small above.
8. **Graphics.** `add_graphics`:
   - `phone` over the opening sentence that names the course, product or brand: `title` = its name (1–2 words), `kicker` = a small word above ("the").
   - `chip` with `place: "beside"` in caps on the name and on the feeling word ("MASTERCLASS", "EXCITED").
   - Scenes, 1–2 in the middle, 2–4 s each: `scene` plus `chart` (`trend: "down"` for a problem or a crash, `"up"` for growth) or `orbit` (3–7 short words: the ideas of the clip).
   - Leave the speaker on screen at least half the time.
9. `look` at the phone, each scene's middle and the big word. Check:
   - the phone title reads above the head
   - chips don't cover the face
   - orbit pills don't run off the edges

   Fix and look again.
- **Sound, before exporting.** `set_sound` with `music: "ambient"`, `music_volume: 1.0`. Effects are on by default: whooshes on transitions, pops as graphics land, impacts on big words. If the person has their own track, pass its file path as `music` instead.
10. `export` and tell the person where the file is and what you did.
