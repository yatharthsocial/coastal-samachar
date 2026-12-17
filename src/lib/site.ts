// Site-wide settings. Canonical URLs, the sitemap, robots.txt and the RSS feed
// all use `url`, so it must be the address the site is actually served on.
// When a custom domain is connected in Vercel, set NEXT_PUBLIC_SITE_URL to it.
export const site = {
  name: "Coastal Samachar",
  shortName: "NEWS",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://coastal-samachar.vercel.app").replace(/\/$/, ""),
  description:
    "Coastal Samachar is Mangaluru's education and culture news site — the best schools in Mangalore, Alva's English Medium High School and residential schooling, SSLC and II PUC results and toppers, Alva's Nudisiri-Virasat, and news from coastal Karnataka.",
  locale: "en_IN",
  email: "hello@coastalsamachar.com",
  // Search engine ownership codes, set in Vercel environment variables.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    bing: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION,
  },
  // Add real profile URLs here (e.g. x: "https://x.com/coastalsamachar").
  // They are shown in the footer and listed as sameAs in structured data.
  social: {} as Record<string, string>,
};

// Order matters: it's the order shown in menus. Education is the main focus.
export const categories = ["Education", "Coastal", "Culture", "Politics", "Events", "Sports"];

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const categoryFromSlug = (slug: string) =>
  categories.find((c) => slugify(c) === slug);

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
