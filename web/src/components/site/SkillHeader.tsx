import { m } from "@/lib/media";

export default function SkillHeader() {
  return (
    <header className="k-legal-nav k-seo-nav" data-astro-cid-h55xz666="">
      <a href="/" className="k-logo" data-astro-cid-h55xz666="">
        <img src={m("/logo.webp")} alt="" width="30" height="30" data-astro-cid-h55xz666="" />
        ReelGen
      </a>
      <nav className="k-seo-links" aria-label="Main" data-astro-cid-h55xz666="">
        <a href="/#skills" data-astro-cid-h55xz666="">
          All skills
        </a>
        <a href="/#pricing" data-astro-cid-h55xz666="">
          Pricing
        </a>
        <a href="/#mcp" data-astro-cid-h55xz666="">
          Setup
        </a>
      </nav>
      <a className="k-btn dark sm" href="/#pricing" data-astro-cid-h55xz666="">
        Get ReelGen
      </a>
    </header>
  );
}
