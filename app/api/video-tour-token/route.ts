import { GoogleGenAI } from "@google/genai";
import { getAppEnv } from "@/lib/runtime-env";
import { PEARL } from "@/lib/video/cpe-tour";

export const runtime = "nodejs";

/**
 * One-use Live token for recording a narrated video tour (/video/cpe) on LOCALHOST.
 * Never available in production: a public token endpoint would let anyone spend the key.
 */
export async function POST() {
  if (process.env.NODE_ENV === "production") return new Response("Not found", { status: 404 });
  const key = getAppEnv().GEMINI_API_KEY;
  if (!key) return Response.json({ code: "VOICE_NOT_CONFIGURED" }, { status: 503 });
  try {
    const ai = new GoogleGenAI({ apiKey: key, httpOptions: { apiVersion: "v1alpha" } });
    const token = await ai.authTokens.create({
      config: {
        uses: 1,
        expireTime: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
        newSessionExpireTime: new Date(Date.now() + 60 * 1000).toISOString(),
        liveConnectConstraints: { model: PEARL.model },
        // [] locks only the model, so the page's own system instruction is kept.
        lockAdditionalFields: [],
        httpOptions: { apiVersion: "v1alpha" },
      },
    });
    return Response.json({ token: token.name, model: PEARL.model }, { headers: { "cache-control": "no-store" } });
  } catch (e) {
    console.error("video tour token", e);
    return Response.json({ code: "VOICE_TOKEN_FAILED" }, { status: 502 });
  }
}
