import { hero, telHref, waLink } from "@/lib/landing/ladies-hair";
import { CalIcon, PhoneIcon, WaIcon, btn } from "./ui";

// Compact hero: a short image strip on phones, the image as a right-hand panel
// from 768px. The images are already sized and compressed for each layout, so
// they're served as-is through <picture> (art direction) rather than resized.
export default function LandingHero() {
  return (
    <section
      aria-labelledby="lh-h1"
      className="bg-(--lh-navy) text-(--lh-paper) md:grid md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] wide:h-[440px] wide:grid-cols-[minmax(0,1fr)_minmax(0,.9fr)]"
    >
      <div className="h-[120px] overflow-hidden bg-(--lh-navy-2) md:order-2 md:h-auto md:min-h-[380px] wide:min-h-0">
        <picture>
          <source media="(min-width: 768px)" srcSet="/images/landing/ladies-hair/hero-tall-760.webp" />
          <img
            src="/images/landing/ladies-hair/hero-480.webp"
            srcSet="/images/landing/ladies-hair/hero-480.webp 480w, /images/landing/ladies-hair/hero-800.webp 800w"
            sizes="100vw"
            width={800}
            height={588}
            fetchPriority="high"
            decoding="async"
            alt={hero.imageAlt}
            className="h-full w-full object-cover object-[50%_40%] md:object-[50%_30%]"
          />
        </picture>
      </div>

      <div className="px-4 pt-4 pb-[18px] md:self-center md:px-8 md:py-9 wide:py-10 wide:pr-14 wide:pl-[max(48px,calc((100vw_-_1180px)/2_+_48px))]">
        <p className="text-[11.5px] leading-[1.35] font-medium tracking-[.16em] text-(--lh-rose) uppercase">
          <b className="font-medium text-(--lh-paper)">{hero.salon}</b> — {hero.location}
          <span className="mt-[3px] block text-[13px] tracking-[.08em] text-(--lh-paper)/75 normal-case">
            {hero.locationNote}
          </span>
        </p>
        <h1 id="lh-h1" className="mt-2.5 mb-1.5 text-[clamp(32px,8.6vw,64px)] wide:mt-4 wide:mb-2.5 wide:text-[64px]">
          {hero.titleStart}
          <em className="text-(--lh-rose)">{hero.titleEmphasis}</em>
        </h1>
        <p className="text-[15px] text-(--lh-paper)/82 wide:text-[17px]">{hero.subtitle}</p>

        <div className="mt-3.5 grid grid-cols-[1.25fr_1fr] gap-2 md:grid-cols-[auto_auto_auto] md:justify-start wide:mt-6 wide:gap-2.5">
          <a href={waLink()} target="_blank" rel="noopener" data-track="whatsapp" data-placement="hero" className={btn("wa")}>
            <WaIcon />
            WhatsApp Us
          </a>
          <a href={telHref} data-track="phone" data-placement="hero" className={btn("ghostDark")}>
            <PhoneIcon />
            Call Now
          </a>
          <a href="#book" data-book="" data-track="book" data-placement="hero" className={btn("rose", "col-span-full md:col-auto")}>
            <CalIcon />
            Book Appointment
          </a>
        </div>

        <ul className="mt-3 flex list-none flex-wrap gap-x-3 gap-y-1 p-0 text-[12.5px] text-(--lh-paper)/78">
          {hero.proof.map((item) => (
            <li
              key={item}
              className="inline-flex items-center gap-1.5 before:h-[5px] before:w-[5px] before:rotate-45 before:bg-(--lh-rose) before:content-['']"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
