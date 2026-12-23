import type { Metadata } from "next";
import PageScripts from "@/components/PageScripts";
import SeoHeader from "@/components/site/SeoHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { m } from "@/lib/media";

export const metadata: Metadata = {
  "title": "Claude Code Video Editing Skills on a Real Timeline | ReelGen",
  "description": "Claude Code video editing that works: five editing skills (cut, caption, motion, colour, sound) on a real timeline you can see and change. Mac and Windows.",
  "alternates": {
    "canonical": "/claude-code-video-editor/"
  },
  "openGraph": {
    "title": "Claude Code Video Editing Skills on a Real Timeline | ReelGen",
    "description": "Claude Code video editing that works: five editing skills (cut, caption, motion, colour, sound) on a real timeline you can see and change. Mac and Windows.",
    "type": "website",
    "url": "/claude-code-video-editor/",
    "siteName": "ReelGen",
    "images": [
      "/og.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Claude Code Video Editing Skills on a Real Timeline | ReelGen",
    "description": "Claude Code video editing that works: five editing skills (cut, caption, motion, colour, sound) on a real timeline you can see and change. Mac and Windows.",
    "images": [
      "/og.jpg"
    ]
  }
};

export default function ClaudeCodeVideoEditorPage() {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@1&display=swap" precedence="default" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Organization\",\"@id\":\"https://reelgenai.com/#org\",\"name\":\"ReelGen\",\"url\":\"https://reelgenai.com/\",\"logo\":\"https://reelgen-media.fdrop.cc/logo.webp\",\"email\":\"contact@reelgenai.com\"},{\"@type\":\"SoftwareApplication\",\"@id\":\"https://reelgenai.com/#app\",\"name\":\"ReelGen\",\"applicationCategory\":\"MultimediaApplication\",\"applicationSubCategory\":\"Video editor\",\"operatingSystem\":\"macOS 12 or later, Windows 10, Windows 11\",\"url\":\"https://reelgenai.com/\",\"image\":\"https://reelgenai.com/og.jpg\",\"description\":\"A desktop video editor that lets Claude Code, Codex, Antigravity or OpenCode cut, caption, animate, mix and grade your video on a real timeline.\",\"publisher\":{\"@id\":\"https://reelgenai.com/#org\"},\"offers\":[{\"@type\":\"Offer\",\"name\":\"Lifetime\",\"price\":\"99\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"},{\"@type\":\"Offer\",\"name\":\"Yearly\",\"price\":\"99\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"},{\"@type\":\"Offer\",\"name\":\"Monthly\",\"price\":\"29\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"}]},{\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"Is ReelGen a Claude Code video editing skill?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"It is a desktop video editor that plugs into the Claude Code you already run and gives it five editing skills: Cut, Caption, Motion, Look and Sound. Unlike a single skill file, every edit lands on a real timeline you can watch, trim and undo.\"}},{\"@type\":\"Question\",\"name\":\"Do I need to know how to code to edit with Claude Code here?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. You type plain sentences in the app, like you would to a human editor. ReelGen handles the commands and the timeline.\"}},{\"@type\":\"Question\",\"name\":\"Which AI agents does ReelGen work with?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Claude Code, Codex, Antigravity and OpenCode. ReelGen does not sell AI credits: the editing runs on the agent you pick, under your own account.\"}},{\"@type\":\"Question\",\"name\":\"Can I change the edit by hand?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Every cut, caption and graphic lands on a real timeline as a normal clip you can trim, move and undo, like in any video editor.\"}},{\"@type\":\"Question\",\"name\":\"Does it upload my videos?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. Your footage, projects and exports stay on your computer.\"}}]},{\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"ReelGen\",\"item\":\"https://reelgenai.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Edit videos with Claude Code\",\"item\":\"https://reelgenai.com/claude-code-video-editor/\"}]}]}" }} />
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
            Edit videos with Claude Code
          </span>
        </nav>
        <section className="k-seo-hero">
          <p className="k-label">
            Claude Code
          </p>
          <h1>
            Edit videos with Claude Code.
          </h1>
          <p className="k-seo-accent">
            On a real timeline, not a pile of FFmpeg commands.
          </p>
          <p className="k-seo-intro">
            Claude Code can write an FFmpeg command, but on its own it can't see your timeline, judge a cut or keep captions in sync. ReelGen is a desktop video editor built for Claude Code. You drop in a raw clip, type what you want, and Claude cuts, captions, animates, mixes and grades it on a timeline you can see and change.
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
                Drop in your raw clip
              </h3>
              <p>
                A talking head, a podcast, a screen recording. It stays on your computer.
              </p>
            </li>
            <li>
              <span className="k-seo-num">
                2
              </span>
              <h3>
                Type one line
              </h3>
              <p>
                “Cut the pauses, caption every word, add a title at the start.”
              </p>
            </li>
            <li>
              <span className="k-seo-num">
                3
              </span>
              <h3>
                Claude edits it on the timeline
              </h3>
              <p>
                Every change is a clip you can watch, trim or undo, then export as MP4 or WebM.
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
            Why not just ask Claude Code to run FFmpeg?
          </h2>
          <p>
            Raw FFmpeg works for trims and silence removal, but you can't see what changed until you render, and fixing one cut means rewriting the command. In ReelGen, Claude works through editing skills made for video: it reads the transcript, places cuts on the timeline and shows you the result right away. You keep full control of every clip.
          </p>
        </section>
        <section className="k-seo-block k-seo-text">
          <h2>
            Runs on the Claude plan you already pay for
          </h2>
          <p>
            ReelGen does not resell AI credits. The edit runs on your own Claude Code account, so there is no second AI subscription and no per-minute fee. It also works with Codex, Antigravity and OpenCode.
          </p>
        </section>
        <section className="k-seo-block" aria-labelledby="faq">
          <h2 id="faq">
            Questions
          </h2>
          <div className="k-faq-list">
            <details>
              <summary>
                Is ReelGen a Claude Code video editing skill?
              </summary>
              <p>
                It is a desktop video editor that plugs into the Claude Code you already run and gives it five editing skills: Cut, Caption, Motion, Look and Sound. Unlike a single skill file, every edit lands on a real timeline you can watch, trim and undo.
              </p>
            </details>
            <details>
              <summary>
                Do I need to know how to code to edit with Claude Code here?
              </summary>
              <p>
                No. You type plain sentences in the app, like you would to a human editor. ReelGen handles the commands and the timeline.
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
                Can I change the edit by hand?
              </summary>
              <p>
                Yes. Every cut, caption and graphic lands on a real timeline as a normal clip you can trim, move and undo, like in any video editor.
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
              <a href="/codex-video-editor/">
                Edit videos with Codex{" "}
                <span aria-hidden="true">
                  →
                </span>
              </a>
            </li>
            <li>
              <a href="/antigravity-video-editor/">
                Edit videos with Antigravity{" "}
                <span aria-hidden="true">
                  →
                </span>
              </a>
            </li>
            <li>
              <a href="/opencode-video-editor/">
                Edit videos with free AI models{" "}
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
