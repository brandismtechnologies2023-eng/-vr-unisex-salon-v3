import { packages, packagesSection, waLink } from "@/lib/landing/ladies-hair";
import { SectionHead, WaIcon, Wrap, btn } from "./ui";

// Three signature packages on navy: stacked rows on phones, three columns
// with dividers from 768px. Prices show once the salon sets them.
export default function Packages() {
  return (
    <section id="packages" aria-labelledby="lh-pk-h" className="bg-(--lh-navy) py-7 text-(--lh-paper) wide:py-[52px]">
      <Wrap>
        <SectionHead id="lh-pk-h" title={packagesSection.title} hint={packagesSection.hint} hintClassName="text-(--lh-paper)/70" />
        <ul className="m-0 list-none border-t border-(--lh-line-d) p-0 md:grid md:grid-cols-3 md:border-t-0">
          {packages.map((pkg, i) => (
            <li
              key={pkg.id}
              className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 border-b border-(--lh-line-d) py-3.5 md:grid-cols-1 md:content-start md:gap-2 md:border-b-0 md:py-1 md:pr-6 ${
                i > 0 ? "md:border-l md:pl-6" : ""
              }`}
            >
              <h3 className="text-[23px] md:text-[28px]">{pkg.title}</h3>
              <p className="col-start-1 text-[13px] text-(--lh-paper)/78">{pkg.includes}</p>
              <p className="col-start-1 text-xs tracking-[.06em] text-(--lh-rose)">
                {pkg.price ? `Package price: AED ${pkg.price.toLocaleString("en-US")}` : "Package price on request"}
              </p>
              <a
                href={waLink(pkg.whatsappMessage)}
                target="_blank"
                rel="noopener"
                data-track="whatsapp"
                data-placement="packages"
                data-package={pkg.id}
                className={btn(
                  "wa",
                  "col-start-2 row-span-3 row-start-1 min-h-11 px-3.5 text-sm md:col-start-1 md:row-auto md:mt-2 md:justify-self-start"
                )}
              >
                <WaIcon />
                Enquire
              </a>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}
