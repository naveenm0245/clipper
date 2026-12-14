---
name: reel-highlight
description: Best-moment short from a long video (a podcast, interview, webinar, talk or livestream). Finds the strongest 20–60 second moment that stands on its own, opens on its hook, cuts it tight and captions it, with a hook title at the start. Uses the reel-engine MCP tools. Use when the person gives a long recording and wants a clip, highlight, short or the best part of it.
---

# Best moment

1. `open_clip` with the path the person gave, then `transcribe`. Long recordings take a while: tell the person it is listening to the whole thing.
2. **Find the moment.** Read the whole transcript. Unless the person said what to look for, pick the moment a stranger scrolling would stop for:
   - it stands alone: no "as I said", no "that thing", no answer to a question they won't hear
   - it has a hook in its first sentence: a surprising claim, a number, a strong opinion, a story starting ("The worst hire I ever made…")
   - it pays off: a lesson, a punchline, a turn
   - 20–60 s of speech (aim for 30–45); the person can ask for a length
   If two moments are close, ask once with `ask_user` (or in plain words) and offer both, each as its first words and one line on why. Otherwise go ahead.
3. **Keep only it.** `cut` with `keep_words: ["w840-w1012"]`, start to end of the moment. Begin on the hook sentence, even if the speaker warmed up before it. Several ranges are fine when a side remark in the middle can go: list them in order.
4. **Tighten.** `cut` with `remove_pauses: true`, then `remove_words` for repeated takes, false starts and stray fillers inside the moment. With two or more speakers, cut a second speaker's short reactions ("yeah", "right", "mm") unless they carry the point.
5. **Framing.** In a wide two-person shot, `set_framing` on the person speaking most in the moment (x, y as fractions of the frame); otherwise leave `auto`. `look` once to check the face is centred.
6. **Captions.** `set_captions` with `style: "serif"` (calm, the default for podcasts and interviews) or `style: "pill"` for a busy background, `position: 0.78`, and `keywords` on one word per line.
7. **Hook title.** `add_graphics` with a `title` on the hook sentence's strongest 3–8 words (a full-screen line before the speaker appears), or a `frame` with a 3–5 word title over the first sentence if the speaker should stay on screen.
8. `set_theme` with `grade: "natural"`. Music only if the person asks (`ambient` at 0.12).
9. `look` at 6 times, then `export` with `file_name` set to a short name for the moment.
10. Tell the person:
   - where in the original the moment is (start and end time)
   - why you picked it, in one sentence
   - 1–2 other strong moments with their start times, so they can ask for those too

Follow-ups:
- "another one" or "the one at 12:40": `cut` with `restore_all: true`, then `keep_words` on the new moment, and redo steps 4–9.
- "make it shorter": cut the weakest sentences inside it.
