import { getAppEnv } from "@/lib/runtime-env";
import { handleAdminTestimonials } from "@/lib/server/testimonials";

export const runtime = "nodejs";

export async function GET(request: Request) {
  return handleAdminTestimonials(request, getAppEnv());
}

export async function POST(request: Request) {
  return handleAdminTestimonials(request, getAppEnv());
}
