import type { Metadata } from "next";
import PageScripts from "@/components/PageScripts";
import SkillHeader from "@/components/site/SkillHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { m } from "@/lib/media";

export const metadata: Metadata = {
  "title": "Eclipse: Giant Words Behind Your Head, 10-Second Reels | ReelGen",
  "description": "Eclipse makes a 10-second reel that never cuts away: giant cobalt words slam in behind your head and captions pop word by word. One line in your AI.",
  "alternates": {
    "canonical": "/eclipse/"
  },
  "openGraph": {
    "title": "Eclipse: Giant Words Behind Your Head, 10-Second Reels | ReelGen",
    "description": "Eclipse makes a 10-second reel that never cuts away: giant cobalt words slam in behind your head and captions pop word by word. One line in your AI.",
    "type": "website",
    "url": "/eclipse/",
    "siteName": "ReelGen",
    "images": [
      "/og.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Eclipse: Giant Words Behind Your Head, 10-Second Reels | ReelGen",
    "description": "Eclipse makes a 10-second reel that never cuts away: giant cobalt words slam in behind your head and captions pop word by word. One line in your AI.",
    "images": [
      "/og.jpg"
    ]
  }
};

export default function EclipsePage() {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@1&display=swap" precedence="default" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Organization\",\"@id\":\"https://reelgenai.com/#org\",\"name\":\"ReelGen\",\"url\":\"https://reelgenai.com/\",\"logo\":\"https://reelgen-media.fdrop.cc/logo.webp\",\"email\":\"contact@reelgenai.com\"},{\"@type\":\"SoftwareApplication\",\"@id\":\"https://reelgenai.com/#app\",\"name\":\"ReelGen\",\"applicationCategory\":\"MultimediaApplication\",\"applicationSubCategory\":\"Video editor\",\"operatingSystem\":\"macOS 12 or later, Windows 10, Windows 11\",\"url\":\"https://reelgenai.com/\",\"image\":\"https://reelgenai.com/og.jpg\",\"description\":\"A desktop video editor that lets Claude Code, Codex, Antigravity or OpenCode cut, caption, animate, mix and grade your video on a real timeline.\",\"publisher\":{\"@id\":\"https://reelgenai.com/#org\"},\"offers\":[{\"@type\":\"Offer\",\"name\":\"Lifetime\",\"price\":\"99\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"},{\"@type\":\"Offer\",\"name\":\"Yearly\",\"price\":\"99\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"},{\"@type\":\"Offer\",\"name\":\"Monthly\",\"price\":\"29\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"}]},{\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"What do I type?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"The skill and your clip: /reelgen-eclipse ~/Desktop/take1.mov. Or ask in plain words, like \\\"make an Eclipse reel from my latest video\\\".\"}},{\"@type\":\"Question\",\"name\":\"Can I change the colours?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No: Eclipse's ink, cobalt and white are the look. For violet, use Spiral; for silver, gold or your own colour, use Layercut.\"}},{\"@type\":\"Question\",\"name\":\"How long does it take?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"A few minutes for the cut-out and the build, on your computer.\"}},{\"@type\":\"Question\",\"name\":\"Does it work on Windows?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"ReelGen runs on Mac and Windows. Eclipse cuts you out to put the words behind your head, and that is tested on Mac. Windows support for the cut-out is not confirmed yet.\"}},{\"@type\":\"Question\",\"name\":\"Can I change the result?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Ask in plain words: other key words, no music, a different 10 seconds. Your AI edits the same project and exports again.\"}},{\"@type\":\"Question\",\"name\":\"Which AI apps does it work in?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Claude Code and Claude Desktop, on Mac and Windows. ReelGen does not sell AI credits: the editing runs on your own plan.\"}},{\"@type\":\"Question\",\"name\":\"Does it upload my video?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. Your footage, the render and the export all stay on your computer.\"}}]},{\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"ReelGen\",\"item\":\"https://reelgenai.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Eclipse\",\"item\":\"https://reelgenai.com/eclipse/\"}]}]}" }} />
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
                Eclipse
              </span>
            </nav>
            <span className="k-label" data-astro-cid-h55xz666="">
              <span className="k-ico" data-astro-cid-h55xz666="">
                <img src={m("/k/echo.webp")} alt="" data-astro-cid-h55xz666="" />
              </span>
              Skill 3 of 9
            </span>
            <h1 data-astro-cid-h55xz666="">
              Eclipse
            </h1>
            <p className="lc-accent" data-astro-cid-h55xz666="">
              Giant blue words behind your head. It never cuts away.
            </p>
            <p className="lc-intro" data-astro-cid-h55xz666="">
              One continuous shot of you, and nothing sits still. Giant cobalt words slam in behind your head and drift like a marquee, captions pop word by word on a dark plate, and the key word lands in a glowing blue block. Paste your raw clip into Claude Code or Claude Desktop, type one line, and Eclipse makes the reel on your computer.
            </p>
            <button type="button" className="lc-cmd" data-copy="/reelgen-eclipse ~/Desktop/take1.mov" aria-label="Copy the Eclipse command" data-astro-cid-h55xz666="">
              <span className="lc-cmd-caret" aria-hidden="true" data-astro-cid-h55xz666="">
                {">"}
              </span>
              <code data-astro-cid-h55xz666="">
                {"/reelgen-eclipse ~/Desktop/take1.mov"}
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
                  One shot
                </b>
                <span data-astro-cid-h55xz666="">
                  never cuts away
                </span>
              </li>
            </ul>
          </div>
          <div className="lc-phone-wrap" data-astro-cid-h55xz666="">
            <figure className="lc-phone" data-astro-cid-h55xz666="">
              <video src={m("/styles/eclipse.mp4")} poster={m("/styles/eclipse.jpg")} muted loop playsInline autoPlay preload="metadata" aria-label="A reel made with Eclipse" data-hero-video="" data-astro-cid-h55xz666="" data-muted=""></video>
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
              The same clip, before and after Eclipse.
            </h2>
            <p data-astro-cid-h55xz666="">
              Left: the raw clip as it was filmed. Right: the reel Eclipse made from it. Tap either one for sound.
            </p>
          </div>
          <div className="lc-ba" data-astro-cid-h55xz666="">
            <figure data-astro-cid-h55xz666="">
              <button type="button" className="lc-ba-stage" data-ba-tap="" aria-pressed="false" aria-label="Play the raw clip with sound" data-astro-cid-h55xz666="">
                <video src={m("/compare/before-glasses.mp4")} poster={m("/compare/before-glasses.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-h55xz666="" data-muted=""></video>
              </button>
              <figcaption data-astro-cid-h55xz666="">
                <span className="lc-chip" data-astro-cid-h55xz666="">
                  Before
                </span>
                Raw clip · 0:09
              </figcaption>
            </figure>
            <span className="lc-ba-arrow" aria-hidden="true" data-astro-cid-h55xz666="">
              →
            </span>
            <figure data-astro-cid-h55xz666="">
              <button type="button" className="lc-ba-stage" data-ba-tap="" aria-pressed="false" aria-label="Play the Eclipse reel with sound" data-astro-cid-h55xz666="">
                <video src={m("/compare/after-eclipse.mp4")} poster={m("/compare/after-eclipse.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-h55xz666="" data-muted=""></video>
              </button>
              <figcaption data-astro-cid-h55xz666="">
                <span className="lc-chip after" data-astro-cid-h55xz666="">
                  After
                </span>
                Eclipse reel · 0:09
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
                What makes an Eclipse reel.
              </h2>
            </div>
            <div className="k-head-side" data-astro-cid-h55xz666="">
              <p data-astro-cid-h55xz666="">
                No scenes without you and no filler. Just you, the words behind you and a camera that never stops moving.
              </p>
            </div>
          </div>
          <div className="lc-feats" data-astro-cid-h55xz666="">
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/eclipse/word.mp4")} poster={m("/eclipse/word.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="Giant words behind your head" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                Giant words behind your head
              </h3>
              <p data-astro-cid-h55xz666="">
                Each key word slams in huge and solid cobalt behind you, with a camera shake on every slam.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/eclipse/drift.mp4")} poster={m("/eclipse/drift.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="Words that keep drifting" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                Words that keep drifting
              </h3>
              <p data-astro-cid-h55xz666="">
                After the slam, the word drifts sideways like a marquee until the next one arrives.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/eclipse/captions.mp4")} poster={m("/eclipse/captions.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="Captions, word by word" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                Captions, word by word
              </h3>
              <p data-astro-cid-h55xz666="">
                Two or three words at a time on a dark plate, each one popping on its beat.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/eclipse/block.mp4")} poster={m("/eclipse/block.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="The key word in a blue block" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                The key word in a blue block
              </h3>
              <p data-astro-cid-h55xz666="">
                One or two words per phrase set in serif italic on a cobalt block that wipes in.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/eclipse/chips.mp4")} poster={m("/eclipse/chips.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="Chips at the top" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                Chips at the top
              </h3>
              <p data-astro-cid-h55xz666="">
                Small dark stickers with a blue icon that pop on the word they belong to, then leave.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/eclipse/camera.mp4")} poster={m("/eclipse/camera.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="A camera that never stops" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                A camera that never stops
              </h3>
              <p data-astro-cid-h55xz666="">
                A slow push-in and sway through the whole reel, with a punch-in on every key word.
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
                  In Claude Code or Claude Desktop: the skill and your raw clip. Or ask in plain words for an Eclipse reel.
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
                  ReelGen separates you from the background, so the giant words can sit behind your head.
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
                  Your AI picks the key words: the big ones behind you, the blue block in the captions, the chips on top.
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
                  It looks at stills of the edit and fixes anything over your face before the final render.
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
                  With camera shakes on every slam, sound effects on fixed moments and music under your voice.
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
              Cobalt on ink, or your colour.
            </h2>
            <p data-astro-cid-h55xz666="">
              The house look is deep ink, cobalt blue and white, with a blue glow only on the blue elements. It works on any background, from a podcast set to an interview.
            </p>
            <p className="lc-custom" data-astro-cid-h55xz666="">
              <b data-astro-cid-h55xz666="">
                Fully customizable.
              </b>
              {" "}Ask Claude in plain words for another colour, font, word or size, and it changes the reel.
            </p>
            <div className="lc-looks" data-astro-cid-h55xz666="">
              <figure data-astro-cid-h55xz666="">
                <img src={m("/styles/eclipse.jpg")} alt="A Eclipse reel: Podcast" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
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
                <img src={m("/compare/after-eclipse.jpg")} alt="A Eclipse reel: Interview" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
                <figcaption data-astro-cid-h55xz666="">
                  <b data-astro-cid-h55xz666="">
                    Interview
                  </b>
                  <span data-astro-cid-h55xz666="">
                    Several speakers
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
              Eclipse is made for one person talking to the camera. Film it like this for the strongest reel:
            </p>
            <ul className="lc-tips" data-astro-cid-h55xz666="">
              <li data-astro-cid-h55xz666="">
                A vertical talking-head clip with space above your head for the words.
              </li>
              <li data-astro-cid-h55xz666="">
                Any clothes work: the captions sit on a dark plate.
              </li>
              <li data-astro-cid-h55xz666="">
                A clear voice: every caption is timed to it.
              </li>
              <li data-astro-cid-h55xz666="">
                From a longer clip, say which 10 seconds to use.
              </li>
              <li data-astro-cid-h55xz666="">
                An already-cut clip is faster; a raw one works too, it just takes a little longer.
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
              Eclipse questions.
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
                The skill and your clip: /reelgen-eclipse ~/Desktop/take1.mov. Or ask in plain words, like "make an Eclipse reel from my latest video".
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                Can I change the colours?
              </summary>
              <p data-astro-cid-h55xz666="">
                No: Eclipse's ink, cobalt and white are the look. For violet, use Spiral; for silver, gold or your own colour, use Layercut.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                How long does it take?
              </summary>
              <p data-astro-cid-h55xz666="">
                A few minutes for the cut-out and the build, on your computer.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                Does it work on Windows?
              </summary>
              <p data-astro-cid-h55xz666="">
                ReelGen runs on Mac and Windows. Eclipse cuts you out to put the words behind your head, and that is tested on Mac. Windows support for the cut-out is not confirmed yet.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                Can I change the result?
              </summary>
              <p data-astro-cid-h55xz666="">
                Yes. Ask in plain words: other key words, no music, a different 10 seconds. Your AI edits the same project and exports again.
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
            Eclipse reel.
          </h2>
          <p className="k-final-sub" data-astro-cid-h55xz666="">
            Eclipse comes with ReelGen, together with Layercut, Spiral, Aurora, Explainer, Retro, Billboard, Wine and Vox Collage. One payment for Lifetime, or monthly and yearly plans.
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
      <PageScripts names={["downloadLink","skillPage"]} />
    </>
  );
}
