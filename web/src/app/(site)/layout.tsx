// Root layout for the SEO, legal, account and download pages.
import type { Metadata } from "next";
import { baseMetadata, FONTSHARE } from "@/lib/site-meta";
import "@/styles/base.css";

export const metadata: Metadata = baseMetadata;
export { viewport } from "@/lib/site-meta";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link href={FONTSHARE} rel="stylesheet" />
      </head>
      <body className="k">{children}</body>
    </html>
  );
}
