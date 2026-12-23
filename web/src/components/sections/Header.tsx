import { m } from "@/lib/media";

export default function Header() {
  return (
    <header className="k-nav">
      <a href="/" className="k-logo">
        <img src={m("/logo.webp")} alt="" width="30" height="30" />
        ReelGen
      </a>
      <div className="k-menu" data-menu="">
        <div className="k-menu-pill">
          <button className="k-menu-toggle" type="button" aria-expanded="false" aria-controls="k-menu-panel" data-menu-toggle="">
            <span className="k-burger" aria-hidden="true">
              <i></i>
              <i></i>
            </span>
            Menu
          </button>
          <a className="k-pill-dl" href="#pricing" data-buy-now="">
            Buy now
          </a>
        </div>
        <div className="k-menu-panel" id="k-menu-panel" data-menu-panel="">
          <p className="k-menu-label">
            Menu
          </p>
          <nav className="k-menu-links" aria-label="Page sections">
            <a href="#skills">
              The 9 skills
            </a>
            <a href="#before-after">
              Before and after
            </a>
            <a href="#mcp">
              Add it to Claude or ChatGPT
            </a>
            <a href="#clone">
              Clone a creator
            </a>
            <a href="#pricing">
              Pricing
            </a>
            <a href="#faq">
              FAQ
            </a>
            <a href="/docs/tutorial/mcp/">
              How to use
            </a>
            <a href="/docs/">
              Docs
            </a>
            <a href="/?login=1" data-open-login="" data-account-link="">
              Log in
            </a>
          </nav>
          <div className="k-menu-foot">
            <span data-menu-price="">
              $99 once · Claude MCP · Mac and Windows
            </span>
            <a className="k-btn dark sm" href="#pricing" data-dl-link="">
              Download
            </a>
          </div>
        </div>
      </div>
      <div className="k-nav-end">
        <a className="k-nav-login" href="/docs/tutorial/mcp/">
          How to use
        </a>
        <a className="k-nav-login" href="/docs/">
          Docs
        </a>
        <a className="k-nav-login" href="/?login=1" data-open-login="" data-account-link="">
          Log in
        </a>
        <a className="k-btn dark sm" href="#pricing" data-buy-now="">
          Buy now
        </a>
      </div>
    </header>
  );
}
