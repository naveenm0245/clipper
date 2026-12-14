---
name: reel-tidy
description: Tidy a clip without restyling it. Removes ums and uhs, false starts, repeated takes, long pauses and the dead air at both ends, levels the voice and gives a light colour fix. No graphics and no music; captions only if wanted. Uses the reel-engine MCP tools. Use when the person wants filler words removed, a clip cleaned up, tightened or "just tidied", or wants their own look kept.
---

# Just tidy it

The person wants their video as it is, only cleaner. Change nothing they didn't ask for.

1. `open_clip` with the path the person gave, then `transcribe`.
2. **Ask once** with `ask_user`, unless they already said: "Add captions too?" Options: "Yes, simple captions", "No captions".
3. **Clean the speech.** Read the whole transcript. Remove with `cut` `remove_words`:
   - fillers: um, uh, er, ah, hmm, and "like", "you know", "I mean", "so", "basically", "actually" when they carry no meaning (keep them when they do: "I like it", "you know the answer")
   - false starts and restarts: keep the finished version ("we, we went" → "we went")
   - repeated takes: the same sentence said twice; keep the last complete one
   - asides the speaker clearly abandoned ("wait, let me start again")
   Don't cut words that change the meaning, and keep the speaker's voice: this is a tidy, not a rewrite.
4. **Pauses.** `cut` with `remove_pauses: true` and `min_pause: 0.5` (a natural pace, not a jump-cut one). Use 0.35 if the person asked for it tight.
5. **Light polish.** `set_theme` with `grade: "natural"`. If they said yes to captions: `set_captions` with `style: "clean"`, `position: 0.8`. Otherwise `style: "off"`.
6. `look` at 4–6 times, around the biggest cuts. Check the cuts don't land mid-word and nothing jumps oddly. Put back a cut that sounds wrong with `undo`, or re-cut a narrower range.
7. `export`. Tell the person:
   - the length before and after
   - how many fillers, false starts and repeated takes you removed, with 2–3 examples in their own words
   - anything you kept on purpose
