"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import type { LiveServerMessage, Session } from "@google/genai";
import { CHAPTERS, TOUR, TOUR_INSTRUCTION } from "@/lib/video/cpe-tour";
import screens from "@/public/video/cpe/screens.json";

/**
 * The scenes Pearl walks through, and the one-take narration (same tap as DebtReliefBiz's
 * SandyTour, so scripts/video/record-tour.mjs records it unchanged):
 *   - the page opens ONE Gemini Live session as it loads and buffers line 1;
 *   - the recorder fires `sandy:tour`; every line then plays in order on that same session,
 *     the page easing to each line's scene and gliding down its screenshot as she speaks;
 *   - her PCM is kept in window.__sandyTour for the recorder (headless capture has no sound).
 * Press "Play" to watch it in a normal browser.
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

export function CpeFilm() {
  const [caption, setCaption] = useState("");
  const [state, setState] = useState<"loading" | "ready" | "playing" | "done" | "error">("loading");
  const captionRef = useRef(setCaption);
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  // ?rec=1 (the recorder): no Play button in the picture.
  const recording = useSyncExternalStore(noop, () => new URLSearchParams(location.search).has("rec"), () => false);

  useEffect(() => {
    const script = TOUR;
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
      if (error) { tap.error = error; console.error("Pearl tour:", error); }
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
          const tok = await fetch("/api/video-tour-token", { method: "POST" });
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
          // Pearl's own model with no voice name: the Live default voice she speaks with on the site.
          session = await ai.live.connect({
            model,
            config: { responseModalities: [Modality.AUDIO], systemInstruction: TOUR_INSTRUCTION, outputAudioTranscription: {} },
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
  }, []);

  return (
    <main className="vf">
      <Card id="c1-open" part={1}>
        <p className="vf-kicker">A true-to-life story</p>
        <h1 className="vf-big">Nine o&apos;clock on a Sunday night.</h1>
        <p className="vf-lede">One family, one phone, and a website that does the selling while the office sleeps.</p>
        <p className="vf-site">coastalpreferredescapes.co.za</p>
      </Card>
      <Screen id="c1-home" part={1} shot="home" clock="Sun 21:04" />
      <Screen id="c1-packages" part={1} shot="packages" clock="Sun 21:07" />
      <Screen id="c1-calendar" part={1} shot="calendar" clock="Sun 21:11" />

      <Card id="c2-open" part={2}>
        <p className="vf-clock">Sun 21:20</p>
        <h2 className="vf-big">She applies. Nothing gets lost.</h2>
      </Card>
      <Screen id="c2-apply" part={2} shot="apply" clock="Sun 21:20" />
      <Screen id="c2-reference" part={2} shot="reference" clock="Sun 21:23" />
      <Card id="c2-close" part={2} dark>
        <p className="vf-clock">Sun 21:23 · office closed</p>
        <ul className="vf-ticks">
          <li>Application captured</li>
          <li><span>Payment reference issued<br /><strong>CPE-W60-M014</strong></span></li>
          <li>Next steps sent</li>
        </ul>
      </Card>

      <Card id="c3-open" part={3}>
        <p className="vf-clock">Mon 08:00</p>
        <h2 className="vf-big">Monday morning at the office.</h2>
        <p className="vf-lede">One screen. Every application, enquiry and conversation.</p>
      </Card>
      <Screen id="c3-office" part={3} shot="office" clock="Office screen" />
      <Screen id="c3-chats" part={3} shot="chats" clock="Pearl's conversations" />
      <Screen id="c3-member" part={3} shot="member" clock="Member area" />

      <Card id="c4-open" part={4}>
        <h2 className="vf-big">What would this do for your business?</h2>
      </Card>
      <Card id="c4-what" part={4} dark>
        <p className="vf-kicker">A website with a built-in CRM</p>
        <ul className="vf-ticks vf-ticks--big">
          <li>Wins the client, even at night</li>
          <li>Every enquiry gets a reference</li>
          <li>Bookings land in the diary</li>
          <li>The office sees it all on one screen</li>
          <li>Clients look after themselves in their portal</li>
        </ul>
      </Card>
      <Card id="c4-pearl" part={4}>
        <div className="vf-mic" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="56" height="56" fill="currentColor"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v6a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-2.08A7 7 0 0 0 19 12h-2Z" /></svg>
        </div>
        <h2 className="vf-big">A voice that answers, day or night.</h2>
        <p className="vf-lede">Pearl talks to every visitor out loud, takes the application, and hands the hard questions to the team.</p>
      </Card>
      <Card id="c4-cta" part={4} dark>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="vf-logo" src="/brand/crm-solutions-logo-reversed.svg" alt="CRM Solutions" />
        <p className="vf-kicker">Websites with a built-in CRM</p>
        <p className="vf-cta">crmsolutions.app/call</p>
        <p className="vf-lede">Book a Discovery Call, or WhatsApp Ignatius on <strong>076 180 9799</strong></p>
      </Card>

      {/* On <body>: the site's page-transition wrapper is transformed, which would pin fixed elements to the page end. */}
      {mounted && createPortal(
        <>
          <div className={`vf-caption${caption ? " is-on" : ""}`} aria-live="polite">
            <span className="vf-who"><span className="vf-bars" aria-hidden="true"><i /><i /><i /></span>Pearl</span>
            <p>{caption}</p>
          </div>
          {!recording && state !== "playing" && state !== "done" && (
            <button type="button" className="vf-play" disabled={state === "loading"} onClick={() => window.dispatchEvent(new Event("sandy:tour"))}>
              {state === "loading" ? "Pearl is getting ready…" : state === "error" ? "Pearl could not connect" : "Play"}
            </button>
          )}
        </>,
        document.body,
      )}
    </main>
  );
}

function Top({ part, label }: { part: number; label: string }) {
  return (
    <div className="vf-top">
      <span className="vf-part">{part}/4</span>
      <span className="vf-chapter">{CHAPTERS[part - 1].title}</span>
      <span className="vf-label">{label}</span>
    </div>
  );
}

function Card({ id, part, dark, children }: { id: string; part: number; dark?: boolean; children: ReactNode }) {
  return (
    <section id={`tour-${id}`} data-scene className={`vf-scene vf-card${dark ? " vf-card--dark" : ""}`}>
      <span className="vf-part vf-part--card">Part {part} of 4</span>
      <div className="vf-card__body">{children}</div>
    </section>
  );
}

function Screen({ id, part, shot, clock }: { id: string; part: number; shot: keyof typeof screens; clock: string }) {
  const s = screens[shot];
  return (
    <section id={`tour-${id}`} data-scene className="vf-scene vf-shot">
      <Top part={part} label={clock} />
      <div className="vf-screen">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/video/cpe/${shot}.jpg`} width={s.w} height={s.h} alt="" />
      </div>
    </section>
  );
}
