"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { projects, testimonialQuestions } from "@/lib/testimonial-form";

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

const FIELDS = [
  { name: "name", label: "NAME *", type: "text", auto: "name", required: true },
  { name: "email", label: "EMAIL * (NOT SHOWN)", type: "email", auto: "email", required: true },
  { name: "company", label: "BUSINESS", type: "text", auto: "organization", required: false },
  { name: "town", label: "TOWN", type: "text", auto: "address-level2", required: false },
] as const;

export function TestimonialForm({ initialProject }: { initialProject: string }) {
  const [rating, setRating] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!rating) return setError("Please choose a star rating.");
    setError("");
    setBusy(true);
    try {
      const response = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(event.currentTarget)), rating }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(data.error);
      setDone(true);
    } catch (e) {
      setError((e instanceof Error && e.message) || "It could not be sent. Please try again.");
      (window as { turnstile?: { reset: () => void } }).turnstile?.reset();
    } finally {
      setBusy(false);
    }
  }

  if (done)
    return (
      <div className="tm-form" role="status">
        <h2>Thank you.</h2>
        <p>Ignatius will read it before it goes live.</p>
        <Link className="text-link" href="/work">See our work <span aria-hidden="true">→</span></Link>
      </div>
    );

  return (
    <form className="tm-form" onSubmit={submit}>
      <h2>Your testimonial</h2>
      <div className="tm-pick" role="group" aria-label="Star rating, required">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" className={n <= rating ? "is-on" : undefined} aria-label={`${n} out of 5`} aria-pressed={n === rating} onClick={() => setRating(n)}>★</button>
        ))}
      </div>
      <label>
        <span className="sr-only">Which project?</span>
        <select name="project" defaultValue={projects.some((p) => p.slug === initialProject) ? initialProject : ""}>
          <option value="">WHICH PROJECT?</option>
          {projects.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
        </select>
      </label>
      <label>
        <span className="sr-only">Headline</span>
        <input name="headline" placeholder="HEADLINE *" required maxLength={140} />
      </label>
      {testimonialQuestions.map((q) => (
        <label key={q.id}>
          <span className="tm-q">{q.label} *</span>
          <textarea name={q.id} rows={3} required maxLength={1500} />
        </label>
      ))}
      <div className="tm-two">
        {FIELDS.map((f) => (
          <label key={f.name}>
            <span className="sr-only">{f.label}</span>
            <input name={f.name} type={f.type} placeholder={f.label} autoComplete={f.auto} required={f.required} />
          </label>
        ))}
      </div>
      <label className="tm-consent">
        <input type="checkbox" name="consent" value="yes" required />
        <span>You may publish my words, name, business and town. See the <Link href="/privacy-policy">privacy notice</Link>. *</span>
      </label>
      <input className="review-hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {siteKey ? <div className="cf-turnstile" data-sitekey={siteKey} data-theme="light" /> : null}
      {error ? <p className="tm-error" role="alert">{error}</p> : null}
      <button className="tm-cta" disabled={busy}>{busy ? "Sending…" : "Send my testimonial"}</button>
    </form>
  );
}
