import type { Metadata } from "next";
import PageScripts from "@/components/PageScripts";
import LegalHeader from "@/components/site/LegalHeader";
import SiteFooter from "@/components/site/SiteFooter";

export const metadata: Metadata = {
  "title": "Privacy Policy · ReelGen",
  "description": "What ReelGen collects, what it does not, and how to ask us to delete your data.",
  "alternates": {
    "canonical": "/privacy/"
  },
  "openGraph": {
    "title": "Privacy Policy · ReelGen",
    "description": "What ReelGen collects, what it does not, and how to ask us to delete your data.",
    "type": "website",
    "url": "/privacy/",
    "siteName": "ReelGen",
    "images": [
      "/og.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Privacy Policy · ReelGen",
    "description": "What ReelGen collects, what it does not, and how to ask us to delete your data.",
    "images": [
      "/og.jpg"
    ]
  }
};

export default function PrivacyPage() {
  return (
    <>
      <LegalHeader />
      <main className="k-legal">
        <p className="k-label">
          Legal
        </p>
        <h1>
          Privacy Policy
        </h1>
        <p className="k-legal-date">
          Last updated 17 November 2026
        </p>
        <div className="k-legal-body">
          <p>
            ReelGen is built so your work stays on your computer. This page explains the little we do collect and why.
          </p>
          <h2>
            What stays on your computer
          </h2>
          <ul>
            <li>
              Your footage, photos, music, projects and exports.
            </li>
            <li>
              Your saved taste file and editing history.
            </li>
          </ul>
          <p>
            We do not upload, see or store any of these.
          </p>
          <h2>
            What we collect
          </h2>
          <ul>
            <li>
              <strong>
                Your Google account email, name and profile picture
              </strong>
              , when you sign in on this website or in the app. We use them to know who you are and whether you own Lifetime. One sign-in cookie keeps you signed in on this website.
            </li>
            <li>
              <strong>
                Your purchase record
              </strong>
              : email, amount, date and the payment provider's reference. We need it to unlock the app, answer billing questions and keep tax records.
            </li>
            <li>
              <strong>
                Emails you send us
              </strong>
              , so we can reply.
            </li>
            <li>
              <strong>
                How you use this website
              </strong>
              : pages you visit and buttons you click (download, buy, copy the install command). PostHog measures this so we can improve the site. The Meta Pixel (Facebook and Instagram) records the same visits and clicks in cookies, so we can see which of our ads work and show them to people likely to find ReelGen useful.
            </li>
            <li>
              <strong>
                For our ads
              </strong>
              : when you buy or start your free trial, we tell Meta that it happened, with your email in hashed (scrambled) form, your Meta cookie, IP address and browser, and the amount paid. Meta uses this to match the purchase to the ad you saw. It never receives your email in readable form.
            </li>
          </ul>
          <h2>
            What we do not collect
          </h2>
          <ul>
            <li>
              Card or bank details. Dodo Payments and Razorpay handle payments and keep that data under their own policies.
            </li>
            <li>
              Your videos or project files.
            </li>
          </ul>
          <h2>
            Services involved
          </h2>
          <ul>
            <li>
              <strong>
                Google
              </strong>
              , for sign-in.
            </li>
            <li>
              <strong>
                Dodo Payments and Razorpay
              </strong>
              , for payments.
            </li>
            <li>
              <strong>
                Claude Code or Codex
              </strong>
              : when the agent edits, your instructions and the frames or text it needs go to the AI tool you chose, under your own account and its privacy policy. We do not receive them.
            </li>
            <li>
              <strong>
                GitHub
              </strong>
              , which hosts app downloads and update checks.
            </li>
            <li>
              <strong>
                Cloudflare
              </strong>
              , which hosts this website and may keep standard server logs.
            </li>
            <li>
              <strong>
                PostHog
              </strong>
              , for website and product analytics.
            </li>
            <li>
              <strong>
                Meta (Facebook and Instagram)
              </strong>
              , for measuring our ads, under Meta's own privacy policy. You can opt out of ad tracking in your Facebook or Instagram ad settings, or block cookies in your browser.
            </li>
          </ul>
          <h2>
            How long we keep data
          </h2>
          <p>
            We keep your account and purchase record while you own ReelGen, and as long as tax law requires after that.
          </p>
          <h2>
            Your choices
          </h2>
          <p>
            You can ask us to see, correct or delete your data at any time by emailing{" "}
            <a href="mailto:contact@reelgenai.com">
              contact@reelgenai.com
            </a>
            . Deleting your data also removes your Lifetime access, since the license is tied to your account.
          </p>
          <h2>
            Children
          </h2>
          <p>
            ReelGen is not meant for children under 13, and we do not knowingly collect their data.
          </p>
          <h2>
            Changes
          </h2>
          <p>
            If we change this policy, we will update the date at the top of this page.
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
