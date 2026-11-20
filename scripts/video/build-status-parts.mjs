// Builds portrait WhatsApp Status clips from a parts plan: screen recordings,
// designed cards and photos, Claire's voice line per scene and a big caption.
//
//   node scripts/video/build-status-parts.mjs scripts/video/parts/02-sca-properties.mjs          (all parts)
//   node scripts/video/build-status-parts.mjs scripts/video/parts/02-sca-properties.mjs part3    (one part)
//
// Inputs:  video-assets/<name>/portrait/<NN-shot>.mp4   (record-site.mjs)
//          video-assets/<name>/voice/<part>/<NN-id>.wav  (voiceover.mjs, one per scene, in order)
// Output:  video-assets/<name>/parts/<part>.mp4 and a contact sheet <part>-sheet.jpg
//
// Cards and captions are HTML pages rendered to PNG by headless Edge, so they
// use real fonts and CSS. Each scene lasts as long as its voice line.

import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync, readdirSync, existsSync, rmSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const [, , planFile, onlyPart] = process.argv;
if (!planFile) throw new Error("Usage: build-status-parts.mjs <plan.mjs> [part]");
const plan = await import(pathToFileURL(path.resolve(planFile)).href);
const W = 1080, H = 1920, FPS = 30;
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const root = path.resolve("video-assets", plan.name);
const work = path.join(root, "_build");
const outDir = path.join(root, "parts");
mkdirSync(work, { recursive: true });
mkdirSync(outDir, { recursive: true });

const ff = (args) => execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...args], { stdio: ["ignore", "inherit", "inherit"] });
const duration = (file) =>
  Number(spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file], { encoding: "utf8" }).stdout.trim());

// HTML → PNG at 1080×1920 (transparent where the page has no background).
function render(html, file) {
  const page = file.replace(/\.png$/, ".html");
  writeFileSync(page, `<!doctype html><meta charset="utf-8"><style>${plan.baseCss}</style>${html}`);
  rmSync(file, { force: true });
  spawnSync(EDGE, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
    `--window-size=${W},${H}`, "--default-background-color=00000000", "--virtual-time-budget=2500",
    `--screenshot=${file}`, pathToFileURL(page).href], { stdio: "ignore", timeout: 60000 });
  if (!existsSync(file)) throw new Error(`Edge did not render ${path.basename(page)}`);
  return file;
}

function buildScene(part, i, scene, voiceFile) {
  const tempo = scene.tempo ?? part.tempo ?? 1;
  const voiceLen = duration(voiceFile) / tempo;
  const D = +(voiceLen + (scene.pad ?? 0.15) + (scene.hold ?? 0)).toFixed(3);
  const base = path.join(work, `${part.id}-${String(i + 1).padStart(2, "0")}`);
  const overlay = render(plan.overlay(scene, part), `${base}-overlay.png`);
  const out = `${base}.mp4`;
  const frames = Math.round(D * FPS);
  const audio = ["-i", voiceFile];
  const aFilter = `[1:a]${tempo !== 1 ? `atempo=${tempo},` : ""}aformat=sample_rates=48000:channel_layouts=stereo,apad,atrim=0:${D}[a]`;
  let vIn, vFilter;
  if (scene.clip) {
    const clip = path.join(root, "portrait", `${scene.clip}.mp4`);
    const L = duration(clip) - (scene.from ?? 0);
    const slow = Math.min(Math.max(D / L, 1), scene.maxSlow ?? 1.35);
    vIn = ["-ss", String(scene.from ?? 0), "-i", clip];
    vFilter = `[0:v]setpts=${slow.toFixed(4)}*PTS,fps=${FPS},scale=${W}:${H},tpad=stop_mode=clone:stop_duration=${D},trim=0:${D},setpts=PTS-STARTPTS[bg]`;
  } else {
    const still = scene.card ? render(plan.card(scene.card, part), `${base}-card.png`) : path.resolve(scene.photo);
    vIn = ["-loop", "1", "-framerate", String(FPS), "-t", String(D), "-i", still];
    const z = scene.zoom ?? 0.06;
    // Slow push-in (Ken Burns); upscale first so the zoom does not judder.
    vFilter = `[0:v]scale=${W * 2}:${H * 2}:force_original_aspect_ratio=increase,crop=${W * 2}:${H * 2},` +
      `zoompan=z='1+${z}*on/${frames}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=${W}x${H}:fps=${FPS}` +
      `${scene.dim ? `,eq=brightness=-${scene.dim}` : ""}[bg]`;
  }
  const fadeIn = scene.captionAt ?? 0.25;
  ff([...vIn, ...audio, "-loop", "1", "-framerate", String(FPS), "-t", String(D), "-i", overlay,
    "-filter_complex", `${vFilter};[2:v]format=rgba,fade=t=in:st=${fadeIn}:d=0.35:alpha=1[ov];[bg][ov]overlay=0:0:format=auto,format=yuv420p[v];${aFilter}`,
    "-map", "[v]", "-map", "[a]", "-t", String(D), "-r", String(FPS),
    "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", out]);
  return { out, D };
}

for (const part of plan.parts) {
  if (onlyPart && part.id !== onlyPart) continue;
  const voiceDir = path.join(root, "voice", part.id);
  const voices = readdirSync(voiceDir).filter((f) => f.endsWith(".wav")).sort();
  if (voices.length !== part.scenes.length) throw new Error(`${part.id}: ${voices.length} voice lines for ${part.scenes.length} scenes`);
  console.log(`Building ${part.id}`);
  const segs = part.scenes.map((s, i) => {
    const r = buildScene(part, i, s, path.join(voiceDir, voices[i]));
    console.log(`  ✓ scene ${i + 1} (${r.D.toFixed(1)} s) ${s.caption ?? s.card?.kind ?? ""}`);
    return r;
  });
  const list = path.join(work, `${part.id}-list.txt`);
  writeFileSync(list, segs.map((s) => `file '${s.out.replace(/\\/g, "/")}'`).join("\n"));
  const out = path.join(outDir, `${part.id}.mp4`);
  // Level every part to the same loudness (phone speakers, ~-16 LUFS).
  ff(["-f", "concat", "-safe", "0", "-i", list, "-c:v", "copy", "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", out]);
  const total = duration(out);
  ff(["-i", out, "-vf", `fps=${(8 / total).toFixed(4)},scale=270:-1,tile=8x1`, "-frames:v", "1", path.join(outDir, `${part.id}-sheet.jpg`)]);
  console.log(`  = ${path.basename(out)} ${total.toFixed(1)} s${total > 60 ? "  ⚠ over 60 s" : ""}`);
}
