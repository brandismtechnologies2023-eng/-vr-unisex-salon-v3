"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

const PLAYER_ORIGIN = "https://www.youtube-nocookie.com";

// YouTube player states reported over postMessage.
const ENDED = 0;
const PLAYING = 1;
const PAUSED = 2;

interface AutoplayYouTubeProps {
  videoId: string;
  title: string;
  className?: string;
}

// A muted YouTube embed that starts on its own (browsers only allow autoplay
// without sound) and loops, with our own play/pause and sound buttons in
// place of YouTube's controls. Loads lazily, so it starts when scrolled near.
//
// It talks to the player over postMessage (enablejsapi=1) without loading
// YouTube's IFrame API script: the page announces itself with "listening"
// until the player answers, after which the player accepts commands and
// reports its state. Looping is done here on "ended" rather than with
// YouTube's loop/playlist parameters, which add previous/next arrows.
export default function AutoplayYouTube({ videoId, title, className = "" }: AutoplayYouTubeProps) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const connected = useRef(false);
  const captionsOff = useRef(false);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);

  const params = new URLSearchParams({
    autoplay: "1",
    mute: "1",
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

      const state = data.info?.playerState;
      if (state === PLAYING) {
        setPlaying(true);
        // Captions load when playback starts, so switch them off again.
        if (!captionsOff.current) {
          captionsOff.current = true;
          hideCaptions();
          setTimeout(hideCaptions, 1500);
        }
      } else if (state === PAUSED) {
        setPlaying(false);
      } else if (state === ENDED) {
        command("seekTo", [0, true]);
        command("playVideo");
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [command, hideCaptions]);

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

  const togglePlay = () => {
    command(playing ? "pauseVideo" : "playVideo");
    setPlaying(!playing);
  };

  const toggleSound = () => {
    if (muted) {
      command("unMute");
      command("playVideo");
      setPlaying(true);
    } else {
      command("mute");
    }
    setMuted(!muted);
  };

  const controlClass =
    "absolute bottom-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/75";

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
      {/* Layer over the player: keeps YouTube's own hover controls from
          appearing, and makes a tap anywhere on the video play/pause it. */}
      <button
        type="button"
        onClick={togglePlay}
        tabIndex={-1}
        aria-hidden
        className="absolute inset-0 cursor-pointer"
      />
      <button
        type="button"
        onClick={togglePlay}
        aria-label={playing ? "Pause video" : "Play video"}
        className={`${controlClass} left-3`}
      >
        {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 translate-x-px" />}
      </button>
      <button
        type="button"
        onClick={toggleSound}
        aria-label={muted ? "Turn sound on" : "Turn sound off"}
        aria-pressed={!muted}
        className={`${controlClass} right-3`}
      >
        {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
      </button>
    </div>
  );
}
