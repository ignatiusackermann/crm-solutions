"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { breadcrumbSchema, JsonLd } from "@/lib/json-ld";
import { shareName } from "@/lib/page-bands";

// "Home › Packages › Debt Counsellors" under the header, plus the same trail as
// structured data for Google and AI assistants. Rendered by StandardHeader and
// by the case-study pages. The page's own place in the trail comes from its address.
const SITE = "https://www.crmsolutions.app";

const NAMES: Record<string, string> = {
  "/book-discovery-call": "Book a Discovery Call",
  "/contact": "Contact",
  "/payment-options": "Payment Options",
  "/delivery-commitment": "Delivery Commitment",
  "/terms-and-conditions": "Terms & Conditions",
  "/privacy-policy": "Privacy Policy",
  "/cookie-policy": "Cookie Policy",
  "/testimonials/write": "Write a Testimonial",
};

// Pages whose parent is not in their address.
const PARENTS: Record<string, string> = {
  "/for-debt-counsellors": "/packages",
  "/for-aesthetic-clinics": "/packages",
  "/for-repair-shops": "/packages",
  "/for-growing-businesses": "/packages",
  "/for-accounting-practices": "/industries/accounting",
  "/value-of-a-returning-guest": "/industries/holiday-hospitality",
};

const nameOf = (path: string) => NAMES[path] || shareName(path);
const parentOf = (path: string) => PARENTS[path] ?? path.slice(0, path.lastIndexOf("/"));

function trail(path: string) {
  const steps: { name: string; path: string }[] = [];
  for (let p = path; p && p !== "/"; p = parentOf(p)) {
    const name = nameOf(p);
    if (name) steps.unshift({ name, path: p });
  }
  return [{ name: "Home", path: "/" }, ...steps];
}

export function Breadcrumbs() {
  const path = usePathname().replace(/\/$/, "");
  if (!path || !nameOf(path)) return null;
  const steps = trail(path);
  return (
    <>
      <JsonLd data={breadcrumbSchema(steps.map((s) => ({ name: s.name, url: SITE + s.path })))} />
      <nav className="breadcrumbs section-shell" aria-label="Breadcrumb">
        <ol>
          {steps.map((s, i) => (
            <li key={s.path}>
              {i === steps.length - 1 ? <span aria-current="page">{s.name}</span> : <Link href={s.path}>{s.name}</Link>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
