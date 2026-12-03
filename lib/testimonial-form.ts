import { packages } from "@/app/packages/packages";
import { portfolio } from "@/app/work/portfolio";

// Shared by the form and the server. No secrets here.
export const projects = [
  ...portfolio.map((p) => ({ slug: p.slug, name: p.name })),
  ...packages.map((p) => ({ slug: p.slug, name: `${p.name} (package)` })),
];

export const testimonialQuestions = [
  { id: "before", label: "What was the problem before we worked together?" },
  { id: "after", label: "What is different now?" },
  { id: "working", label: "What was it like to work with Ignatius?" },
] as const;

export type Testimonial = {
  id: string;
  name: string;
  company: string;
  town: string;
  project: string;
  rating: number;
  headline: string;
  answers: { question: string; answer: string }[];
};
