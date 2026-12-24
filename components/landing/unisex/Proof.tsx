"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { unisexReels, unisexReviews, unisexTel, unisexWa } from "@/lib/landing/unisex";
import { GoogleIcon, PhoneIcon, PlayIcon, WaIcon, RatingPill, Wrap, cbtn } from "./parts";

// Real Hair. Real Results.: four 9:16 reel cards (swipe on phones, a
// staggered row of four from 900px) that open in a full-screen player, then
// three review cards (swipe with dots on phones, three across from 900px).
const swipe = "grid grid-flow-col overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

export default function Proof() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const revsRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const openReel = (i: number) => {
    const video = videoRef.current;
    const dialog = dialogRef.current;
    if (!video || !dialog) return;
    video.src = unisexReels[i].video;
    video.poster = unisexReels[i].poster;
    dialog.showModal();
    video.play().catch(() => {});
  };
  const closeReel = () => {
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.removeAttribute("src");
      video.load();
    }
    if (dialogRef.current?.open) dialogRef.current.close();
  };

  // Review dots follow the swipe position.
  useEffect(() => {
    const row = revsRef.current;
    if (!row) return;
    const update = () => {
      const cards = Array.from(row.children);
      let best = 0;
      let min = Infinity;
      cards.forEach((card, i) => {
        const d = Math.abs(card.getBoundingClientRect().left - row.getBoundingClientRect().left);
        if (d < min) {
          min = d;
          best = i;
        }
      });
      if (row.scrollLeft + row.clientWidth >= row.scrollWidth - 4) best = cards.length - 1;
      setActive(best);
    };
    row.addEventListener("scroll", update, { passive: true });
    return () => row.removeEventListener("scroll", update);
  }, []);

  return (
    <section aria-labelledby="lc-proof-h" className="overflow-hidden bg-(--lc-navy) pt-14 pb-[52px] text-(--lc-paper) min-[900px]:pt-[100px] min-[900px]:pb-24">
      <Wrap>
        <div className="mb-[26px] flex flex-col gap-2.5 min-[900px]:mb-11">
          <h2 id="lc-proof-h" className="text-[clamp(40px,10.5vw,68px)]">
            Loved by <em className="block">Our Customers</em>
          </h2>
          <p className="max-w-[40ch] text-[16.5px] text-(--lc-paper)/78 min-[900px]:text-lg">
            Watch their transformations and read what they say.
          </p>
          <RatingPill className="mt-2.5" />
        </div>
      </Wrap>

      <div
        tabIndex={0}
        aria-label="Salon videos, scroll sideways"
        className={`${swipe} auto-cols-[62%] gap-3 [scroll-padding:0_20px] px-5 pt-1 pb-2 min-[600px]:auto-cols-[36%] min-[600px]:px-8 min-[900px]:mx-auto min-[900px]:max-w-[1180px] min-[900px]:grid-flow-row min-[900px]:grid-cols-4 min-[900px]:gap-5 min-[900px]:overflow-visible min-[1200px]:px-12`}
      >
        {unisexReels.map((reel, i) => (
          <button
            key={reel.caption}
            type="button"
            onClick={() => openReel(i)}
            data-track="reel"
            data-placement="results"
            aria-label={`${reel.caption}, play video`}
            className={`group relative aspect-9/16 cursor-pointer snap-start overflow-hidden rounded-[18px] bg-(--lc-navy-2) p-0 text-left shadow-[0_24px_40px_-28px_#000] after:absolute after:inset-0 after:bg-[linear-gradient(180deg,rgba(29,32,48,.35)_0%,rgba(29,32,48,0)_25%,rgba(29,32,48,0)_55%,rgba(29,32,48,.88)_100%)] after:content-[''] ${
              i % 2 === 1 ? "min-[900px]:translate-y-7" : ""
            }`}
          >
            <Image
              src={reel.poster}
              alt=""
              fill
              sizes="(min-width: 900px) 280px, (min-width: 600px) 36vw, 62vw"
              className="object-cover transition-transform duration-600 group-hover:scale-[1.04]"
            />
            <span className="absolute right-4 bottom-4 left-4 z-[1] font-(family-name:--lc-serif) text-2xl leading-[1.05] font-medium text-(--lc-paper) italic">
              {reel.caption}
            </span>
            <span
              aria-hidden
              className="absolute top-1/2 left-1/2 z-[1] -mt-[29px] -ml-[29px] grid h-[58px] w-[58px] place-items-center rounded-full border border-[rgba(251,248,244,.7)] bg-[rgba(251,248,244,.2)] text-(--lc-paper) backdrop-blur-[8px]"
            >
              <PlayIcon className="ml-[3px] h-[22px] w-[22px]" />
            </span>
          </button>
        ))}
      </div>

      <Wrap>
        <div
          ref={revsRef}
          tabIndex={0}
          aria-label="Google reviews, scroll sideways"
          className={`${swipe} -mx-5 mt-[34px] auto-cols-[88%] gap-3 [scroll-padding:0_20px] px-5 min-[600px]:-mx-8 min-[600px]:auto-cols-[60%] min-[600px]:px-8 min-[900px]:mx-0 min-[900px]:mt-20 min-[900px]:grid-flow-row min-[900px]:grid-cols-3 min-[900px]:gap-5 min-[900px]:overflow-visible min-[900px]:px-0`}
        >
          {unisexReviews.map((review) => (
            <figure
              key={review.name}
              className="relative m-0 flex snap-start flex-col justify-between gap-[22px] rounded-[18px] border border-(--lc-line-d) bg-[linear-gradient(160deg,rgba(239,193,175,.10),rgba(239,193,175,0)_60%)] px-[22px] pt-[46px] pb-[22px] before:absolute before:top-0.5 before:left-[18px] before:font-(family-name:--lc-serif) before:text-[84px] before:leading-none before:font-medium before:text-(--lc-rose) before:content-['\201C'] min-[900px]:px-7 min-[900px]:pt-14 min-[900px]:pb-[26px]"
            >
              <blockquote className="m-0 font-(family-name:--lc-serif) text-[23px] leading-[1.25] font-medium text-(--lc-paper) min-[900px]:text-[25px]">
                {review.text}
              </blockquote>
              <figcaption className="flex flex-col gap-1 border-t border-(--lc-line-d) pt-3.5">
                <b className="text-sm leading-[1.2] font-medium tracking-[.08em] uppercase">{review.name}</b>
                <span className="inline-flex items-center gap-1.5 text-[13px] text-(--lc-paper)/70">
                  <GoogleIcon />
                  Google review
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-[18px] flex justify-center gap-2 min-[900px]:hidden" aria-hidden>
          {unisexReviews.map((r, i) => (
            <i
              key={r.name}
              className={`h-[7px] rounded-full transition-all duration-200 ${i === active ? "w-[22px] bg-(--lc-rose)" : "w-[7px] bg-(--lc-line-d)"}`}
            />
          ))}
        </div>

        {/* The hero's two actions again, centred under the reviews. */}
        <div className="mt-8 grid grid-cols-[1.2fr_1fr] gap-2 max-[359px]:grid-cols-1 min-[600px]:flex min-[600px]:justify-center min-[600px]:gap-2.5 min-[900px]:mt-14">
          <a href={unisexWa()} target="_blank" rel="noopener" data-track="whatsapp" data-placement="results" className={cbtn("wa", "min-h-[54px] px-3.5 text-base max-[413px]:gap-1.5 max-[413px]:px-2.5 max-[413px]:text-[14.5px] min-[900px]:px-6")}>
            <WaIcon />
            Enquire on WhatsApp
          </a>
          <a href={unisexTel} data-track="phone" data-placement="results" className={cbtn("ghost", "min-h-[54px] px-3.5 text-base max-[413px]:gap-1.5 max-[413px]:px-2.5 max-[413px]:text-[14.5px] min-[900px]:px-6")}>
            <PhoneIcon />
            Call Now
          </a>
        </div>
      </Wrap>

      <dialog
        ref={dialogRef}
        aria-label="Salon video"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeReel();
        }}
        onClose={closeReel}
        className="m-auto max-h-[92vh] w-[min(92vw,440px)] max-w-[min(92vw,440px)] overflow-visible border-0 bg-transparent p-0 backdrop:bg-[rgba(14,15,22,.88)]"
      >
        <button
          type="button"
          onClick={closeReel}
          aria-label="Close video"
          className="absolute top-3 right-3 z-10 grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-[rgba(251,248,244,.6)] bg-black/55 text-2xl leading-none text-(--lc-paper) backdrop-blur-sm hover:bg-black/75"
        >
          ×
        </button>
        <video ref={videoRef} controls playsInline preload="none" className="block max-h-[86vh] w-full rounded-[14px] bg-black" />
      </dialog>
    </section>
  );
}
