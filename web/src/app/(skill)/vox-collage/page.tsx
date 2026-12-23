import type { Metadata } from "next";
import PageScripts from "@/components/PageScripts";
import SkillHeader from "@/components/site/SkillHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { m } from "@/lib/media";

export const metadata: Metadata = {
  "title": "Vox Collage: Story Films from a Topic or Script | ReelGen",
  "description": "Vox Collage turns a topic or script into a Vox-style story film: magazine cut-outs on paper, maps, charts and one blue word. One line in your AI.",
  "alternates": {
    "canonical": "/vox-collage/"
  },
  "openGraph": {
    "title": "Vox Collage: Story Films from a Topic or Script | ReelGen",
    "description": "Vox Collage turns a topic or script into a Vox-style story film: magazine cut-outs on paper, maps, charts and one blue word. One line in your AI.",
    "type": "website",
    "url": "/vox-collage/",
    "siteName": "ReelGen",
    "images": [
      "/og.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Vox Collage: Story Films from a Topic or Script | ReelGen",
    "description": "Vox Collage turns a topic or script into a Vox-style story film: magazine cut-outs on paper, maps, charts and one blue word. One line in your AI.",
    "images": [
      "/og.jpg"
    ]
  }
};

export default function VoxCollagePage() {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@1&display=swap" precedence="default" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Organization\",\"@id\":\"https://reelgenai.com/#org\",\"name\":\"ReelGen\",\"url\":\"https://reelgenai.com/\",\"logo\":\"https://reelgen-media.fdrop.cc/logo.webp\",\"email\":\"contact@reelgenai.com\"},{\"@type\":\"SoftwareApplication\",\"@id\":\"https://reelgenai.com/#app\",\"name\":\"ReelGen\",\"applicationCategory\":\"MultimediaApplication\",\"applicationSubCategory\":\"Video editor\",\"operatingSystem\":\"macOS 12 or later, Windows 10, Windows 11\",\"url\":\"https://reelgenai.com/\",\"image\":\"https://reelgenai.com/og.jpg\",\"description\":\"A desktop video editor that lets Claude Code, Codex, Antigravity or OpenCode cut, caption, animate, mix and grade your video on a real timeline.\",\"publisher\":{\"@id\":\"https://reelgenai.com/#org\"},\"offers\":[{\"@type\":\"Offer\",\"name\":\"Lifetime\",\"price\":\"99\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"},{\"@type\":\"Offer\",\"name\":\"Yearly\",\"price\":\"99\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"},{\"@type\":\"Offer\",\"name\":\"Monthly\",\"price\":\"29\",\"priceCurrency\":\"USD\",\"url\":\"https://reelgenai.com/#pricing\"}]},{\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"What do I type?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"The skill and your topic: /reelgen-vox-collage how the Empire State Building went up in 410 days. Or paste your own script, or ask in plain words for a Vox Collage film about anything.\"}},{\"@type\":\"Question\",\"name\":\"Do I need a video of me?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. Vox Collage is made from words. A voice recording and pictures are optional.\"}},{\"@type\":\"Question\",\"name\":\"Where do the pictures come from?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Six worlds (New York 1930s, Paris, a hospital town, a market street, a palace and an office district) and the pieces from its example films ship with ReelGen. The pictures your story still needs are made in your own free Gemini account: with Claude in Chrome connected, your AI makes them there for you; without it, it gives you the prompts and you send it the pictures. Free Gemini has a daily image limit.\"}},{\"@type\":\"Question\",\"name\":\"Can it read the script out loud?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Not by itself. Record your own voice reading the lines in order and give it the file: every scene then starts on its line. You can also make the recording elsewhere, for example on ElevenLabs, and send the file. Without a voice the film runs on its own timing with sound effects.\"}},{\"@type\":\"Question\",\"name\":\"How long is a film, and how long does it take?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Usually 30 to 45 seconds: 8 to 12 scenes of 3 to 4 seconds. Rendering takes a few minutes, about a minute per 10 seconds of film for each format.\"}},{\"@type\":\"Question\",\"name\":\"Are the facts right?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"It keeps one fact per scene and writes down its sources, and it shows you the story as a table before it makes any picture. Check the facts there before you say yes.\"}},{\"@type\":\"Question\",\"name\":\"Does it work on Windows?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"ReelGen runs on Mac and Windows, and Vox Collage needs no cut-out of a person. The films on this page were made on a Mac.\"}},{\"@type\":\"Question\",\"name\":\"Can I change the result?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Ask in plain words: another scene, other title words, a different world, music under it. Your AI edits the same project and builds again.\"}},{\"@type\":\"Question\",\"name\":\"Which AI apps does it work in?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Claude Code and Claude Desktop, on Mac and Windows. ReelGen does not sell AI credits: the editing runs on your own plan.\"}},{\"@type\":\"Question\",\"name\":\"Does it upload my files?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. The film is rendered on your computer, and your recording, pictures and the export stay there. Pictures made in Gemini are made in your own Google account.\"}}]},{\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"ReelGen\",\"item\":\"https://reelgenai.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Vox Collage\",\"item\":\"https://reelgenai.com/vox-collage/\"}]}]}" }} />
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
                Vox Collage
              </span>
            </nav>
            <span className="k-label" data-astro-cid-h55xz666="">
              <span className="k-ico" data-astro-cid-h55xz666="">
                <img src={m("/k/dune.webp")} alt="" data-astro-cid-h55xz666="" />
              </span>
              Skill 9 of 9
              <b className="lc-new" data-astro-cid-h55xz666="">
                New
              </b>
            </span>
            <h1 data-astro-cid-h55xz666="">
              Vox Collage
            </h1>
            <p className="lc-accent" data-astro-cid-h55xz666="">
              A Vox-style story film from a topic or a script.
            </p>
            <p className="lc-intro" data-astro-cid-h55xz666="">
              A story film on paper, built from words. Your topic or script becomes 8 to 12 scenes of 1960s magazine cut-outs: a world that builds itself, maps, charts and a newspaper, with one blue accent word on every scene. Type one line in Claude Code or Claude Desktop, and Vox Collage makes the film on your computer.
            </p>
            <button type="button" className="lc-cmd" data-copy="/reelgen-vox-collage how the Empire State Building went up in 410 days" aria-label="Copy the Vox Collage command" data-astro-cid-h55xz666="">
              <span className="lc-cmd-caret" aria-hidden="true" data-astro-cid-h55xz666="">
                {">"}
              </span>
              <code data-astro-cid-h55xz666="">
                {"/reelgen-vox-collage how the Empire State Building went up in 410 days"}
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
                See the film
              </a>
            </div>
            <ul className="lc-facts" data-astro-cid-h55xz666="">
              <li data-astro-cid-h55xz666="">
                <b data-astro-cid-h55xz666="">
                  8–12
                </b>
                <span data-astro-cid-h55xz666="">
                  scenes, 3–4 s each
                </span>
              </li>
              <li data-astro-cid-h55xz666="">
                <b data-astro-cid-h55xz666="">
                  9:16
                </b>
                <span data-astro-cid-h55xz666="">
                  and 16:9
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
              <video src={m("/styles/vox-collage.mp4")} poster={m("/styles/vox-collage.jpg")} muted loop playsInline autoPlay preload="metadata" aria-label="A film made with Vox Collage" data-hero-video="" data-astro-cid-h55xz666="" data-muted=""></video>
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
              One topic, before and after Vox Collage.
            </h2>
            <p data-astro-cid-h55xz666="">
              Left: the topic and script you give. Right: the film Vox Collage made from it. Tap the film for sound.
            </p>
          </div>
          <div className="lc-ba" data-astro-cid-h55xz666="">
            <figure data-astro-cid-h55xz666="">
              <button type="button" className="lc-ba-stage" data-ba-tap="" aria-pressed="false" aria-label="The script" data-astro-cid-h55xz666="">
                <video src={m("/compare/before-vox-collage.mp4")} poster={m("/compare/before-vox-collage.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-h55xz666="" data-muted=""></video>
              </button>
              <figcaption data-astro-cid-h55xz666="">
                <span className="lc-chip" data-astro-cid-h55xz666="">
                  Before
                </span>
                Your script · Script
              </figcaption>
            </figure>
            <span className="lc-ba-arrow" aria-hidden="true" data-astro-cid-h55xz666="">
              →
            </span>
            <figure data-astro-cid-h55xz666="">
              <button type="button" className="lc-ba-stage" data-ba-tap="" aria-pressed="false" aria-label="Play the Vox Collage film with sound" data-astro-cid-h55xz666="">
                <video src={m("/compare/after-vox-collage.mp4")} poster={m("/compare/after-vox-collage.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-hidden="true" data-astro-cid-h55xz666="" data-muted=""></video>
              </button>
              <figcaption data-astro-cid-h55xz666="">
                <span className="lc-chip after" data-astro-cid-h55xz666="">
                  After
                </span>
                Vox Collage film · 0:39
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
                What makes a Vox Collage film.
              </h2>
            </div>
            <div className="k-head-side" data-astro-cid-h55xz666="">
              <p data-astro-cid-h55xz666="">
                A new kind of scene every 3 to 4 seconds, all cut from the same 1960s magazine: colour cut-outs with a torn white border on paper, a powder-blue sky and one blue accent word. Something always moves.
              </p>
            </div>
          </div>
          <div className="lc-feats" data-astro-cid-h55xz666="">
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/vox-collage/world.mp4")} poster={m("/vox-collage/world.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="A world that builds itself" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                A world that builds itself
              </h3>
              <p data-astro-cid-h55xz666="">
                A paper city with a skyline, a street, drifting clouds, a plane and a car, and your story's main object rising in the middle.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/vox-collage/maps.mp4")} poster={m("/vox-collage/maps.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="Maps that travel" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                Maps that travel
              </h3>
              <p data-astro-cid-h55xz666="">
                The camera flies along a dashed arc across a vintage map. Other map scenes drop a pin on a city map or run a train along a real route.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/vox-collage/charts.mp4")} poster={m("/vox-collage/charts.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="Charts made of cut-outs" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                Charts made of cut-outs
              </h3>
              <p data-astro-cid-h55xz666="">
                Pieces grow on a ruler while the numbers count up and the winner is circled. Also a price line, a ring that fills and a grid of people.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/vox-collage/growth.mp4")} poster={m("/vox-collage/growth.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="Watch it grow" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                Watch it grow
              </h3>
              <p data-astro-cid-h55xz666="">
                The camera rides up as the object grows, a counter runs and calendar pages fly off.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/vox-collage/paper.mp4")} poster={m("/vox-collage/paper.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="Proof on paper" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                Proof on paper
              </h3>
              <p data-astro-cid-h55xz666="">
                A newspaper lands on the desk, a press camera flashes and a stamp hits.
              </p>
            </article>
            <article className="lc-feat" data-astro-cid-h55xz666="">
              <div className="lc-feat-media" data-astro-cid-h55xz666="">
                <video src={m("/vox-collage/dusk.mp4")} poster={m("/vox-collage/dusk.jpg")} muted loop playsInline preload="none" data-autoplay="" aria-label="Dusk and dawn" data-astro-cid-h55xz666="" data-muted=""></video>
              </div>
              <h3 data-astro-cid-h55xz666="">
                Dusk and dawn
              </h3>
              <p data-astro-cid-h55xz666="">
                Dusk falls for the twist, the accent word turns cream and a small pie chart tells it. The film ends at dawn with a timeline.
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
              One line in. A finished film out.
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
                  In Claude Code or Claude Desktop: the skill and your topic or script. Or ask in plain words for a Vox Collage film.
                </p>
              </div>
            </li>
            <li data-astro-cid-h55xz666="">
              <span className="lc-n" data-astro-cid-h55xz666="">
                2
              </span>
              <div data-astro-cid-h55xz666="">
                <h3 data-astro-cid-h55xz666="">
                  It plans the story
                </h3>
                <p data-astro-cid-h55xz666="">
                  It splits your story into 8 to 12 facts, one scene each, and shows you the table: scene, title words, what happens. Change anything.
                </p>
              </div>
            </li>
            <li data-astro-cid-h55xz666="">
              <span className="lc-n" data-astro-cid-h55xz666="">
                3
              </span>
              <div data-astro-cid-h55xz666="">
                <h3 data-astro-cid-h55xz666="">
                  It gets the pictures
                </h3>
                <p data-astro-cid-h55xz666="">
                  Ready worlds and pieces ship with ReelGen. What your story still needs is made in your own free Gemini, or from prompts it gives you.
                </p>
              </div>
            </li>
            <li data-astro-cid-h55xz666="">
              <span className="lc-n" data-astro-cid-h55xz666="">
                4
              </span>
              <div data-astro-cid-h55xz666="">
                <h3 data-astro-cid-h55xz666="">
                  It builds the film
                </h3>
                <p data-astro-cid-h55xz666="">
                  The world, maps, charts and titles, with sound effects on every scene event. With your recording, each scene starts on its line.
                </p>
              </div>
            </li>
            <li data-astro-cid-h55xz666="">
              <span className="lc-n" data-astro-cid-h55xz666="">
                5
              </span>
              <div data-astro-cid-h55xz666="">
                <h3 data-astro-cid-h55xz666="">
                  You approve the stills
                </h3>
                <p data-astro-cid-h55xz666="">
                  It checks a still of every scene for cut words and covered pieces, then shows you the stills before any export.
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
                  Vertical, then horizontal from the same script, saved on your computer. Ask for changes in plain words.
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
              Formats
            </span>
            <h2 data-astro-cid-h55xz666="">
              Vertical or horizontal, from one script.
            </h2>
            <p data-astro-cid-h55xz666="">
              One script makes both: 1080×1920 and 1920×1080. Paper, powder blue and one blue accent word, set in The Seasons when it is active in your Adobe Fonts, otherwise in Gloock.
            </p>
            <p className="lc-custom" data-astro-cid-h55xz666="">
              <b data-astro-cid-h55xz666="">
                Fully customizable.
              </b>
              {" "}Ask Claude in plain words for another colour, font, word or size, and it changes the film.
            </p>
            <div className="lc-looks" data-astro-cid-h55xz666="">
              <figure data-astro-cid-h55xz666="">
                <img src={m("/vox-collage/look-vertical.jpg")} alt="A Vox Collage film: Vertical" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
                <figcaption data-astro-cid-h55xz666="">
                  <b data-astro-cid-h55xz666="">
                    Vertical
                  </b>
                  <span data-astro-cid-h55xz666="">
                    1080×1920
                  </span>
                </figcaption>
              </figure>
              <figure data-astro-cid-h55xz666="">
                <img src={m("/vox-collage/look-horizontal.jpg")} alt="A Vox Collage film: Horizontal" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
                <figcaption data-astro-cid-h55xz666="">
                  <b data-astro-cid-h55xz666="">
                    Horizontal
                  </b>
                  <span data-astro-cid-h55xz666="">
                    1920×1080
                  </span>
                </figcaption>
              </figure>
              <figure data-astro-cid-h55xz666="">
                <img src={m("/vox-collage/look-voice.jpg")} alt="A Vox Collage film: Your voice" loading="lazy" width="180" height="320" data-astro-cid-h55xz666="" />
                <figcaption data-astro-cid-h55xz666="">
                  <b data-astro-cid-h55xz666="">
                    Your voice
                  </b>
                  <span data-astro-cid-h55xz666="">
                    Scenes on your lines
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
              What to give it
            </span>
            <h2 data-astro-cid-h55xz666="">
              What works best.
            </h2>
            <p data-astro-cid-h55xz666="">
              Vox Collage starts from words, not footage. Give it:
            </p>
            <ul className="lc-tips" data-astro-cid-h55xz666="">
              <li data-astro-cid-h55xz666="">
                A topic in one line, or your own script. Numbers, places and dates make the strongest film.
              </li>
              <li data-astro-cid-h55xz666="">
                One simple story: 8 to 12 facts, one per scene.
              </li>
              <li data-astro-cid-h55xz666="">
                Optional: your own voice recording, reading the lines in order. Without one, the film runs on its own timing with sound effects.
              </li>
              <li data-astro-cid-h55xz666="">
                Optional: a photo of the real place or object, for Gemini to restyle into a cut-out.
              </li>
              <li data-astro-cid-h55xz666="">
                Optional: a music track. It goes in quietly under the film.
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
              Vox Collage questions.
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
                The skill and your topic: /reelgen-vox-collage how the Empire State Building went up in 410 days. Or paste your own script, or ask in plain words for a Vox Collage film about anything.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                Do I need a video of me?
              </summary>
              <p data-astro-cid-h55xz666="">
                No. Vox Collage is made from words. A voice recording and pictures are optional.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                Where do the pictures come from?
              </summary>
              <p data-astro-cid-h55xz666="">
                Six worlds (New York 1930s, Paris, a hospital town, a market street, a palace and an office district) and the pieces from its example films ship with ReelGen. The pictures your story still needs are made in your own free Gemini account: with Claude in Chrome connected, your AI makes them there for you; without it, it gives you the prompts and you send it the pictures. Free Gemini has a daily image limit.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                Can it read the script out loud?
              </summary>
              <p data-astro-cid-h55xz666="">
                Not by itself. Record your own voice reading the lines in order and give it the file: every scene then starts on its line. You can also make the recording elsewhere, for example on ElevenLabs, and send the file. Without a voice the film runs on its own timing with sound effects.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                How long is a film, and how long does it take?
              </summary>
              <p data-astro-cid-h55xz666="">
                Usually 30 to 45 seconds: 8 to 12 scenes of 3 to 4 seconds. Rendering takes a few minutes, about a minute per 10 seconds of film for each format.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                Are the facts right?
              </summary>
              <p data-astro-cid-h55xz666="">
                It keeps one fact per scene and writes down its sources, and it shows you the story as a table before it makes any picture. Check the facts there before you say yes.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                Does it work on Windows?
              </summary>
              <p data-astro-cid-h55xz666="">
                ReelGen runs on Mac and Windows, and Vox Collage needs no cut-out of a person. The films on this page were made on a Mac.
              </p>
            </details>
            <details data-astro-cid-h55xz666="">
              <summary data-astro-cid-h55xz666="">
                Can I change the result?
              </summary>
              <p data-astro-cid-h55xz666="">
                Yes. Ask in plain words: another scene, other title words, a different world, music under it. Your AI edits the same project and builds again.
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
                Does it upload my files?
              </summary>
              <p data-astro-cid-h55xz666="">
                No. The film is rendered on your computer, and your recording, pictures and the export stay there. Pictures made in Gemini are made in your own Google account.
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
          </ul>
        </section>
        <section className="k-final lc-final" data-astro-cid-h55xz666="">
          <h2 data-astro-cid-h55xz666="">
            Make your first
            <br data-astro-cid-h55xz666="" />
            Vox Collage film.
          </h2>
          <p className="k-final-sub" data-astro-cid-h55xz666="">
            Vox Collage comes with ReelGen, together with Layercut, Spiral, Eclipse, Aurora, Explainer, Retro, Billboard and Wine. One payment for Lifetime, or monthly and yearly plans.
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
