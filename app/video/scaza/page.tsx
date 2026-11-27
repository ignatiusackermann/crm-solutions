import type { Metadata } from "next";
import { ScazaFilm } from "./scaza-film";
import "../film.css";

/**
 * Video 07: Sandy walks through South Coast Advisory in ONE take (a CRM Solutions ad aimed at accountants).
 * Recorded on localhost with scripts/video/record-tour.mjs, then cut into four Status parts.
 * Not linked, not in the sitemap, noindex. The narration needs the localhost-only token route.
 */
export const metadata: Metadata = {
  title: "Sandy's tour of South Coast Advisory | CRM Solutions",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ScazaFilm />;
}
