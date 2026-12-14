import type { Metadata } from "next";
import Link from "next/link";
import StickyBar from "@/components/landing/ladies-hair/StickyBar";
import ThankYouTracker from "@/components/landing/ladies-hair/ThankYouTracker";
import { PhoneIcon, WaIcon, Wrap, btn } from "@/components/landing/ladies-hair/ui";
import { LANDING_PATH, landingConfig, landingMeta, telHref, thankYou, waLink } from "@/lib/landing/ladies-hair";

export const metadata: Metadata = {
  title: "Thank You | VR Unisex Salon, The Canvas Dubai",
  description: landingMeta.description,
  robots: { index: false, follow: false },
};

// Shown after a booking request: received, not yet confirmed, with WhatsApp
// and call for same-day appointments.
export default function LadiesHairThankYouPage() {
  return (
    <>
      <section className="py-10 pb-12 md:py-[72px] md:pb-[88px]">
        <Wrap>
          <div className="max-w-[560px]">
            <p className="inline-flex items-center gap-2 border border-(--lh-line) bg-white px-2.5 py-[7px] text-[11.5px] leading-none font-medium tracking-[.12em] uppercase before:h-[7px] before:w-[7px] before:rounded-full before:bg-[#c98a2e] before:content-['']">
              {thankYou.pill}
            </p>
            <h1 className="mt-3.5 mb-3 text-[clamp(48px,13vw,80px)]">{thankYou.title}</h1>
            <p className="text-[17px]">{thankYou.lead}</p>
            <p className="mt-[22px] mb-3 border-t border-(--lh-line) pt-[18px] text-(--lh-ink-soft)">
              <b>{thankYou.todayTitle}</b>
              <br />
              {thankYou.todayText}
            </p>
            <div className="grid grid-cols-[1.25fr_1fr] gap-2 md:grid-cols-[auto_auto] md:justify-start">
              <a
                href={waLink(landingConfig.whatsappThankYouMessage)}
                target="_blank"
                rel="noopener"
                data-track="whatsapp"
                data-placement="thankyou"
                className={btn("wa")}
              >
                <WaIcon />
                WhatsApp Us
              </a>
              <a href={telHref} data-track="phone" data-placement="thankyou" className={btn("ghost")}>
                <PhoneIcon />
                Call Now
              </a>
            </div>
            <Link href={LANDING_PATH} className="mt-3.5 inline-flex min-h-11 items-center underline underline-offset-[5px]">
              {thankYou.back}
            </Link>
          </div>
        </Wrap>
      </section>
      <StickyBar placement="thankyou_sticky_bar" message={landingConfig.whatsappThankYouMessage} withBook={false} />
      <ThankYouTracker />
    </>
  );
}
