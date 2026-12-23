import type { Metadata } from "next";
import { baseMetadata } from "@/lib/site-meta";
import jsonLd from "@/lib/jsonld.json";
import "@/styles/home.css";
import "@/styles/base.css";

const title = "ReelGen: the Claude MCP that turns raw clips into finished shorts";
const description =
  "Add ReelGen to Claude or ChatGPT once. Give it your raw, unedited short clip and get a finished Reel, Short or TikTok with motion graphics, sound effects and premium typography. Mac and Windows.";
const ogTitle = "Claude sucks at editing video. So we gave it superpowers.";
const ogDescription =
  "Give Claude your raw short clip. ReelGen makes it a finished short with motion graphics, sound effects and premium typography.";

export const metadata: Metadata = {
  ...baseMetadata,
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: ogTitle,
    description: ogDescription,
    type: "website",
    url: "/",
    siteName: "ReelGen",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Claude sucks at editing video. So we gave it superpowers: ReelGen, the MCP that turns raw clips into finished shorts." }],
  },
  twitter: { card: "summary_large_image", title: ogTitle, description: ogDescription, images: ["/og.jpg"] },
};

export { viewport } from "@/lib/site-meta";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@1&display=swap"
          rel="stylesheet"
        />
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link href="https://api.fontshare.com/v2/css?f[]=switzer@400,500,600&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="k">{children}</body>
    </html>
  );
}
