// Voices a lines file with the agent's REAL voice: the Gemini Live model and
// voice settings the agent uses on the client's site, asked to read each line
// word for word. (voiceover.mjs uses the separate text-to-speech model, which
// does not sound like the agent people hear on the site.)
//
//   node scripts/video/live-voice.mjs scripts/video/lines/02-sca-properties.mjs part1
//
// Reads GEMINI_API_KEY from the environment or .env.local (never printed).
// The lines file may export `live = { model, voice }`; no voice = the Live
// default, which is what an agent with no voice set speaks with.
// Output, same layout as voiceover.mjs so build-status-parts.mjs can use it:
//   video-assets/<name>/voice/<part>/<NN-id>.wav  and  <part>-said.txt (what she actually said)

import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { GoogleGenAI, Modality } from "@google/genai";

const [, , linesFile, part = "part1"] = process.argv;
if (!linesFile) throw new Error("Usage: live-voice.mjs <lines.mjs> <part>");
const script = await import(pathToFileURL(path.resolve(linesFile)).href);
const lines = script[part];
if (!lines) throw new Error(`No ${part} lines in ${linesFile}`);

function readKey() {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY.trim();
  if (existsSync(".env.local")) {
    const m = readFileSync(".env.local", "utf8").match(/^GEMINI_API_KEY=(.+)$/m);
    if (m) return m[1].trim().replace(/^['"]|['"]$/g, "");
  }
  throw new Error("GEMINI_API_KEY not found (set it in .env.local or the environment).");
}

const MODEL = process.env.LIVE_MODEL || script.live?.model;
const VOICE = process.env.LIVE_VOICE || script.live?.voice;
if (!MODEL) throw new Error("No Live model: export live = { model } in the lines file");
const RATE = 24000;
const INSTRUCTION = `You are ${script.live?.agent ?? "the narrator"}. You are recording the narration for a short video.
When the user sends a line, read it aloud EXACTLY as written, word for word: add nothing, leave nothing out, no greeting, no comment, no question.
${script.style}. Speak at a calm, natural pace.`;

const ai = new GoogleGenAI({ apiKey: readKey() });
let onMsg = () => {};
const session = await ai.live.connect({
  model: MODEL,
  config: {
    responseModalities: [Modality.AUDIO],
    systemInstruction: INSTRUCTION,
    outputAudioTranscription: {},
    ...(VOICE ? { speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE } } } } : {}),
  },
  callbacks: {
    onmessage: (m) => onMsg(m),
    onerror: (e) => console.log("  ! Live error", e?.message ?? e),
    onclose: (e) => { if (e?.reason) console.log("  ! Live closed:", e.reason); },
  },
});

function say(text) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let heard = "";
    const timer = setTimeout(() => reject(new Error("no reply within 60 s")), 60000);
    onMsg = (m) => {
      if (m.data) chunks.push(Buffer.from(m.data, "base64"));
      const t = m.serverContent?.outputTranscription?.text;
      if (t) heard += t;
      if (m.serverContent?.turnComplete) { clearTimeout(timer); resolve({ pcm: Buffer.concat(chunks), heard: heard.trim() }); }
    };
    session.sendClientContent({ turns: [{ role: "user", parts: [{ text }] }], turnComplete: true });
  });
}

function wav(pcm) {
  const h = Buffer.alloc(44);
  h.write("RIFF", 0); h.writeUInt32LE(36 + pcm.length, 4); h.write("WAVE", 8);
  h.write("fmt ", 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22);
  h.writeUInt32LE(RATE, 24); h.writeUInt32LE(RATE * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34);
  h.write("data", 36); h.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([h, pcm]);
}

const dir = path.resolve("video-assets", script.name, "voice", part);
rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });
console.log(`Live voice ${script.name} — ${part} — ${MODEL} — voice ${VOICE ?? "(Live default)"}`);
const report = [];
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
for (const [i, line] of lines.entries()) {
  let r = await say(line.text);
  // A line she paraphrased gets one more try.
  if (norm(r.heard) !== norm(line.text)) {
    const again = await say(line.text);
    if (norm(again.heard) === norm(line.text) || again.heard.length > 0 && r.heard.length === 0) r = again;
  }
  // A short breath after each line.
  const pause = Buffer.alloc(Math.round(RATE * 0.35) * 2);
  const file = path.join(dir, `${String(i + 1).padStart(2, "0")}-${line.id}.wav`);
  writeFileSync(file, wav(Buffer.concat([r.pcm, pause])));
  const exact = norm(r.heard) === norm(line.text);
  console.log(`  ${exact ? "✓" : "≈"} ${path.basename(file)} (${(r.pcm.length / 2 / RATE).toFixed(1)} s)${exact ? "" : `  said: "${r.heard}"`}`);
  report.push(`${path.basename(file)}\n  script: ${line.text}\n  said:   ${r.heard}\n`);
}
writeFileSync(path.resolve("video-assets", script.name, "voice", `${part}-said.txt`), report.join("\n"));
session.close();
