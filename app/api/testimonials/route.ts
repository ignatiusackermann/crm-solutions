import { getAppEnv } from "@/lib/runtime-env";
import { handleTestimonialSubmission } from "@/lib/server/testimonials";

export const runtime = "nodejs";

export async function POST(request: Request) {
  return handleTestimonialSubmission(request, getAppEnv());
}
