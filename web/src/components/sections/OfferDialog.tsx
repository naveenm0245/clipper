import { m } from "@/lib/media";
import { API } from "@/lib/config";

export default function OfferDialog() {
  return (
    <dialog className="k-login k-offer" data-offer="" data-api={API} aria-labelledby="k-offer-title">
      <div className="k-offer-top">
        <button className="k-login-close" type="button" aria-label="Close" data-offer-close="">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
        <div className="k-offer-mascots" aria-hidden="true">
          <img src={m("/k/cut.webp")} alt="" width="64" height="64" />
          <img src={m("/k/hue.webp")} alt="" width="64" height="64" />
          <img src={m("/k/nova.webp")} alt="" width="64" height="64" />
          <img src={m("/k/echo.webp")} alt="" width="64" height="64" />
          <img src={m("/k/flow.webp")} alt="" width="64" height="64" />
        </div>
      </div>
      <div className="k-offer-body">
        <span className="k-offer-tag">
          <span className="k-deal-dot" aria-hidden="true"></span>
          <span data-offer-tag="">
            Launch deal
          </span>
        </span>
        <h2 id="k-offer-title">
          ReelGen Lifetime
        </h2>
        <p className="k-offer-price">
          <b data-offer-price="">
            $29
          </b>
          <s data-offer-full="">
            $99
          </s>
          <span>
            one payment, yours forever
          </span>
        </p>
        <p className="k-region" data-offer-region="" hidden></p>
        <p className="k-offer-was" data-offer-was="" hidden></p>
        <div className="k-offer-spots">
          <p className="k-offer-left">
            <b data-offer-left=""></b>
            {" "}at{" "}
            <span data-offer-at=""></span>
          </p>
          <p className="k-offer-of">
            <span data-offer-of=""></span>
            <span data-offer-next=""></span>
          </p>
          <div className="k-spots-bar">
            <i data-offer-bar="" style={{ width: "0%" }}></i>
          </div>
        </div>
        <p className="k-offer-ends" data-offer-ends=""></p>
        <a className="k-btn dark full" href={`${API}/account/buy`} data-offer-claim="">
          Claim Lifetime for $29
        </a>
        <button className="k-offer-later" type="button" data-offer-close="">
          Maybe later
        </button>
      </div>
    </dialog>
  );
}
