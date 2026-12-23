import { m } from "@/lib/media";

export default function PayEmailDialog() {
  return (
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
  );
}
