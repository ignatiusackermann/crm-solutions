import type { MetadataRoute } from "next";
import { allInsightSlugs } from "./insights/insights";

const SITE_URL = "https://www.crmsolutions.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/revenue-platform",
    "/revenue-leak-audit",
    "/value-of-returning-customer",
    "/value-of-a-returning-guest",
    "/for-accounting-practices",
    "/for-debt-counsellors",
    "/packages",
    "/for-aesthetic-clinics",
    "/for-repair-shops",
    "/for-growing-businesses",
    "/insights",
    "/ignatius-ackermann",
    "/book-discovery-call",
    "/contact",
    "/delivery-commitment",
    "/payment-options",
    "/work",
    "/work/lava-sa",
    "/work/star-aesthetic",
    "/work/storvac",
    "/work/shades-of-blue",
    "/work/coastal-preferred-escapes",
    "/work/cabana-mio",
    "/work/yasuke-safety",
    "/work/sca-za",
    "/work/sca-properties",
    "/work/saxophone-for-functions",
    "/work/pool-sparkle-specialists",
    "/industries",
    "/industries/accounting",
    "/industries/medical-health",
    "/industries/property-management",
    "/industries/holiday-hospitality",
    "/industries/specialised-ecommerce",
    "/industries/industrial-mining-supply",
    "/industries/entertainment-bookings",
    "/industries/debt-counselling",
    "/privacy-policy",
    "/cookie-policy",
    "/terms-and-conditions",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.startsWith("/work") ? 0.8 : 0.7,
  }));

  const insightRoutes: MetadataRoute.Sitemap = allInsightSlugs().map((slug) => ({
    url: `${SITE_URL}/insights/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  return [...staticRoutes, ...insightRoutes];
}
