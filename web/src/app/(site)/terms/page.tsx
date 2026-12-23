import type { Metadata } from "next";
import PageScripts from "@/components/PageScripts";
import LegalHeader from "@/components/site/LegalHeader";
import SiteFooter from "@/components/site/SiteFooter";

export const metadata: Metadata = {
  "title": "Terms of Service · ReelGen",
  "description": "The terms for using ReelGen and buying ReelGen Lifetime.",
  "alternates": {
    "canonical": "/terms/"
  },
  "openGraph": {
    "title": "Terms of Service · ReelGen",
    "description": "The terms for using ReelGen and buying ReelGen Lifetime.",
    "type": "website",
    "url": "/terms/",
    "siteName": "ReelGen",
    "images": [
      "/og.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Terms of Service · ReelGen",
    "description": "The terms for using ReelGen and buying ReelGen Lifetime.",
    "images": [
      "/og.jpg"
    ]
  }
};

export default function TermsPage() {
  return (
    <>
      <LegalHeader />
      <main className="k-legal">
        <p className="k-label">
          Legal
        </p>
        <h1>
          Terms of Service
        </h1>
        <p className="k-legal-date">
          Last updated 17 November 2026
        </p>
        <div className="k-legal-body">
          <p>
            These terms cover the ReelGen app for Mac and Windows, this website and the ReelGen Lifetime purchase. By downloading or using ReelGen you agree to them. If you do not agree, please do not use the app.
          </p>
          <h2>
            1. What ReelGen is
          </h2>
          <p>
            ReelGen is a video editor that runs on your computer. Its editing agent works through Claude Code or Codex, which you install and sign in to yourself. ReelGen does not sell AI credits and is not made by Anthropic or OpenAI.
          </p>
          <h2>
            2. Your account
          </h2>
          <p>
            You sign in to the app with a Google account. Your purchase is tied to that account's email. Keep your account secure and do not share it. You must be old enough to agree to these terms where you live.
          </p>
          <h2>
            3. Plans: Lifetime, Monthly and Yearly
          </h2>
          <ul>
            <li>
              The app, its updates and editing with the agent are for people with a paid plan: Lifetime, Monthly or Yearly.
            </li>
            <li>
              Lifetime costs $99 once, or ₹8,299 in India. Prices include any tax shown at checkout.
            </li>
            <li>
              Lifetime is a one-time payment. There is no subscription and no renewal.
            </li>
            <li>
              Monthly costs $29 a month and Yearly $99 a year. They renew automatically until you cancel. When you cancel, you keep access until the end of the period you paid for. If a renewal fails, access stops after a short grace period.
            </li>
            <li>
              All sales are final. We do not offer refunds, except where the law requires it. See our{" "}
              <a href="/refund">
                Refund Policy
              </a>
              .
            </li>
            <li>
              Lifetime includes all future updates. Monthly and Yearly include updates while the plan is active.
            </li>
            <li>
              Payments are handled by Dodo Payments, or by Razorpay in India. We never see or store your card details.
            </li>
          </ul>
          <h2>
            4. Your license
          </h2>
          <p>
            With a paid plan you may use ReelGen on your own computers, signed in with the account that bought it. You may not resell, share or transfer the license, or copy, reverse engineer or redistribute the app, except where the law allows it.
          </p>
          <h2>
            5. Your videos and content
          </h2>
          <ul>
            <li>
              You own the videos you make with ReelGen. You can use them for personal or commercial work.
            </li>
            <li>
              Your footage, projects and exports stay on your computer. We do not upload them.
            </li>
            <li>
              You are responsible for having the rights to the footage, music, fonts and other material you edit and publish.
            </li>
            <li>
              Prompts in the ReelGen library belong to the people who wrote them and are shared so you can remix them.
            </li>
          </ul>
          <h2>
            6. Claude Code, Codex and other services
          </h2>
          <p>
            When the agent edits, your instructions and the material it needs go to Claude Code or Codex under your own account. Their terms, privacy policies and costs apply to that use, and you are responsible for them.
          </p>
          <h2>
            7. Acceptable use
          </h2>
          <p>
            Do not use ReelGen to make content that is illegal, infringes someone else's rights, or harms or deceives people.
          </p>
          <h2>
            8. No warranty
          </h2>
          <p>
            ReelGen is provided as is. AI editing can make mistakes, so always check your video before you publish it. We do not promise the app will be free of errors or always available.
          </p>
          <h2>
            9. Limit of liability
          </h2>
          <p>
            As far as the law allows, we are not liable for indirect or lost-profit damages, or for loss of data. Our total liability for any claim is limited to the amount you paid for ReelGen.
          </p>
          <h2>
            10. Ending your access
          </h2>
          <p>
            We may suspend or end access for anyone who breaks these terms, for example by sharing or reselling a license. You can stop using ReelGen at any time. Ending access does not come with a refund. See our{" "}
            <a href="/refund">
              Refund Policy
            </a>
            .
          </p>
          <h2>
            11. Changes
          </h2>
          <p>
            We may update these terms. We will change the date at the top when we do. Using ReelGen after a change means you accept the new terms.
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
