import type { Metadata } from "next";
import { DrbFilm } from "./drb-film";
import "../film.css";

/**
 * Video 08: Sandy shows what a CRM Solutions website does for a debt counselling practice (DebtReliefBiz),
 * in ONE take. Recorded on localhost with scripts/video/record-tour.mjs, then cut into four Status parts.
 * Not linked, not in the sitemap, noindex. The narration needs the localhost-only token route.
 */
export const metadata: Metadata = {
  title: "Sandy's tour of DebtReliefBiz | CRM Solutions",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <DrbFilm />;
}
