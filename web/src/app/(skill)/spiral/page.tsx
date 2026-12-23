import type { Metadata } from "next";
import PageScripts from "@/components/PageScripts";
import SkillHeader from "@/components/site/SkillHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { m } from "@/lib/media";

export const metadata: Metadata = {
  "title": "Spiral: Premium 10-Second Reels with a Glass Ribbon | ReelGen",
  "description": "Spiral makes a premium 10-second reel: a violet glass ribbon behind you, frosted cards behind your head and glass scenes in between. One line in your AI.",
  "alternates": {
    "canonical": "/spiral/"
  },
  "openGraph": {
    "title": "Spiral: Premium 10-Second Reels with a Glass Ribbon | ReelGen",
    "description": "Spiral makes a premium 10-second reel: a violet glass ribbon behind you, frosted cards behind your head and glass scenes in between. One line in your AI.",
    "type": "website",
    "url": "/spiral/",
    "siteName": "ReelGen",
    "images": [
      "/og.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Spiral: Premium 10-Second Reels with a Glass Ribbon | ReelGen",
    "description": "Spiral makes a premium 10-second reel: a violet glass ribbon behind you, frosted cards behind your head and glass scenes in between. One line in your AI.",
    "images": [
      "/og.jpg"
    ]
  }
};

export default function SpiralPage() {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@1&display=swap" precedence="default" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Organization\",\"@id\":\"https://reelgenai.com/#org\",\"name\":\"ReelGen\",\"url\":\"https://reelgenai.com/\",\"logo\":\"https://reelgen-media.fdrop.cc/logo.webp\",\"email\":\"contact@reelgenai.com\"},{\"@type\":\"SoftwareApplication\",\"@id\":\"https://reelgenai.com/#app\",\"name\":\"ReelGen\",\"applicationCategory\":\"MultimediaApplication\",\"applicationSubCategory\":\"Video editor\",\"operatingSystem\":\"macOS 12 or later, Windows 10, Windows 11\",\"url\":\"https://reelgenai.com/\",\"image\":\"https://reelgenai.com/og.jpg\",\"description\":\"A desktop video editor that lets Claude Code, Codex, Antigravity or OpenCode cut, caption, animate, mix and grade your video on a real timeline.\",\"publisher\":{\"@id\":\"https://reelgenai.com/#org\"},\"offers\":[{\"@type\":\"Offer\",\"name\":\"Lifetime\",\"price\":\"99\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"},{\"@type\":\"Offer\",\"name\":\"Yearly\",\"price\":\"99\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"},{\"@type\":\"Offer\",\"name\":\"Monthly\",\"price\":\"29\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"}]},{\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"What do I type?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"The skill and your clip: /reelgen-spiral ~/Desktop/take1.mov. Or ask in plain words, like \\\"make a Spiral reel from my latest video\\\".\"}},{\"@type\":\"Question\",\"name\":\"Why only 10 seconds?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Spiral is a short, dense reel: a new scene about every two seconds. From a longer clip it picks your best 10 seconds, or you tell it which part.\"}},{\"@type\":\"Question\",\"name\":\"How long does it take?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"A 10-second reel takes a few minutes, on your computer.\"}},{\"@type\":\"Question\",\"name\":\"Does it work on Windows?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"ReelGen runs on Mac and Windows. Spiral cuts you out of every frame to put the ribbon behind you, and that is tested on Mac. Windows support for the cut-out is not confirmed yet.\"}},{\"@type\":\"Question\",\"name\":\"Can I change the result?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Ask in plain words: another accent word, lime instead of violet, no music. Your AI edits the same project and exports again.\"}},{\"@type\":\"Question\",\"name\":\"Which AI apps does it work in?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Claude Code and Claude Desktop, on Mac and Windows. ReelGen does not sell AI credits: the editing runs on your own plan.\"}},{\"@type\":\"Question\",\"name\":\"Does it upload my video?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. Your footage, the render and the export all stay on your computer.\"}}]},{\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"ReelGen\",\"item\":\"https://reelgenai.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Spiral\",\"item\":\"https://reelgenai.com/spiral/\"}]}]}" }} />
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
                Spiral
              </span>
            </nav>
            <span className="k-label" data-astro-cid-h55xz666="">
              <span className="k-ico" data-astro-cid-h55xz666="">
                <img src={m("/k/nova.webp")} alt="" data-astro-cid-h55xz666="" />
              </span>
              Skill 2 of 9
            </span>
            <h1 data-astro-cid-h55xz666="">
              Spiral
            </h1>
            <p className="lc-accent" data-astro-cid-h55xz666="">
              A premium 10-second reel with a glass ribbon behind you.
            </p>
            <p className="lc-intro" data-astro-cid-h55xz666="">
              Your own room, darkened and lit violet. A glass ribbon wraps behind you, frosted cards sit behind your head, and clean type lands in front, with abstract glass scenes cut in between. Paste your raw clip into Claude Code or Claude Desktop, type one line, and Spiral makes the reel on your computer.
            </p>
            <button type="button" className="lc-cmd" data-copy="/reelgen-spiral ~/Desktop/take1.mov" aria-label="Copy the Spiral command" data-astro-cid-h55xz666="">
              <span className="lc-cmd-caret" aria-hidden="true" data-astro-cid-h55xz666="">
                {">"}
              </span>
              <code data-astro-cid-h55xz666="">
                {"/reelgen-spiral ~/Desktop/take1.mov"}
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
                  10 s
                </b>
                <span data-astro-cid-h55xz666="">
                  reel
                </span>
              </li>
              <li data-astro-cid-h55xz666="">
                <b data-astro-cid-h55xz666="">
                  9:16
                </b>
                <span data-astro-cid-h55xz666="">
                  vertical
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
              <video src={m("/styles/spiral.mp4")} poster={m("/styles/spiral.jpg")} muted loop playsInline autoPlay preload="metadata" aria-label="A reel made with Spiral" data-hero-video="" data-astro-cid-h55xz666="" data-muted=""></video>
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
              The same clip, before and after Spiral.
            </h2>
            <p data-astro-cid-h55xz666="">
              Left: the raw clip as it was filmed. Right: the reel Spiral made from it. Tap either one for sound.
            </p>
          </div>
          <div className="lc-ba" data-astro-cid-h55xz666="">
            <figure data-astro-cid-h55xz666="">
              <button type="button" className="lc-ba-stage" data-ba-tap="" aria-pressed="false" aria-label="Play the raw clip with sound" data-astro-cid-h55xz666="">
                <video src={m("/compare/before-spiral.mp4")} poster={m("/compare/before-spiral.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-h55xz666="" data-muted=""></video>
              </button>
              <figcaption data-astro-cid-h55xz666="">
                <span className="lc-chip" data-astro-cid-h55xz666="">
                  Before
                </span>
                Raw clip · 0:18
              </figcaption>
            </figure>
            <span className="lc-ba-arrow" aria-hidden="true" data-astro-cid-h55xz666="">
              →
            </span>
            <figure data-astro-cid-h55xz666="">
              <button type="button" className="lc-ba-stage" data-ba-tap="" aria-pressed="false" aria-label="Play the Spiral reel with sound" data-astro-cid-h55xz666="">
                <video src={m("/compare/after-spiral.mp4")} poster={m("/compare/after-spiral.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-h55xz666="" data-muted=""></video>
              </button>
              <figcaption data-astro-cid-h55xz666="">
                <span className="lc-chip after" data-astro-cid-h55xz666="">
                  After
                </span>
                Spiral reel · 0:14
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
                Real Spiral reels
              </span>
              <h2 data-astro-cid-m4uba6fr="">
                Real raw clips, real Spiral reels.
              </h2>
            </div>
            <div className="k-head-side" data-astro-cid-m4uba6fr="">
              <p data-astro-cid-m4uba6fr="">
                Each reel was made from the raw clip in its corner with Spiral. Tap a reel to hear it.
              </p>
            </div>
          </div>
          <div className="wl" style={{ "--n": "4" }} data-astro-cid-m4uba6fr="">
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Spiral reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/w2-after.mp4")} poster={m("/wall/w2-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/w2-before.mp4")} poster={m("/wall/w2-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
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
                  Spiral
                </b>
              </figcaption>
            </figure>
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Spiral reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/w5-after.mp4")} poster={m("/wall/w5-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/w5-before.mp4")} poster={m("/wall/w5-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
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
                  Spiral
                </b>
              </figcaption>
            </figure>
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Spiral reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/w10-after.mp4")} poster={m("/wall/w10-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/w10-before.mp4")} poster={m("/wall/w10-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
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
                  Spiral
                </b>
                <span className="wl-look" data-astro-cid-m4uba6fr="">
                  lime
                </span>
              </figcaption>
            </figure>
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Spiral reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/w13-after.mp4")} poster={m("/wall/w13-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/w13-before.mp4")} poster={m("/wall/w13-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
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
                  Spiral
                </b>
                <span className="wl-look" data-astro-cid-m4uba6fr="">
                  lime
                </span>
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
                What makes a Spiral reel.
              </h2>
            </div>
            <div className="k-head-side" data-astro-cid-h55xz666="">
              <p data-astro-cid-h55xz666="">
                Speaker, abstract scene, speaker, abstract scene, speaker: about two seconds each, so something new lands every moment.
              </p>
            </div>
          </div>
          <div className="lc-feats" data-astro-cid-h55xz666="">
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/spiral/ribbon.mp4")} poster={m("/spiral/ribbon.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="A glass ribbon behind you" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                A glass ribbon behind you
              </h3>
              <p data-astro-cid-h55xz666="">
                ReelGen cuts you out of every frame, so a glass spiral ribbon wraps behind you while you stay in front.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/spiral/card.mp4")} poster={m("/spiral/card.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="Frosted cards behind your head" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                Frosted cards behind your head
              </h3>
              <p data-astro-cid-h55xz666="">
                A cream card with a title and rows that light up as you say them, with glass tiles that pop on key words.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/spiral/scenes.mp4")} poster={m("/spiral/scenes.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="Glass scenes in between" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                Glass scenes in between
              </h3>
              <p data-astro-cid-h55xz666="">
                Short abstract scenes with no person: a violet gradient, orbs, cream cards joined by a beam of light.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/spiral/search.mp4")} poster={m("/spiral/search.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="Your words, typed in" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                Your words, typed in
              </h3>
              <p data-astro-cid-h55xz666="">
                A search bar types your next words letter by letter, timed to your voice.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/spiral/click.mp4")} poster={m("/spiral/click.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="The big button click" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                The big button click
              </h3>
              <p data-astro-cid-h55xz666="">
                A cream button that a cursor clicks, with rings rippling out, for the moment that matters most.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/spiral/accent.mp4")} poster={m("/spiral/accent.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="Clean type, one accent word" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                Clean type, one accent word
              </h3>
              <p data-astro-cid-h55xz666="">
                A white headline with one italic accent word, using only the words you actually say.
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
                  In Claude Code or Claude Desktop: the skill and your raw clip. Or ask in plain words for a Spiral reel.
                </p>
              </div>
            </li>
            <li data-astro-cid-h55xz666="">
              <span className="lc-n" data-astro-cid-h55xz666="">
                2
              </span>
              <div data-astro-cid-h55xz666="">
                <h3 data-astro-cid-h55xz666="">
                  It picks your best 10 seconds
                </h3>
                <p data-astro-cid-h55xz666="">
                  It cuts the dead air, and speeds your voice up a touch with the pitch kept instead of cutting words.
                </p>
              </div>
            </li>
            <li data-astro-cid-h55xz666="">
              <span className="lc-n" data-astro-cid-h55xz666="">
                3
              </span>
              <div data-astro-cid-h55xz666="">
                <h3 data-astro-cid-h55xz666="">
                  It cuts you out
                </h3>
                <p data-astro-cid-h55xz666="">
                  ReelGen separates you from the background in every frame, so the ribbon and cards can go behind you.
                </p>
              </div>
            </li>
            <li data-astro-cid-h55xz666="">
              <span className="lc-n" data-astro-cid-h55xz666="">
                4
              </span>
              <div data-astro-cid-h55xz666="">
                <h3 data-astro-cid-h55xz666="">
                  It builds the reel
                </h3>
                <p data-astro-cid-h55xz666="">
                  Speaker and glass scenes in turn, cards and tiles on your key words, type that lands as you speak.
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
                  It looks at a still of every scene and fixes anything over your face before the final render.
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
                  With push-ins, camera shakes on the accents, sound effects and music under your voice.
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
              Violet, or your own colour.
            </h2>
            <p data-astro-cid-h55xz666="">
              Violet is the house look. Lime is the second built-in look, and any accent colour works on request: the ribbon, glow and type follow it.
            </p>
            <p className="lc-custom" data-astro-cid-h55xz666="">
              <b data-astro-cid-h55xz666="">
                Fully customizable.
              </b>
              {" "}Ask Claude in plain words for another colour, font, word or size, and it changes the reel.
            </p>
            <div className="lc-looks" data-astro-cid-h55xz666="">
              <figure data-astro-cid-h55xz666="">
                <img src={m("/wall/w5-after.jpg")} alt="A Spiral reel: Violet" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
                <figcaption data-astro-cid-h55xz666="">
                  <b data-astro-cid-h55xz666="">
                    Violet
                  </b>
                  <span data-astro-cid-h55xz666="">
                    The house look
                  </span>
                </figcaption>
              </figure>
              <figure data-astro-cid-h55xz666="">
                <img src={m("/spiral/look-lime.jpg")} alt="A Spiral reel: Lime" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
                <figcaption data-astro-cid-h55xz666="">
                  <b data-astro-cid-h55xz666="">
                    Lime
                  </b>
                  <span data-astro-cid-h55xz666="">
                    Bright and bold
                  </span>
                </figcaption>
              </figure>
              <figure data-astro-cid-h55xz666="">
                <img src={m("/wall/w2-after.jpg")} alt="A Spiral reel: Your colour" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
                <figcaption data-astro-cid-h55xz666="">
                  <b data-astro-cid-h55xz666="">
                    Your colour
                  </b>
                  <span data-astro-cid-h55xz666="">
                    Here: blue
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
              Spiral is made for one person talking to the camera. Film it like this for the strongest reel:
            </p>
            <ul className="lc-tips" data-astro-cid-h55xz666="">
              <li data-astro-cid-h55xz666="">
                A vertical talking-head clip with room above your head for the card.
              </li>
              <li data-astro-cid-h55xz666="">
                Seated chest-up, at a podcast mic, a close-up or standing all work.
              </li>
              <li data-astro-cid-h55xz666="">
                Two people: one speaker per scene.
              </li>
              <li data-astro-cid-h55xz666="">
                Your face should not fill the whole frame, or there is no room for the ribbon.
              </li>
              <li data-astro-cid-h55xz666="">
                Some contrast between you and the wall: light clothes on a light wall cut out less cleanly.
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
              Spiral questions.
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
                The skill and your clip: /reelgen-spiral ~/Desktop/take1.mov. Or ask in plain words, like "make a Spiral reel from my latest video".
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                Why only 10 seconds?
              </summary>
              <p data-astro-cid-h55xz666="">
                Spiral is a short, dense reel: a new scene about every two seconds. From a longer clip it picks your best 10 seconds, or you tell it which part.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                How long does it take?
              </summary>
              <p data-astro-cid-h55xz666="">
                A 10-second reel takes a few minutes, on your computer.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                Does it work on Windows?
              </summary>
              <p data-astro-cid-h55xz666="">
                ReelGen runs on Mac and Windows. Spiral cuts you out of every frame to put the ribbon behind you, and that is tested on Mac. Windows support for the cut-out is not confirmed yet.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                Can I change the result?
              </summary>
              <p data-astro-cid-h55xz666="">
                Yes. Ask in plain words: another accent word, lime instead of violet, no music. Your AI edits the same project and exports again.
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
              <a href="/retro/" className="lc-more-card" data-astro-cid-h55xz666="">
                <span className="lc-more-media" data-astro-cid-h55xz666="">
                  <img src={m("/styles/retro.jpg")} alt="" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
                </span>
                <b data-astro-cid-h55xz666="">
                  Retro
                </b>
                <span data-astro-cid-h55xz666="">
                  1980s poster collage and film grain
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
            Spiral reel.
          </h2>
          <p className="k-final-sub" data-astro-cid-h55xz666="">
            Spiral comes with ReelGen, together with Layercut, Eclipse, Aurora, Explainer, Retro, Billboard, Wine and Vox Collage. One payment for Lifetime, or monthly and yearly plans.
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
