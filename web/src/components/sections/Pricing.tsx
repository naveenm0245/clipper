import { m } from "@/lib/media";
import { API } from "@/lib/config";

export default function Pricing() {
  return (
    <section className="k-wrap k-sec" id="pricing">
      <div className="k-head center">
        <span className="k-label">
          <span className="k-ico">
            <img src={m("/k/cut.webp")} alt="" loading="lazy" />
          </span>
          Pricing
        </span>
        <h2>
          Pick a plan. Lifetime is the deal.
        </h2>
        <p>
          No AI credits to buy. ReelGen runs inside the Claude Code, Claude Desktop or Codex (ChatGPT) you already have, and the video is made on your computer.
        </p>
      </div>
      <div className="k-plans" data-plans="">
        <article className="k-plan">
          <div className="k-plan-top">
            <h5>
              Monthly
            </h5>
            <span className="k-plan-chip">
              <img src={m("/k/echo.webp")} alt="" aria-hidden="true" loading="lazy" />
              Flexible
            </span>
          </div>
          <p className="k-plan-note">
            Billed every month
          </p>
          <div className="k-plan-amount">
            <sup>
              $
            </sup>
            <b>
              29
            </b>
            <span>
              /month
            </span>
          </div>
          <p className="k-plan-sub">
            $348 every year
          </p>
          <ul className="k-plan-list">
            <li>
              Everything in ReelGen
            </li>
            <li>
              Updates while you pay
            </li>
            <li className="no">
              Stops when you stop paying
            </li>
          </ul>
          <a className="k-btn light full" href={`${API}/account/buy?plan=monthly`} data-plan-buy="monthly">
            Start monthly
          </a>
        </article>
        <article className="k-plan">
          <div className="k-plan-top">
            <h5>
              Yearly
            </h5>
            <span className="k-plan-chip">
              <img src={m("/k/hue.webp")} alt="" aria-hidden="true" loading="lazy" />
              Save 72%
            </span>
          </div>
          <p className="k-plan-note">
            Billed once a year
          </p>
          <div className="k-plan-amount">
            <sup>
              $
            </sup>
            <b>
              99
            </b>
            <span>
              /year
            </span>
          </div>
          <p className="k-plan-sub">
            $8.25 a month
          </p>
          <ul className="k-plan-list">
            <li>
              Everything in ReelGen
            </li>
            <li>
              Updates while you pay
            </li>
            <li className="no">
              Renews every year
            </li>
          </ul>
          <a className="k-btn light full" href={`${API}/account/buy?plan=yearly`} data-plan-buy="yearly">
            Start yearly
          </a>
        </article>
        <article className="k-plan best">
          <span className="k-plan-ribbon">
            <img src={m("/logo.webp")} alt="" aria-hidden="true" />
            <span data-plan-left="">
              Best deal
            </span>
          </span>
          <div className="k-plan-mascots" aria-hidden="true">
            <img src={m("/k/cut.webp")} alt="" loading="lazy" />
            <img src={m("/k/nova.webp")} alt="" loading="lazy" />
          </div>
          <div className="k-plan-top">
            <h5>
              Lifetime
            </h5>
            <span className="k-plan-chip save">
              <img src={m("/k/flow.webp")} alt="" aria-hidden="true" loading="lazy" />
              <span data-plan-save="">
                Save $249 in year one
              </span>
            </span>
          </div>
          <p className="k-plan-note">
            Pay once, keep it for good
          </p>
          <div className="k-plan-amount">
            <s data-plan-full="" hidden>
              $99
            </s>
            <sup>
              $
            </sup>
            <b data-plan-price="">
              99
            </b>
            <span>
              /once
            </span>
          </div>
          <p className="k-region" data-region="" hidden></p>
          <p className="k-plan-was" data-plan-was="" hidden></p>
          <p className="k-plan-sub strong">
            Less than 4 months of Monthly. Yours forever.
          </p>
          <div className="k-plan-spots" data-plan-spots="" hidden>
            <div className="k-plan-spots-row">
              <b data-plan-spots-left=""></b>
              <span data-plan-ends="">
                Ends tonight
              </span>
            </div>
            <div className="k-plan-spots-bar">
              <i data-plan-spots-bar="" style={{ width: "0%" }}></i>
            </div>
            <p data-plan-next="">
              Then $39 for the next 50 buyers.
            </p>
          </div>
          <ul className="k-plan-list">
            <li>
              Everything in ReelGen
            </li>
            <li>
              Every update, for good
            </li>
            <li>
              No renewals, ever
            </li>
          </ul>
          <a className="k-btn full k-plan-cta" href={`${API}/account/buy`} data-plan-claim="">
            Claim Lifetime for $99
          </a>
          <p className="k-plan-math" data-plan-math="">
            One payment. Every update, for good.
          </p>
        </article>
      </div>
      <div className="k-price" data-pricing="" data-api={API}>
        <img className="k-price-mascot cut" src={m("/k/cut.webp")} alt="" aria-hidden="true" loading="lazy" />
        <img className="k-price-mascot nova" src={m("/k/nova.webp")} alt="" aria-hidden="true" loading="lazy" />
        <img className="k-price-mascot echo" src={m("/k/echo.webp")} alt="" aria-hidden="true" loading="lazy" />
        <div className="k-price-main">
          <span className="k-launch-tag" data-launch-tag="" hidden>
            Launch deal
          </span>
          <h5>
            ReelGen Lifetime
          </h5>
          <p>
            Pay once, keep it for good
          </p>
          <div className="k-amount">
            <s data-full="" hidden>
              $99
            </s>
            <sup>
              $
            </sup>
            <b data-price="">
              99
            </b>
            <span>
              /once
            </span>
          </div>
          <p className="k-region" data-region="" hidden></p>
          <div className="k-spots" data-spots="" hidden>
            <div className="k-spots-row">
              <b data-left=""></b>
              <span data-ends="">
                Ends tonight
              </span>
            </div>
            <div className="k-spots-bar">
              <i data-bar="" style={{ width: "0%" }}></i>
            </div>
            <p data-next="">
              Then $39 for the next 50 buyers.
            </p>
          </div>
          <a className="k-btn dark full" href={`${API}/account/buy`} data-claim="">
            Claim Lifetime for $99
          </a>
          <a className="k-price-dl" href="/download/">
            Already bought? Download
          </a>
          <p className="k-price-help">
            Need help? Email{" "}
            <a href="mailto:contact@reelgenai.com">
              contact@reelgenai.com
            </a>
          </p>
        </div>
        <div className="k-price-list">
          <p data-launch-only="" hidden>
            Launch prices go up as spots sell:
          </p>
          <ol className="k-tiers" data-tiers="" data-launch-only="" hidden>
            <li data-tier="0">
              <b>
                $29
              </b>
              <span>
                First 260 buyers
              </span>
              <em></em>
            </li>
            <li data-tier="1">
              <b>
                $39
              </b>
              <span>
                Next 50 buyers
              </span>
              <em></em>
            </li>
            <li data-tier="2">
              <b>
                $49
              </b>
              <span>
                Next 50 buyers
              </span>
              <em></em>
            </li>
            <li data-tier="3">
              <b>
                $79
              </b>
              <span>
                Next 100 buyers
              </span>
              <em></em>
            </li>
            <li data-tier="4">
              <b>
                $99
              </b>
              <span>
                Everyone after
              </span>
              <em>
                Full price
              </em>
            </li>
          </ol>
          <p>
            What's included:
          </p>
          <ul>
            <li>
              The ReelGen MCP for Claude Code, Claude Desktop and Codex (ChatGPT)
            </li>
            <li>
              All 9 skills: Layercut, Spiral, Eclipse, Aurora, Explainer, Retro, Billboard, Wine and Vox Collage
            </li>
            <li>
              Raw clip in, finished short out: cuts, motion graphics, sound effects, typography
            </li>
            <li>
              Words behind your head, captions on every word
            </li>
            <li>
              Sound effects on every beat, music ducked under your voice
            </li>
            <li>
              Unlimited shorts, made on your computer
            </li>
            <li>
              Mac and Windows
            </li>
            <li>
              Every update, for good
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
