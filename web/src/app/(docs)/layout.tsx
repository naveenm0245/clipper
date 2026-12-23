// Root layout for /docs/*. The inline script picks Mac or Windows before first paint
// (html[data-os]) so the wrong install commands never flash.
import type { Metadata } from "next";
import { baseMetadata, FONTSHARE } from "@/lib/site-meta";
import "@/styles/base.css";
import "@/styles/docs.css";

export const metadata: Metadata = baseMetadata;
export { viewport } from "@/lib/site-meta";

const pickOs = `(function(){var os=/Windows/i.test(navigator.userAgent)?"win":"mac";try{var s=localStorage.getItem("reelgen-docs-os");if(s==="mac"||s==="win")os=s}catch(e){}document.documentElement.dataset.os=os})();`;

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: pickOs }} />
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link href={FONTSHARE} rel="stylesheet" />
      </head>
      <body className="k">{children}</body>
    </html>
  );
}
