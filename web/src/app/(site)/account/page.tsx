import type { Metadata } from "next";
import PageScripts from "@/components/PageScripts";
import LegalHeader from "@/components/site/LegalHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { m } from "@/lib/media";
import { API } from "@/lib/config";

export const metadata: Metadata = {
  "title": "Your account · ReelGen",
  "alternates": {
    "canonical": "/account/"
  },
  "robots": "noindex"
};

export default function AccountPage() {
  return (
    <>
      <LegalHeader />
      <main className="k-acct">
        <div className="k-acct-wrap">
          <img className="k-acct-mascot" src={m("/k/nova.webp")} alt="" width="120" height="120" />
          <div className="k-acct-card" data-account="" data-api={API} hidden>
            <header className="k-acct-id">
              <span className="k-acct-avatar">
                <img data-picture="" alt="" width="56" height="56" referrerPolicy="no-referrer" />
                <span data-initial="" hidden></span>
              </span>
              <span className="k-acct-who">
                <h1 data-name=""></h1>
                <span data-email=""></span>
              </span>
            </header>
            <section className="k-acct-plan owned" data-owned="" hidden>
              <div className="k-acct-plan-top">
                <span className="k-acct-tile">
                  <img src={m("/logo.webp")} alt="" />
                </span>
                <span className="k-acct-plan-name">
                  <strong data-plan-name="">
                    ReelGen Lifetime
                  </strong>
                  <span className="k-acct-badge">
                    Active
                  </span>
                </span>
              </div>
              <p data-plan-note="">
                Yours for good. Every update is included.
              </p>
              <a className="k-btn dark full k-acct-buy" href="/download/">
                Install the MCP
              </a>
            </section>
            <section className="k-acct-plan" data-free="" hidden>
              <div className="k-acct-plan-top">
                <span className="k-acct-tile">
                  <img src={m("/logo.webp")} alt="" />
                </span>
                <span className="k-acct-plan-name">
                  <span className="k-acct-label">
                    Lifetime
                  </span>
                  <span className="k-acct-price">
                    <b data-usd="">
                      $99
                    </b>
                    <span>
                      once
                    </span>
                  </span>
                </span>
              </div>
              <ul className="k-acct-checks">
                <li>
                  Raw clips in, finished shorts out, inside your AI agent
                </li>
                <li>
                  Motion graphics, sound effects and premium typography
                </li>
                <li>
                  Mac and Windows, every future update included
                </li>
              </ul>
              <a className="k-btn dark full k-acct-buy" data-buy="" href={`${API}/account/buy`}>
                Buy Lifetime
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </section>
            <section className="k-acct-paste">
              <h2>
                Set it up with one paste
              </h2>
              <p>
                Copy this and paste it into your AI agent: Claude Code, Codex, OpenCode or Antigravity. It installs the ReelGen MCP and connects it for you. No desktop app needed.
              </p>
              <div className="k-acct-cmd">
                <code>
                  {"Read https://reelgenai.com/mcp to install ReelGen MCP"}
                </code>
                <button className="k-btn dark sm" type="button" data-copy-cmd="Read https://reelgenai.com/mcp to install ReelGen MCP">
                  Copy
                </button>
              </div>
              <p className="k-acct-then">
                Then start a new chat and give it your raw clip, for example{" "}
                <code>
                  {"/reelgen-layercut ~/Desktop/take1.mov"}
                </code>
                .
              </p>
            </section>
            <section className="k-acct-steps">
              <h2>
                Or do it yourself
              </h2>
              <ol>
                <li>
                  <span className="k-acct-n">
                    1
                  </span>
                  <span className="k-acct-step">
                    <strong>
                      Install the ReelGen MCP
                    </strong>
                    <span>
                      One command for Mac or Windows
                    </span>
                  </span>
                  <a className="k-btn light sm" href="/mcp/">
                    Install
                  </a>
                </li>
                <li>
                  <span className="k-acct-n">
                    2
                  </span>
                  <span className="k-acct-step">
                    <strong>
                      Start a new chat in your AI agent
                    </strong>
                    <span>
                      The installer connected ReelGen to Claude Code, Claude Desktop, Codex, OpenCode and Antigravity on this computer.
                    </span>
                  </span>
                </li>
                <li>
                  <span className="k-acct-n">
                    3
                  </span>
                  <span className="k-acct-step">
                    <strong>
                      Sign in once, from the chat
                    </strong>
                    <span>
                      Your first edit opens the browser to sign in with Google.
                    </span>
                  </span>
                </li>
              </ol>
            </section>
            <footer className="k-acct-foot">
              <button className="k-acct-logout" type="button" data-logout="">
                Log out
              </button>
              <p className="k-acct-fine">
                Logging out here keeps ReelGen on your computer signed in, and the other way round.
              </p>
            </footer>
          </div>
          <p className="k-acct-loading" data-loading="">
            Loading your account…
          </p>
        </div>
        <dialog className="k-login k-payfail" data-pay-fail="" data-api={API} aria-labelledby="k-payfail-title">
          <div className="k-payfail-card">
            <button className="k-login-close" type="button" aria-label="Close" data-pay-fail-close="">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
            <h2 id="k-payfail-title" data-pay-fail-title="">
              That payment didn't go through
            </h2>
            <p className="k-payfail-sub" data-pay-fail-sub="">
              No money was taken.
            </p>
            <button className="k-btn dark full" type="button" data-pay-fail-dodo="" hidden>
              Pay with card, Apple Pay or Google Pay
            </button>
            <button className="k-payfail-retry" type="button" data-pay-fail-retry="">
              Try Razorpay again
            </button>
            <p className="k-payfail-fine">
              Stuck? Write to{" "}
              <a href="mailto:contact@reelgenai.com">
                contact@reelgenai.com
              </a>
              {" "}and we'll sort it out.
            </p>
          </div>
        </dialog>
        <dialog className="k-login k-payemail" data-pay-email="" aria-labelledby="k-payemail-title">
          <form className="k-payemail-card" method="dialog" data-pay-email-form="" noValidate>
            <button className="k-login-close" type="button" aria-label="Close" data-pay-email-close="">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
            <img src={m("/logo.webp")} alt="" width="48" height="48" />
            <h2 id="k-payemail-title">
              Get ReelGen Lifetime
            </h2>
            <p className="k-payemail-price" data-pay-email-price="" hidden>
              <b data-pay-email-now=""></b>
              <s data-pay-email-was=""></s>
              <span>
                one time, every update
              </span>
            </p>
            <label className="k-payemail-field">
              <span>
                Your Gmail
              </span>
              <input type="email" name="email" autoComplete="email" inputMode="email" placeholder="you@gmail.com" required data-pay-email-input="" />
            </label>
            <p className="k-payemail-hint">
              Use the Google account you'll sign in to the app with. Your licence is linked to it.
            </p>
            <p className="k-login-error" data-pay-email-error="" hidden></p>
            <button className="k-btn dark full" type="submit" data-pay-email-go="">
              Continue to payment
            </button>
            <p className="k-payemail-fine" data-pay-email-fine="">
              Secure checkout by Dodo Payments · Card, UPI, Apple Pay, Google Pay
            </p>
          </form>
        </dialog>
      </main>
      <SiteFooter />
      <PageScripts names={["downloadLink","accountPage"]} />
    </>
  );
}
