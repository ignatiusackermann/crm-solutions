"use client";

import { usePathname } from "next/navigation";
import { Analytics } from "@/components/analytics";
import { StatsBeacon } from "@/components/stats-beacon";
import { CookieConsent } from "./cookie-consent";
import { SiteMotion } from "./site-motion";
import { SmoothScroll } from "./smooth-scroll";
import { VoiceBusinessAdvisor } from "./voice-business-advisor";

export function SiteExperience() {
  const pathname = usePathname();
  const isPrivateArea = pathname.startsWith("/admin") || pathname.startsWith("/client") || pathname.startsWith("/video");
  if (isPrivateArea) return <StatsBeacon />; // counts nothing here; marks the office browser

  return (
    <>
      <StatsBeacon />
      <SmoothScroll />
      <SiteMotion />
      <Analytics />
      <CookieConsent />
      <VoiceBusinessAdvisor />
    </>
  );
}
