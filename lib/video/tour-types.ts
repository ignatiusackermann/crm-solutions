/** Shared shapes for the one-take narrated video tours (app/video/tour-film.tsx). */

/** A line she reads. `section` = the `tour-<id>` scene the page moves to as she starts it;
 * `pan` = how far down that screenshot to glide (0 top, 1 bottom); `caption` = on-screen text when it
 * should differ from what she says; `chapter` = this line opens a new WhatsApp Status part. */
export type TourLine = { section: string; words: string; caption?: string; pan?: number; chapter?: number };

export type TourChapter = { n: number; title: string };

/** The client site's own voice agent: same model and voice as on the live site. `id` picks the token. */
export type TourAgent = { id: "cpe" | "lava" | "yasuke" | "cabana" | "scaza" | "drb" | "star"; name: string; model: string; voice?: string };
