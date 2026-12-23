import type { Metadata } from "next";
import PageScripts from "@/components/PageScripts";
import SkillHeader from "@/components/site/SkillHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { m } from "@/lib/media";

export const metadata: Metadata = {
  "title": "Wine: Wine-Red Studio Reels from One Raw Clip | ReelGen",
  "description": "Wine makes a 9-second wine-red studio reel: a glass card behind your head, a red trend line, a gold orb and a heavy word to close. One line in your AI.",
  "alternates": {
    "canonical": "/wine/"
  },
  "openGraph": {
    "title": "Wine: Wine-Red Studio Reels from One Raw Clip | ReelGen",
    "description": "Wine makes a 9-second wine-red studio reel: a glass card behind your head, a red trend line, a gold orb and a heavy word to close. One line in your AI.",
    "type": "website",
    "url": "/wine/",
    "siteName": "ReelGen",
    "images": [
      "/og.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Wine: Wine-Red Studio Reels from One Raw Clip | ReelGen",
    "description": "Wine makes a 9-second wine-red studio reel: a glass card behind your head, a red trend line, a gold orb and a heavy word to close. One line in your AI.",
    "images": [
      "/og.jpg"
    ]
  }
};

export default function WinePage() {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@1&display=swap" precedence="default" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Organization\",\"@id\":\"https://reelgenai.com/#org\",\"name\":\"ReelGen\",\"url\":\"https://reelgenai.com/\",\"logo\":\"https://reelgen-media.fdrop.cc/logo.webp\",\"email\":\"contact@reelgenai.com\"},{\"@type\":\"SoftwareApplication\",\"@id\":\"https://reelgenai.com/#app\",\"name\":\"ReelGen\",\"applicationCategory\":\"MultimediaApplication\",\"applicationSubCategory\":\"Video editor\",\"operatingSystem\":\"macOS 12 or later, Windows 10, Windows 11\",\"url\":\"https://reelgenai.com/\",\"image\":\"https://reelgenai.com/og.jpg\",\"description\":\"A desktop video editor that lets Claude Code, Codex, Antigravity or OpenCode cut, caption, animate, mix and grade your video on a real timeline.\",\"publisher\":{\"@id\":\"https://reelgenai.com/#org\"},\"offers\":[{\"@type\":\"Offer\",\"name\":\"Lifetime\",\"price\":\"99\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"},{\"@type\":\"Offer\",\"name\":\"Yearly\",\"price\":\"99\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"},{\"@type\":\"Offer\",\"name\":\"Monthly\",\"price\":\"29\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"}]},{\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"What do I type?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"The skill and your clip: /reelgen-wine ~/Desktop/take1.mov. Or ask in plain words, like \\\"make a Wine reel from my latest video\\\". Add anything you want: the whole clip, no music, no captions.\"}},{\"@type\":\"Question\",\"name\":\"How long is a Wine reel?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"9 seconds by default: your strongest 9 seconds after the pauses are cut. Ask for another length or the whole clip, and the four parts repeat about every 9 seconds.\"}},{\"@type\":\"Question\",\"name\":\"Can I change the colours?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No: the wine palette is the look and stays the same on every video. For silver, gold, blue or your own colour, use Layercut.\"}},{\"@type\":\"Question\",\"name\":\"How long does it take?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"A few minutes. The first build cuts you out, which takes the longest, all on your computer.\"}},{\"@type\":\"Question\",\"name\":\"Does it work on Windows?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"ReelGen runs on Mac and Windows. Wine cuts you out to put the card and the word behind you, and that is tested on Mac. Windows support for the cut-out is not confirmed yet.\"}},{\"@type\":\"Question\",\"name\":\"Can I change the result?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Ask in plain words: another word on the card or to close, any word you say in the clip, or no music. Your AI edits the plan and builds again.\"}},{\"@type\":\"Question\",\"name\":\"Which AI apps does it work in?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Claude Code and Claude Desktop, on Mac and Windows. ReelGen does not sell AI credits: the editing runs on your own plan.\"}},{\"@type\":\"Question\",\"name\":\"Does it upload my video?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. Your footage, the render and the export all stay on your computer.\"}}]},{\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"ReelGen\",\"item\":\"https://reelgenai.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Wine\",\"item\":\"https://reelgenai.com/wine/\"}]}]}" }} />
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
                Wine
              </span>
            </nav>
            <span className="k-label" data-astro-cid-h55xz666="">
              <span className="k-ico" data-astro-cid-h55xz666="">
                <img src={m("/k/blob.webp")} alt="" data-astro-cid-h55xz666="" />
              </span>
              Skill 8 of 9
              <b className="lc-new" data-astro-cid-h55xz666="">
                New
              </b>
            </span>
            <h1 data-astro-cid-h55xz666="">
              Wine
            </h1>
            <p className="lc-accent" data-astro-cid-h55xz666="">
              A wine-red studio reel with a glass card behind your head.
            </p>
            <p className="lc-intro" data-astro-cid-h55xz666="">
              Your room becomes a wine-red studio. A glass phone card sits behind your head, a red trend line falls, a gold orb fans out glass cards, and a heavy word lands over your head to close, all from words you actually say. Paste your raw clip into Claude Code or Claude Desktop, type one line, and Wine makes the reel on your computer.
            </p>
            <button type="button" className="lc-cmd" data-copy="/reelgen-wine ~/Desktop/take1.mov" aria-label="Copy the Wine command" data-astro-cid-h55xz666="">
              <span className="lc-cmd-caret" aria-hidden="true" data-astro-cid-h55xz666="">
                {">"}
              </span>
              <code data-astro-cid-h55xz666="">
                {"/reelgen-wine ~/Desktop/take1.mov"}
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
                  9 s
                </b>
                <span data-astro-cid-h55xz666="">
                  or the whole clip
                </span>
              </li>
              <li data-astro-cid-h55xz666="">
                <b data-astro-cid-h55xz666="">
                  9:16
                </b>
                <span data-astro-cid-h55xz666="">
                  1080x1920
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
              <video src={m("/styles/wine.mp4")} poster={m("/styles/wine.jpg")} muted loop playsInline autoPlay preload="metadata" aria-label="A reel made with Wine" data-hero-video="" data-astro-cid-h55xz666="" data-muted=""></video>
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
              The same clip, before and after Wine.
            </h2>
            <p data-astro-cid-h55xz666="">
              Left: the raw clip as it was filmed. Right: the reel Wine made from it. Tap either one for sound.
            </p>
          </div>
          <div className="lc-ba" data-astro-cid-h55xz666="">
            <figure data-astro-cid-h55xz666="">
              <button type="button" className="lc-ba-stage" data-ba-tap="" aria-pressed="false" aria-label="Play the raw clip with sound" data-astro-cid-h55xz666="">
                <video src={m("/compare/before-wine.mp4")} poster={m("/compare/before-wine.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-h55xz666="" data-muted=""></video>
              </button>
              <figcaption data-astro-cid-h55xz666="">
                <span className="lc-chip" data-astro-cid-h55xz666="">
                  Before
                </span>
                Raw clip · 0:12
              </figcaption>
            </figure>
            <span className="lc-ba-arrow" aria-hidden="true" data-astro-cid-h55xz666="">
              →
            </span>
            <figure data-astro-cid-h55xz666="">
              <button type="button" className="lc-ba-stage" data-ba-tap="" aria-pressed="false" aria-label="Play the Wine reel with sound" data-astro-cid-h55xz666="">
                <video src={m("/compare/after-wine.mp4")} poster={m("/compare/after-wine.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-h55xz666="" data-muted=""></video>
              </button>
              <figcaption data-astro-cid-h55xz666="">
                <span className="lc-chip after" data-astro-cid-h55xz666="">
                  After
                </span>
                Wine reel · 0:10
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
                Real Wine reels
              </span>
              <h2 data-astro-cid-m4uba6fr="">
                Your own colour: a blue Wine reel.
              </h2>
            </div>
            <div className="k-head-side" data-astro-cid-m4uba6fr="">
              <p data-astro-cid-m4uba6fr="">
                Made from the raw clip in its corner with Wine, in blue instead of wine red. Tap it to hear it.
              </p>
            </div>
          </div>
          <div className="wl few" style={{ "--n": "1" }} data-astro-cid-m4uba6fr="">
            <figure className="wl-card" data-astro-cid-m4uba6fr="">
              <button type="button" className="wl-stage" data-wall-card="" aria-pressed="false" aria-label="Play the Wine reel with sound" data-astro-cid-m4uba6fr="">
                <video className="wl-after" src={m("/wall/w12-after.mp4")} poster={m("/wall/w12-after.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
                <span className="wl-before" data-astro-cid-m4uba6fr="">
                  <video src={m("/wall/w12-before.mp4")} poster={m("/wall/w12-before.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-m4uba6fr="" data-muted=""></video>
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
                  Wine
                </b>
                <span className="wl-look" data-astro-cid-m4uba6fr="">
                  blue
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
                What makes a Wine reel.
              </h2>
            </div>
            <div className="k-head-side" data-astro-cid-h55xz666="">
              <p data-astro-cid-h55xz666="">
                Four parts: you with the card, a trend beat, the gold orb, you with the closing word. Rack focus, a zoom-through and a glitch join them.
              </p>
            </div>
          </div>
          <div className="lc-feats" data-astro-cid-h55xz666="">
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/wine/card.mp4")} poster={m("/wine/card.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="A glass phone card behind you" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                A glass phone card behind you
              </h3>
              <p data-astro-cid-h55xz666="">
                A frosted phone card sits between you and the wall, with your hook word and up to two words before it, popping in as you say them.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/wine/trend.mp4")} poster={m("/wine/trend.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="A red trend line" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                A red trend line
              </h3>
              <p data-astro-cid-h55xz666="">
                An arrow tile over a red line that falls, or climbs in gold on growth words, with the first words of that beat under it.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/wine/orb.mp4")} poster={m("/wine/orb.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="A gold orb with glass cards" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                A gold orb with glass cards
              </h3>
              <p data-astro-cid-h55xz666="">
                A gold orb builds your line, sets the key word in script and fans out up to six glass cards with other strong words you say.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/wine/word.mp4")} poster={m("/wine/word.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="A heavy word to close" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                A heavy word to close
              </h3>
              <p data-astro-cid-h55xz666="">
                The punch word lands huge and sharp above your head in the last part. A word is never used twice as a big word.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/wine/captions.mp4")} poster={m("/wine/captions.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="Karaoke captions and gold pills" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                Karaoke captions and gold pills
              </h3>
              <p data-astro-cid-h55xz666="">
                White captions where the word being said lights peach, one key word per line in gold script, and a gold keyword pill about every 3 seconds.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/wine/studio.mp4")} poster={m("/wine/studio.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="A wine-red studio around you" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                A wine-red studio around you
              </h3>
              <p data-astro-cid-h55xz666="">
                A wine seamless replaces your room, and you get a wine-velvet grade, a light wrap and a thin wine rim. Here, a podcast set.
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
                  In Claude Code or Claude Desktop: the skill and your raw clip. Or ask in plain words for a Wine reel.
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
                  Pauses, fillers and retakes come out first. Then it keeps your strongest 9 seconds, or the whole clip if you ask.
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
                  ReelGen separates you from the background on your computer, so the card and the closing word can go behind you.
                </p>
              </div>
            </li>
            <li data-astro-cid-h55xz666="">
              <span className="lc-n" data-astro-cid-h55xz666="">
                4
              </span>
              <div data-astro-cid-h55xz666="">
                <h3 data-astro-cid-h55xz666="">
                  It plans the four parts
                </h3>
                <p data-astro-cid-h55xz666="">
                  Card, trend, orb and closing word, with the text taken only from the words you say in each part.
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
                  It looks at a still in each part: the hook word on the card in the first second, no halo on your hair, captions off your face.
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
                  1080x1920 at 30 fps and -14 LUFS, with punch-ins, shakes, sound effects and music under your voice.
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
              Wine, gold and white, or your colour.
            </h2>
            <p data-astro-cid-h55xz666="">
              The house look is wine-red walls, a red trend line that turns gold when it climbs, a gold orb with orange pixels, and white captions with peach and gold.
            </p>
            <p className="lc-custom" data-astro-cid-h55xz666="">
              <b data-astro-cid-h55xz666="">
                Fully customizable.
              </b>
              {" "}Ask Claude in plain words for another colour, font, word or size, and it changes the reel.
            </p>
            <div className="lc-looks" data-astro-cid-h55xz666="">
              <figure data-astro-cid-h55xz666="">
                <img src={m("/wine/look-card.jpg")} alt="A Wine reel: Phone card" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
                <figcaption data-astro-cid-h55xz666="">
                  <b data-astro-cid-h55xz666="">
                    Phone card
                  </b>
                  <span data-astro-cid-h55xz666="">
                    The hook
                  </span>
                </figcaption>
              </figure>
              <figure data-astro-cid-h55xz666="">
                <img src={m("/wine/look-orb.jpg")} alt="A Wine reel: Gold orb" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
                <figcaption data-astro-cid-h55xz666="">
                  <b data-astro-cid-h55xz666="">
                    Gold orb
                  </b>
                  <span data-astro-cid-h55xz666="">
                    Glass cards
                  </span>
                </figcaption>
              </figure>
              <figure data-astro-cid-h55xz666="">
                <img src={m("/wine/look-word.jpg")} alt="A Wine reel: Heavy word" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
                <figcaption data-astro-cid-h55xz666="">
                  <b data-astro-cid-h55xz666="">
                    Heavy word
                  </b>
                  <span data-astro-cid-h55xz666="">
                    The close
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
              Wine is made for one person talking to the camera. Film it like this for the strongest reel:
            </p>
            <ul className="lc-tips" data-astro-cid-h55xz666="">
              <li data-astro-cid-h55xz666="">
                A talking-head clip, vertical or horizontal, any length.
              </li>
              <li data-astro-cid-h55xz666="">
                Room above your head: the card and the closing word sit there. A head very low or very high in the frame leaves less room.
              </li>
              <li data-astro-cid-h55xz666="">
                One person in the frame at a time. Not for screen recordings or footage that is already heavily edited.
              </li>
              <li data-astro-cid-h55xz666="">
                A clear voice: every word on screen is one you say, so a clip with no voice gets no words.
              </li>
              <li data-astro-cid-h55xz666="">
                Over 20 seconds, it makes a 9-second reel unless you ask for the whole clip.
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
              Wine questions.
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
                The skill and your clip: /reelgen-wine ~/Desktop/take1.mov. Or ask in plain words, like "make a Wine reel from my latest video". Add anything you want: the whole clip, no music, no captions.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                How long is a Wine reel?
              </summary>
              <p data-astro-cid-h55xz666="">
                9 seconds by default: your strongest 9 seconds after the pauses are cut. Ask for another length or the whole clip, and the four parts repeat about every 9 seconds.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                Can I change the colours?
              </summary>
              <p data-astro-cid-h55xz666="">
                No: the wine palette is the look and stays the same on every video. For silver, gold, blue or your own colour, use Layercut.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                How long does it take?
              </summary>
              <p data-astro-cid-h55xz666="">
                A few minutes. The first build cuts you out, which takes the longest, all on your computer.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                Does it work on Windows?
              </summary>
              <p data-astro-cid-h55xz666="">
                ReelGen runs on Mac and Windows. Wine cuts you out to put the card and the word behind you, and that is tested on Mac. Windows support for the cut-out is not confirmed yet.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                Can I change the result?
              </summary>
              <p data-astro-cid-h55xz666="">
                Yes. Ask in plain words: another word on the card or to close, any word you say in the clip, or no music. Your AI edits the plan and builds again.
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
            Wine reel.
          </h2>
          <p className="k-final-sub" data-astro-cid-h55xz666="">
            Wine comes with ReelGen, together with Layercut, Spiral, Eclipse, Aurora, Explainer, Retro, Billboard and Vox Collage. One payment for Lifetime, or monthly and yearly plans.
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
