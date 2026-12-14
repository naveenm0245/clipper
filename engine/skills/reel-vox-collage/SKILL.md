---
name: reel-vox-collage
description: Vox Collage, a story film from a topic or a script, no footage. Each fact becomes a scene on paper. Its key word or number is set huge in navy serif with a paper tag above and a line under. The scene sits on a torn powder-blue sky with paper clouds, cut-out photos with white sticker edges and torn photo strips. The info pieces are a height comparison, an icon grid, a pie card, a timeline, navy chips, and a map or document card. Hard cuts with a thump on each scene. Uses the reel-engine MCP tools (find_images, make_collage). Use when the person asks for Vox Collage, a Vox-style or collage explainer, a story film, or a video from a topic or script without a camera.
---

# Vox Collage film

1. **The story.** From the topic or the person's script, write 8–12 facts, one per scene, each a short line (numbers, places and dates make the strongest scenes). Split each line into:
   - `big`, the one word or number that carries it (410, Tallest, Race, 1929)
   - `tag`, the words before it ("they had")
   - `sub`, the words after it ("days to build it")
   Show the person a table (scene, tag / BIG / sub, what is on screen) and ask once if they want changes. If they gave a script, keep their words.
2. **Pictures.** `find_images` for each subject: the main object in its era ("Empire State Building 1931"), rivals, a skyline, a street, workers, a map. Use 2–4 queries per film, not one per scene; reuse the main object across scenes. Open the returned paths and choose:
   - For `hero` and `row`, a subject that stands clear against the sky or a plain backdrop. Buildings among buildings are fine if the sky shows above them: the sky is keyed out.
   - For `strips`, wide photos (skyline, street).
   - For `card` and `map`, any photo, map or document.
   - Results are public domain or CC0. If you pass `free_only: false`, tell the person which CC BY credits they must show.
   If the person has their own images, use their paths.
3. **Build.** `make_collage` with `name` and the scenes. Mix the scene kinds so something new comes every 3–4 s:
   - Opening and closing: `hero` + 2 `strips` (skyline over street) on the sky panel, so the world builds itself.
   - A comparison ("tallest", "race"): `row` of 2–4 cut-outs with `value` heights, `chip` sizes and `label` years, `panel: "paper"`.
   - A count of people or things: `icons` with a count and a `label` pill ("EACH FIGURE = 38 MEN").
   - A place: `map` (a map image) with `chips` for the names, or `card` for a photo or document.
   - The twist or the sombre beat: `panel: "night"` (the headline turns cream), with a `pie` if there is a share.
   - The last scene: `timeline` from one year to another.
   - `extras` are 1–3 small cut-outs placed by hand (a plane, a crane, a car) for life.
   Read the notes it returns: an image with no clear subject or sky is shown as a framed photo. Swap it for another if that looks wrong.
4. **Look.** `look` at the middle of every scene (8 times per call). Check:
   - the headline and its tag and line read, and nothing covers them
   - cut-outs are clean (no leftover sky or a cut-off top)
   - chips sit on what they label
   Fix with `make_collage` and `project` (it replaces the scenes), and look again. Show the person the stills and ask before exporting.
5. **Sound, before exporting.** `set_sound` with `music: "ambient"`, `music_volume: 0.6`. The thump on each scene, whooshes and pops are already cued. If the person has their own track, pass its path as `music`.
6. `export` and tell the person where the file is, how many scenes it has, and where the pictures came from (Wikimedia Commons, public domain or CC0).
