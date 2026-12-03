import { GUIDES } from "../industries/guides";
import { insights } from "../insights/insights";
import { packages } from "../packages/packages";
import { portfolio } from "../work/portfolio";

// A plain summary for AI assistants, built from the same lists as the pages.
const SITE = "https://www.crmsolutions.app";
export const dynamic = "force-static";

export function GET() {
  const text = [
    "# CRM Solutions",
    "",
    "> Websites with a built-in CRM, booking, voice assistants and reviews, built in Durban, South Africa, by Ignatius Ackermann. Phone and WhatsApp: +27 76 180 9799.",
    "",
    "## Main pages",
    `- [Book a Discovery Call](${SITE}/book-discovery-call)`,
    `- [Revenue Platform](${SITE}/revenue-platform)`,
    `- [About Ignatius Ackermann](${SITE}/ignatius-ackermann)`,
    `- [For accounting practices](${SITE}/for-accounting-practices)`,
    "",
    "## Packages",
    ...packages.map((p) => `- [${p.name}](${new URL(p.href, SITE)}): ${p.audience}. ${p.statement}`),
    "",
    "## Client work",
    ...portfolio.map((p) => `- [${p.name}](${SITE}/work/${p.slug}): ${p.category}. ${p.statement}`),
    "",
    "## Industry guides",
    ...GUIDES.map((g) => `- [${g.name}](${SITE}/industries/${g.slug}): ${g.line}`),
    "",
    "## Insights",
    ...insights.map((i) => `- [${i.question}](${SITE}/insights/${i.slug})`),
    "",
  ].join("\n");
  return new Response(text, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
