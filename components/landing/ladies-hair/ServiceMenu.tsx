import Image from "next/image";
import { services, servicesSection, waLink } from "@/lib/landing/ladies-hair";
import { SectionHead, WaIcon, Wrap } from "./ui";

const aed = (n: number) => `AED ${n.toLocaleString("en-US")}`;

// Priced service menu: one row per service (photo, name, "from" price,
// WhatsApp) with every price under "All prices". Two columns from 1100px.
export default function ServiceMenu() {
  return (
    <section id="services" aria-labelledby="lh-svc-h" className="py-7 wide:py-[52px]">
      <Wrap>
        <SectionHead
          id="lh-svc-h"
          title={servicesSection.title}
          hint={servicesSection.hint}
          hintClassName="text-(--lh-muted) max-md:hidden"
        />
        <ul className="m-0 list-none border-t border-(--lh-line) p-0 wide:grid wide:grid-cols-2 wide:gap-x-14 wide:border-t-0">
          {services.map((service, i) => {
            // In two columns the last row closes each column with a rule.
            const lastRow = i >= services.length - 2;
            return (
              <li
                key={service.id}
                className={`border-b border-(--lh-line) wide:border-t wide:border-b-0 ${lastRow ? "wide:border-b!" : ""}`}
              >
                <div className="grid grid-cols-[60px_minmax(0,1fr)_auto_44px] items-center gap-3 py-2.5 wide:grid-cols-[72px_minmax(0,1fr)_auto_44px] wide:gap-4 wide:py-3">
                  <div className="relative h-[60px] w-[60px] overflow-hidden bg-(--lh-champagne) wide:h-[72px] wide:w-[72px]">
                    <Image src={service.image} alt={service.imageAlt} fill sizes="72px" className="object-cover" />
                  </div>
                  <div>
                    <h3 className="text-[21px] leading-[1.1] wide:text-2xl">{service.title}</h3>
                    <p className="mt-0.5 text-[12.5px] text-(--lh-muted)">{service.description}</p>
                  </div>
                  <p className="text-right whitespace-nowrap">
                    <small className="block text-[10px] leading-none font-medium tracking-[.12em] text-(--lh-muted) uppercase">
                      From
                    </small>
                    <b className="text-base leading-[1.3] font-semibold">{aed(service.fromPrice)}</b>
                  </p>
                  <a
                    href={waLink(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener"
                    data-track="whatsapp"
                    data-placement="service_menu"
                    data-service={service.id}
                    aria-label={`Enquire about ${service.title} on WhatsApp`}
                    className="grid h-11 w-11 place-items-center rounded-full bg-(--lh-wa) text-(--lh-wa-ink) no-underline hover:bg-[#1fc05b]"
                  >
                    <WaIcon className="h-5 w-5" />
                  </a>
                </div>
                <details className="group -mt-0.5 mb-2.5 ml-[72px] wide:ml-[88px]">
                  <summary className="inline-flex min-h-8 cursor-pointer list-none items-center gap-1.5 text-[12.5px] leading-none font-medium tracking-[.04em] text-(--lh-rose-deep) after:text-[15px] after:leading-none after:content-['+'] group-open:after:content-['–'] [&::-webkit-details-marker]:hidden">
                    All prices
                  </summary>
                  <dl className="mt-1 grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-1 text-[13.5px]">
                    {service.prices.map(([label, price]) => (
                      <div key={label} className="contents">
                        <dt className="text-(--lh-ink-soft)">{label}</dt>
                        <dd className="m-0 text-right font-medium">{aed(price)}</dd>
                      </div>
                    ))}
                  </dl>
                </details>
              </li>
            );
          })}
        </ul>
        <p className="mt-2.5 text-xs text-(--lh-muted)">{servicesSection.note}</p>
      </Wrap>
    </section>
  );
}
