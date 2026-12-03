import { approvedTestimonials } from "@/lib/server/testimonials";
import { ShareBand } from "./share-band";
import { TestimonialBandView } from "./testimonial-band-view";

// Sits above the footer. Each band decides for itself whether the page shows it.
export async function PageBands() {
  const items = await approvedTestimonials();
  return (
    <>
      <TestimonialBandView items={items} />
      <ShareBand />
    </>
  );
}
