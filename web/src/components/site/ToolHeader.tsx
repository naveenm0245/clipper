import { m } from "@/lib/media";

export default function ToolHeader() {
  return (
    <header className="k-legal-nav">
      <a href="/" className="k-logo">
        <img src={m("/logo.webp")} alt="" width="30" height="30" />
        ReelGen
      </a>
      <a className="k-btn dark sm" href="/download/">
        Download
      </a>
    </header>
  );
}
