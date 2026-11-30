"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { activateMediaSource, registerMediaSource } from "./media-playback";
import {
  connectYouTubePlayer,
  loadYouTubeAPI,
  type YouTubePlayer,
} from "./youtube-api";

type VideoPlayerProps = {
  youtubeId: string;
  title: string;
  poster: string;
  playVideoLabel: string;
  watchVideoLabel: string;
  onActivate?: () => void;
};

export default function VideoPlayer({
  youtubeId,
  title,
  poster,
  playVideoLabel,
  watchVideoLabel,
  onActivate,
}: VideoPlayerProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const autoplayRef = useRef(false);
  const sourceRef = useRef({
    pause: () => {
      autoplayRef.current = false;
      playerRef.current?.pauseVideo();
    },
  });

  useEffect(() => registerMediaSource(sourceRef.current), []);

  useEffect(() => {
    if (!isLoaded || !containerRef.current) return;

    const container = containerRef.current;
    const source = sourceRef.current;
    let disposed = false;
    let disconnect: (() => void) | undefined;

    loadYouTubeAPI().then((api) => {
      if (disposed) return;

      const iframe = document.createElement("iframe");
      const parameters = new URLSearchParams({
        enablejsapi: "1",
        playsinline: "1",
        origin: window.location.origin,
      });
      iframe.src = `https://www.youtube.com/embed/${youtubeId}?${parameters}`;
      iframe.title = title;
      iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.className = "absolute inset-0 h-full w-full border-0";
      container.appendChild(iframe);

      disconnect = connectYouTubePlayer(
        api,
        iframe,
        (target) => {
          playerRef.current = target;
          if (autoplayRef.current) target.playVideo();
        },
        () => activateMediaSource(source),
      );
    }).catch(() => {
      if (!disposed) {
        autoplayRef.current = false;
        setIsLoaded(false);
      }
    });

    return () => {
      disposed = true;
      playerRef.current = null;
      disconnect?.();
      container.replaceChildren();
    };
  }, [isLoaded, youtubeId, title]);

  return (
    <div className="relative aspect-video min-h-[200px] overflow-hidden rounded-xl bg-foreground">
      {isLoaded ? (
        <div ref={containerRef} className="absolute inset-0" />
      ) : (
        <button
          type="button"
          onClick={() => {
            autoplayRef.current = true;
            activateMediaSource(sourceRef.current);
            onActivate?.();
            setIsLoaded(true);
            }}
          aria-label={playVideoLabel}
          className="group absolute inset-0 h-full w-full cursor-pointer focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-sunshine"
        >
          <Image
            src={poster}
            alt=""
            fill
            sizes="(min-width: 1152px) 524px, (min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />

          <span className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/30" />

          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white bg-black/30 text-2xl text-white">
              ▶
            </span>
          </span>

          <span className="absolute bottom-4 left-4 font-semibold text-white">
            {watchVideoLabel}
          </span>
        </button>
      )}
    </div>
  );
}
