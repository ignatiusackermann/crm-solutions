import type { Metadata } from "next";
import { StarFilm } from "./star-film";
import "../film.css";

/**
 * Video 10: Niki shows Star Aesthetic Centre and what a CRM Solutions website does for your business,
 * in ONE take. Recorded on localhost with scripts/video/record-tour.mjs, then cut into four Status parts.
 * Not linked, not in the sitemap, noindex. The narration needs the localhost-only token route.
 */
export const metadata: Metadata = {
  title: "Niki's tour of Star Aesthetic Centre | CRM Solutions",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <StarFilm />;
}
