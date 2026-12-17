import { heroVideos, unisexTel, unisexWa } from "@/lib/landing/unisex";
import HeroVideo from "./HeroVideo";
import { siteConfig } from "@/lib/site-config";
import { DownIcon, GoogleIcon, PhoneIcon, WaIcon, cbtn } from "./parts";

// Hero: two salon videos. Phones: side by side on top, the text overlapping
// their faded lower edge. From 900px: video | text | video.
export default function UnisexHero() {
  const fade =
    "after:pointer-events-none after:absolute after:inset-0 after:content-[''] after:bg-[linear-gradient(180deg,rgba(29,32,48,.25)_0%,rgba(29,32,48,0)_22%,rgba(29,32,48,0)_58%,#1d2030_100%)] min-[900px]:after:bg-[linear-gradient(180deg,rgba(29,32,48,.2),rgba(29,32,48,0)_25%,rgba(29,32,48,0)_70%,rgba(29,32,48,.55))]";
  const panel = `relative h-[clamp(250px,44svh,440px)] bg-(--lc-navy) min-[900px]:row-start-1 min-[900px]:h-full ${fade}`;
  return (
    <section
      aria-labelledby="lc-h1"
      className="relative grid grid-cols-2 overflow-hidden bg-(--lc-navy-2) text-(--lc-paper) min-[900px]:h-[min(760px,calc(100vh_-_60px))] min-[900px]:min-h-[600px] min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,1.55fr)_minmax(0,1fr)]"
    >
      <div className={`${panel} border-r border-[rgba(239,193,175,.35)] min-[900px]:col-start-1`}>
        <HeroVideo {...heroVideos[0]} />
      </div>
      <div className={`${panel} min-[900px]:col-start-3 min-[900px]:border-l min-[900px]:border-[rgba(239,193,175,.35)]`}>
        <HeroVideo {...heroVideos[1]} />
      </div>

      <div className="relative z-[1] col-span-full -mt-[54px] px-5 pb-5 text-center min-[600px]:px-8 min-[900px]:col-span-1 min-[900px]:col-start-2 min-[900px]:row-start-1 min-[900px]:m-0 min-[900px]:self-center min-[900px]:px-[clamp(24px,3.4vw,56px)] min-[900px]:py-10">
        <h1 id="lc-h1" className="mb-2.5 text-[clamp(38px,10.4vw,84px)] min-[900px]:mb-4 min-[900px]:text-[clamp(48px,4.9vw,76px)]">
          A Unisex Salon <em className="block text-[#D4AF37]">in a 5-Star Hotel.</em>
        </h1>
        <p className="mx-auto max-w-[32ch] text-[16.5px] leading-[1.45] text-(--lc-paper)/86 min-[900px]:text-[18.5px]">
          Explore a personally curated package with celebrity hairstylist <b className="font-medium text-(--lc-paper)">Raju</b>.
        </p>
        <div className="mt-[18px] grid grid-cols-[1.2fr_1fr] gap-2 max-[359px]:grid-cols-1 min-[900px]:mt-[30px] min-[900px]:grid-cols-[auto_auto] min-[900px]:justify-center min-[900px]:gap-2.5">
          <a href={unisexWa()} target="_blank" rel="noopener" data-track="whatsapp" data-placement="hero" className={cbtn("wa", "min-h-[54px] px-3.5 text-base max-[389px]:gap-1.5 max-[389px]:px-2.5 max-[389px]:text-[14.5px] min-[900px]:px-6")}>
            <WaIcon />
            Create My Package
          </a>
          <a href={unisexTel} data-track="phone" data-placement="hero" className={cbtn("ghost", "min-h-[54px] px-3.5 text-base max-[389px]:gap-1.5 max-[389px]:px-2.5 max-[389px]:text-[14.5px] min-[900px]:px-6")}>
            <PhoneIcon />
            Call Now
          </a>
        </div>
        <p className="mx-auto mt-3.5 flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[.06] px-4 py-2 text-[15px] leading-none text-(--lc-paper)/86 min-[900px]:mt-4">
          <GoogleIcon className="h-[18px] w-[18px]" />
          <b className="font-medium text-(--lc-paper)">{siteConfig.rating}</b>
          <span aria-hidden className="tracking-[.08em] text-[#F5B83D]">★★★★★</span>
          <span className="sr-only">out of 5 stars on</span>
          Google Ratings
        </p>
        <a
          href="#couple"
          data-track="scroll"
          data-placement="hero_teaser"
          className="group mt-4 flex items-center gap-3.5 border-t border-(--lc-line-d) px-1 pt-3 text-left text-[14.5px] leading-[1.4] text-(--lc-paper)/82 no-underline min-[900px]:mx-auto min-[900px]:mt-10 min-[900px]:max-w-[440px] min-[900px]:pt-5"
        >
          <span className="flex-1">
            <b className="mb-0.5 block font-(family-name:--lc-serif) text-[21px] leading-[1.15] font-medium text-(--lc-rose) italic">
              Visiting with your partner?
            </b>{" "}
            We&apos;ve exclusive couple deals for you.
          </span>
          <span
            aria-hidden
            className="grid h-[46px] w-[46px] flex-none animate-[lc-nudge_1.8s_ease-in-out_infinite] place-items-center rounded-full border border-(--lc-rose) text-(--lc-rose) group-hover:bg-(--lc-rose) group-hover:text-(--lc-navy)"
          >
            <DownIcon />
          </span>
        </a>
      </div>
    </section>
  );
}
