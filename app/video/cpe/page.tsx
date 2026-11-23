import type { Metadata } from "next";
import { CpeFilm } from "./cpe-film";
import "../film.css";

/**
 * Video 03: Pearl walks through Coastal Preferred Escapes in ONE take (a CRM Solutions ad).
 * Recorded on localhost with scripts/video/record-tour.mjs, then cut into four Status parts.
 * Not linked, not in the sitemap, noindex. The narration needs the localhost-only token route.
 */
export const metadata: Metadata = {
  title: "Pearl's tour of Coastal Preferred Escapes | CRM Solutions",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <CpeFilm />;
}
