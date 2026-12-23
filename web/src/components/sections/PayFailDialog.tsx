import { API } from "@/lib/config";

export default function PayFailDialog() {
  return (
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
  );
}
