import { m } from "@/lib/media";

export default function Faq() {
  return (
    <section className="k-wrap k-sec k-faq" id="faq">
      <div className="k-faq-left">
        <span className="k-label">
          <span className="k-ico">
            <img src={m("/k/echo.webp")} alt="" loading="lazy" />
          </span>
          FAQ
        </span>
        <h2>
          Questions, answered.
        </h2>
        <p>
          Can't find what you're looking for? Email{" "}
          <a href="mailto:contact@reelgenai.com">
            contact@reelgenai.com
          </a>
          {" "}and we will reply within 2 business days.
        </p>
      </div>
      <div className="k-faq-list">
        <details open>
          <summary>
            What is ReelGen?
          </summary>
          <p>
            An MCP for Claude and ChatGPT that turns your raw, unedited short clips into finished shorts: tight cuts, motion graphics, sound effects and premium typography. You add it to Claude Code, Claude Desktop or Codex (ChatGPT) once, and every video is made on your computer.
          </p>
        </details>
        <details>
          <summary>
            What is an MCP, and why does Claude need one?
          </summary>
          <p>
            MCP (Model Context Protocol) is how Claude connects to real tools. On its own Claude can only write about your video. With ReelGen added, it gets video editing tools and 9 ready reel skills, so it makes the finished video itself.
          </p>
        </details>
        <details>
          <summary>
            How do I add ReelGen to Claude or ChatGPT?
          </summary>
          <p>
            After you buy, paste one line into Claude Code or Codex (or run one command in Terminal or PowerShell) from the download page. It installs the ReelGen MCP and adds it to Claude Code, Claude Desktop, Codex, OpenCode and Antigravity by itself. Start a new chat, and the first edit asks you to sign in with Google once.
          </p>
        </details>
        <details>
          <summary>
            Does it work with ChatGPT?
          </summary>
          <p>
            Yes. ReelGen works in Codex, OpenAI's app that comes with paid ChatGPT plans, on Mac and Windows. The installer adds it to Codex by itself. Open Codex, give it your raw clip and ask for a skill in plain words, for example a Layercut short. It runs on your computer, so it does not work in the ChatGPT website or phone app.
          </p>
        </details>
        <details>
          <summary>
            Do I need the ReelGen desktop app?
          </summary>
          <p>
            No. The ReelGen MCP works on its own: there is no app to install, open or keep running. It starts in the background when Claude calls it and stops when you're done. The desktop app is a separate, optional editor for people who also want a timeline.
          </p>
        </details>
        <details>
          <summary>
            What do I give it?
          </summary>
          <p>
            A raw clip of you talking to the camera, straight from your phone, no editing needed. Vertical works best, and 10 to 60 seconds makes the strongest short. Vox Collage needs no clip at all: give it a topic or a script.
          </p>
        </details>
        <details>
          <summary>
            What do I get back?
          </summary>
          <p>
            A finished MP4 in 9:16, ready for Reels, YouTube Shorts and TikTok: pauses and fillers cut, motion graphics that land on your words, sound effects on every beat, music under your voice and captions in premium type.
          </p>
        </details>
        <details>
          <summary>
            Is ReelGen good for short-form video editing?
          </summary>
          <p>
            Yes, short-form is what it is built for. It makes Reels, YouTube Shorts and TikToks from raw clips: it cuts pauses, fillers and retakes, captions every word in time with your voice, adds motion graphics, sound effects and music, and exports 9:16 ready to post.
          </p>
        </details>
        <details>
          <summary>
            Why is ReelGen the best editor for Reels, Shorts and TikTok?
          </summary>
          <p>
            Short videos live or die on pace and the first seconds. ReelGen keeps every cut tight, puts a big word behind your head and premium captions on every line, and has nine ready reel skills, so a raw phone clip comes out looking like a creator's edit. You just pick a skill in Claude.
          </p>
        </details>
        <details>
          <summary>
            Which skill should I pick?
          </summary>
          <p>
            Layercut for explainers, tips and business talk. Spiral for marketing and personal brand. Eclipse for podcasts, hooks and hot takes. Aurora for teaching and interviews. Explainer for longer tips and breakdowns. Retro for stories and fun. Billboard for podcasts and real estate. Wine for coaching, courses and launches. Vox Collage when you have a story but no footage: it makes a film from your script or topic. Not sure? Start with Layercut.
          </p>
        </details>
        <details>
          <summary>
            How do I use a skill?
          </summary>
          <p>
            In Claude Code, type the skill's command with your clip, for example /reelgen-layercut and the path to your video. In Claude Desktop, pick the ReelGen skill from the + menu. In Codex, ask for it by name. Or just ask in plain words for a Layercut short. Claude then makes it on your computer.
          </p>
        </details>
        <details>
          <summary>
            Which AI app do I need?
          </summary>
          <p>
            Claude Code or Claude Desktop on the Claude plan you already have, or Codex on a paid ChatGPT plan. ReelGen sells no AI credits: your AI does the thinking on your plan, and ReelGen does the heavy video work on your computer, so it uses few tokens.
          </p>
        </details>
        <details>
          <summary>
            Do I need to know how to edit video?
          </summary>
          <p>
            No. You give Claude the raw clip and pick a skill, or say what you want in plain words. Want a change? Ask, like you would ask an editor: another word, a different colour, no music.
          </p>
        </details>
        <details>
          <summary>
            How long does it take?
          </summary>
          <p>
            A few minutes for a short. The render runs on your computer, and Claude tells you what it is doing at each step.
          </p>
        </details>
        <details>
          <summary>
            Does it upload my videos?
          </summary>
          <p>
            No. Your clips, the edit and the finished video all stay on your computer.
          </p>
        </details>
        <details>
          <summary>
            How much does it cost?
          </summary>
          <p>
            Lifetime is $99 once, with no subscription and every update included. Monthly is $29 a month and Yearly $99 a year, both cancel anytime. In India, Pakistan, Nepal and Bangladesh, Lifetime is $29 during launch. That regional price can end any day.
          </p>
        </details>
        <details>
          <summary>
            Can I get a refund?
          </summary>
          <p>
            No. Lifetime is a one-time purchase and all sales are final. Before you buy, check you have macOS 12 or later or Windows 10 or 11, and Claude Code, Claude Desktop or Codex (ChatGPT).
          </p>
        </details>
      </div>
    </section>
  );
}
