// Cuts a one-take tour recording into WhatsApp Status parts, one per chapter.
// Uses <format>-lines.json written by record-tour.mjs: a part starts just before
// the first line of its chapter (when that part's card is already on screen).
//
//   node scripts/video/cut-tour-parts.mjs 03-cpe-tour [portrait]
//
// Output: video-assets/<name>/parts/part1.mp4 ... (all from the same take and voice).

import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";

const [, , name, format = "portrait"] = process.argv;
if (!name) throw new Error("Usage: cut-tour-parts.mjs <name> [portrait|landscape]");
const dir = path.resolve("video-assets", name);
const { total, lines } = JSON.parse(readFileSync(path.join(dir, `${format}-lines.json`), "utf8"));
const LEAD = 0.5; // seconds of the card before her first word

const CARD_EARLY = 2.6; // as on the tour page: the next card starts sliding in this long before its first word
const openers = lines.filter((l) => l.chapter);
const starts = openers.map((l, i) => (i === 0 ? 0 : Math.max(0, l.video - LEAD)));
// A part ends before the next card starts moving, so no part shows the next one sliding in.
const ends = openers.map((_, i) => (openers[i + 1] ? openers[i + 1].video - CARD_EARLY - 0.1 : total));
mkdirSync(path.join(dir, "parts"), { recursive: true });
starts.forEach((from, i) => {
  const to = ends[i];
  const out = path.join(dir, "parts", `part${i + 1}.mp4`);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-ss", from.toFixed(3), "-to", to.toFixed(3), "-i", path.join(dir, `${format}.mp4`),
    "-c:v", "libx264", "-crf", "18", "-preset", "slow", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k",
    "-af", "afade=t=in:d=0.05", "-movflags", "+faststart", out]);
  const len = to - from;
  console.log(`  ✓ part${i + 1}.mp4  ${from.toFixed(1)}–${to.toFixed(1)} s  (${len.toFixed(1)} s)${len > 60 ? "  ! over 60 s" : ""}`);
});
