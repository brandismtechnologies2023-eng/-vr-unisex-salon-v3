import Image from "next/image";
import Link from "next/link";
import { LANDING_PATH, landingConfig, telHref, waLink } from "@/lib/landing/ladies-hair";
import { PhoneIcon, WaIcon, Wrap, btn } from "./ui";

// The landing page's own sticky header: logo, WhatsApp and call. The phone
// number shows in full from 1100px; below that the button reads "Call"
// (icon only under 420px).
export default function LandingHeader({ placement = "header" }: { placement?: string }) {
  return (
    <header className="sticky top-0 z-40 h-14 border-b border-(--lh-line-d) bg-(--lh-navy) text-(--lh-paper) wide:h-[68px]">
      <Wrap className="flex h-full items-center justify-between gap-2.5">
        <Link href={LANDING_PATH} className="flex items-center gap-2.5 no-underline" aria-label="VR Unisex Salon, The Canvas Dubai">
          <Image
            src="/images/landing/ladies-hair/logo-mark.webp"
            width={24}
            height={38}
            alt=""
            priority
            unoptimized
            className="h-[38px] w-6 wide:h-11 wide:w-7"
          />
          <span className="text-[11px] leading-[1.2] font-medium tracking-[.14em] whitespace-nowrap uppercase wide:text-[13px]">
            VR Unisex Salon
            <small className="mt-0.5 block text-[10px] tracking-[.2em] text-(--lh-rose)">The Canvas Dubai</small>
          </span>
        </Link>
        <div className="flex gap-2">
          <a
            href={waLink()}
            target="_blank"
            rel="noopener"
            data-track="whatsapp"
            data-placement={placement}
            className={btn("wa", "min-h-10 px-3 text-sm wide:min-h-11 wide:px-4")}
          >
            <WaIcon />
            WhatsApp
          </a>
          <a
            href={telHref}
            data-track="phone"
            data-placement={placement}
            aria-label={`Call ${landingConfig.phoneDisplay}`}
            className={btn(
              "ghostDark",
              "min-h-10 px-3 text-sm max-[420px]:w-11 max-[420px]:px-0 wide:min-h-11 wide:px-4"
            )}
          >
            <PhoneIcon />
            <span className="max-[420px]:sr-only wide:hidden">Call</span>
            <span className="hidden wide:inline">{landingConfig.phoneDisplay}</span>
          </a>
        </div>
      </Wrap>
    </header>
  );
}
