// Builds the /pricing payload the site reads (deal bar, pricing section, offer dialog).
// Two small D1 queries, cached in isolate memory so a page view (which asks up to three
// times) costs at most one round of reads.

type Tier = { usd: number; inr: number; spots: number | null; sold: number; left: number | null; current: boolean; soldOut: boolean; batch: null };

export type Pricing = {
  sold: number;
  launch: boolean;
  endsAt: string;
  current: { usd: number; inr: number; usdLabel: string; inrLabel: string };
  region: { country: string; name: string; discounted: boolean } | null;
  full: { usd: number; inr: number; usdLabel: string; inrLabel: string };
  plans: { monthly: { usd: number; per: "month"; available: boolean }; yearly: { usd: number; per: "year"; available: boolean } };
  tiers: Tier[];
};

type Base = Omit<Pricing, "region">;

const TTL_MS = 30_000;
let cache: { at: number; value: Base } | null = null;

const label = (usd: number) => `$${usd.toLocaleString("en-US")}`;

async function load(db: D1Database): Promise<Base> {
  const [tiersRes, settingsRes] = await db.batch([
    db.prepare(
      `SELECT t.position, t.usd, t.inr, t.spots,
              (SELECT COUNT(*) FROM orders o WHERE o.status = 'paid' AND o.plan = 'lifetime' AND o.tier_position = t.position) AS sold
         FROM price_tiers t ORDER BY t.position`,
    ),
    db.prepare(`SELECT key, value FROM settings`),
  ]);
  const rows = (tiersRes?.results ?? []) as { position: number; usd: number; inr: number; spots: number | null; sold: number }[];
  const settings = Object.fromEntries(((settingsRes?.results ?? []) as { key: string; value: string }[]).map((r) => [r.key, r.value]));

  const endsAt = settings.launch_ends_at ?? new Date(Date.now() + 864e5).toISOString();
  const launch = settings.launch === "true" && Date.parse(endsAt) > Date.now();
  const fullUsd = Number(settings.full_usd ?? 99);
  const fullInr = Number(settings.full_inr ?? 0);

  let currentFound = false;
  const tiers: Tier[] = rows.map((r) => {
    const soldOut = r.spots !== null && r.sold >= r.spots;
    // Outside a launch, only the last (full price) tier is on sale.
    const eligible = launch ? !soldOut : r === rows[rows.length - 1];
    const current = !currentFound && eligible;
    if (current) currentFound = true;
    return { usd: r.usd, inr: r.inr, spots: r.spots, sold: r.sold, left: r.spots === null ? null : Math.max(0, r.spots - r.sold), current, soldOut, batch: null };
  });
  const cur = tiers.find((t) => t.current) ?? { usd: fullUsd, inr: fullInr };

  return {
    sold: tiers.reduce((s, t) => s + t.sold, 0),
    launch,
    endsAt,
    current: { usd: cur.usd, inr: cur.inr, usdLabel: label(cur.usd), inrLabel: label(cur.usd) },
    full: { usd: fullUsd, inr: fullInr, usdLabel: label(fullUsd), inrLabel: label(fullUsd) },
    plans: {
      monthly: { usd: Number(settings.monthly_usd ?? 29), per: "month", available: settings.monthly_available !== "false" },
      yearly: { usd: Number(settings.yearly_usd ?? 99), per: "year", available: settings.yearly_available !== "false" },
    },
    tiers,
  };
}

const regionNames = new Intl.DisplayNames(["en"], { type: "region" });

export async function getPricing(db: D1Database, country: string | undefined, discountCountries: string): Promise<Pricing> {
  if (!cache || Date.now() - cache.at > TTL_MS) cache = { at: Date.now(), value: await load(db) };
  const code = (country ?? "").toUpperCase();
  const discounted = !!code && discountCountries.split(",").map((c) => c.trim()).includes(code);
  let name = code;
  try {
    name = code ? (regionNames.of(code) ?? code) : "";
  } catch {}
  return { ...cache.value, region: code ? { country: code, name, discounted } : null };
}

export function clearPricingCache() {
  cache = null;
}
