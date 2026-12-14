// Root layout for the nine style pages (/aurora/, /billboard/ …). Their CSS is scoped
// with Astro's data-astro-cid attribute, which also sits on <html> and <body>.
import type { Metadata } from "next";
import { baseMetadata, FONTSHARE } from "@/lib/site-meta";
import "@/styles/base.css";
import "@/styles/skill.css";

export const metadata: Metadata = baseMetadata;
export { viewport } from "@/lib/site-meta";

export default function SkillLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-astro-cid-h55xz666="">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link href={FONTSHARE} rel="stylesheet" />
      </head>
      <body className="k" data-astro-cid-h55xz666="">
        {children}
      </body>
    </html>
  );
}
