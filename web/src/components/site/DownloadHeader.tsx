import { m } from "@/lib/media";

export default function DownloadHeader() {
  return (
    <header className="k-legal-nav">
      <a href="/" className="k-logo">
        <img src={m("/logo.webp")} alt="" width="30" height="30" />
        ReelGen
      </a>
      <a className="k-btn light sm" href="/account/">
        Account
      </a>
    </header>
  );
}
