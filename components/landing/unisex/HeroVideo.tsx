"use client";

import { useEffect, useRef } from "react";

// A muted looping hero video that pauses while off-screen and doesn't play
// for visitors who've asked for reduced motion (the poster shows instead).
export default function HeroVideo({ src, poster, label, className = "" }: { src: string; poster: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      return;
    }
    video.play().catch(() => {});
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.1 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      width={432}
      height={768}
      aria-label={label}
      className={`absolute inset-0 h-full w-full object-cover object-[50%_30%] ${className}`}
    />
  );
}
