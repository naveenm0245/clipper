import type { Metadata } from "next";
import PageScripts from "@/components/PageScripts";
import SeoHeader from "@/components/site/SeoHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { m } from "@/lib/media";

export const metadata: Metadata = {
  "title": "AI Video Editor Lifetime Deal: Pay Once, Own It | ReelGen",
  "description": "ReelGen Lifetime: one payment for an AI video editor with every update included. No subscription, no AI credits. Launch price goes up as spots sell.",
  "alternates": {
    "canonical": "/ai-video-editor-lifetime-deal/"
  },
  "openGraph": {
    "title": "AI Video Editor Lifetime Deal: Pay Once, Own It | ReelGen",
    "description": "ReelGen Lifetime: one payment for an AI video editor with every update included. No subscription, no AI credits. Launch price goes up as spots sell.",
    "type": "website",
    "url": "/ai-video-editor-lifetime-deal/",
    "siteName": "ReelGen",
    "images": [
      "/og.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "AI Video Editor Lifetime Deal: Pay Once, Own It | ReelGen",
    "description": "ReelGen Lifetime: one payment for an AI video editor with every update included. No subscription, no AI credits. Launch price goes up as spots sell.",
    "images": [
      "/og.jpg"
    ]
  }
};

export default function AiVideoEditorLifetimeDealPage() {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@1&display=swap" precedence="default" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Organization\",\"@id\":\"https://reelgenai.com/#org\",\"name\":\"ReelGen\",\"url\":\"https://reelgenai.com/\",\"logo\":\"https://reelgen-media.fdrop.cc/logo.webp\",\"email\":\"contact@reelgenai.com\"},{\"@type\":\"SoftwareApplication\",\"@id\":\"https://reelgenai.com/#app\",\"name\":\"ReelGen\",\"applicationCategory\":\"MultimediaApplication\",\"applicationSubCategory\":\"Video editor\",\"operatingSystem\":\"macOS 12 or later, Windows 10, Windows 11\",\"url\":\"https://reelgenai.com/\",\"image\":\"https://reelgenai.com/og.jpg\",\"description\":\"A desktop video editor that lets Claude Code, Codex, Antigravity or OpenCode cut, caption, animate, mix and grade your video on a real timeline.\",\"publisher\":{\"@id\":\"https://reelgenai.com/#org\"},\"offers\":[{\"@type\":\"Offer\",\"name\":\"Lifetime\",\"price\":\"99\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"},{\"@type\":\"Offer\",\"name\":\"Yearly\",\"price\":\"99\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"},{\"@type\":\"Offer\",\"name\":\"Monthly\",\"price\":\"29\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"}]},{\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"How much does ReelGen cost?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Lifetime is $99 once, with every update included, and costs less during the launch. There are also Monthly ($29) and Yearly ($99) plans you can cancel anytime. ReelGen does not sell AI credits.\"}},{\"@type\":\"Question\",\"name\":\"Why does the launch price change?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Launch prices step up as spots sell, and the launch deal can end any day. The price you see on the pricing section is the one you pay.\"}},{\"@type\":\"Question\",\"name\":\"Can I get a refund?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. Lifetime is a one-time purchase and all sales are final. Before you buy, check you have macOS 12 or later or Windows 10 or 11, and one of the supported AI agents.\"}},{\"@type\":\"Question\",\"name\":\"Which AI agents does ReelGen work with?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Claude Code, Codex, Antigravity and OpenCode. ReelGen does not sell AI credits: the editing runs on the agent you pick, under your own account.\"}}]},{\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"ReelGen\",\"item\":\"https://reelgenai.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"AI video editor lifetime deal\",\"item\":\"https://reelgenai.com/ai-video-editor-lifetime-deal/\"}]}]}" }} />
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
            AI video editor lifetime deal
          </span>
        </nav>
        <section className="k-seo-hero">
          <p className="k-label">
            Lifetime deal
          </p>
          <h1>
            An AI video editor you pay for once.
          </h1>
          <p className="k-seo-accent">
            No subscription. Every update included.
          </p>
          <p className="k-seo-intro">
            Most AI video editors charge every month, and the bill never stops. ReelGen Lifetime is one payment: you keep the app and get every update for good. It costs $99, and less during the launch, with the price going up as spots sell. The editing runs on the AI agent you already have, so there are no AI credits to buy either.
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
                Pick Lifetime
              </h3>
              <p>
                One payment at today's launch price.
              </p>
            </li>
            <li>
              <span className="k-seo-num">
                2
              </span>
              <h3>
                Download right away
              </h3>
              <p>
                Mac and Windows, straight after you buy.
              </p>
            </li>
            <li>
              <span className="k-seo-num">
                3
              </span>
              <h3>
                Edit forever
              </h3>
              <p>
                Every update included, no renewals, ever.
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
          </ul>
        </section>
        <section className="k-seo-block k-seo-text">
          <h2>
            What's included
          </h2>
          <p>
            Unlimited projects and exports. All five skills: cut, caption, motion, look and sound. Motion graphics like titles, charts and cards. 30 caption styles, or clone a creator's. A background music library ducked under your voice, sound effects, the whole prompt library, and every update for good.
          </p>
        </section>
        <section className="k-seo-block k-seo-text">
          <h2>
            Lifetime vs a subscription
          </h2>
          <p>
            CapCut Pro is $240 a year, Descript Hobbyist $288 a year and Opus Clip Starter $180 a year, every year (list prices checked 19 Nov 2026). ReelGen Lifetime is a single payment. Prefer to start small? Monthly is $29 and Yearly $99, both cancel anytime.
          </p>
        </section>
        <section className="k-seo-block" aria-labelledby="faq">
          <h2 id="faq">
            Questions
          </h2>
          <div className="k-faq-list">
            <details>
              <summary>
                How much does ReelGen cost?
              </summary>
              <p>
                Lifetime is $99 once, with every update included, and costs less during the launch. There are also Monthly ($29) and Yearly ($99) plans you can cancel anytime. ReelGen does not sell AI credits.
              </p>
            </details>
            <details>
              <summary>
                Why does the launch price change?
              </summary>
              <p>
                Launch prices step up as spots sell, and the launch deal can end any day. The price you see on the pricing section is the one you pay.
              </p>
            </details>
            <details>
              <summary>
                Can I get a refund?
              </summary>
              <p>
                No. Lifetime is a one-time purchase and all sales are final. Before you buy, check you have macOS 12 or later or Windows 10 or 11, and one of the supported AI agents.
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
          </div>
        </section>
        <section className="k-seo-block" aria-labelledby="more">
          <h2 id="more">
            More ways to use ReelGen
          </h2>
          <ul className="k-seo-more">
            <li>
              <a href="/capcut-alternative/">
                CapCut alternative{" "}
                <span aria-hidden="true">
                  →
                </span>
              </a>
            </li>
            <li>
              <a href="/descript-alternative/">
                Descript alternative{" "}
                <span aria-hidden="true">
                  →
                </span>
              </a>
            </li>
            <li>
              <a href="/opus-clip-alternative/">
                Opus Clip alternative{" "}
                <span aria-hidden="true">
                  →
                </span>
              </a>
            </li>
            <li>
              <a href="/ai-video-editor-mac/">
                AI video editor for Mac{" "}
                <span aria-hidden="true">
                  →
                </span>
              </a>
            </li>
            <li>
              <a href="/claude-code-video-editor/">
                Edit videos with Claude Code{" "}
                <span aria-hidden="true">
                  →
                </span>
              </a>
            </li>
            <li>
              <a href="/codex-video-editor/">
                Edit videos with Codex{" "}
                <span aria-hidden="true">
                  →
                </span>
              </a>
            </li>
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
