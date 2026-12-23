import type { Metadata } from "next";
import PageScripts from "@/components/PageScripts";
import SkillHeader from "@/components/site/SkillHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { m } from "@/lib/media";

export const metadata: Metadata = {
  "title": "Layercut: Motion-Graphics Reels from One Raw Clip | ReelGen",
  "description": "Layercut turns a raw talking-head clip into a layered motion-graphics reel: a word behind your head, plates, charts and scenes. One line in Claude Code or Claude Desktop.",
  "alternates": {
    "canonical": "/layercut/"
  },
  "openGraph": {
    "title": "Layercut: Motion-Graphics Reels from One Raw Clip | ReelGen",
    "description": "Layercut turns a raw talking-head clip into a layered motion-graphics reel: a word behind your head, plates, charts and scenes. One line in Claude Code or Claude Desktop.",
    "type": "website",
    "url": "/layercut/",
    "siteName": "ReelGen",
    "images": [
      "/og.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Layercut: Motion-Graphics Reels from One Raw Clip | ReelGen",
    "description": "Layercut turns a raw talking-head clip into a layered motion-graphics reel: a word behind your head, plates, charts and scenes. One line in Claude Code or Claude Desktop.",
    "images": [
      "/og.jpg"
    ]
  }
};

export default function LayercutPage() {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@1&display=swap" precedence="default" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Organization\",\"@id\":\"https://reelgenai.com/#org\",\"name\":\"ReelGen\",\"url\":\"https://reelgenai.com/\",\"logo\":\"https://reelgen-media.fdrop.cc/logo.webp\",\"email\":\"contact@reelgenai.com\"},{\"@type\":\"SoftwareApplication\",\"@id\":\"https://reelgenai.com/#app\",\"name\":\"ReelGen\",\"applicationCategory\":\"MultimediaApplication\",\"applicationSubCategory\":\"Video editor\",\"operatingSystem\":\"macOS 12 or later, Windows 10, Windows 11\",\"url\":\"https://reelgenai.com/\",\"image\":\"https://reelgenai.com/og.jpg\",\"description\":\"A desktop video editor that lets Claude Code, Codex, Antigravity or OpenCode cut, caption, animate, mix and grade your video on a real timeline.\",\"publisher\":{\"@id\":\"https://reelgenai.com/#org\"},\"offers\":[{\"@type\":\"Offer\",\"name\":\"Lifetime\",\"price\":\"99\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"},{\"@type\":\"Offer\",\"name\":\"Yearly\",\"price\":\"99\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"},{\"@type\":\"Offer\",\"name\":\"Monthly\",\"price\":\"29\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"}]},{\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"What do I type?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"The skill and your clip: /reelgen-layercut ~/Desktop/take1.mov. Or ask in plain words, like \\\"make a Layercut reel from my latest video\\\". Add anything you want: the words to show, a colour, no music.\"}},{\"@type\":\"Question\",\"name\":\"How long is a Layercut reel?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Usually 15 to 30 seconds. The reel is as long as your clip after the pauses and retakes are cut. For a long clip, say which part to use.\"}},{\"@type\":\"Question\",\"name\":\"How long does it take?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"A few minutes for a short reel. The render runs on your computer, and your AI tells you what it is doing at each step.\"}},{\"@type\":\"Question\",\"name\":\"Does the word behind my head work on Windows?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"The cut-out that puts words and graphics behind you needs a Mac for now. On Windows, Layercut still makes the reel, with the cuts, captions, plates, scenes, camera moves and sound, but the graphics sit in front instead of behind you.\"}},{\"@type\":\"Question\",\"name\":\"Can I change the result?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Ask in plain words: a different word behind your head, gold instead of silver, fewer graphics, no music. Your AI edits the same project and exports again.\"}},{\"@type\":\"Question\",\"name\":\"Which AI apps does it work in?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Claude Code and Claude Desktop, on Mac and Windows. ReelGen does not sell AI credits: the editing runs on your own plan.\"}},{\"@type\":\"Question\",\"name\":\"Does it upload my video?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. Your footage, the cut-out, the render and the export all stay on your computer.\"}}]},{\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"ReelGen\",\"item\":\"https://reelgenai.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Layercut\",\"item\":\"https://reelgenai.com/layercut/\"}]}]}" }} />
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
                Layercut
              </span>
            </nav>
            <span className="k-label" data-astro-cid-h55xz666="">
              <span className="k-ico" data-astro-cid-h55xz666="">
                <img src={m("/k/flow.webp")} alt="" data-astro-cid-h55xz666="" />
              </span>
              Skill 1 of 9
            </span>
            <h1 data-astro-cid-h55xz666="">
              Layercut
            </h1>
            <p className="lc-accent" data-astro-cid-h55xz666="">
              A layered motion-graphics reel from one raw clip.
            </p>
            <p className="lc-intro" data-astro-cid-h55xz666="">
              A word behind your head, plates on the words you say, charts in the room behind you and scenes between your lines. Paste your raw clip into Claude Code or Claude Desktop, type one line, and Layercut makes the whole reel on your computer.
            </p>
            <button type="button" className="lc-cmd" data-copy="/reelgen-layercut ~/Desktop/take1.mov" aria-label="Copy the Layercut command" data-astro-cid-h55xz666="">
              <span className="lc-cmd-caret" aria-hidden="true" data-astro-cid-h55xz666="">
                {">"}
              </span>
              <code data-astro-cid-h55xz666="">
                {"/reelgen-layercut ~/Desktop/take1.mov"}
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
                  15–30 s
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
                  or 16:9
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
              <video src={m("/styles/layercut.mp4")} poster={m("/styles/layercut.jpg")} muted loop playsInline autoPlay preload="metadata" aria-label="A reel made with Layercut" data-hero-video="" data-astro-cid-h55xz666="" data-muted=""></video>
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
              The same clip, before and after Layercut.
            </h2>
            <p data-astro-cid-h55xz666="">
              Left: the raw clip as it was filmed. Right: the reel Layercut made from it. Tap either one for sound.
            </p>
          </div>
          <div className="lc-ba" data-astro-cid-h55xz666="">
            <figure data-astro-cid-h55xz666="">
              <button type="button" className="lc-ba-stage" data-ba-tap="" aria-pressed="false" aria-label="Play the raw clip with sound" data-astro-cid-h55xz666="">
                <video src={m("/compare/before-layercut.mp4")} poster={m("/compare/before-layercut.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-h55xz666="" data-muted=""></video>
              </button>
              <figcaption data-astro-cid-h55xz666="">
                <span className="lc-chip" data-astro-cid-h55xz666="">
                  Before
                </span>
                Raw clip · 0:23
              </figcaption>
            </figure>
            <span className="lc-ba-arrow" aria-hidden="true" data-astro-cid-h55xz666="">
              →
            </span>
            <figure data-astro-cid-h55xz666="">
              <button type="button" className="lc-ba-stage" data-ba-tap="" aria-pressed="false" aria-label="Play the Layercut reel with sound" data-astro-cid-h55xz666="">
                <video src={m("/compare/after-layercut.mp4")} poster={m("/compare/after-layercut.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-h55xz666="" data-muted=""></video>
              </button>
              <figcaption data-astro-cid-h55xz666="">
                <span className="lc-chip after" data-astro-cid-h55xz666="">
                  After
                </span>
                Layercut reel · 0:23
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
                Real Layercut reels
              </span>
              <h2 data-astro-cid-m4uba6fr="">
                Six creators. Six raw clips. Six reels.
              </h2>
            </div>
            <div className="k-head-side" data-astro-cid-m4uba6fr="">
              <p data-astro-cid-m4uba6fr="">
                Each reel was made from the raw clip in its corner with Layercut, in silver, gold or blue. Tap a reel to hear it.
              </p>
            </div>
          </div>
          <div className="wl" style={{ "--n": "6" }} data-astro-cid-m4uba6fr="">
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Layercut reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/w1-after.mp4")} poster={m("/wall/w1-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/w1-before.mp4")} poster={m("/wall/w1-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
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
                  Layercut
                </b>
              </figcaption>
            </figure>
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Layercut reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/w3-after.mp4")} poster={m("/wall/w3-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/w3-before.mp4")} poster={m("/wall/w3-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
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
                  Layercut
                </b>
                <span className="wl-look" data-astro-cid-m4uba6fr="">
                  gold
                </span>
              </figcaption>
            </figure>
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Layercut reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/w6-after.mp4")} poster={m("/wall/w6-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/w6-before.mp4")} poster={m("/wall/w6-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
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
                  Layercut
                </b>
                <span className="wl-look" data-astro-cid-m4uba6fr="">
                  blue
                </span>
              </figcaption>
            </figure>
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Layercut reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/w7-after.mp4")} poster={m("/wall/w7-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/w7-before.mp4")} poster={m("/wall/w7-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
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
                  Layercut
                </b>
                <span className="wl-look" data-astro-cid-m4uba6fr="">
                  gold
                </span>
              </figcaption>
            </figure>
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Layercut reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/w9-after.mp4")} poster={m("/wall/w9-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/w9-before.mp4")} poster={m("/wall/w9-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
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
                  Layercut
                </b>
                <span className="wl-look" data-astro-cid-m4uba6fr="">
                  gold
                </span>
              </figcaption>
            </figure>
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Layercut reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/w11-after.mp4")} poster={m("/wall/w11-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/w11-before.mp4")} poster={m("/wall/w11-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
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
                  Layercut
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
                Every layer of a Layercut reel.
              </h2>
            </div>
            <div className="k-head-side" data-astro-cid-h55xz666="">
              <p data-astro-cid-h55xz666="">
                You stay in the frame the whole time. What changes from moment to moment is the graphics, each one landing on the word it belongs to.
              </p>
            </div>
          </div>
          <div className="lc-feats" data-astro-cid-h55xz666="">
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/layercut/word.mp4")} poster={m("/layercut/word.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="A word behind your head" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                A word behind your head
              </h3>
              <p data-astro-cid-h55xz666="">
                ReelGen cuts you out of the frame, so a big word sits between you and the wall. A new word on every thought, picked from what you say.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/layercut/caption.mp4")} poster={m("/layercut/caption.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="Captions with an accent" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                Captions with an accent
              </h3>
              <p data-astro-cid-h55xz666="">
                A small line on top and the key word big in serif italic, timed to your voice and kept off your face.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/layercut/plates.mp4")} poster={m("/layercut/plates.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="Plates and notifications" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                Plates and notifications
              </h3>
              <p data-astro-cid-h55xz666="">
                Glass plates, notifications and a search bar that types, placed beside your head on the words they belong to.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/layercut/behind.mp4")} poster={m("/layercut/behind.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="Graphics behind you" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                Graphics behind you
              </h3>
              <p data-astro-cid-h55xz666="">
                Charts, radar, a turning globe and glowing waves in the room behind you, with you still in front.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/layercut/scenes.mp4")} poster={m("/layercut/scenes.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="Scenes between your lines" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                Scenes between your lines
              </h3>
              <p data-astro-cid-h55xz666="">
                Dashboards, step lists and a 3D fly over a page made of your own video's frames, between the parts where you talk.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/layercut/numbers.mp4")} poster={m("/layercut/numbers.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="Big numbers and titles" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                Big numbers and titles
              </h3>
              <p data-astro-cid-h55xz666="">
                Numbers that roll up, titles that land on the beat, and options crossed out one by one as you say them.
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
                  In Claude Code or Claude Desktop: the skill and your raw clip. Or ask in plain words for a Layercut reel.
                </p>
              </div>
            </li>
            <li data-astro-cid-h55xz666="">
              <span className="lc-n" data-astro-cid-h55xz666="">
                2
              </span>
              <div data-astro-cid-h55xz666="">
                <h3 data-astro-cid-h55xz666="">
                  It cuts the dead air
                </h3>
                <p data-astro-cid-h55xz666="">
                  Pauses, ums and repeated takes come out first, and your best take of each line stays.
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
                  ReelGen separates you from the background on your computer, so graphics can go behind you.
                </p>
              </div>
            </li>
            <li data-astro-cid-h55xz666="">
              <span className="lc-n" data-astro-cid-h55xz666="">
                4
              </span>
              <div data-astro-cid-h55xz666="">
                <h3 data-astro-cid-h55xz666="">
                  It builds the layers
                </h3>
                <p data-astro-cid-h55xz666="">
                  Your AI picks the strongest word of every thought and places the words, plates, graphics and scenes on them.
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
                  It looks at stills of the edit and fixes anything on your face, text on text or outside the safe area.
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
                  With camera moves, sound effects and music under your voice, saved to your Downloads. Ask for changes in plain words.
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
              Silver, gold or blue.
            </h2>
            <p data-astro-cid-h55xz666="">
              Silver is the house look. Ask for gold or blue, or your brand colour, and the words, plates and graphics follow it.
            </p>
            <p className="lc-custom" data-astro-cid-h55xz666="">
              <b data-astro-cid-h55xz666="">
                Fully customizable.
              </b>
              {" "}Ask Claude in plain words for another colour, font, word or size, and it changes the reel.
            </p>
            <div className="lc-looks" data-astro-cid-h55xz666="">
              <figure data-astro-cid-h55xz666="">
                <img src={m("/wall/w1-after.jpg")} alt="A Layercut reel: Silver" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
                <figcaption data-astro-cid-h55xz666="">
                  <b data-astro-cid-h55xz666="">
                    Silver
                  </b>
                  <span data-astro-cid-h55xz666="">
                    The house look
                  </span>
                </figcaption>
              </figure>
              <figure data-astro-cid-h55xz666="">
                <img src={m("/wall/w3-after.jpg")} alt="A Layercut reel: Gold" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
                <figcaption data-astro-cid-h55xz666="">
                  <b data-astro-cid-h55xz666="">
                    Gold
                  </b>
                  <span data-astro-cid-h55xz666="">
                    Warm and premium
                  </span>
                </figcaption>
              </figure>
              <figure data-astro-cid-h55xz666="">
                <img src={m("/wall/w6-after.jpg")} alt="A Layercut reel: Blue" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
                <figcaption data-astro-cid-h55xz666="">
                  <b data-astro-cid-h55xz666="">
                    Blue
                  </b>
                  <span data-astro-cid-h55xz666="">
                    Cool and techy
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
              Layercut is made for one person talking to the camera. Film it like this for the strongest reel:
            </p>
            <ul className="lc-tips" data-astro-cid-h55xz666="">
              <li data-astro-cid-h55xz666="">
                A talking-head clip: you speaking to the camera, vertical or horizontal.
              </li>
              <li data-astro-cid-h55xz666="">
                Space above your head, so the word behind you has room. Vertical works best.
              </li>
              <li data-astro-cid-h55xz666="">
                One person in the shot, and a clear voice.
              </li>
              <li data-astro-cid-h55xz666="">
                15 to 30 seconds makes the strongest reel. From a longer clip, say which part.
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
              Layercut questions.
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
                The skill and your clip: /reelgen-layercut ~/Desktop/take1.mov. Or ask in plain words, like "make a Layercut reel from my latest video". Add anything you want: the words to show, a colour, no music.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                How long is a Layercut reel?
              </summary>
              <p data-astro-cid-h55xz666="">
                Usually 15 to 30 seconds. The reel is as long as your clip after the pauses and retakes are cut. For a long clip, say which part to use.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                How long does it take?
              </summary>
              <p data-astro-cid-h55xz666="">
                A few minutes for a short reel. The render runs on your computer, and your AI tells you what it is doing at each step.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                Does the word behind my head work on Windows?
              </summary>
              <p data-astro-cid-h55xz666="">
                The cut-out that puts words and graphics behind you needs a Mac for now. On Windows, Layercut still makes the reel, with the cuts, captions, plates, scenes, camera moves and sound, but the graphics sit in front instead of behind you.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                Can I change the result?
              </summary>
              <p data-astro-cid-h55xz666="">
                Yes. Ask in plain words: a different word behind your head, gold instead of silver, fewer graphics, no music. Your AI edits the same project and exports again.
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
                No. Your footage, the cut-out, the render and the export all stay on your computer.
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
            Layercut reel.
          </h2>
          <p className="k-final-sub" data-astro-cid-h55xz666="">
            Layercut comes with ReelGen, together with Spiral, Eclipse, Aurora, Explainer, Retro, Billboard, Wine and Vox Collage. One payment for Lifetime, or monthly and yearly plans.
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
