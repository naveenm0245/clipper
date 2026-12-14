import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// The marketing pages are fully static (prerendered at build time and served from Workers
// static assets), so no incremental cache, queue or tag cache is needed.
export default defineCloudflareConfig({});
