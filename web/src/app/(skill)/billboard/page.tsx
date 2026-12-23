import type { Metadata } from "next";
import PageScripts from "@/components/PageScripts";
import SkillHeader from "@/components/site/SkillHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { m } from "@/lib/media";

export const metadata: Metadata = {
  "title": "Billboard: Giant-Word Reels for Podcasts & Realtors | ReelGen",
  "description": "Billboard makes a 10-second reel: one giant word behind your head on every phrase, thin words sliding in and a head-locked camera. One line in your AI.",
  "alternates": {
    "canonical": "/billboard/"
  },
  "openGraph": {
    "title": "Billboard: Giant-Word Reels for Podcasts & Realtors | ReelGen",
    "description": "Billboard makes a 10-second reel: one giant word behind your head on every phrase, thin words sliding in and a head-locked camera. One line in your AI.",
    "type": "website",
    "url": "/billboard/",
    "siteName": "ReelGen",
    "images": [
      "/og.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Billboard: Giant-Word Reels for Podcasts & Realtors | ReelGen",
    "description": "Billboard makes a 10-second reel: one giant word behind your head on every phrase, thin words sliding in and a head-locked camera. One line in your AI.",
    "images": [
      "/og.jpg"
    ]
  }
};

export default function BillboardPage() {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@1&display=swap" precedence="default" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Organization\",\"@id\":\"https://reelgenai.com/#org\",\"name\":\"ReelGen\",\"url\":\"https://reelgenai.com/\",\"logo\":\"https://reelgen-media.fdrop.cc/logo.webp\",\"email\":\"contact@reelgenai.com\"},{\"@type\":\"SoftwareApplication\",\"@id\":\"https://reelgenai.com/#app\",\"name\":\"ReelGen\",\"applicationCategory\":\"MultimediaApplication\",\"applicationSubCategory\":\"Video editor\",\"operatingSystem\":\"macOS 12 or later, Windows 10, Windows 11\",\"url\":\"https://reelgenai.com/\",\"image\":\"https://reelgenai.com/og.jpg\",\"description\":\"A desktop video editor that lets Claude Code, Codex, Antigravity or OpenCode cut, caption, animate, mix and grade your video on a real timeline.\",\"publisher\":{\"@id\":\"https://reelgenai.com/#org\"},\"offers\":[{\"@type\":\"Offer\",\"name\":\"Lifetime\",\"price\":\"99\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"},{\"@type\":\"Offer\",\"name\":\"Yearly\",\"price\":\"99\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"},{\"@type\":\"Offer\",\"name\":\"Monthly\",\"price\":\"29\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"}]},{\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"What do I type?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"The skill and your clip: /reelgen-billboard ~/Desktop/take1.mov. Or ask in plain words, like \\\"make a Billboard reel from my latest video\\\".\"}},{\"@type\":\"Question\",\"name\":\"Why only 10 seconds?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Billboard keeps your clip uncut and picks whole phrases that fit in 10 seconds, played a touch faster with your pitch kept. It never cuts inside a phrase. From a longer clip, it picks your strongest phrases, or you tell it which part.\"}},{\"@type\":\"Question\",\"name\":\"Do I need photos?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. The opening can show three of your own photos about your topic behind your head. Without photos, the reel opens without them.\"}},{\"@type\":\"Question\",\"name\":\"Can I change the colours?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Neon lemon is the house look. For a bright room you can ask for the blue gradient, and the big and outlined words turn ice to deep blue.\"}},{\"@type\":\"Question\",\"name\":\"Does it work on Windows?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"ReelGen runs on Mac and Windows. Billboard cuts you out to put the big word behind your head, and that is tested on Mac. On Windows the words are drawn in Inter instead of Helvetica Neue.\"}},{\"@type\":\"Question\",\"name\":\"Can I change the result?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Ask in plain words: another big word, another phrase, the blue gradient. Your AI edits the same project and builds again.\"}},{\"@type\":\"Question\",\"name\":\"Which AI apps does it work in?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Claude Code and Claude Desktop, on Mac and Windows. ReelGen does not sell AI credits: the editing runs on your own plan.\"}},{\"@type\":\"Question\",\"name\":\"Does it upload my video?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. Your footage, the render and the export all stay on your computer.\"}}]},{\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"ReelGen\",\"item\":\"https://reelgenai.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Billboard\",\"item\":\"https://reelgenai.com/billboard/\"}]}]}" }} />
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
                Billboard
              </span>
            </nav>
            <span className="k-label" data-astro-cid-h55xz666="">
              <span className="k-ico" data-astro-cid-h55xz666="">
                <img src={m("/k/star.webp")} alt="" data-astro-cid-h55xz666="" />
              </span>
              Skill 7 of 9
              <b className="lc-new" data-astro-cid-h55xz666="">
                New
              </b>
            </span>
            <h1 data-astro-cid-h55xz666="">
              Billboard
            </h1>
            <p className="lc-accent" data-astro-cid-h55xz666="">
              One giant word behind your head on every phrase.
            </p>
            <p className="lc-intro" data-astro-cid-h55xz666="">
              Your clip stays uncut: Billboard picks your strongest whole phrases and gives each one a giant neon word behind your head, thin words that slide in and one outlined word in front of you, with a camera locked on your head. Made for a podcast at a mic or a realtor in a house. Paste your raw clip into Claude Code or Claude Desktop, type one line, and Billboard makes the reel on your computer.
            </p>
            <button type="button" className="lc-cmd" data-copy="/reelgen-billboard ~/Desktop/take1.mov" aria-label="Copy the Billboard command" data-astro-cid-h55xz666="">
              <span className="lc-cmd-caret" aria-hidden="true" data-astro-cid-h55xz666="">
                {">"}
              </span>
              <code data-astro-cid-h55xz666="">
                {"/reelgen-billboard ~/Desktop/take1.mov"}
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
                  2 formats
                </b>
                <span data-astro-cid-h55xz666="">
                  podcast or real estate
                </span>
              </li>
            </ul>
          </div>
          <div className="lc-phone-wrap" data-astro-cid-h55xz666="">
            <figure className="lc-phone" data-astro-cid-h55xz666="">
              <video src={m("/styles/billboard.mp4")} poster={m("/styles/billboard.jpg")} muted loop playsInline autoPlay preload="metadata" aria-label="A reel made with Billboard" data-hero-video="" data-astro-cid-h55xz666="" data-muted=""></video>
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
              The same clip, before and after Billboard.
            </h2>
            <p data-astro-cid-h55xz666="">
              Left: the raw clip as it was filmed. Right: the reel Billboard made from it. Tap either one for sound.
            </p>
          </div>
          <div className="lc-ba" data-astro-cid-h55xz666="">
            <figure data-astro-cid-h55xz666="">
              <button type="button" className="lc-ba-stage" data-ba-tap="" aria-pressed="false" aria-label="Play the raw clip with sound" data-astro-cid-h55xz666="">
                <video src={m("/compare/before-billboard.mp4")} poster={m("/compare/before-billboard.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-h55xz666="" data-muted=""></video>
              </button>
              <figcaption data-astro-cid-h55xz666="">
                <span className="lc-chip" data-astro-cid-h55xz666="">
                  Before
                </span>
                Raw clip · 0:14
              </figcaption>
            </figure>
            <span className="lc-ba-arrow" aria-hidden="true" data-astro-cid-h55xz666="">
              →
            </span>
            <figure data-astro-cid-h55xz666="">
              <button type="button" className="lc-ba-stage" data-ba-tap="" aria-pressed="false" aria-label="Play the Billboard reel with sound" data-astro-cid-h55xz666="">
                <video src={m("/compare/after-billboard.mp4")} poster={m("/compare/after-billboard.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-h55xz666="" data-muted=""></video>
              </button>
              <figcaption data-astro-cid-h55xz666="">
                <span className="lc-chip after" data-astro-cid-h55xz666="">
                  After
                </span>
                Billboard reel · 0:10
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
                Real Billboard reels
              </span>
              <h2 data-astro-cid-m4uba6fr="">
                Eighteen raw clips. Eighteen Billboard reels.
              </h2>
            </div>
            <div className="k-head-side" data-astro-cid-m4uba6fr="">
              <p data-astro-cid-m4uba6fr="">
                Each reel was made from the raw clip in its corner with Billboard, in gold, red, orange, lime, sage or blue. Tap a reel to hear it.
              </p>
            </div>
          </div>
          <div className="wl" style={{ "--n": "17" }} data-astro-cid-m4uba6fr="">
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Billboard reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/b1-after.mp4")} poster={m("/wall/b1-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/b1-before.mp4")} poster={m("/wall/b1-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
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
                  Billboard
                </b>
                <span className="wl-look" data-astro-cid-m4uba6fr="">
                  gold
                </span>
              </figcaption>
            </figure>
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Billboard reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/b3-after.mp4")} poster={m("/wall/b3-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/b3-before.mp4")} poster={m("/wall/b3-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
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
                  Billboard
                </b>
                <span className="wl-look" data-astro-cid-m4uba6fr="">
                  gold
                </span>
              </figcaption>
            </figure>
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Billboard reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/b4-after.mp4")} poster={m("/wall/b4-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/b4-before.mp4")} poster={m("/wall/b4-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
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
                  Billboard
                </b>
                <span className="wl-look" data-astro-cid-m4uba6fr="">
                  red
                </span>
              </figcaption>
            </figure>
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Billboard reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/b5-after.mp4")} poster={m("/wall/b5-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/b5-before.mp4")} poster={m("/wall/b5-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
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
                  Billboard
                </b>
                <span className="wl-look" data-astro-cid-m4uba6fr="">
                  lime
                </span>
              </figcaption>
            </figure>
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Billboard reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/b6-after.mp4")} poster={m("/wall/b6-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/b6-before.mp4")} poster={m("/wall/b6-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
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
                  Billboard
                </b>
                <span className="wl-look" data-astro-cid-m4uba6fr="">
                  blue
                </span>
              </figcaption>
            </figure>
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Billboard reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/b7-after.mp4")} poster={m("/wall/b7-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/b7-before.mp4")} poster={m("/wall/b7-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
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
                  Billboard
                </b>
                <span className="wl-look" data-astro-cid-m4uba6fr="">
                  blue
                </span>
              </figcaption>
            </figure>
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Billboard reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/b8-after.mp4")} poster={m("/wall/b8-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/b8-before.mp4")} poster={m("/wall/b8-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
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
                  Billboard
                </b>
              </figcaption>
            </figure>
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Billboard reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/b9-after.mp4")} poster={m("/wall/b9-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/b9-before.mp4")} poster={m("/wall/b9-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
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
                  Billboard
                </b>
                <span className="wl-look" data-astro-cid-m4uba6fr="">
                  blue
                </span>
              </figcaption>
            </figure>
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Billboard reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/b10-after.mp4")} poster={m("/wall/b10-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/b10-before.mp4")} poster={m("/wall/b10-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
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
                  Billboard
                </b>
                <span className="wl-look" data-astro-cid-m4uba6fr="">
                  light blue
                </span>
              </figcaption>
            </figure>
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Billboard reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/b11-after.mp4")} poster={m("/wall/b11-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/b11-before.mp4")} poster={m("/wall/b11-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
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
                  Billboard
                </b>
                <span className="wl-look" data-astro-cid-m4uba6fr="">
                  dark blue
                </span>
              </figcaption>
            </figure>
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Billboard reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/b12-after.mp4")} poster={m("/wall/b12-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/b12-before.mp4")} poster={m("/wall/b12-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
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
                  Billboard
                </b>
                <span className="wl-look" data-astro-cid-m4uba6fr="">
                  orange
                </span>
              </figcaption>
            </figure>
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Billboard reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/b13-after.mp4")} poster={m("/wall/b13-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/b13-before.mp4")} poster={m("/wall/b13-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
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
                  Billboard
                </b>
                <span className="wl-look" data-astro-cid-m4uba6fr="">
                  sage
                </span>
              </figcaption>
            </figure>
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Billboard reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/b14-after.mp4")} poster={m("/wall/b14-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/b14-before.mp4")} poster={m("/wall/b14-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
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
                  Billboard
                </b>
                <span className="wl-look" data-astro-cid-m4uba6fr="">
                  orange
                </span>
              </figcaption>
            </figure>
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Billboard reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/b15-after.mp4")} poster={m("/wall/b15-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/b15-before.mp4")} poster={m("/wall/b15-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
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
                  Billboard
                </b>
                <span className="wl-look" data-astro-cid-m4uba6fr="">
                  gold
                </span>
              </figcaption>
            </figure>
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Billboard reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/b16-after.mp4")} poster={m("/wall/b16-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/b16-before.mp4")} poster={m("/wall/b16-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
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
                  Billboard
                </b>
                <span className="wl-look" data-astro-cid-m4uba6fr="">
                  red
                </span>
              </figcaption>
            </figure>
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Billboard reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/b17-after.mp4")} poster={m("/wall/b17-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/b17-before.mp4")} poster={m("/wall/b17-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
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
                  Billboard
                </b>
                <span className="wl-look" data-astro-cid-m4uba6fr="">
                  gold
                </span>
              </figcaption>
            </figure>
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Billboard reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/b18-after.mp4")} poster={m("/wall/b18-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/b18-before.mp4")} poster={m("/wall/b18-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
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
                  Billboard
                </b>
                <span className="wl-look" data-astro-cid-m4uba6fr="">
                  orange
                </span>
              </figcaption>
            </figure>
          </div>
        </section>
        <section className="k-wrap k-sec" id="inside" hidden data-astro-cid-h55xz666="">
          <div className="k-head split" data-astro-cid-h55xz666="">
            <div data-astro-cid-h55xz666="">
              <span className="k-label" data-astro-cid-h55xz666="">
                <span className="k-ico" data-astro-cid-h55xz666="">
                  <img src={m("/k/nova.webp")} alt="" loading="lazy" data-astro-cid-h55xz666="" />
                </span>
                What's inside
              </span>
              <h2 data-astro-cid-h55xz666="">
                What makes a Billboard reel.
              </h2>
            </div>
            <div className="k-head-side" data-astro-cid-h55xz666="">
              <p data-astro-cid-h55xz666="">
                Every phrase gets one big word behind you and something in front of you, every word lands on the moment you say it, and whip cuts carry the text into the next phrase.
              </p>
            </div>
          </div>
          <div className="lc-feats" data-astro-cid-h55xz666="">
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/billboard/word.mp4")} poster={m("/billboard/word.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="One giant word behind your head" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                One giant word behind your head
              </h3>
              <p data-astro-cid-h55xz666="">
                Neon lemon letters that let the room show through, flying in from the side and blinking while you say the word. One per phrase, and you pick it.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/billboard/opening.mp4")} poster={m("/billboard/opening.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="Your name as the hook" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                Your name as the hook
              </h3>
              <p data-astro-cid-h55xz666="">
                The reel opens on your strongest first words: your name or hook as the giant word behind you, with the small line that leads into it. It can also open with a quick zoom-out and your own photos behind your head.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/billboard/front.mp4")} poster={m("/billboard/front.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="Thin words, one outlined word" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                Thin words, one outlined word
              </h3>
              <p data-astro-cid-h55xz666="">
                Your next words slide in one at a time in thin type, with one key word outlined in front of you, on your chest or at your waist.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/billboard/checklist.mp4")} poster={m("/billboard/checklist.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="A checklist on your words" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                A checklist on your words
              </h3>
              <p data-astro-cid-h55xz666="">
                Glass rows that appear as you say them, crossed out or ticked in lemon, under the big word.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/billboard/chat.mp4")} poster={m("/billboard/chat.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="A chat card and a reply" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                A chat card and a reply
              </h3>
              <p data-astro-cid-h55xz666="">
                A white glass message with your avatar and a lemon reply pill, for the line that asks people to get in touch.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/billboard/phone.mp4")} poster={m("/billboard/phone.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="A phone with your face" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                A phone with your face
              </h3>
              <p data-astro-cid-h55xz666="">
                For podcasts: a phone with your head in the avatar, and reply bubbles that pop in one by one.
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
                  In Claude Code or Claude Desktop: the skill and your raw clip. Or ask in plain words for a Billboard reel.
                </p>
              </div>
            </li>
            <li data-astro-cid-h55xz666="">
              <span className="lc-n" data-astro-cid-h55xz666="">
                2
              </span>
              <div data-astro-cid-h55xz666="">
                <h3 data-astro-cid-h55xz666="">
                  It asks a few things
                </h3>
                <p data-astro-cid-h55xz666="">
                  Podcast or real estate, which 10 seconds, three of your own photos for the opening, and lemon or blue.
                </p>
              </div>
            </li>
            <li data-astro-cid-h55xz666="">
              <span className="lc-n" data-astro-cid-h55xz666="">
                3
              </span>
              <div data-astro-cid-h55xz666="">
                <h3 data-astro-cid-h55xz666="">
                  You pick the big words
                </h3>
                <p data-astro-cid-h55xz666="">
                  It proposes one big word per phrase in a table, with what goes behind and in front of you, and waits for your changes.
                </p>
              </div>
            </li>
            <li data-astro-cid-h55xz666="">
              <span className="lc-n" data-astro-cid-h55xz666="">
                4
              </span>
              <div data-astro-cid-h55xz666="">
                <h3 data-astro-cid-h55xz666="">
                  It cuts you out
                </h3>
                <p data-astro-cid-h55xz666="">
                  ReelGen separates you from the background on every phrase, so the big word can sit behind your head.
                </p>
              </div>
            </li>
            <li data-astro-cid-h55xz666="">
              <span className="lc-n" data-astro-cid-h55xz666="">
                5
              </span>
              <div data-astro-cid-h55xz666="">
                <h3 data-astro-cid-h55xz666="">
                  It builds the reel
                </h3>
                <p data-astro-cid-h55xz666="">
                  Whole phrases sped up a touch with your pitch kept, the head-locked camera, shakes after the key words and whip cuts between phrases.
                </p>
              </div>
            </li>
            <li data-astro-cid-h55xz666="">
              <span className="lc-n" data-astro-cid-h55xz666="">
                6
              </span>
              <div data-astro-cid-h55xz666="">
                <h3 data-astro-cid-h55xz666="">
                  It checks its own work
                </h3>
                <p data-astro-cid-h55xz666="">
                  It looks at stills of every entry and cut and fixes anything on your face or outside the safe area. Then you export the MP4.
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
              Two formats, any colour.
            </h2>
            <p data-astro-cid-h55xz666="">
              Neon lemon is the house look, with gold, red and a blue gradient for bright rooms built in. Billboard comes in two formats of the same style.
            </p>
            <p className="lc-custom" data-astro-cid-h55xz666="">
              <b data-astro-cid-h55xz666="">
                Fully customizable.
              </b>
              {" "}Ask Claude in plain words for another colour, font, word or size, and it changes the reel.
            </p>
            <div className="lc-looks" data-astro-cid-h55xz666="">
              <figure data-astro-cid-h55xz666="">
                <img src={m("/billboard/look-realestate.jpg")} alt="A Billboard reel: Real estate" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
                <figcaption data-astro-cid-h55xz666="">
                  <b data-astro-cid-h55xz666="">
                    Real estate
                  </b>
                  <span data-astro-cid-h55xz666="">
                    Full figure, in a house
                  </span>
                </figcaption>
              </figure>
              <figure data-astro-cid-h55xz666="">
                <img src={m("/billboard/look-podcast.jpg")} alt="A Billboard reel: Podcast" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
                <figcaption data-astro-cid-h55xz666="">
                  <b data-astro-cid-h55xz666="">
                    Podcast
                  </b>
                  <span data-astro-cid-h55xz666="">
                    Seated at a mic
                  </span>
                </figcaption>
              </figure>
              <figure data-astro-cid-h55xz666="">
                <img src={m("/billboard/look-blue.jpg")} alt="A Billboard reel: Blue" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
                <figcaption data-astro-cid-h55xz666="">
                  <b data-astro-cid-h55xz666="">
                    Blue
                  </b>
                  <span data-astro-cid-h55xz666="">
                    For bright rooms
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
              Billboard is made for one person talking to the camera, in one of two setups:
            </p>
            <ul className="lc-tips" data-astro-cid-h55xz666="">
              <li data-astro-cid-h55xz666="">
                A vertical talking-head clip, raw and uncut: it picks the phrases itself.
              </li>
              <li data-astro-cid-h55xz666="">
                Podcast: seated at a mic, chest-up, in a room.
              </li>
              <li data-astro-cid-h55xz666="">
                Real estate: you in full figure, standing or walking, in a house or outside.
              </li>
              <li data-astro-cid-h55xz666="">
                Whole phrases that make sense on their own: it never cuts inside one.
              </li>
              <li data-astro-cid-h55xz666="">
                No camera punch-ins of your own inside the phrases you want to use.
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
              Billboard questions.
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
                The skill and your clip: /reelgen-billboard ~/Desktop/take1.mov. Or ask in plain words, like "make a Billboard reel from my latest video".
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                Why only 10 seconds?
              </summary>
              <p data-astro-cid-h55xz666="">
                Billboard keeps your clip uncut and picks whole phrases that fit in 10 seconds, played a touch faster with your pitch kept. It never cuts inside a phrase. From a longer clip, it picks your strongest phrases, or you tell it which part.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                Do I need photos?
              </summary>
              <p data-astro-cid-h55xz666="">
                No. The opening can show three of your own photos about your topic behind your head. Without photos, the reel opens without them.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                Can I change the colours?
              </summary>
              <p data-astro-cid-h55xz666="">
                Neon lemon is the house look. For a bright room you can ask for the blue gradient, and the big and outlined words turn ice to deep blue.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                Does it work on Windows?
              </summary>
              <p data-astro-cid-h55xz666="">
                ReelGen runs on Mac and Windows. Billboard cuts you out to put the big word behind your head, and that is tested on Mac. On Windows the words are drawn in Inter instead of Helvetica Neue.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                Can I change the result?
              </summary>
              <p data-astro-cid-h55xz666="">
                Yes. Ask in plain words: another big word, another phrase, the blue gradient. Your AI edits the same project and builds again.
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
            Billboard reel.
          </h2>
          <p className="k-final-sub" data-astro-cid-h55xz666="">
            Billboard comes with ReelGen, together with Layercut, Spiral, Eclipse, Aurora, Explainer, Retro, Wine and Vox Collage. One payment for Lifetime, or monthly and yearly plans.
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
