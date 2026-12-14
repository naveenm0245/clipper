// Base URL of the Hono API worker (pricing, session, checkout, auth).
export const API = (process.env.NEXT_PUBLIC_API_URL ?? "/api").replace(/\/$/, "");

// Public site URL, used for canonical/OG tags.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
