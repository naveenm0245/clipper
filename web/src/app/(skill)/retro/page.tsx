import type { Metadata } from "next";
import PageScripts from "@/components/PageScripts";
import SkillHeader from "@/components/site/SkillHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { m } from "@/lib/media";

export const metadata: Metadata = {
  "title": "Retro: 1980s Poster-Collage Videos from Your Voice | ReelGen",
  "description": "Retro turns your voice into a 1980s poster collage: a new poster scene on every phrase, chunky headlines, warm film grade and grain. One line in your AI.",
  "alternates": {
    "canonical": "/retro/"
  },
  "openGraph": {
    "title": "Retro: 1980s Poster-Collage Videos from Your Voice | ReelGen",
    "description": "Retro turns your voice into a 1980s poster collage: a new poster scene on every phrase, chunky headlines, warm film grade and grain. One line in your AI.",
    "type": "website",
    "url": "/retro/",
    "siteName": "ReelGen",
    "images": [
      "/og.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Retro: 1980s Poster-Collage Videos from Your Voice | ReelGen",
    "description": "Retro turns your voice into a 1980s poster collage: a new poster scene on every phrase, chunky headlines, warm film grade and grain. One line in your AI.",
    "images": [
      "/og.jpg"
    ]
  }
};

export default function RetroPage() {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@1&display=swap" precedence="default" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Organization\",\"@id\":\"https://reelgenai.com/#org\",\"name\":\"ReelGen\",\"url\":\"https://reelgenai.com/\",\"logo\":\"https://reelgen-media.fdrop.cc/logo.webp\",\"email\":\"contact@reelgenai.com\"},{\"@type\":\"SoftwareApplication\",\"@id\":\"https://reelgenai.com/#app\",\"name\":\"ReelGen\",\"applicationCategory\":\"MultimediaApplication\",\"applicationSubCategory\":\"Video editor\",\"operatingSystem\":\"macOS 12 or later, Windows 10, Windows 11\",\"url\":\"https://reelgenai.com/\",\"image\":\"https://reelgenai.com/og.jpg\",\"description\":\"A desktop video editor that lets Claude Code, Codex, Antigravity or OpenCode cut, caption, animate, mix and grade your video on a real timeline.\",\"publisher\":{\"@id\":\"https://reelgenai.com/#org\"},\"offers\":[{\"@type\":\"Offer\",\"name\":\"Lifetime\",\"price\":\"99\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"},{\"@type\":\"Offer\",\"name\":\"Yearly\",\"price\":\"99\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"},{\"@type\":\"Offer\",\"name\":\"Monthly\",\"price\":\"29\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"}]},{\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"What do I type?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"The skill and your clip: /reelgen-retro ~/Desktop/take1.mov. Or ask in plain words, like \\\"make a Retro video from my voiceover\\\".\"}},{\"@type\":\"Question\",\"name\":\"Do I need to be on camera?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. Retro is faceless by default and only uses your voice. Speaker mode cuts you out and puts you in front of every scene.\"}},{\"@type\":\"Question\",\"name\":\"Which sizes can I get?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Square 1:1 by default, or vertical 9:16.\"}},{\"@type\":\"Question\",\"name\":\"Does it work on Windows?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. The default faceless Retro needs no cut-out of you, so it works on Mac and Windows.\"}},{\"@type\":\"Question\",\"name\":\"Can I change the result?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Ask in plain words: other headlines, other backdrops, no music. Your AI edits the same project and exports again.\"}},{\"@type\":\"Question\",\"name\":\"Which AI apps does it work in?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Claude Code and Claude Desktop, on Mac and Windows. ReelGen does not sell AI credits: the editing runs on your own plan.\"}},{\"@type\":\"Question\",\"name\":\"Does it upload my video?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. Your footage, the render and the export all stay on your computer.\"}}]},{\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"ReelGen\",\"item\":\"https://reelgenai.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Retro\",\"item\":\"https://reelgenai.com/retro/\"}]}]}" }} />
      <SkillHeader />
      <main data-astro-cid-h55xz666="">
        <section className="k-wrap lc-hero" data-astro-cid-h55xz666="">
          <div className="lc-hero-text" data-astro-cid-h55xz666="">
            <nav className="k-seo-crumbs" aria-label="Breadcrumb" data-astro-cid-h55xz666="">
              <a href="/" data-astro-cid-h55xz666="">
                ReelGen
              </a>
              <span aria-hidden="true" data-astro-cid-h55xz666="">
                /
              </span>
              <a href="/#skills" data-astro-cid-h55xz666="">
                Skills
              </a>
              <span aria-hidden="true" data-astro-cid-h55xz666="">
                /
              </span>
              <span data-astro-cid-h55xz666="">
                Retro
              </span>
            </nav>
            <span className="k-label" data-astro-cid-h55xz666="">
              <span className="k-ico" data-astro-cid-h55xz666="">
                <img src={m("/k/hue.webp")} alt="" data-astro-cid-h55xz666="" />
              </span>
              Skill 6 of 9
            </span>
            <h1 data-astro-cid-h55xz666="">
              Retro
            </h1>
            <p className="lc-accent" data-astro-cid-h55xz666="">
              A new 1980s poster scene on every phrase.
            </p>
            <p className="lc-intro" data-astro-cid-h55xz666="">
              A retro collage in warm film colour. Every phrase gets its own poster scene, with chunky vintage headlines, printed backdrops, grain and a 16 fps film cadence, and nothing ever sits still. Paste your clip into Claude Code or Claude Desktop, type one line, and Retro makes the video on your computer.
            </p>
            <button type="button" className="lc-cmd" data-copy="/reelgen-retro ~/Desktop/take1.mov" aria-label="Copy the Retro command" data-astro-cid-h55xz666="">
              <span className="lc-cmd-caret" aria-hidden="true" data-astro-cid-h55xz666="">
                {">"}
              </span>
              <code data-astro-cid-h55xz666="">
                {"/reelgen-retro ~/Desktop/take1.mov"}
              </code>
              <span className="lc-cmd-copy" data-copy-label="" data-astro-cid-h55xz666="">
                Copy
              </span>
            </button>
            <div className="k-hero-cta lc-cta" data-astro-cid-h55xz666="">
              <a className="k-btn dark" href="/#pricing" data-astro-cid-h55xz666="">
                Get ReelGen →
              </a>
              <a className="k-btn light" href="#before-after" data-astro-cid-h55xz666="">
                See real reels
              </a>
            </div>
            <ul className="lc-facts" data-astro-cid-h55xz666="">
              <li data-astro-cid-h55xz666="">
                <b data-astro-cid-h55xz666="">
                  1–3 s
                </b>
                <span data-astro-cid-h55xz666="">
                  per scene
                </span>
              </li>
              <li data-astro-cid-h55xz666="">
                <b data-astro-cid-h55xz666="">
                  1:1
                </b>
                <span data-astro-cid-h55xz666="">
                  or 9:16
                </span>
              </li>
              <li data-astro-cid-h55xz666="">
                <b data-astro-cid-h55xz666="">
                  A few min
                </b>
                <span data-astro-cid-h55xz666="">
                  on your computer
                </span>
              </li>
            </ul>
          </div>
          <div className="lc-phone-wrap" data-astro-cid-h55xz666="">
            <figure className="lc-phone" data-astro-cid-h55xz666="">
              <video src={m("/styles/retro.mp4")} poster={m("/styles/retro.jpg")} muted loop playsInline autoPlay preload="metadata" aria-label="A reel made with Retro" data-hero-video="" data-astro-cid-h55xz666="" data-muted=""></video>
            </figure>
            <button type="button" className="lc-sound" data-hero-sound="" aria-pressed="false" data-astro-cid-h55xz666="">
              <svg className="off" viewBox="0 0 16 16" aria-hidden="true" data-astro-cid-h55xz666="">
                <path d="M2.5 6h2.2L8 3.2v9.6L4.7 10H2.5z" fill="currentColor" data-astro-cid-h55xz666="" />
                <path d="M11 6l3 4M14 6l-3 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" data-astro-cid-h55xz666="" />
              </svg>
              <svg className="on" viewBox="0 0 16 16" aria-hidden="true" data-astro-cid-h55xz666="">
                <path d="M2.5 6h2.2L8 3.2v9.6L4.7 10H2.5z" fill="currentColor" data-astro-cid-h55xz666="" />
                <path d="M10.5 5.5a3.5 3.5 0 0 1 0 5M12.3 3.8a6 6 0 0 1 0 8.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" data-astro-cid-h55xz666="" />
              </svg>
              <span data-hero-sound-label="" data-astro-cid-h55xz666="">
                Tap for sound
              </span>
            </button>
          </div>
        </section>
        <section className="k-wrap k-sec" id="before-after" data-astro-cid-h55xz666="">
          <div className="k-head center" data-astro-cid-h55xz666="">
            <span className="k-label" data-astro-cid-h55xz666="">
              <span className="k-ico" data-astro-cid-h55xz666="">
                <img src={m("/k/hue.webp")} alt="" loading="lazy" data-astro-cid-h55xz666="" />
              </span>
              Before and after
            </span>
            <h2 data-astro-cid-h55xz666="">
              The same clip, before and after Retro.
            </h2>
            <p data-astro-cid-h55xz666="">
              Left: the raw clip as it was filmed. Right: the reel Retro made from it. Tap either one for sound.
            </p>
          </div>
          <div className="lc-ba" data-astro-cid-h55xz666="">
            <figure data-astro-cid-h55xz666="">
              <button type="button" className="lc-ba-stage" data-ba-tap="" aria-pressed="false" aria-label="Play the raw clip with sound" data-astro-cid-h55xz666="">
                <video src={m("/compare/before-interview.mp4")} poster={m("/compare/before-interview.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-h55xz666="" data-muted=""></video>
              </button>
              <figcaption data-astro-cid-h55xz666="">
                <span className="lc-chip" data-astro-cid-h55xz666="">
                  Before
                </span>
                Raw clip · 0:27
              </figcaption>
            </figure>
            <span className="lc-ba-arrow" aria-hidden="true" data-astro-cid-h55xz666="">
              →
            </span>
            <figure data-astro-cid-h55xz666="">
              <button type="button" className="lc-ba-stage" data-ba-tap="" aria-pressed="false" aria-label="Play the Retro reel with sound" data-astro-cid-h55xz666="">
                <video src={m("/compare/after-retro.mp4")} poster={m("/compare/after-retro.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-h55xz666="" data-muted=""></video>
              </button>
              <figcaption data-astro-cid-h55xz666="">
                <span className="lc-chip after" data-astro-cid-h55xz666="">
                  After
                </span>
                Retro reel · 0:27
              </figcaption>
            </figure>
          </div>
        </section>
        <section className="k-wrap k-sec" id="real-reels" data-wall="" data-astro-cid-m4uba6fr="">
          <div className="k-head split" data-astro-cid-m4uba6fr="">
            <div data-astro-cid-m4uba6fr="">
              <span className="k-label" data-astro-cid-m4uba6fr="">
                <span className="k-ico" data-astro-cid-m4uba6fr="">
                  <img src={m("/k/echo.webp")} alt="" loading="lazy" data-astro-cid-m4uba6fr="" />
                </span>
                Real Retro reels
              </span>
              <h2 data-astro-cid-m4uba6fr="">
                A real raw clip, a real Retro reel.
              </h2>
            </div>
            <div className="k-head-side" data-astro-cid-m4uba6fr="">
              <p data-astro-cid-m4uba6fr="">
                Made from the raw clip in its corner with Retro, with the speaker in front of every scene. Tap it to hear it.
              </p>
            </div>
          </div>
          <div className="wl few" style={{ "--n": "1" }} data-astro-cid-m4uba6fr="">
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Retro reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/w4-after.mp4")} poster={m("/wall/w4-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/w4-before.mp4")} poster={m("/wall/w4-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                  <span className="wl-tag" data-astro-cid-m4uba6fr="">
                    Before
                  </span>
                </span>
                <span className="wl-sound" aria-hidden="true" data-astro-cid-m4uba6fr="">
                  <svg className="off" viewBox="0 0 16 16" data-astro-cid-m4uba6fr="">
                    <path d="M2.5 6h2.2L8 3.2v9.6L4.7 10H2.5z" fill="currentColor" data-astro-cid-m4uba6fr="" />
                    <path d="M11 6l3 4M14 6l-3 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" data-astro-cid-m4uba6fr="" />
                  </svg>
                  <svg className="on" viewBox="0 0 16 16" data-astro-cid-m4uba6fr="">
                    <path d="M2.5 6h2.2L8 3.2v9.6L4.7 10H2.5z" fill="currentColor" data-astro-cid-m4uba6fr="" />
                    <path d="M10.5 5.5a3.5 3.5 0 0 1 0 5M12.3 3.8a6 6 0 0 1 0 8.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" data-astro-cid-m4uba6fr="" />
                  </svg>
                </span>
              </button>
              <figcaption data-astro-cid-m4uba6fr="">
                <b data-astro-cid-m4uba6fr="">
                  Retro
                </b>
              </figcaption>
            </figure>
          </div>
        </section>
        <section className="k-wrap k-sec" id="inside" data-astro-cid-h55xz666="">
          <div className="k-head split" data-astro-cid-h55xz666="">
            <div data-astro-cid-h55xz666="">
              <span className="k-label" data-astro-cid-h55xz666="">
                <span className="k-ico" data-astro-cid-h55xz666="">
                  <img src={m("/k/nova.webp")} alt="" loading="lazy" data-astro-cid-h55xz666="" />
                </span>
                What's inside
              </span>
              <h2 data-astro-cid-h55xz666="">
                What makes a Retro video.
              </h2>
            </div>
            <div className="k-head-side" data-astro-cid-h55xz666="">
              <p data-astro-cid-h55xz666="">
                A new scene on every phrase, never longer than three seconds, joined by pushes, zooms and whips instead of hard cuts.
              </p>
            </div>
          </div>
          <div className="lc-feats" data-astro-cid-h55xz666="">
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/retro/scenes.mp4")} poster={m("/retro/scenes.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="A new poster on every phrase" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                A new poster on every phrase
              </h3>
              <p data-astro-cid-h55xz666="">
                Every line gets its own scene, one to three seconds long, so the video never stands still.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/retro/headlines.mp4")} poster={m("/retro/headlines.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="Chunky vintage headlines" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                Chunky vintage headlines
              </h3>
              <p data-astro-cid-h55xz666="">
                Tall, condensed poster type in red or cream, with a 3D shadow and print grain.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/retro/backdrops.mp4")} poster={m("/retro/backdrops.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="Printed backdrops" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                Printed backdrops
              </h3>
              <p data-astro-cid-h55xz666="">
                Poster colours, stripes, checks, sunbursts, paper and felt, in deep retro colours.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/retro/speaker.mp4")} poster={m("/retro/speaker.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="You in front, if you want" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                You in front, if you want
              </h3>
              <p data-astro-cid-h55xz666="">
                Faceless by default; in speaker mode you are cut out and stand in front of every scene.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/retro/sunset.mp4")} poster={m("/retro/sunset.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="Warm film look" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                Warm film look
              </h3>
              <p data-astro-cid-h55xz666="">
                A warm grade, deep blacks, soft glow, fine moving grain and a 16 fps film cadence.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/retro/titles.mp4")} poster={m("/retro/titles.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="Subtitles and stamps" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                Subtitles and stamps
              </h3>
              <p data-astro-cid-h55xz666="">
                Cream subtitles with a dark outline, stamps slammed down and counters that flip.
              </p>
            </article>
          </div>
        </section>
        <section className="k-wrap k-sec" id="how" data-astro-cid-h55xz666="">
          <div className="k-head center" data-astro-cid-h55xz666="">
            <span className="k-label" data-astro-cid-h55xz666="">
              <span className="k-ico" data-astro-cid-h55xz666="">
                <img src={m("/k/cut.webp")} alt="" loading="lazy" data-astro-cid-h55xz666="" />
              </span>
              How it works
            </span>
            <h2 data-astro-cid-h55xz666="">
              One line in. A finished reel out.
            </h2>
            <p data-astro-cid-h55xz666="">
              This is what happens after you type the command. You don't touch a timeline.
            </p>
          </div>
          <ol className="lc-steps" data-astro-cid-h55xz666="">
            <li data-astro-cid-h55xz666="">
              <span className="lc-n" data-astro-cid-h55xz666="">
                1
              </span>
              <div data-astro-cid-h55xz666="">
                <h3 data-astro-cid-h55xz666="">
                  Type one line
                </h3>
                <p data-astro-cid-h55xz666="">
                  In Claude Code or Claude Desktop: the skill and your clip or voiceover. Or ask in plain words for a Retro video.
                </p>
              </div>
            </li>
            <li data-astro-cid-h55xz666="">
              <span className="lc-n" data-astro-cid-h55xz666="">
                2
              </span>
              <div data-astro-cid-h55xz666="">
                <h3 data-astro-cid-h55xz666="">
                  It checks your script
                </h3>
                <p data-astro-cid-h55xz666="">
                  It reads your words line by line and plans one scene per phrase, as a storyboard first.
                </p>
              </div>
            </li>
            <li data-astro-cid-h55xz666="">
              <span className="lc-n" data-astro-cid-h55xz666="">
                3
              </span>
              <div data-astro-cid-h55xz666="">
                <h3 data-astro-cid-h55xz666="">
                  It builds the posters
                </h3>
                <p data-astro-cid-h55xz666="">
                  Backdrops, headlines and stamps for every phrase, each scene one to three seconds.
                </p>
              </div>
            </li>
            <li data-astro-cid-h55xz666="">
              <span className="lc-n" data-astro-cid-h55xz666="">
                4
              </span>
              <div data-astro-cid-h55xz666="">
                <h3 data-astro-cid-h55xz666="">
                  It adds the motion
                </h3>
                <p data-astro-cid-h55xz666="">
                  Parallax on every layer, a slow push-in, a shake on the impact words and a transition into every scene.
                </p>
              </div>
            </li>
            <li data-astro-cid-h55xz666="">
              <span className="lc-n" data-astro-cid-h55xz666="">
                5
              </span>
              <div data-astro-cid-h55xz666="">
                <h3 data-astro-cid-h55xz666="">
                  It checks its own work
                </h3>
                <p data-astro-cid-h55xz666="">
                  It looks at stills of the scenes before the final render.
                </p>
              </div>
            </li>
            <li data-astro-cid-h55xz666="">
              <span className="lc-n" data-astro-cid-h55xz666="">
                6
              </span>
              <div data-astro-cid-h55xz666="">
                <h3 data-astro-cid-h55xz666="">
                  You get the MP4
                </h3>
                <p data-astro-cid-h55xz666="">
                  With the film grade, sound effects on every cut and music under your voice.
                </p>
              </div>
            </li>
          </ol>
        </section>
        <section className="k-wrap k-sec lc-two" data-astro-cid-h55xz666="">
          <div className="lc-card" data-astro-cid-h55xz666="">
            <span className="k-label" data-astro-cid-h55xz666="">
              <span className="k-ico" data-astro-cid-h55xz666="">
                <img src={m("/k/hue.webp")} alt="" loading="lazy" data-astro-cid-h55xz666="" />
              </span>
              Colour
            </span>
            <h2 data-astro-cid-h55xz666="">
              Deep sets, bright accents.
            </h2>
            <p data-astro-cid-h55xz666="">
              Maroon, navy, charcoal and forest sets with red, royal blue, mustard, kelly green and cream. No neon, no purple.
            </p>
            <p className="lc-custom" data-astro-cid-h55xz666="">
              <b data-astro-cid-h55xz666="">
                Fully customizable.
              </b>
              {" "}Ask Claude in plain words for another colour, font, word or size, and it changes the reel.
            </p>
            <div className="lc-looks" data-astro-cid-h55xz666="">
              <figure data-astro-cid-h55xz666="">
                <img src={m("/retro/scenes.jpg")} alt="A Retro reel: Sunburst" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
                <figcaption data-astro-cid-h55xz666="">
                  <b data-astro-cid-h55xz666="">
                    Sunburst
                  </b>
                  <span data-astro-cid-h55xz666="">
                    Poster colour
                  </span>
                </figcaption>
              </figure>
              <figure data-astro-cid-h55xz666="">
                <img src={m("/retro/backdrops.jpg")} alt="A Retro reel: Stripes" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
                <figcaption data-astro-cid-h55xz666="">
                  <b data-astro-cid-h55xz666="">
                    Stripes
                  </b>
                  <span data-astro-cid-h55xz666="">
                    Printed backdrop
                  </span>
                </figcaption>
              </figure>
              <figure data-astro-cid-h55xz666="">
                <img src={m("/retro/sunset.jpg")} alt="A Retro reel: Sunset" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
                <figcaption data-astro-cid-h55xz666="">
                  <b data-astro-cid-h55xz666="">
                    Sunset
                  </b>
                  <span data-astro-cid-h55xz666="">
                    Speaker mode
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
          <div className="lc-card" data-astro-cid-h55xz666="">
            <span className="k-label" data-astro-cid-h55xz666="">
              <span className="k-ico" data-astro-cid-h55xz666="">
                <img src={m("/k/echo.webp")} alt="" loading="lazy" data-astro-cid-h55xz666="" />
              </span>
              Your footage
            </span>
            <h2 data-astro-cid-h55xz666="">
              What works best.
            </h2>
            <p data-astro-cid-h55xz666="">
              Retro works from your voice, so the rules are easy:
            </p>
            <ul className="lc-tips" data-astro-cid-h55xz666="">
              <li data-astro-cid-h55xz666="">
                A voiceover or any talking clip: by default only the audio is used.
              </li>
              <li data-astro-cid-h55xz666="">
                For speaker mode, film every shot framed the same way, with room above your head.
              </li>
              <li data-astro-cid-h55xz666="">
                Short, punchy lines make the best scenes: one phrase, one poster.
              </li>
              <li data-astro-cid-h55xz666="">
                Choose any length; a 20-second script is a good start.
              </li>
              <li data-astro-cid-h55xz666="">
                Square 1:1 by default, vertical 9:16 on request.
              </li>
            </ul>
          </div>
        </section>
        <section className="k-wrap k-sec k-faq" id="faq" data-astro-cid-h55xz666="">
          <div className="k-faq-left" data-astro-cid-h55xz666="">
            <span className="k-label" data-astro-cid-h55xz666="">
              <span className="k-ico" data-astro-cid-h55xz666="">
                <img src={m("/k/echo.webp")} alt="" loading="lazy" data-astro-cid-h55xz666="" />
              </span>
              FAQ
            </span>
            <h2 data-astro-cid-h55xz666="">
              Retro questions.
            </h2>
            <p data-astro-cid-h55xz666="">
              More about ReelGen on the{" "}
              <a href="/#faq" data-astro-cid-h55xz666="">
                main FAQ
              </a>
              , or email{" "}
              <a href="mailto:contact@reelgenai.com" data-astro-cid-h55xz666="">
                contact@reelgenai.com
              </a>
              .
            </p>
          </div>
          <div className="k-faq-list" data-astro-cid-h55xz666="">
            <details open data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                What do I type?
              </summary>
              <p data-astro-cid-h55xz666="">
                The skill and your clip: /reelgen-retro ~/Desktop/take1.mov. Or ask in plain words, like "make a Retro video from my voiceover".
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                Do I need to be on camera?
              </summary>
              <p data-astro-cid-h55xz666="">
                No. Retro is faceless by default and only uses your voice. Speaker mode cuts you out and puts you in front of every scene.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                Which sizes can I get?
              </summary>
              <p data-astro-cid-h55xz666="">
                Square 1:1 by default, or vertical 9:16.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                Does it work on Windows?
              </summary>
              <p data-astro-cid-h55xz666="">
                Yes. The default faceless Retro needs no cut-out of you, so it works on Mac and Windows.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                Can I change the result?
              </summary>
              <p data-astro-cid-h55xz666="">
                Yes. Ask in plain words: other headlines, other backdrops, no music. Your AI edits the same project and exports again.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                Which AI apps does it work in?
              </summary>
              <p data-astro-cid-h55xz666="">
                Claude Code and Claude Desktop, on Mac and Windows. ReelGen does not sell AI credits: the editing runs on your own plan.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                Does it upload my video?
              </summary>
              <p data-astro-cid-h55xz666="">
                No. Your footage, the render and the export all stay on your computer.
              </p>
            </details>
          </div>
        </section>
        <section className="k-wrap k-sec" id="more-skills" data-astro-cid-h55xz666="">
          <div className="k-head split" data-astro-cid-h55xz666="">
            <div data-astro-cid-h55xz666="">
              <span className="k-label" data-astro-cid-h55xz666="">
                <span className="k-ico" data-astro-cid-h55xz666="">
                  <img src={m("/k/flow.webp")} alt="" loading="lazy" data-astro-cid-h55xz666="" />
                </span>
                More skills
              </span>
              <h2 data-astro-cid-h55xz666="">
                8 more looks, in the same app.
              </h2>
            </div>
            <div className="k-head-side" data-astro-cid-h55xz666="">
              <p data-astro-cid-h55xz666="">
                Every skill comes with ReelGen. Pick the one that fits the video you are making today.
              </p>
            </div>
          </div>
          <ul className="lc-more" data-astro-cid-h55xz666="">
            <li data-astro-cid-h55xz666="">
              <a href="/layercut/" className="lc-more-card" data-astro-cid-h55xz666="">
                <span className="lc-more-media" data-astro-cid-h55xz666="">
                  <img src={m("/styles/layercut.jpg")} alt="" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
                </span>
                <b data-astro-cid-h55xz666="">
                  Layercut
                </b>
                <span data-astro-cid-h55xz666="">
                  Word behind your head, plates and charts
                </span>
              </a>
            </li>
            <li data-astro-cid-h55xz666="">
              <a href="/spiral/" className="lc-more-card" data-astro-cid-h55xz666="">
                <span className="lc-more-media" data-astro-cid-h55xz666="">
                  <img src={m("/styles/spiral.jpg")} alt="" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
                </span>
                <b data-astro-cid-h55xz666="">
                  Spiral
                </b>
                <span data-astro-cid-h55xz666="">
                  Violet glass ribbon and cards behind you
                </span>
              </a>
            </li>
            <li data-astro-cid-h55xz666="">
              <a href="/eclipse/" className="lc-more-card" data-astro-cid-h55xz666="">
                <span className="lc-more-media" data-astro-cid-h55xz666="">
                  <img src={m("/styles/eclipse.jpg")} alt="" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
                </span>
                <b data-astro-cid-h55xz666="">
                  Eclipse
                </b>
                <span data-astro-cid-h55xz666="">
                  Giant blue words slam in behind your head
                </span>
              </a>
            </li>
            <li data-astro-cid-h55xz666="">
              <a href="/aurora/" className="lc-more-card" data-astro-cid-h55xz666="">
                <span className="lc-more-media" data-astro-cid-h55xz666="">
                  <img src={m("/styles/aurora.jpg")} alt="" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
                </span>
                <b data-astro-cid-h55xz666="">
                  Aurora
                </b>
                <span data-astro-cid-h55xz666="">
                  Gold word behind you, karaoke captions
                </span>
              </a>
            </li>
            <li data-astro-cid-h55xz666="">
              <a href="/explainer/" className="lc-more-card" data-astro-cid-h55xz666="">
                <span className="lc-more-media" data-astro-cid-h55xz666="">
                  <img src={m("/styles/explainer.jpg")} alt="" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
                </span>
                <b data-astro-cid-h55xz666="">
                  Explainer
                </b>
                <span data-astro-cid-h55xz666="">
                  Cards on a paper board, marks by hand
                </span>
              </a>
            </li>
            <li data-astro-cid-h55xz666="">
              <a href="/billboard/" className="lc-more-card" data-astro-cid-h55xz666="">
                <span className="lc-more-media" data-astro-cid-h55xz666="">
                  <img src={m("/styles/billboard.jpg")} alt="" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
                  <b className="lc-new" data-astro-cid-h55xz666="">
                    New
                  </b>
                </span>
                <b data-astro-cid-h55xz666="">
                  Billboard
                </b>
                <span data-astro-cid-h55xz666="">
                  One giant word behind you on every phrase
                </span>
              </a>
            </li>
            <li data-astro-cid-h55xz666="">
              <a href="/wine/" className="lc-more-card" data-astro-cid-h55xz666="">
                <span className="lc-more-media" data-astro-cid-h55xz666="">
                  <img src={m("/styles/wine.jpg")} alt="" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
                  <b className="lc-new" data-astro-cid-h55xz666="">
                    New
                  </b>
                </span>
                <b data-astro-cid-h55xz666="">
                  Wine
                </b>
                <span data-astro-cid-h55xz666="">
                  Wine-red studio, glass cards, a gold orb
                </span>
              </a>
            </li>
            <li data-astro-cid-h55xz666="">
              <a href="/vox-collage/" className="lc-more-card" data-astro-cid-h55xz666="">
                <span className="lc-more-media" data-astro-cid-h55xz666="">
                  <img src={m("/styles/vox-collage.jpg")} alt="" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
                  <b className="lc-new" data-astro-cid-h55xz666="">
                    New
                  </b>
                </span>
                <b data-astro-cid-h55xz666="">
                  Vox Collage
                </b>
                <span data-astro-cid-h55xz666="">
                  A story film from a script, no camera
                </span>
              </a>
            </li>
          </ul>
        </section>
        <section className="k-final lc-final" data-astro-cid-h55xz666="">
          <h2 data-astro-cid-h55xz666="">
            Make your first
            <br data-astro-cid-h55xz666="" />
            Retro reel.
          </h2>
          <p className="k-final-sub" data-astro-cid-h55xz666="">
            Retro comes with ReelGen, together with Layercut, Spiral, Eclipse, Aurora, Explainer, Billboard, Wine and Vox Collage. One payment for Lifetime, or monthly and yearly plans.
          </p>
          <div className="k-hero-cta" data-astro-cid-h55xz666="">
            <a className="k-btn dark" href="/#pricing" data-astro-cid-h55xz666="">
              See pricing
            </a>
            <a className="k-btn light" href="/#skills" data-astro-cid-h55xz666="">
              All 9 skills
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
      <PageScripts names={["wallCards","downloadLink","skillPage"]} />
    </>
  );
}
