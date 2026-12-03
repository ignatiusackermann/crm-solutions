import { GUIDES } from "@/app/industries/guides";
import { portfolio } from "@/app/work/portfolio";
import { insights } from "@/app/insights/insights";

// Which pages get the share band and the testimonial band, and what each page
// is called in the share heading. Forms, legal and private pages are left out.
const NAMED: Record<string, string> = {
  "/": "CRM Solutions",
  "/packages": "Packages",
  "/work": "Our Work",
  "/industries": "Industry Guides",
  "/insights": "Insights",
  "/revenue-platform": "Revenue Platform",
  "/revenue-leak-audit": "Revenue Leak Audit",
  "/ignatius-ackermann": "Ignatius Ackermann",
  "/testimonials": "Client Testimonials",
  "/for-accounting-practices": "Accounting Practices",
  "/for-debt-counsellors": "Debt Counsellors",
  "/for-aesthetic-clinics": "Aesthetic Clinics",
  "/for-repair-shops": "Car Repair Shops",
  "/for-growing-businesses": "BizAccelerator",
  "/value-of-returning-customer": "Returning Customer Calculator",
  "/value-of-a-returning-guest": "Returning Guest Calculator",
};

export function shareName(path: string): string {
  if (NAMED[path]) return NAMED[path];
  const [, area, slug] = path.split("/");
  if (area === "work") return portfolio.find((p) => p.slug === slug)?.name ?? "";
  if (area === "industries") return GUIDES.find((g) => g.slug === slug)?.name ?? "";
  if (area === "insights") return insights.find((i) => i.slug === slug)?.question ?? "";
  return "";
}

export function showsTestimonials(path: string): boolean {
  return (
    ["/", "/packages", "/revenue-platform", "/ignatius-ackermann"].includes(path) ||
    /^\/(work|industries)(\/|$)/.test(path) ||
    path.startsWith("/for-")
  );
}
