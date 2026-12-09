"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const PLAYER_ORIGIN = "https://www.youtube-nocookie.com";

interface AutoplayYouTubeProps {
  videoId: string;
  title: string;
  className?: string;
}

// A muted, looping YouTube embed that starts on its own (browsers only allow
// autoplay without sound) with a single sound on/off button and no other
// player controls. Loads lazily, so it starts when scrolled near.
//
// It talks to the player over postMessage (enablejsapi=1) without loading
// YouTube's IFrame API script: the page announces itself with "listening"
// until the player answers, after which the player accepts commands and
// reports its state.
export default function AutoplayYouTube({ videoId, title, className = "" }: AutoplayYouTubeProps) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const connected = useRef(false);
  const captionsOff = useRef(false);
  const [muted, setMuted] = useState(true);

  const params = new URLSearchParams({
    autoplay: "1",
    mute: "1",
    loop: "1",
    playlist: videoId, // required for loop to work on a single video
    controls: "0",
    playsinline: "1",
    rel: "0",
    modestbranding: "1",
    enablejsapi: "1",
    cc_load_policy: "0",
    iv_load_policy: "3", // no annotations
  });

  const post = useCallback((message: object) => {
    frameRef.current?.contentWindow?.postMessage(JSON.stringify(message), PLAYER_ORIGIN);
  }, []);

  const command = useCallback(
    (func: string, args: unknown[] = []) => post({ event: "command", func, args }),
    [post]
  );

  // YouTube turns captions on for muted autoplay; switch them off.
  const hideCaptions = useCallback(() => {
    command("unloadModule", ["captions"]);
    command("setOption", ["captions", "track", {}]);
  }, [command]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== PLAYER_ORIGIN || event.source !== frameRef.current?.contentWindow) return;
      let data: { event?: string; info?: { playerState?: number } } | null = null;
      try {
        data = typeof event.data === "string" ? JSON.parse(event.data) : event.data;
      } catch {
        return;
      }
      if (!data) return;
      connected.current = true;
      if (data.event === "onReady") hideCaptions();
      // Captions load when playback starts, so repeat once it is playing.
      if (data.info?.playerState === 1 && !captionsOff.current) {
        captionsOff.current = true;
        hideCaptions();
        setTimeout(hideCaptions, 1500);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [hideCaptions]);

  // Announce ourselves until the player answers (up to ~15s).
  const onFrameLoad = () => {
    connected.current = false;
    captionsOff.current = false;
    let tries = 0;
    const timer = setInterval(() => {
      if (connected.current || tries++ > 60) return clearInterval(timer);
      post({ event: "listening", id: videoId, channel: "widget" });
    }, 250);
  };

  const toggleSound = () => {
    if (muted) {
      command("unMute");
      command("playVideo");
    } else {
      command("mute");
    }
    setMuted(!muted);
  };

  return (
    <div className={`relative overflow-hidden bg-secondary ${className}`}>
      <iframe
        ref={frameRef}
        src={`${PLAYER_ORIGIN}/embed/${videoId}?${params}`}
        title={title}
        loading="lazy"
        onLoad={onFrameLoad}
        allow="autoplay; encrypted-media; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        className="absolute inset-0 h-full w-full border-0"
      />
      {/* Transparent layer over the player: keeps YouTube's own hover
          controls (pause, next, title bar) from appearing, so the sound
          button below is the only control. */}
      <div className="absolute inset-0" aria-hidden />
      <button
        type="button"
        onClick={toggleSound}
        aria-label={muted ? "Turn sound on" : "Turn sound off"}
        aria-pressed={!muted}
        className="absolute right-3 bottom-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/75"
      >
        {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
      </button>
    </div>
  );
}
