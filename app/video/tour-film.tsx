"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import type { LiveServerMessage, Session } from "@google/genai";
import type { TourAgent, TourChapter, TourLine } from "@/lib/video/tour-types";

/**
 * One-take narrated tour of a client site (video 03 CPE / Pearl, video 04 Lava-SA / Janet).
 *
 * The page opens ONE Gemini Live session as it loads, with the agent's own model and voice,
 * and buffers line 1. The recorder (scripts/video/record-tour.mjs, `?rec=1`) fires `sandy:tour`;
 * every line then plays in order on that same session, so the voice cannot change. The page
 * eases to each line's scene and glides down its screenshot while she speaks. Her PCM is kept
 * in window.__sandyTour for the recorder (headless capture has no sound).
 * In a normal browser, press Play to watch it.
 */

const RATE = 24000;
const LEAD_IN = 1.2; // seconds on the opening card before her first word
const CHAPTER_PAUSE = 2.8; // silence before a new part, so the cut lands on its card
const CARD_EARLY = 2.6; // the page moves to a part's card this long before she speaks (cut-tour-parts.mjs uses the same)
const CLOSING_HOLD = 4;
const LINE_GAP = 0.3;
const SCROLL_MS = 1400;
const LINE_TIMEOUT_MS = 15000;
const SEC_PER_WORD = 0.4; // pan duration estimate

type Tap = {
  ready: boolean;
  rate: number;
  chunks: { at: number; b64: string }[];
  lines: { section: string; chapter?: number; startedAt: number; said: string }[];
  sync: { ctx: number; wall: number }[];
  running: boolean;
  done: boolean;
  error?: string;
};
declare global {
  interface Window { __sandyTour?: Tap }
}

function fromB64(b64: string) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const int16 = new Int16Array(bytes.buffer, 0, bytes.length >> 1);
  const out = new Float32Array(int16.length);
  for (let i = 0; i < int16.length; i++) out[i] = int16[i] / (int16[i] < 0 ? 0x8000 : 0x7fff);
  return out;
}

const noop = () => () => {};
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function easeTo(id: string) {
  const el = document.getElementById(`tour-${id}`);
  if (!el) return;
  const to = Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, scrollY + el.getBoundingClientRect().top));
  const from = scrollY;
  if (Math.abs(to - from) < 2) return;
  const t0 = performance.now();
  let landed = false;
  const step = (now: number) => {
    const t = Math.min(1, (now - t0) / SCROLL_MS);
    scrollTo(0, from + (to - from) * ease(t));
    if (t < 1) requestAnimationFrame(step);
    else landed = true;
  };
  requestAnimationFrame(step);
  setTimeout(() => { if (!landed) scrollTo(0, to); }, SCROLL_MS + 150);
}

/** Glides a scene's screenshot to `pan` (0 top, 1 bottom) over `sec` seconds. */
function panTo(id: string, pan: number, sec: number) {
  const scene = document.getElementById(`tour-${id}`);
  const frame = scene?.querySelector<HTMLElement>(".vf-screen");
  const img = frame?.querySelector<HTMLElement>("img");
  if (!frame || !img) return;
  const max = Math.max(0, img.offsetHeight - frame.clientHeight);
  img.style.transitionDuration = `${sec}s`;
  img.style.transform = `translateY(${-Math.round(max * pan)}px)`;
}

/** Wraps the scenes and runs the one-take narration over them. */
export function TourFilm({ agent, script, instruction, children }: { agent: TourAgent; script: TourLine[]; instruction: string; children: ReactNode }) {
  const [caption, setCaption] = useState("");
  const [state, setState] = useState<"loading" | "ready" | "playing" | "done" | "error">("loading");
  const captionRef = useRef(setCaption);
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  // ?rec=1 (the recorder): no Play button in the picture.
  const recording = useSyncExternalStore(noop, () => new URLSearchParams(location.search).has("rec"), () => false);

  useEffect(() => {
    const tap: Tap = { ready: false, rate: RATE, chunks: [], lines: [], sync: [], running: false, done: false };
    window.__sandyTour = tap;

    let session: Session | null = null;
    let connecting: Promise<void> | null = null;
    let ctx: AudioContext | null = null;
    let audible = false;
    let started = false;
    let t0 = 0;
    let playHead = 0;
    let step = -1;
    let lineStarted = false;
    let lineDone = false;
    let retried = false;
    let stopped = false;
    let pre: string[] = [];
    const said: string[] = [];
    const lineOf: number[] = [];
    const timers: number[] = [];
    const later = (fn: () => void, sec: number) => timers.push(window.setTimeout(fn, Math.max(0, sec) * 1000));
    const now = () => (audible && ctx ? ctx.currentTime : (performance.now() - t0) / 1000);
    const mark = () => tap.sync.push({ ctx: now(), wall: Date.now() / 1000 });

    const finish = (error?: string) => {
      if (stopped) return;
      stopped = true;
      if (error) { tap.error = error; console.error(`${agent.name} tour:`, error); }
      captionRef.current("");
      tap.running = false;
      tap.ready = true;
      tap.done = true;
      try { session?.close(); } catch {}
      setState(error ? "error" : "done");
    };

    let watchdog = 0;
    const say = () => {
      try { session?.sendRealtimeInput({ text: `Say this now, exactly as written: "${script[step].words}"` }); } catch {}
    };
    const arm = () => {
      window.clearTimeout(watchdog);
      watchdog = window.setTimeout(() => {
        if (lineStarted || pre.length || stopped) return;
        if (!retried) { retried = true; say(); arm(); }
        else if (started) nextLine();
      }, LINE_TIMEOUT_MS);
    };
    const nextLine = () => {
      if (stopped) return;
      step += 1;
      if (step >= script.length) {
        later(() => { captionRef.current(""); }, playHead - now() + 0.6);
        later(() => finish(), playHead - now() + CLOSING_HOLD);
        return;
      }
      lineStarted = false;
      lineDone = false;
      retried = false;
      say();
      arm();
    };
    const queueNext = () => later(nextLine, playHead - now() - 0.6);

    const schedule = (b64: string) => {
      const pcm = fromB64(b64);
      const dur = pcm.length / RATE;
      let at = Math.max(now() + 0.05, playHead);
      if (!lineStarted) {
        lineStarted = true;
        const line = script[step];
        const opensPart = Boolean(line.chapter) && step > 0;
        at = step === 0 ? now() + LEAD_IN : Math.max(now() + 0.05, playHead + (opensPart ? CHAPTER_PAUSE : LINE_GAP));
        lineOf[step] = tap.lines.push({ section: line.section, chapter: line.chapter, startedAt: at, said: said[step] ?? "" }) - 1;
        // A new part's card arrives before she speaks; inside a part the page moves as she starts.
        later(() => { if (opensPart) captionRef.current(""); easeTo(line.section); }, at - now() - (opensPart ? CARD_EARLY : 0));
        later(() => {
          mark();
          captionRef.current(line.caption ?? line.words);
          if (line.pan !== undefined) panTo(line.section, line.pan, Math.max(2, line.words.split(" ").length * SEC_PER_WORD));
        }, at - now());
      }
      tap.chunks.push({ at, b64 });
      if (audible && ctx) {
        const buf = ctx.createBuffer(1, pcm.length, RATE);
        buf.copyToChannel(pcm, 0);
        const node = ctx.createBufferSource();
        node.buffer = buf;
        node.connect(ctx.destination);
        node.start(at);
      }
      playHead = at + dur;
    };

    const onAudio = (b64: string) => {
      if (stopped || step < 0 || step >= script.length) return;
      if (started) schedule(b64);
      else pre.push(b64);
    };

    const connect = () =>
      (connecting ??= (async () => {
        try {
          const tok = await fetch("/api/video-tour-token", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ agent: agent.id }) });
          const { token, model, code } = await tok.json().catch(() => ({}));
          if (!token) return finish(code ?? `token ${tok.status}`);
          const { GoogleGenAI, Modality } = await import("@google/genai");
          const ai = new GoogleGenAI({ apiKey: token, httpOptions: { apiVersion: "v1alpha" } });
          let ready: () => void = () => {};
          const setupDone = new Promise<void>((r) => (ready = r));
          const onMessage = (m: LiveServerMessage) => {
            if (m.setupComplete) ready();
            if (m.data) onAudio(m.data);
            const text = m.serverContent?.outputTranscription?.text;
            if (text && step >= 0 && step < script.length) {
              said[step] = (said[step] ?? "") + text;
              if (lineOf[step] !== undefined) tap.lines[lineOf[step]].said = said[step];
            }
            if (m.serverContent?.turnComplete && (lineStarted || pre.length)) {
              window.clearTimeout(watchdog);
              lineDone = true;
              if (started) queueNext();
              else { tap.ready = true; setState("ready"); }
            }
          };
          // The agent's own model and voice, exactly as on the client's site (no voice = the Live default).
          session = await ai.live.connect({
            model,
            config: {
              responseModalities: [Modality.AUDIO],
              systemInstruction: instruction,
              outputAudioTranscription: {},
              ...(agent.voice ? { speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: agent.voice } } } } : {}),
            },
            callbacks: {
              onmessage: onMessage,
              onerror: () => finish("connection error"),
              onclose: (e) => { if (!stopped && step < script.length) finish(`connection closed${e?.reason ? `: ${e.reason}` : ""}`); },
            },
          });
          await Promise.race([setupDone, new Promise((r) => setTimeout(r, 6000))]);
          nextLine();
        } catch (e) {
          finish(e instanceof Error ? e.message : "could not connect");
        }
      })());

    const start = async () => {
      if (tap.running || stopped) return;
      tap.running = true;
      setState("playing");
      try {
        scrollTo(0, 0);
        ctx = new AudioContext({ sampleRate: RATE });
        await Promise.race([ctx.resume(), new Promise((r) => setTimeout(r, 400))]);
        audible = ctx.state === "running";
        t0 = performance.now();
        for (let i = 0; audible && ctx.currentTime === 0 && i < 50; i++) await new Promise((r) => setTimeout(r, 20));
        mark();
        started = true;
        const buffered = pre;
        pre = [];
        buffered.forEach(schedule);
        if (lineDone) queueNext();
        void connect();
      } catch (e) {
        finish(e instanceof Error ? e.message : "could not start");
      }
    };

    void connect();
    const onTour = () => void start();
    window.addEventListener("sandy:tour", onTour);
    return () => {
      window.removeEventListener("sandy:tour", onTour);
      stopped = true;
      timers.forEach(clearTimeout);
      window.clearTimeout(watchdog);
      try { session?.close(); } catch {}
      ctx?.close().catch(() => {});
    };
  }, [agent, script, instruction]);

  return (
    <main className="vf">
      {children}
      {/* On <body>: the site's page-transition wrapper is transformed, which would pin fixed elements to the page end. */}
      {mounted && createPortal(
        <>
          <div className={`vf-caption${caption ? " is-on" : ""}`} aria-live="polite">
            <span className="vf-who"><span className="vf-bars" aria-hidden="true"><i /><i /><i /></span>{agent.name}</span>
            <p>{caption}</p>
          </div>
          {!recording && state !== "playing" && state !== "done" && (
            <button type="button" className="vf-play" disabled={state === "loading"} onClick={() => window.dispatchEvent(new Event("sandy:tour"))}>
              {state === "loading" ? `${agent.name} is getting ready…` : state === "error" ? `${agent.name} could not connect` : "Play"}
            </button>
          )}
        </>,
        document.body,
      )}
    </main>
  );
}

export function Card({ id, part, dark, children }: { id: string; part: number; dark?: boolean; children: ReactNode }) {
  return (
    <section id={`tour-${id}`} data-scene className={`vf-scene vf-card${dark ? " vf-card--dark" : ""}`}>
      <span className="vf-part vf-part--card">Part {part} of 4</span>
      <div className="vf-card__body">{children}</div>
    </section>
  );
}

/** A client-site screenshot that glides like a screen recording. `private` adds the "details blurred" note. */
export function Screen({ id, part, chapters, src, size, label, private: priv, note, wide }: {
  id: string; part: number; chapters: TourChapter[]; src: string; size: { w: number; h: number }; label: string; private?: boolean;
  /** A small badge in place of "details blurred", e.g. "Sample data". */
  note?: string;
  /** A desktop screenshot shown zoomed in from its left edge, so its text reads on a phone. */
  wide?: boolean;
}) {
  return (
    <section id={`tour-${id}`} data-scene className={`vf-scene vf-shot${wide ? " vf-shot--wide" : ""}`}>
      <div className="vf-top">
        <span className="vf-part">{part}/4</span>
        <span className="vf-chapter">{chapters[part - 1].title}</span>
        <span className="vf-label">{label}</span>
      </div>
      {(priv || note) && <span className="vf-private">{note ?? "Customer details blurred"}</span>}
      <div className="vf-screen">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={size.w} height={size.h} alt="" />
      </div>
    </section>
  );
}

export function Mic() {
  return (
    <div className="vf-mic" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="56" height="56" fill="currentColor"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v6a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-2.08A7 7 0 0 0 19 12h-2Z" /></svg>
    </div>
  );
}

export function CtaCard({ id }: { id: string }) {
  return (
    <Card id={id} part={4} dark>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="vf-logo" src="/brand/crm-solutions-logo-reversed.svg" alt="CRM Solutions" />
      <p className="vf-kicker">Websites with a built-in CRM</p>
      <p className="vf-cta">crmsolutions.app/call</p>
      <p className="vf-lede">Book a Discovery Call, or WhatsApp Ignatius on <strong>076 180 9799</strong></p>
    </Card>
  );
}
