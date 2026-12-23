import type { Metadata } from "next";
import PageScripts from "@/components/PageScripts";
import SeoHeader from "@/components/site/SeoHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { m } from "@/lib/media";

export const metadata: Metadata = {
  "title": "Copy a Creator's Video Editing Style with AI | ReelGen",
  "description": "Show ReelGen a few reels you love and it edits your own footage the same way: their pace, captions, colour and motion. Your video, their edit.",
  "alternates": {
    "canonical": "/clone-editing-style/"
  },
  "openGraph": {
    "title": "Copy a Creator's Video Editing Style with AI | ReelGen",
    "description": "Show ReelGen a few reels you love and it edits your own footage the same way: their pace, captions, colour and motion. Your video, their edit.",
    "type": "website",
    "url": "/clone-editing-style/",
    "siteName": "ReelGen",
    "images": [
      "/og.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Copy a Creator's Video Editing Style with AI | ReelGen",
    "description": "Show ReelGen a few reels you love and it edits your own footage the same way: their pace, captions, colour and motion. Your video, their edit.",
    "images": [
      "/og.jpg"
    ]
  }
};

export default function CloneEditingStylePage() {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@1&display=swap" precedence="default" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Organization\",\"@id\":\"https://reelgenai.com/#org\",\"name\":\"ReelGen\",\"url\":\"https://reelgenai.com/\",\"logo\":\"https://reelgen-media.fdrop.cc/logo.webp\",\"email\":\"contact@reelgenai.com\"},{\"@type\":\"SoftwareApplication\",\"@id\":\"https://reelgenai.com/#app\",\"name\":\"ReelGen\",\"applicationCategory\":\"MultimediaApplication\",\"applicationSubCategory\":\"Video editor\",\"operatingSystem\":\"macOS 12 or later, Windows 10, Windows 11\",\"url\":\"https://reelgenai.com/\",\"image\":\"https://reelgenai.com/og.jpg\",\"description\":\"A desktop video editor that lets Claude Code, Codex, Antigravity or OpenCode cut, caption, animate, mix and grade your video on a real timeline.\",\"publisher\":{\"@id\":\"https://reelgenai.com/#org\"},\"offers\":[{\"@type\":\"Offer\",\"name\":\"Lifetime\",\"price\":\"99\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"},{\"@type\":\"Offer\",\"name\":\"Yearly\",\"price\":\"99\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"},{\"@type\":\"Offer\",\"name\":\"Monthly\",\"price\":\"29\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"}]},{\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"Can AI copy a video editing style?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. ReelGen studies a creator's latest public reels on your computer and learns their pace, captions, colour and motion, then edits your own footage the same way.\"}},{\"@type\":\"Question\",\"name\":\"What does it learn from the reels?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Pace, captions, colour and motion: how fast the cuts come, how captions look and move, the colour grade and the graphics.\"}},{\"@type\":\"Question\",\"name\":\"Does it copy their footage?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. It only learns how they edit. Your video is made from your own footage.\"}},{\"@type\":\"Question\",\"name\":\"Which AI agents does ReelGen work with?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Claude Code, Codex, Antigravity and OpenCode. ReelGen does not sell AI credits: the editing runs on the agent you pick, under your own account.\"}},{\"@type\":\"Question\",\"name\":\"Does it upload my videos?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. Your footage, projects and exports stay on your computer.\"}}]},{\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"ReelGen\",\"item\":\"https://reelgenai.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Edit like your favourite creator\",\"item\":\"https://reelgenai.com/clone-editing-style/\"}]}]}" }} />
      <SeoHeader />
      <main className="k-seo">
        <nav className="k-seo-crumbs" aria-label="Breadcrumb">
          <a href="/">
            ReelGen
          </a>
          <span aria-hidden="true">
            /
          </span>
          <span>
            Edit like your favourite creator
          </span>
        </nav>
        <section className="k-seo-hero">
          <p className="k-label">
            Clone a creator
          </p>
          <h1>
            Edit your videos like the creator you love.
          </h1>
          <p className="k-seo-accent">
            Your video, their edit.
          </p>
          <p className="k-seo-intro">
            Found a creator whose edits you love? Show ReelGen a few of their public reels. It studies them on your computer and learns how they edit: the pace of the cuts, the captions, the colour and the motion. Then it edits your own footage the same way.
          </p>
          <div className="k-hero-cta">
            <a className="k-btn dark" href="/#pricing">
              Get ReelGen
            </a>
            <a className="k-btn light" href="/">
              See how it works
            </a>
          </div>
          <p className="k-seo-runs">
            Mac and Windows · Works with Claude Code, Codex, Antigravity and OpenCode
          </p>
        </section>
        <section className="k-seo-block" aria-labelledby="how">
          <h2 id="how">
            How it works
          </h2>
          <ol className="k-seo-steps">
            <li>
              <span className="k-seo-num">
                1
              </span>
              <h3>
                Pick a few reels you love
              </h3>
              <p>
                Public reels from one creator work best.
              </p>
            </li>
            <li>
              <span className="k-seo-num">
                2
              </span>
              <h3>
                ReelGen learns the style
              </h3>
              <p>
                Pace, captions, colour and motion, studied on your computer.
              </p>
            </li>
            <li>
              <span className="k-seo-num">
                3
              </span>
              <h3>
                Drop in your footage
              </h3>
              <p>
                Your clip gets edited in that style, on a timeline you can change.
              </p>
            </li>
          </ol>
        </section>
        <section className="k-seo-block" aria-labelledby="skills">
          <h2 id="skills">
            The skills that do the work
          </h2>
          <ul className="k-seo-skills">
            <li>
              <img src={m("/k/cut.webp")} alt="" width="56" height="56" loading="lazy" />
              <div>
                <h3>
                  Cut
                </h3>
                <p>
                  Finds retakes, long pauses and filler words, and builds the story from the transcript.
                </p>
              </div>
            </li>
            <li>
              <img src={m("/k/flow.webp")} alt="" width="56" height="56" loading="lazy" />
              <div>
                <h3>
                  Caption
                </h3>
                <p>
                  Captions every word, timed to the voice, in one of 30 styles or a creator's style.
                </p>
              </div>
            </li>
            <li>
              <img src={m("/k/nova.webp")} alt="" width="56" height="56" loading="lazy" />
              <div>
                <h3>
                  Motion
                </h3>
                <p>
                  Builds titles, charts, cards and whole scenes from one sentence.
                </p>
              </div>
            </li>
            <li>
              <img src={m("/k/hue.webp")} alt="" width="56" height="56" loading="lazy" />
              <div>
                <h3>
                  Look
                </h3>
                <p>
                  Grades every shot and keeps one look across the whole video.
                </p>
              </div>
            </li>
          </ul>
        </section>
        <section className="k-seo-block k-seo-text">
          <h2>
            Is cloning a creator allowed?
          </h2>
          <p>
            ReelGen learns how a creator edits, the way any editor learns from work they admire. None of their footage, voice or face goes into your video. You edit your own footage in that style.
          </p>
        </section>
        <section className="k-seo-block k-seo-text">
          <h2>
            Keep the style for every video
          </h2>
          <p>
            Once ReelGen knows a style, use it again on your next video in one line, so every reel looks like it came from the same editor.
          </p>
        </section>
        <section className="k-seo-block" aria-labelledby="faq">
          <h2 id="faq">
            Questions
          </h2>
          <div className="k-faq-list">
            <details>
              <summary>
                Can AI copy a video editing style?
              </summary>
              <p>
                Yes. ReelGen studies a creator's latest public reels on your computer and learns their pace, captions, colour and motion, then edits your own footage the same way.
              </p>
            </details>
            <details>
              <summary>
                What does it learn from the reels?
              </summary>
              <p>
                Pace, captions, colour and motion: how fast the cuts come, how captions look and move, the colour grade and the graphics.
              </p>
            </details>
            <details>
              <summary>
                Does it copy their footage?
              </summary>
              <p>
                No. It only learns how they edit. Your video is made from your own footage.
              </p>
            </details>
            <details>
              <summary>
                Which AI agents does ReelGen work with?
              </summary>
              <p>
                Claude Code, Codex, Antigravity and OpenCode. ReelGen does not sell AI credits: the editing runs on the agent you pick, under your own account.
              </p>
            </details>
            <details>
              <summary>
                Does it upload my videos?
              </summary>
              <p>
                No. Your footage, projects and exports stay on your computer.
              </p>
            </details>
          </div>
        </section>
        <section className="k-seo-block" aria-labelledby="more">
          <h2 id="more">
            More ways to use ReelGen
          </h2>
          <ul className="k-seo-more">
            <li>
              <a href="/ai-reels-editor/">
                AI reels editor{" "}
                <span aria-hidden="true">
                  →
                </span>
              </a>
            </li>
            <li>
              <a href="/ai-caption-generator/">
                Auto captions for video{" "}
                <span aria-hidden="true">
                  →
                </span>
              </a>
            </li>
            <li>
              <a href="/remove-filler-words/">
                Remove silence and filler words{" "}
                <span aria-hidden="true">
                  →
                </span>
              </a>
            </li>
            <li>
              <a href="/ai-motion-graphics/">
                Motion graphics from text{" "}
                <span aria-hidden="true">
                  →
                </span>
              </a>
            </li>
            <li>
              <a href="/ai-color-grading/">
                AI colour grading{" "}
                <span aria-hidden="true">
                  →
                </span>
              </a>
            </li>
            <li>
              <a href="/add-music-to-video/">
                Add music and sound effects{" "}
                <span aria-hidden="true">
                  →
                </span>
              </a>
            </li>
            <li>
              <a href="/podcast-video-editor/">
                Podcast video editor{" "}
                <span aria-hidden="true">
                  →
                </span>
              </a>
            </li>
            <li>
              <a href="/hormozi-style-editing/">
                Hormozi style editing{" "}
                <span aria-hidden="true">
                  →
                </span>
              </a>
            </li>
          </ul>
        </section>
      </main>
      <section className="k-final k-seo-final">
        <h2>
          Edit your next video
          <br />
          in one line.
        </h2>
        <div className="k-marquee" aria-hidden="true">
          <div className="k-marquee-track">
            <video src={m("/reels/r1.mp4")} poster={m("/reels/r1.jpg")} muted loop playsInline preload="none" data-autoplay="" data-muted=""></video>
            <video src={m("/reels/r2.mp4")} poster={m("/reels/r2.jpg")} muted loop playsInline preload="none" data-autoplay="" data-muted=""></video>
            <video src={m("/reels/r3.mp4")} poster={m("/reels/r3.jpg")} muted loop playsInline preload="none" data-autoplay="" data-muted=""></video>
            <video src={m("/reels/r4.mp4")} poster={m("/reels/r4.jpg")} muted loop playsInline preload="none" data-autoplay="" data-muted=""></video>
            <video src={m("/reels/r5.mp4")} poster={m("/reels/r5.jpg")} muted loop playsInline preload="none" data-autoplay="" data-muted=""></video>
            <video src={m("/reels/r6.mp4")} poster={m("/reels/r6.jpg")} muted loop playsInline preload="none" data-autoplay="" data-muted=""></video>
            <video src={m("/reels/r1.mp4")} poster={m("/reels/r1.jpg")} muted loop playsInline preload="none" data-autoplay="" data-muted=""></video>
            <video src={m("/reels/r2.mp4")} poster={m("/reels/r2.jpg")} muted loop playsInline preload="none" data-autoplay="" data-muted=""></video>
            <video src={m("/reels/r3.mp4")} poster={m("/reels/r3.jpg")} muted loop playsInline preload="none" data-autoplay="" data-muted=""></video>
            <video src={m("/reels/r4.mp4")} poster={m("/reels/r4.jpg")} muted loop playsInline preload="none" data-autoplay="" data-muted=""></video>
            <video src={m("/reels/r5.mp4")} poster={m("/reels/r5.jpg")} muted loop playsInline preload="none" data-autoplay="" data-muted=""></video>
            <video src={m("/reels/r6.mp4")} poster={m("/reels/r6.jpg")} muted loop playsInline preload="none" data-autoplay="" data-muted=""></video>
          </div>
        </div>
        <p>
          One payment for Lifetime, or monthly and yearly plans. Download right after you buy.
        </p>
        <div className="k-hero-cta">
          <a className="k-btn dark" href="/#pricing">
            See pricing
          </a>
        </div>
      </section>
      <SiteFooter />
      <PageScripts names={["downloadLink","autoplayVideos"]} />
    </>
  );
}
