// Packages people can buy from CRM Solutions. Kept apart from the client
// portfolio (app/work/portfolio.ts): a package is never listed as client work.
export type Package = {
  slug: string;
  name: string;
  audience: string;
  statement: string;
  includes: string[];
  screenshot: string;
  href: string;
  linkLabel: string;
  industry?: string; // industry guide slug, for the "Package for this industry" box
  general?: boolean;
};

export const packages: Package[] = [
  {
    slug: "debtreliefbiz",
    name: "DebtReliefBiz",
    audience: "Debt counsellors · South Africa",
    statement: "A debt counselling website that answers worried callers at 2 a.m., under your own name.",
    includes: ["Voice assistant, day and night", "Client portal", "CRM that connects to your dialler"],
    screenshot: "/portfolio/debtreliefbiz-desktop.jpg",
    href: "/for-debt-counsellors",
    linkLabel: "See the debt counsellor package",
    industry: "debt-counselling",
  },
  {
    slug: "aestheticbiz",
    name: "AestheticBiz",
    audience: "Aesthetic clinics and medical spas",
    statement: "A clinic website that takes bookings, sells skincare and rewards loyal clients.",
    includes: ["Online booking", "Skincare shop", "Voice guide"],
    screenshot: "/portfolio/aestheticbiz-desktop.jpg",
    href: "/for-aesthetic-clinics",
    linkLabel: "See the aesthetic clinic package",
    industry: "medical-health",
  },
  {
    slug: "auto-repair-shop",
    name: "Auto Repair Shop",
    audience: "Car repair shops · South Africa",
    statement: "A repair shop website that answers the driver while you are under a car.",
    includes: ["Online booking", "Quote requests with photos", "Reviews and built-in CRM"],
    screenshot: "/portfolio/package-repair-shop.jpg",
    href: "/for-repair-shops",
    linkLabel: "See the repair shop package",
  },
  {
    slug: "bizaccelerator",
    name: "BizAccelerator",
    audience: "Any established business · South Africa",
    statement: "Your business in another industry? Start here. A website, CRM and follow-up built around how you work.",
    includes: ["Website and CRM in one", "Enquiries and follow-up", "Reports twice a week"],
    screenshot: "/portfolio/package-bizaccelerator.jpg",
    href: "/for-growing-businesses",
    linkLabel: "See the general package",
    general: true,
  },
];

export function packagesForIndustry(slug: string) {
  return packages.filter((p) => p.industry === slug);
}
