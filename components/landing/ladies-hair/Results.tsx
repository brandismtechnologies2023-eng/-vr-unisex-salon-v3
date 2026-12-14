"use client";

import { useState } from "react";
import Image from "next/image";
import Modal from "@/components/shared/Modal";
import { resultReels, resultsSection, reviews } from "@/lib/landing/ladies-hair";
import { PlayIcon, SectionHead, Wrap } from "./ui";

// Swipe strips on phones (reels, then reviews); grids from 768px; reels and
// reviews side by side from 1100px. A reel opens in a player — nothing loads
// until it's tapped.
const strip =
  "-mx-4 grid snap-x snap-mandatory grid-flow-col gap-2 overflow-x-auto overscroll-x-contain px-4 pb-1 [scrollbar-width:none] md:mx-0 md:grid-flow-row md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden";

export default function Results() {
  const [playing, setPlaying] = useState<(typeof resultReels)[number] | null>(null);

  return (
    <section id="results" aria-labelledby="lh-res-h" className="py-7 wide:py-[52px]">
      <Wrap>
        <SectionHead
          id="lh-res-h"
          title={resultsSection.title}
          hint={resultsSection.hint}
          hintClassName="text-(--lh-muted) md:hidden"
        />
        <div className="wide:grid wide:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] wide:items-start wide:gap-5">
          <div className={`${strip} auto-cols-[132px] md:grid-cols-4`}>
            {resultReels.map((reel) => (
              <button
                key={reel.id}
                type="button"
                onClick={() => setPlaying(reel)}
                data-track="reel"
                data-placement="results"
                aria-label={`Play video: ${reel.alt}`}
                className="relative h-[172px] snap-start overflow-hidden bg-(--lh-navy-2) text-(--lh-paper) md:h-[200px] wide:h-[236px]"
              >
                <Image src={reel.poster} alt="" fill sizes="(min-width: 1100px) 160px, (min-width: 768px) 25vw, 132px" className="object-cover" />
                <span className="absolute inset-0 bg-black/15" aria-hidden />
                <span className="absolute inset-0 m-auto grid h-[46px] w-[46px] place-items-center rounded-full border border-(--lh-paper)/85 bg-black/25" aria-hidden>
                  <PlayIcon className="ml-0.5 h-4 w-4" />
                </span>
                <span className="absolute top-2 left-2 bg-(--lh-paper) px-1.5 py-1 text-[10px] leading-none font-medium tracking-[.1em] text-(--lh-navy) uppercase">
                  {reel.label}
                </span>
              </button>
            ))}
          </div>

          <div className={`${strip} mt-2.5 auto-cols-[82%] md:grid-cols-3 wide:mt-0 wide:grid-cols-1`}>
            {reviews.map((review) => (
              <figure
                key={review.name}
                className="m-0 grid snap-start content-between gap-2 border border-[rgba(38,41,57,.2)] bg-white px-4 py-3.5 wide:py-3"
              >
                <blockquote className="m-0 font-(family-name:--lh-serif) text-lg leading-[1.3] font-medium text-(--lh-ink-soft) italic wide:text-[17px]">
                  {review.text}
                </blockquote>
                <figcaption className="flex justify-between gap-3 text-[12.5px] text-(--lh-muted)">
                  <b className="font-medium text-(--lh-navy)">{review.name}</b>
                  <span>Google review</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Wrap>

      <Modal isOpen={!!playing} onClose={() => setPlaying(null)}>
        {playing && (
          <div className="max-h-[85vh] w-[90vw] max-w-sm overflow-hidden rounded-xl bg-black">
            <video src={playing.video} poster={playing.poster} className="max-h-[85vh] w-full" controls autoPlay playsInline />
          </div>
        )}
      </Modal>
    </section>
  );
}
