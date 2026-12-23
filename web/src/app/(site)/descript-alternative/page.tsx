import type { Metadata } from "next";
import PageScripts from "@/components/PageScripts";
import SeoHeader from "@/components/site/SeoHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { m } from "@/lib/media";

export const metadata: Metadata = {
  "title": "Descript Alternative That Keeps Footage Local | ReelGen",
  "description": "A Descript alternative with no upload and no yearly bill. ReelGen cuts, captions, animates and grades from one request, on your own computer.",
  "alternates": {
    "canonical": "/descript-alternative/"
  },
  "openGraph": {
    "title": "Descript Alternative That Keeps Footage Local | ReelGen",
    "description": "A Descript alternative with no upload and no yearly bill. ReelGen cuts, captions, animates and grades from one request, on your own computer.",
    "type": "website",
    "url": "/descript-alternative/",
    "siteName": "ReelGen",
    "images": [
      "/og.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Descript Alternative That Keeps Footage Local | ReelGen",
    "description": "A Descript alternative with no upload and no yearly bill. ReelGen cuts, captions, animates and grades from one request, on your own computer.",
    "images": [
      "/og.jpg"
    ]
  }
};

export default function DescriptAlternativePage() {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@1&display=swap" precedence="default" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Organization\",\"@id\":\"https://reelgenai.com/#org\",\"name\":\"ReelGen\",\"url\":\"https://reelgenai.com/\",\"logo\":\"https://reelgen-media.fdrop.cc/logo.webp\",\"email\":\"contact@reelgenai.com\"},{\"@type\":\"SoftwareApplication\",\"@id\":\"https://reelgenai.com/#app\",\"name\":\"ReelGen\",\"applicationCategory\":\"MultimediaApplication\",\"applicationSubCategory\":\"Video editor\",\"operatingSystem\":\"macOS 12 or later, Windows 10, Windows 11\",\"url\":\"https://reelgenai.com/\",\"image\":\"https://reelgenai.com/og.jpg\",\"description\":\"A desktop video editor that lets Claude Code, Codex, Antigravity or OpenCode cut, caption, animate, mix and grade your video on a real timeline.\",\"publisher\":{\"@id\":\"https://reelgenai.com/#org\"},\"offers\":[{\"@type\":\"Offer\",\"name\":\"Lifetime\",\"price\":\"99\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"},{\"@type\":\"Offer\",\"name\":\"Yearly\",\"price\":\"99\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"},{\"@type\":\"Offer\",\"name\":\"Monthly\",\"price\":\"29\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"}]},{\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"How much does ReelGen cost?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Lifetime is $99 once, with every update included, and costs less during the launch. There are also Monthly ($29) and Yearly ($99) plans you can cancel anytime. ReelGen does not sell AI credits.\"}},{\"@type\":\"Question\",\"name\":\"Which AI agents does ReelGen work with?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Claude Code, Codex, Antigravity and OpenCode. ReelGen does not sell AI credits: the editing runs on the agent you pick, under your own account.\"}},{\"@type\":\"Question\",\"name\":\"Does it upload my videos?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. Your footage, projects and exports stay on your computer.\"}},{\"@type\":\"Question\",\"name\":\"What computer do I need?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"macOS 12 or later, or Windows 10 or 11.\"}}]},{\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"ReelGen\",\"item\":\"https://reelgenai.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Descript alternative\",\"item\":\"https://reelgenai.com/descript-alternative/\"}]}]}" }} />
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
            Descript alternative
          </span>
        </nav>
        <section className="k-seo-hero">
          <p className="k-label">
            Compare
          </p>
          <h1>
            A Descript alternative that stays on your computer.
          </h1>
          <p className="k-seo-accent">
            Transcript-based cuts, without the cloud.
          </p>
          <p className="k-seo-intro">
            Like Descript, ReelGen edits from the transcript: it finds pauses, filler words and retakes and cuts them out. The difference is everything after that. It also adds captions, motion graphics, music and a colour grade from the same request, your footage never leaves your computer, and Lifetime is one payment.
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
                No upload, no waiting.
              </p>
            </li>
            <li>
              <span className="k-seo-num">
                2
              </span>
              <h3>
                Say what you want
              </h3>
              <p>
                “Cut the ums and retakes, caption every word, add a title.”
              </p>
            </li>
            <li>
              <span className="k-seo-num">
                3
              </span>
              <h3>
                Change anything by hand
              </h3>
              <p>
                Every cut and caption is a clip on a real timeline.
              </p>
            </li>
          </ol>
        </section>
        <section className="k-seo-block" aria-labelledby="vs">
          <h2 id="vs">
            ReelGen vs Descript
          </h2>
          <div className="k-seo-vs-wrap">
            <table className="k-seo-vs">
              <thead>
                <tr>
                  <td></td>
                  <th scope="col" className="us">
                    ReelGen
                  </th>
                  <th scope="col">
                    Descript
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">
                    What you pay
                  </th>
                  <td className="us">
                    Lifetime once, or $29 a month
                  </td>
                  <td>
                    $24 a month, $288 a year
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    Edits from one request
                  </th>
                  <td className="us">
                    Cuts, captions, motion, music and colour
                  </td>
                  <td>
                    Some AI tools
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    Copies a creator's style
                  </th>
                  <td className="us">
                    From their latest reels
                  </td>
                  <td>
                    No
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    Every cut editable by hand
                  </th>
                  <td className="us">
                    Real timeline
                  </td>
                  <td>
                    Yes
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    Where your footage goes
                  </th>
                  <td className="us">
                    Stays on your computer
                  </td>
                  <td>
                    Its cloud
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="k-seo-note">
            Descript price is the Hobbyist plan, billed monthly, from its pricing page (checked 19 Nov 2026).
          </p>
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
            Runs on the AI you already have
          </h2>
          <p>
            ReelGen does not sell AI credits. The edit runs on Claude Code, Codex, Antigravity or OpenCode, under your own account.
          </p>
        </section>
        <section className="k-seo-block k-seo-text">
          <h2>
            Built for reels as well as long videos
          </h2>
          <p>
            Turn the same recording into a 9:16 reel with bold captions and graphics behind you, in reel styles like Spiral, Layercut and Eclipse.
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
            <details>
              <summary>
                What computer do I need?
              </summary>
              <p>
                macOS 12 or later, or Windows 10 or 11.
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
              <a href="/ai-video-editor-lifetime-deal/">
                AI video editor lifetime deal{" "}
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
