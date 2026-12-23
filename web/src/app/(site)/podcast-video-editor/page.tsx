import type { Metadata } from "next";
import PageScripts from "@/components/PageScripts";
import SeoHeader from "@/components/site/SeoHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { m } from "@/lib/media";

export const metadata: Metadata = {
  "title": "AI Podcast Video Editor: Cut, Caption and Clip | ReelGen",
  "description": "Edit video podcasts with AI. Cut pauses and retakes, caption every word, add music and export for YouTube or as vertical clips. Footage stays on your computer.",
  "alternates": {
    "canonical": "/podcast-video-editor/"
  },
  "openGraph": {
    "title": "AI Podcast Video Editor: Cut, Caption and Clip | ReelGen",
    "description": "Edit video podcasts with AI. Cut pauses and retakes, caption every word, add music and export for YouTube or as vertical clips. Footage stays on your computer.",
    "type": "website",
    "url": "/podcast-video-editor/",
    "siteName": "ReelGen",
    "images": [
      "/og.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "AI Podcast Video Editor: Cut, Caption and Clip | ReelGen",
    "description": "Edit video podcasts with AI. Cut pauses and retakes, caption every word, add music and export for YouTube or as vertical clips. Footage stays on your computer.",
    "images": [
      "/og.jpg"
    ]
  }
};

export default function PodcastVideoEditorPage() {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@1&display=swap" precedence="default" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Organization\",\"@id\":\"https://reelgenai.com/#org\",\"name\":\"ReelGen\",\"url\":\"https://reelgenai.com/\",\"logo\":\"https://reelgen-media.fdrop.cc/logo.webp\",\"email\":\"contact@reelgenai.com\"},{\"@type\":\"SoftwareApplication\",\"@id\":\"https://reelgenai.com/#app\",\"name\":\"ReelGen\",\"applicationCategory\":\"MultimediaApplication\",\"applicationSubCategory\":\"Video editor\",\"operatingSystem\":\"macOS 12 or later, Windows 10, Windows 11\",\"url\":\"https://reelgenai.com/\",\"image\":\"https://reelgenai.com/og.jpg\",\"description\":\"A desktop video editor that lets Claude Code, Codex, Antigravity or OpenCode cut, caption, animate, mix and grade your video on a real timeline.\",\"publisher\":{\"@id\":\"https://reelgenai.com/#org\"},\"offers\":[{\"@type\":\"Offer\",\"name\":\"Lifetime\",\"price\":\"99\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"},{\"@type\":\"Offer\",\"name\":\"Yearly\",\"price\":\"99\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"},{\"@type\":\"Offer\",\"name\":\"Monthly\",\"price\":\"29\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"}]},{\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"Can I undo a cut?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Every cut is a normal clip on the timeline. Drag it back or undo the step.\"}},{\"@type\":\"Question\",\"name\":\"Which sizes can I export?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"16:9 for YouTube, 9:16 for Reels, TikTok and Shorts, plus 1:1 and 4:5, as MP4 or WebM.\"}},{\"@type\":\"Question\",\"name\":\"Which AI agents does ReelGen work with?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Claude Code, Codex, Antigravity and OpenCode. ReelGen does not sell AI credits: the editing runs on the agent you pick, under your own account.\"}},{\"@type\":\"Question\",\"name\":\"Does it upload my videos?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. Your footage, projects and exports stay on your computer.\"}}]},{\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"ReelGen\",\"item\":\"https://reelgenai.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Podcast video editor\",\"item\":\"https://reelgenai.com/podcast-video-editor/\"}]}]}" }} />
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
            Podcast video editor
          </span>
        </nav>
        <section className="k-seo-hero">
          <p className="k-label">
            Podcasts
          </p>
          <h1>
            Edit your podcast video by typing.
          </h1>
          <p className="k-seo-accent">
            Tighter episodes, captioned clips, no editor needed.
          </p>
          <p className="k-seo-intro">
            A long recording means hours of scrubbing for pauses, ums and false starts. ReelGen reads the transcript, cuts them out and keeps the best take of each line. Then it captions every word, adds music and exports for YouTube in 16:9 or for Reels and Shorts in 9:16.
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
                Drop in your recording
              </h3>
              <p>
                Big files stay on your computer, nothing uploads.
              </p>
            </li>
            <li>
              <span className="k-seo-num">
                2
              </span>
              <h3>
                Say what to cut
              </h3>
              <p>
                “Remove the long pauses, the ums and the retakes.”
              </p>
            </li>
            <li>
              <span className="k-seo-num">
                3
              </span>
              <h3>
                Export what you need
              </h3>
              <p>
                The full episode in 16:9, or a captioned 9:16 version for socials.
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
              <img src={m("/k/echo.webp")} alt="" width="56" height="56" loading="lazy" />
              <div>
                <h3>
                  Sound
                </h3>
                <p>
                  Picks music for the mood, ducks it under your voice and adds hits on the moments that matter.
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
            No uploading hour-long files
          </h2>
          <p>
            Cloud editors make you upload every recording first. ReelGen works on your computer, so a long episode is ready to edit as soon as you drop it in.
          </p>
        </section>
        <section className="k-seo-block k-seo-text">
          <h2>
            Captions and graphics in the same pass
          </h2>
          <p>
            After the cut, ask for captions, a title card or a chart when a guest quotes a number. It all happens in one conversation, on one timeline.
          </p>
        </section>
        <section className="k-seo-block" aria-labelledby="faq">
          <h2 id="faq">
            Questions
          </h2>
          <div className="k-faq-list">
            <details>
              <summary>
                Can I undo a cut?
              </summary>
              <p>
                Yes. Every cut is a normal clip on the timeline. Drag it back or undo the step.
              </p>
            </details>
            <details>
              <summary>
                Which sizes can I export?
              </summary>
              <p>
                16:9 for YouTube, 9:16 for Reels, TikTok and Shorts, plus 1:1 and 4:5, as MP4 or WebM.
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
