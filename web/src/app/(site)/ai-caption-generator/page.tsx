import type { Metadata } from "next";
import PageScripts from "@/components/PageScripts";
import SeoHeader from "@/components/site/SeoHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { m } from "@/lib/media";

export const metadata: Metadata = {
  "title": "Auto Captions for Videos and Reels, Word by Word | ReelGen",
  "description": "An AI caption generator for video: word by word captions timed to your voice, in 30 styles or a creator's style, editable on the timeline.",
  "alternates": {
    "canonical": "/ai-caption-generator/"
  },
  "openGraph": {
    "title": "Auto Captions for Videos and Reels, Word by Word | ReelGen",
    "description": "An AI caption generator for video: word by word captions timed to your voice, in 30 styles or a creator's style, editable on the timeline.",
    "type": "website",
    "url": "/ai-caption-generator/",
    "siteName": "ReelGen",
    "images": [
      "/og.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Auto Captions for Videos and Reels, Word by Word | ReelGen",
    "description": "An AI caption generator for video: word by word captions timed to your voice, in 30 styles or a creator's style, editable on the timeline.",
    "images": [
      "/og.jpg"
    ]
  }
};

export default function AiCaptionGeneratorPage() {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@1&display=swap" precedence="default" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Organization\",\"@id\":\"https://reelgenai.com/#org\",\"name\":\"ReelGen\",\"url\":\"https://reelgenai.com/\",\"logo\":\"https://reelgen-media.fdrop.cc/logo.webp\",\"email\":\"contact@reelgenai.com\"},{\"@type\":\"SoftwareApplication\",\"@id\":\"https://reelgenai.com/#app\",\"name\":\"ReelGen\",\"applicationCategory\":\"MultimediaApplication\",\"applicationSubCategory\":\"Video editor\",\"operatingSystem\":\"macOS 12 or later, Windows 10, Windows 11\",\"url\":\"https://reelgenai.com/\",\"image\":\"https://reelgenai.com/og.jpg\",\"description\":\"A desktop video editor that lets Claude Code, Codex, Antigravity or OpenCode cut, caption, animate, mix and grade your video on a real timeline.\",\"publisher\":{\"@id\":\"https://reelgenai.com/#org\"},\"offers\":[{\"@type\":\"Offer\",\"name\":\"Lifetime\",\"price\":\"99\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"},{\"@type\":\"Offer\",\"name\":\"Yearly\",\"price\":\"99\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"},{\"@type\":\"Offer\",\"name\":\"Monthly\",\"price\":\"29\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"}]},{\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"Are the captions timed to my voice?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Captions follow the words as you say them, and you can adjust any of them on the timeline.\"}},{\"@type\":\"Question\",\"name\":\"Can I change the edit by hand?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Every cut, caption and graphic lands on a real timeline as a normal clip you can trim, move and undo, like in any video editor.\"}},{\"@type\":\"Question\",\"name\":\"Which AI agents does ReelGen work with?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Claude Code, Codex, Antigravity and OpenCode. ReelGen does not sell AI credits: the editing runs on the agent you pick, under your own account.\"}},{\"@type\":\"Question\",\"name\":\"Does it upload my videos?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. Your footage, projects and exports stay on your computer.\"}}]},{\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"ReelGen\",\"item\":\"https://reelgenai.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Auto captions for video\",\"item\":\"https://reelgenai.com/ai-caption-generator/\"}]}]}" }} />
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
            Auto captions for video
          </span>
        </nav>
        <section className="k-seo-hero">
          <p className="k-label">
            Captions
          </p>
          <h1>
            Captions on every word, in the style you want.
          </h1>
          <p className="k-seo-accent">
            Timed to the voice. Editable on the timeline.
          </p>
          <p className="k-seo-intro">
            The Caption skill writes captions for every word you say, timed to your voice. Pick one of 30 caption styles, or show ReelGen a creator's reels and it matches their captions. Each caption is a clip on the timeline, so fixing a word or moving a line takes a second.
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
                Drop in your video
              </h3>
              <p>
                Any length, any size.
              </p>
            </li>
            <li>
              <span className="k-seo-num">
                2
              </span>
              <h3>
                Ask for captions
              </h3>
              <p>
                “Caption every word, bold and yellow, two words at a time.”
              </p>
            </li>
            <li>
              <span className="k-seo-num">
                3
              </span>
              <h3>
                Fix anything by hand
              </h3>
              <p>
                Edit a word, change the style or move a line on the timeline.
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
          </ul>
        </section>
        <section className="k-seo-block k-seo-text">
          <h2>
            30 caption styles, or clone a creator's
          </h2>
          <p>
            Start from a ready style, or point ReelGen at a few public reels and it learns how that creator captions: font, size, colour, how many words show at once and how they animate.
          </p>
        </section>
        <section className="k-seo-block k-seo-text">
          <h2>
            Captions and the rest of the edit, together
          </h2>
          <p>
            Captions are one skill out of five. In the same conversation ReelGen can cut the pauses, add a title, grade the colour and put music under your voice.
          </p>
        </section>
        <section className="k-seo-block" aria-labelledby="faq">
          <h2 id="faq">
            Questions
          </h2>
          <div className="k-faq-list">
            <details>
              <summary>
                Are the captions timed to my voice?
              </summary>
              <p>
                Yes. Captions follow the words as you say them, and you can adjust any of them on the timeline.
              </p>
            </details>
            <details>
              <summary>
                Can I change the edit by hand?
              </summary>
              <p>
                Yes. Every cut, caption and graphic lands on a real timeline as a normal clip you can trim, move and undo, like in any video editor.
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
              <a href="/clone-editing-style/">
                Edit like your favourite creator{" "}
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
