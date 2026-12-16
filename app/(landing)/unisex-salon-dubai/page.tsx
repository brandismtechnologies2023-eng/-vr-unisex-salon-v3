import type { Metadata } from "next";
import CoupleDeals from "@/components/landing/unisex/CoupleDeals";
import Proof from "@/components/landing/unisex/Proof";
import UnisexHero from "@/components/landing/unisex/UnisexHero";
import { unisexMeta } from "@/lib/landing/unisex";

// Paid-traffic page: kept out of search results, as in the design.
export const metadata: Metadata = {
  title: unisexMeta.title,
  description: unisexMeta.description,
  robots: { index: false, follow: true },
};

export default function UnisexSalonDubaiPage() {
  return (
    <>
      <UnisexHero />
      <CoupleDeals />
      <Proof />
    </>
  );
}
