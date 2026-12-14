import type { Metadata } from "next";
import BookingSheet from "@/components/landing/ladies-hair/BookingSheet";
import FinalCta from "@/components/landing/ladies-hair/FinalCta";
import LandingHero from "@/components/landing/ladies-hair/LandingHero";
import Packages from "@/components/landing/ladies-hair/Packages";
import Results from "@/components/landing/ladies-hair/Results";
import ServiceMenu from "@/components/landing/ladies-hair/ServiceMenu";
import StickyBar from "@/components/landing/ladies-hair/StickyBar";
import { landingMeta } from "@/lib/landing/ladies-hair";

// Ad landing page: kept out of search results, as in the design.
export const metadata: Metadata = {
  title: landingMeta.title,
  description: landingMeta.description,
  robots: { index: false, follow: true },
  other: { "theme-color": "#262939" },
};

export default function LadiesHairServicePackagePage() {
  return (
    <>
      <LandingHero />
      <ServiceMenu />
      <Packages />
      <Results />
      <FinalCta />
      <StickyBar />
      <BookingSheet />
    </>
  );
}
