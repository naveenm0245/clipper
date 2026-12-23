import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import type { NextConfig } from "next";

const API_ORIGIN = process.env.API_ORIGIN ?? "http://localhost:8790";

// PREVIEW_EXPORT=1 writes the whole site as plain files to web/out for the private preview worker
// (preview/), which answers /api and /media itself.
const PREVIEW = process.env.PREVIEW_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(PREVIEW ? { output: "export" as const } : {}),
  // The site is plain HTML + CSS + a few scripts; images are pre-sized webp/jpg served from R2.
  images: { unoptimized: true },
  // Lets the Docker test browser (and LAN devices) load dev assets and HMR.
  allowedDevOrigins: ["host.docker.internal", "192.168.0.3"],
  trailingSlash: true,
  // ...but never redirect /api/* (POSTs would break), so we skip the automatic redirect.
  skipTrailingSlashRedirect: true,
  // Local dev: the API worker (wrangler dev) answers /api/* and serves R2 media under /media/*,
  // so the site is single-origin (cookies stay first-party, and any device on the LAN works).
  // In production set NEXT_PUBLIC_API_URL / NEXT_PUBLIC_MEDIA_URL to the deployed API and an
  // R2 custom domain instead, so media never passes through a Worker.
  async rewrites() {
    if (PREVIEW) return [];
    return [
      { source: "/api/:path*", destination: `${API_ORIGIN}/:path*` },
      { source: "/media/:path*", destination: `${API_ORIGIN}/media/:path*` },
    ];
  },
};

export default nextConfig;

initOpenNextCloudflareForDev();
