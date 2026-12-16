import Link from "next/link";
import { unisexConfig, unisexTel } from "@/lib/landing/unisex";
import { Wrap } from "./parts";

// Minimal footer: salon name, phone, Privacy Policy.
export default function UnisexFooter() {
  return (
    <footer className="bg-(--lc-navy-2) pt-[26px] pb-[calc(26px+env(safe-area-inset-bottom))] text-sm text-(--lc-paper)/78">
      <Wrap className="flex flex-wrap items-center justify-center gap-x-[22px] gap-y-2 text-center">
        <p className="text-xs leading-[1.2] font-medium tracking-[.18em] text-(--lc-paper) uppercase">VR Unisex Salon</p>
        <a href={unisexTel} data-track="phone" data-placement="footer" className="no-underline hover:text-(--lc-rose)">
          {unisexConfig.phoneDisplay}
        </a>
        <Link href="/privacy-policy" className="underline underline-offset-4 hover:text-(--lc-rose)">
          Privacy Policy
        </Link>
      </Wrap>
    </footer>
  );
}
