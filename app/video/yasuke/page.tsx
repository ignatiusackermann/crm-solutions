import type { Metadata } from "next";
import { YasukeFilm } from "./yasuke-film";
import "../film.css";

/**
 * Video 05: Sandy walks through Yasuke Safety in ONE take (a CRM Solutions ad).
 * Recorded on localhost with scripts/video/record-tour.mjs, then cut into four Status parts.
 * Not linked, not in the sitemap, noindex. The narration needs the localhost-only token route.
 */
export const metadata: Metadata = {
  title: "Sandy's tour of Yasuke Safety | CRM Solutions",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <YasukeFilm />;
}
