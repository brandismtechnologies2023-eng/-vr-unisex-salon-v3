import { finalBlock, telHref, waLink } from "@/lib/landing/ladies-hair";
import { CalIcon, PhoneIcon, WaIcon, Wrap, btn } from "./ui";

// Closing conversion block on ivory.
export default function FinalCta() {
  return (
    <section aria-labelledby="lh-fin-h" className="border-t border-(--lh-line) bg-(--lh-ivory)">
      <Wrap className="grid gap-3.5 py-7 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-8 wide:py-11">
        <div>
          <h2 id="lh-fin-h" className="text-[clamp(30px,8vw,46px)]">
            {finalBlock.title}
          </h2>
          <p className="mt-1.5 text-[15px] text-(--lh-ink-soft)">{finalBlock.text}</p>
        </div>
        <div className="grid grid-cols-[1.25fr_1fr] gap-2 md:grid-cols-[auto_auto_auto]">
          <a href={waLink()} target="_blank" rel="noopener" data-track="whatsapp" data-placement="final_block" className={btn("wa")}>
            <WaIcon />
            WhatsApp Us
          </a>
          <a href={telHref} data-track="phone" data-placement="final_block" className={btn("ghost")}>
            <PhoneIcon />
            Call Now
          </a>
          <a href="#book" data-book="" data-track="book" data-placement="final_block" className={btn("navy", "col-span-full md:col-auto")}>
            <CalIcon />
            Book Appointment
          </a>
        </div>
      </Wrap>
    </section>
  );
}
