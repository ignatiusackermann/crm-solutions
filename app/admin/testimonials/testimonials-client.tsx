"use client";

import { useEffect, useState } from "react";
import { TestimonialCard } from "@/components/growth/testimonial-card";
import type { Testimonial } from "@/lib/testimonial-form";

type Item = Testimonial & { email: string; status: string; createdAt: string };
const FILTERS = ["pending", "approved", "rejected"] as const;

async function fetchItems() {
  const r = await fetch("/api/admin/testimonials", { cache: "no-store" });
  const d = (await r.json()) as { items?: Item[]; error?: string };
  if (!r.ok) throw new Error(d.error || "Could not load testimonials.");
  return d.items || [];
}

export default function TestimonialsClient() {
  const [items, setItems] = useState<Item[]>([]);
  const [filter, setFilter] = useState<string>("pending");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchItems().then(setItems).catch((e: Error) => setError(e.message));
  }, []);

  async function decide(id: string, status: string) {
    setError("");
    try {
      const r = await fetch("/api/admin/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (!r.ok) throw new Error("Could not save that.");
      setItems(await fetchItems());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not save that.");
    }
  }

  const shown = items.filter((i) => i.status === filter);
  return (
    <>
      <section className="admin-intro">
        <div>
          <p className="eyebrow">Testimonials</p>
          <h1>Check before it goes live<span>.</span></h1>
        </div>
        <p>Approve only people you know you worked with.</p>
      </section>
      <div className="admin-filter-row">
        {FILTERS.map((f) => (
          <button key={f} type="button" className={f === filter ? "active" : ""} onClick={() => setFilter(f)}>
            {f} <span>{items.filter((i) => i.status === f).length}</span>
          </button>
        ))}
      </div>
      {error ? <p className="admin-error">{error}</p> : null}
      {shown.length ? null : <p className="admin-empty">Nothing here.</p>}
      <div className="tm-grid">
        {shown.map((i) => (
          <div key={i.id}>
            <TestimonialCard item={i} />
            <p><a href={`mailto:${i.email}`}>{i.email}</a></p>
            <div className="tm-actions">
              {i.status !== "approved" ? <button className="tm-cta" type="button" onClick={() => decide(i.id, "approved")}>Approve</button> : null}
              {i.status !== "rejected" ? <button className="tm-link" type="button" onClick={() => decide(i.id, "rejected")}>Reject</button> : null}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
