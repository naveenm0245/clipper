import type { Metadata, Viewport } from "next";
import { SITE_URL } from "@/lib/config";

// Shared by every root layout (home, site, skill, docs).
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: { url: "/favicon.png", type: "image/png" } },
};

export const viewport: Viewport = { themeColor: "#fafafa" };

export const FONTSHARE = "https://api.fontshare.com/v2/css?f[]=switzer@400,500,600&display=swap";
