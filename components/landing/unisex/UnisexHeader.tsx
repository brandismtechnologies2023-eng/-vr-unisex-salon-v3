import Image from "next/image";
import Link from "next/link";
import { UNISEX_PATH, unisexConfig, unisexTel, unisexWa } from "@/lib/landing/unisex";
import { PhoneIcon, WaIcon, Wrap, cbtn } from "./parts";

// Sticky header: logo left; WhatsApp and Call right, as icon-only circles
// below 900px and labelled buttons above.
export default function UnisexHeader() {
  const cta = "h-11 min-h-11 w-11 px-0 min-[900px]:w-auto min-[900px]:px-[18px]";
  const label = "sr-only min-[900px]:not-sr-only";
  return (
    <header className="sticky top-0 z-40 h-[60px] border-b border-(--lc-line-d) bg-(--lc-navy) text-(--lc-paper) min-[1200px]:h-[72px]">
      <Wrap className="flex h-full items-center justify-between gap-3">
        <Link href={UNISEX_PATH} className="flex items-center gap-2.5 no-underline" aria-label="VR Unisex Salon, home">
          {/* Loads with the page (not lazily) and as-is: it's a tiny file
              and the first thing seen, so it shouldn't pop in late. */}
          <Image src="/images/landing/unisex/logo-mark.webp" width={24} height={38} alt="" priority unoptimized className="h-[38px] w-6 min-[1200px]:h-11 min-[1200px]:w-7" />
          <span className="text-xs leading-[1.2] font-medium tracking-[.16em] whitespace-nowrap uppercase min-[1200px]:text-[13px]">
            VR Unisex Salon
            <small className="mt-[3px] block text-[10px] tracking-[.24em] text-(--lc-rose)">Dubai</small>
          </span>
        </Link>
        <div className="flex gap-2.5">
          <a
            href={unisexWa()}
            target="_blank"
            rel="noopener"
            data-track="whatsapp"
            data-placement="header"
            aria-label="Chat on WhatsApp"
            className={cbtn("wa", `${cta} shadow-none`)}
          >
            <WaIcon className="h-[21px] w-[21px] min-[900px]:h-[18px] min-[900px]:w-[18px]" />
            <span className={label}>WhatsApp</span>
          </a>
          <a
            href={unisexTel}
            data-track="phone"
            data-placement="header"
            aria-label="Call VR Unisex Salon"
            className={cbtn("ghost", `${cta} bg-transparent backdrop-blur-none`)}
          >
            <PhoneIcon className="h-[21px] w-[21px] min-[900px]:h-[18px] min-[900px]:w-[18px]" />
            <span className={label}>{unisexConfig.phoneDisplay}</span>
          </a>
        </div>
      </Wrap>
    </header>
  );
}
