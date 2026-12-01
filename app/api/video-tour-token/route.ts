import { GoogleGenAI } from "@google/genai";
import { getAppEnv } from "@/lib/runtime-env";
import { AGENT as PEARL } from "@/lib/video/cpe-tour";
import { AGENT as JANET } from "@/lib/video/lava-tour";
import { AGENT as SANDY } from "@/lib/video/yasuke-tour";
import { AGENT as SANDY_SCA } from "@/lib/video/scaza-tour";
import { AGENT as CHERYL } from "@/lib/video/cabana-tour";
import { AGENT as SANDY_DRB } from "@/lib/video/drb-tour";
import { AGENT as NIKI } from "@/lib/video/star-tour";

export const runtime = "nodejs";

const AGENTS = { cpe: PEARL, lava: JANET, yasuke: SANDY, cabana: CHERYL, scaza: SANDY_SCA, drb: SANDY_DRB, star: NIKI } as const;

/**
 * One-use Live token for recording a narrated video tour (/video/cpe, /video/lava) on LOCALHOST,
 * pinned to that agent's own model. Never available in production: a public token endpoint
 * would let anyone spend the key.
 */
export async function POST(request: Request) {
  if (process.env.NODE_ENV === "production") return new Response("Not found", { status: 404 });
  const key = getAppEnv().GEMINI_API_KEY;
  if (!key) return Response.json({ code: "VOICE_NOT_CONFIGURED" }, { status: 503 });
  const { agent: id } = (await request.json().catch(() => ({}))) as { agent?: string };
  const agent = AGENTS[(id ?? "cpe") as keyof typeof AGENTS];
  if (!agent) return Response.json({ code: "UNKNOWN_AGENT" }, { status: 400 });
  try {
    const ai = new GoogleGenAI({ apiKey: key, httpOptions: { apiVersion: "v1alpha" } });
    const token = await ai.authTokens.create({
      config: {
        uses: 1,
        expireTime: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
        newSessionExpireTime: new Date(Date.now() + 60 * 1000).toISOString(),
        liveConnectConstraints: { model: agent.model },
        // [] locks only the model, so the page's own instruction and voice are kept.
        lockAdditionalFields: [],
        httpOptions: { apiVersion: "v1alpha" },
      },
    });
    return Response.json({ token: token.name, model: agent.model }, { headers: { "cache-control": "no-store" } });
  } catch (e) {
    console.error("video tour token", e);
    return Response.json({ code: "VOICE_TOKEN_FAILED" }, { status: 502 });
  }
}
