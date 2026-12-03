import { projects, type Testimonial } from "@/lib/testimonial-form";

export function TestimonialCard({ item }: { item: Testimonial }) {
  const project = projects.find((p) => p.slug === item.project)?.name;
  return (
    <article className="tm-card">
      <p className="tm-stars" role="img" aria-label={`${item.rating} out of 5 stars`}>
        {"★".repeat(item.rating)}<span>{"★".repeat(5 - item.rating)}</span>
      </p>
      <h3>“{item.headline}”</h3>
      {item.answers.map((a) => (
        <div key={a.question}><small>{a.question}</small><p>{a.answer}</p></div>
      ))}
      <footer>
        <strong>{item.name}</strong>
        <span>{[item.company, item.town].filter(Boolean).join(", ")}</span>
        {project ? <span>Project: {project}</span> : null}
      </footer>
    </article>
  );
}
