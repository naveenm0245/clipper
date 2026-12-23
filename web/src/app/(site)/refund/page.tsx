import type { Metadata } from "next";
import PageScripts from "@/components/PageScripts";
import LegalHeader from "@/components/site/LegalHeader";
import SiteFooter from "@/components/site/SiteFooter";

export const metadata: Metadata = {
  "title": "Refund Policy · ReelGen",
  "description": "ReelGen Lifetime is a one-time purchase and all sales are final.",
  "alternates": {
    "canonical": "/refund/"
  },
  "openGraph": {
    "title": "Refund Policy · ReelGen",
    "description": "ReelGen Lifetime is a one-time purchase and all sales are final.",
    "type": "website",
    "url": "/refund/",
    "siteName": "ReelGen",
    "images": [
      "/og.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Refund Policy · ReelGen",
    "description": "ReelGen Lifetime is a one-time purchase and all sales are final.",
    "images": [
      "/og.jpg"
    ]
  }
};

export default function RefundPage() {
  return (
    <>
      <LegalHeader />
      <main className="k-legal">
        <p className="k-label">
          Legal
        </p>
        <h1>
          Refund Policy
        </h1>
        <p className="k-legal-date">
          Last updated 17 November 2026
        </p>
        <div className="k-legal-body">
          <p>
            ReelGen Lifetime is a one-time purchase of software that unlocks as soon as you pay.
          </p>
          <h2>
            All sales are final
          </h2>
          <ul>
            <li>
              We do not offer refunds on ReelGen Lifetime, for any reason, once the payment has gone through.
            </li>
            <li>
              This includes change of mind, not using the app, or not having Claude Code or Codex set up.
            </li>
            <li>
              The only exception is where the law where you live requires a refund.
            </li>
          </ul>
          <h2>
            Before you buy
          </h2>
          <ul>
            <li>
              You download ReelGen after you buy. Before you pay, check you have macOS 12 or later or Windows 10 or 11, and Claude Code or Codex.
            </li>
            <li>
              Make sure you have Claude Code or Codex installed and signed in. ReelGen needs one of them to edit.
            </li>
            <li>
              Check that it runs on your Mac or Windows computer.
            </li>
          </ul>
          <h2>
            If something goes wrong
          </h2>
          <ul>
            <li>
              If you paid and the app did not unlock, email us and we will fix your access.
            </li>
            <li>
              If you were charged twice for the same purchase by mistake, we will cancel the extra charge.
            </li>
          </ul>
          <p>
            For anything else, email{" "}
            <a href="mailto:contact@reelgenai.com">
              contact@reelgenai.com
            </a>
            {" "}from the email you bought with. Please contact us before opening a dispute with your bank.
          </p>
        </div>
        <p className="k-legal-ask">
          Questions about this page? Email{" "}
          <a href="mailto:contact@reelgenai.com">
            contact@reelgenai.com
          </a>
          .
        </p>
      </main>
      <SiteFooter />
      <PageScripts names={["downloadLink"]} />
    </>
  );
}
