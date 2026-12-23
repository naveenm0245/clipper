import { m } from "@/lib/media";

export default function SeoHeader() {
  return (
    <header className="k-legal-nav k-seo-nav">
      <a href="/" className="k-logo">
        <img src={m("/logo.webp")} alt="" width="30" height="30" />
        ReelGen
      </a>
      <nav className="k-seo-links" aria-label="Main">
        <a href="/#skills">
          Skills
        </a>
        <a href="/#pricing">
          Pricing
        </a>
        <a href="/#faq">
          FAQ
        </a>
      </nav>
      <a className="k-btn dark sm" href="/download/" data-dl-link="">
        Download
      </a>
    </header>
  );
}
