# ReelGen

ReelGen turns a raw talking-head clip into a finished vertical short (Reels, Shorts, TikTok):
cuts, captions, big words, graphics, music and a colour grade, edited by Claude through an MCP
engine that runs on your own computer. This repo has the website (54 pages: home, SEO pages,
style pages, docs, account/download/desktop/mcp, legal), the API, the engine and the Mac app.

```
web/    Next.js 16 (App Router) → Cloudflare Workers via @opennextjs/cloudflare
api/    Hono on Cloudflare Workers, D1 (clipper-db), R2 (clipper-media)
engine/ the video engine: an MCP server that edits clips on this Mac (see below)
desktop/ the Mac app for non-technical users: drop a clip, pick a style, get a video
media/ local copy of every image/video (gitignored; the site uses the live copies on R2)
```

## Run locally

```sh
bun install
bun --cwd api run db:migrate:local
bun --cwd api run dev      # http://localhost:8790  (R2 binding is remote: reads the real bucket)
bun --cwd web run dev      # http://localhost:3000  (/api/* is rewritten to the API)
```

## How the frontend is organised

- `web/src/app/(home)` – homepage. Sections are in `components/sections/*` (Header, Skills,
  AppDemo, BeforeAfter, CloneStyle, Compare, Pricing, Mcp, Faq, …).
- `web/src/app/(site)`, `(skill)`, `(docs)` – the other pages, one `page.tsx` each. Every group
  has its own root layout because the pages differ in `<html>` attributes, CSS bundle and fonts.
  Links are plain `<a>`, so moving between groups is a full page load.
- `web/src/components/site/*` – shared headers (6 variants) and the footer.
- `web/src/styles/*.css` – compiled CSS (base, home, skill, docs).
  Classes like `data-astro-cid-*` are kept in the markup because the CSS is scoped by them.
- `web/src/components/HeroReveal.tsx` – scroll-driven hero, ported to `motion`.
- `web/src/behaviors/*` – page scripts (DOM-driven), run once after hydration by
  `components/Behaviors.tsx` (home) and `components/PageScripts.tsx` (other pages).
- `web/src/lib/media.ts` – `m("/k/cut.webp")` builds media URLs from `NEXT_PUBLIC_MEDIA_URL`.

## API (Hono)

| Route | What |
| --- | --- |
| `GET /pricing` | Launch tiers, sold counts (D1), region discount (`DISCOUNT_COUNTRIES`), cached 30 s per isolate |
| `GET /me` | Session from `oe_session` cookie (D1); 401 when logged out |
| `POST /auth/logout` | Deletes the session |
| `GET /releases/latest` | Reads `releases/latest.json` from R2 for the download page |
| `GET /media/*` | Streams R2 with Range support |
| `/auth/google/start`, `/account/buy`, `POST /checkout`, `/checkout/razorpay/verify` | **501 stubs**: wire Google OAuth and payments here |

Pricing data lives in D1: `price_tiers` and `settings` (`launch`, `launch_ends_at`, prices).

## Notes

- **Countdowns** count to the real `launch_ends_at` in D1.
- **Slots left** come from real paid orders in D1.
- Auth and checkout are stubs (see above).

## Before going live

Replace the logo, mascots, demo videos and images in `media/` with ReelGen's own, and upload them
with `bun --cwd api run media:upload`.

Images and videos are live at `https://reelgen-media.fdrop.cc` (public R2 bucket `reelgen-media`),
so the site runs without the `media/` folder. To serve them from your own bucket, upload with
`MEDIA_BUCKET=<name> bun --cwd api run media:upload` and set `NEXT_PUBLIC_MEDIA_URL`. Packaging the Mac
app still needs `media/logo.webp` and `media/styles/`.

## Video engine (`engine/`)

An MCP server that turns a raw talking-head clip into a finished 1080x1920 short, on this
computer. The product name (`APP_NAME` in `engine/src/config.ts`) sets the data and export folders.

Tools: `open_clip`, `transcribe`, `get_transcript`, `cut` (pauses, words by id), `set_captions`
(designed: serif / stack / tag / pill / build / block / page; basic: bold / clean / karaoke / minimal),
`set_big_words` (key words behind the speaker: glow, block, marquee or retro look), `set_theme`
(colour grade and accent; `backdrop` replaces the room), `add_graphics` (chips, quotes, titles,
frames, numbers, scenes, line graphics, UI pieces, charts and more, tied to word ids), `add_list`
(checklist cards that tick when said), `set_sound` (generated music beds or your own track, ducked
under the voice, plus synthesised effects on every transition and graphic), `set_framing` (crop
position for landscape sources), `look` (stills as an image), `export`, `undo`, `list_projects`.
`bun scripts/compare.ts <before> <ours> <theirs> <strip.jpg>` scores an edit against a reference. Captions and big words take any Google Fonts family (`font`,
`accent_font`, e.g. "Montserrat:800"); fonts download once to `~/Library/Caches/reel-engine/fonts`.
Recipes Claude follows: `engine/skills/*/SKILL.md`.

How it works: whisper.cpp gives word timing; ffmpeg cuts and reframes ("base" video, cached per
edit); macOS Vision cuts the speaker out of every frame (`engine/native/mac/segment.swift`,
cached); a Skia canvas composites each frame (video, big word, speaker, captions, camera) and
ffmpeg encodes. Projects live in `~/Library/Application Support/ReelGen/`, exports in
`~/Movies/ReelGen/`.

Setup on this Mac (dev):

```sh
brew install ffmpeg whisper-cpp
bun install
bun --cwd engine run build:native      # Swift helper for the speaker cut-out
```

Then open Claude Code in this repo: `.mcp.json` offers the `reel-engine` server and
`.claude/skills` has `/reel-captions` and `/reel-billboard`. Try:
`/reel-billboard ~/Desktop/take1.mov cut the pauses first`.

Smoke test without Claude: `bun --cwd engine run smoke <clip> <outdir> [bold|clean|karaoke]`
(`BIG=1` adds big words, `SKIP_EXPORT=1` stops after the stills).

Speed on an M4: a 53 s clip transcribes in ~1 s, the speaker cut-out takes ~100 s the first
time, export takes 15 s (captions) to 35 s (big words). The speech model (148 MB) downloads on
first use.

## Desktop app (`desktop/`)

Electron + React. Same engine and skills as the MCP edition, with none of it on show:

- Home: a sidebar (Dashboard, Projects, the AI mode, Settings, account), "What video are we making
  today?" with a composer (describe it, drop footage, pick a style), quick chips, the styles shelf
  and recent projects.
- Editor, one tab per project: a rail with Library / Styles (redo the video in another style) /
  Projects, the 9:16 preview, a read-only timeline (Captions, Graphics, Video, Music) drawn from the
  engine's `timeline.json` (written by `engine/src/view.ts` on every save) and the chat on the right:
  "Working…", "Ran N steps", questions as buttons, next steps, Export (⌘E).
- Dark by default, light theme from the top bar. The style cards play `media/styles/<id>.mp4` when
  present.

- `src/main/engine.ts` starts `engine/src/server.ts` with Bun and talks to it over MCP (stdio),
  exactly like Claude Code does.
- `src/main/agent.ts` runs Claude (`claude-opus-5-5`) in a tool loop: the style's `SKILL.md` (plus
  `reel-captions` for its first steps) is the system prompt, the engine's tools are the tools, and
  an `ask_user` tool becomes buttons in the window. Steps, stills from `look` and the exported
  video are sent to the window as events.
Three ways for the AI to run, chosen in Settings:

- **My Claude plan** (default when Claude Code is on the Mac and signed in). Each job runs the
  person's own `claude` in print mode (`desktop/src/main/claudecode.ts`): stream-json in and out,
  our engine as the only tools (`--tools ""`, `--strict-mcp-config`, `--setting-sources project`, so
  none of their shell, files, MCP servers or hooks), the style recipe appended to the system
  prompt, and questions through a localhost MCP server inside the app (`askserver.ts`,
  `ask_user`). Steps, stills, the timeline and the export show in our window; follow-ups go to the
  same process, or `--resume` after a stop. The app never shows a Claude login or touches the
  sign-in: it only reads `claude auth status`. Usage counts toward their Claude plan. Not
  confirmed with Anthropic that a third-party app may run on a person's subscription this way.

- **ReelGen AI** (included with a plan). The app signs in like a TV app: it shows a code and
  opens `/device/?code=…` on the site, where the signed-in person approves it. The app keeps a
  token (encrypted with the keychain) and points the Anthropic SDK at our API's `/ai/v1/messages`,
  which checks the token and plan, allows only our models, counts tokens per person per day
  (`AI_DAILY_INPUT_TOKENS` / `AI_DAILY_OUTPUT_TOKENS`), and streams Anthropic's reply straight
  through. The Anthropic key is a Worker secret and never reaches the app.
- **Open in my Claude app** (hand-over). One click adds the engine to Claude Desktop
  (`claude_desktop_config.json`, backed up first, then Claude restarts) or to Claude Code
  (`claude mcp add`, the recipes as `/reelgen-<style>` skills, the tools allowed). Make it then
  copies the request and opens Claude. Claude Desktop has no skills, so the engine serves the
  recipes itself: the `style_guide` tool, a `style-<id>` prompt per style, and `choose_file`
  (a Finder window) for people who can't type a path.

```sh
bun install
bun --cwd desktop run dev      # or: run build, then electron .
```

Environment for development: `CLIPPER_API_URL` (default `http://localhost:8790`),
`CLIPPER_DIRECT_CLAUDE=1` (skip sign-in, use this Mac's `ant auth login`), and for tests
`CLIPPER_CONNECT_HOME` (a fake home for the Claude configs), `CLIPPER_CLAUDE_BIN`,
`CLIPPER_USER_DATA`, `CLIPPER_NO_BROWSER=1`.

To turn on the included AI in production: `wrangler d1 migrations apply clipper-db --remote`,
`wrangler secret put ANTHROPIC_API_KEY`, set `SITE_URL` to the site, then `wrangler deploy`.

### Package the Mac app

```sh
desktop/scripts/build-tools.sh     # once: portable ffmpeg, whisper and Swift helpers (needs cmake)
bun --cwd desktop run package      # desktop/dist/ReelGen-<version>-arm64.dmg, signed and notarized
SMOKE_ENGINE=<ReelGen.app>/Contents/Resources/engine bun engine/scripts/smoke.ts <clip> <outdir>
```

Apple silicon, macOS 14+. The app carries Bun, ffmpeg, whisper and the engine.

## Private preview (`preview/`)

One worker (`reelgen-preview`, workers.dev) with the exported site, the API, R2 media and `/share/`
(Mac app and skills). Everything is 404 without the key: open `/share/?k=<ACCESS_KEY>` once and a
cookie keeps you in. The key is in `preview/.dev.vars` (gitignored) and a Worker secret; change the
secret to shut everyone out.

```sh
bun preview/scripts/build.ts && (cd preview && ../web/node_modules/.bin/wrangler deploy)
# new app build: wrangler r2 object put clipper-media/preview/ReelGen-<version>-arm64.dmg --file … --remote
```
