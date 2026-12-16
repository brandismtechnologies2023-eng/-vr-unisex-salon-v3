import Image from "next/image";
import { coupleDeals, unisexConfig, unisexTel, unisexWa } from "@/lib/landing/unisex";
import { PhoneIcon, WaIcon, Wrap, cbtn, eyebrow } from "./parts";

// Couple deals: arched photo with a "For two" badge, three numbered deals,
// the promise line, and WhatsApp (its own message) + Call.
export default function CoupleDeals() {
  return (
    <section id="couple" aria-labelledby="lc-couple-h" className="bg-(--lc-ivory) pt-14 pb-[60px] min-[900px]:py-24">
      <Wrap className="grid gap-7 min-[900px]:grid-cols-[minmax(0,.85fr)_minmax(0,1fr)] min-[900px]:items-center min-[900px]:gap-[72px]">
        <figure className="relative m-0 aspect-[4/4.4] overflow-hidden rounded-[200px_200px_6px_6px] bg-(--lc-champagne) shadow-[0_30px_60px_-36px_rgba(38,41,57,.55)] min-[900px]:aspect-[4/4.9]">
          <Image
            src="/images/landing/unisex/couple-960.webp"
            alt="Two side-by-side pedicure chairs at VR Unisex Salon"
            fill
            sizes="(min-width: 900px) 44vw, 100vw"
            className="object-cover object-[50%_55%]"
          />
          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-(--lc-navy) px-[18px] py-2 font-(family-name:--lc-serif) text-lg leading-none font-medium tracking-[.02em] text-(--lc-rose) italic">
            For two
          </span>
        </figure>
        <div>
          <p className={`${eyebrow} text-(--lc-rose-deep)`}>Couple Deals</p>
          <h2 id="lc-couple-h" className="mt-2.5 mb-5 text-[clamp(44px,12vw,72px)]">
            Pamper <em className="text-(--lc-rose-deep)">together.</em>
          </h2>
          <ol className="m-0 list-none border-t border-(--lc-line) p-0">
            {coupleDeals.map((deal, i) => (
              <li
                key={deal}
                className="flex items-baseline gap-4 border-b border-(--lc-line) py-[15px] font-(family-name:--lc-serif) text-[23px] leading-[1.2] font-medium min-[900px]:py-[18px] min-[900px]:text-[27px]"
              >
                <span className="w-[22px] flex-none font-(family-name:--lc-sans) text-xs leading-none tracking-[.14em] text-(--lc-rose-deep)">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {deal}
              </li>
            ))}
          </ol>
          <p className="mt-[22px] text-base text-(--lc-muted) min-[900px]:mt-[26px] min-[900px]:text-[17px]">
            We promise the luxury salon experience that you deserve.
          </p>
          <div className="mt-5 grid gap-2.5 min-[600px]:grid-cols-[auto_auto] min-[600px]:justify-start min-[900px]:mt-[26px]">
            <a
              href={unisexWa(unisexConfig.whatsappCoupleMessage)}
              target="_blank"
              rel="noopener"
              data-track="whatsapp"
              data-placement="couple"
              data-package="couple-deal"
              className={cbtn("wa", "min-h-[54px] text-base")}
            >
              <WaIcon />
              Get Exclusive Couple Deal
            </a>
            <a href={unisexTel} data-track="phone" data-placement="couple" className={cbtn("navyGhost", "min-h-[54px] text-base")}>
              <PhoneIcon />
              Call Now
            </a>
          </div>
        </div>
      </Wrap>
    </section>
  );
}
