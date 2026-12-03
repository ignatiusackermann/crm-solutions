import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/admin-shell";
import { requireAdminUser } from "@/lib/admin-auth";
import TestimonialsClient from "./testimonials-client";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Testimonials | CRM Solutions Admin",
  robots: { index: false, follow: false },
};

export default async function AdminTestimonialsPage() {
  const user = await requireAdminUser("/admin/testimonials");

  return (
    <AdminShell
      user={user}
      active="testimonials"
      sidebarExtra={
        <div>
          <strong>Testimonials</strong>
          <p>Nothing shows on the website until you approve it.</p>
        </div>
      }
    >
      <TestimonialsClient />
    </AdminShell>
  );
}
