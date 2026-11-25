import type { Metadata } from "next";
import { CabanaFilm } from "./cabana-film";
import "../film.css";

/**
 * Video 06: Cheryl walks through Cabana Mio in ONE take (a CRM Solutions ad).
 * Recorded on localhost with scripts/video/record-tour.mjs, then cut into four Status parts.
 * Not linked, not in the sitemap, noindex. The narration needs the localhost-only token route.
 */
export const metadata: Metadata = {
  title: "Cheryl's tour of Cabana Mio | CRM Solutions",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <CabanaFilm />;
}
