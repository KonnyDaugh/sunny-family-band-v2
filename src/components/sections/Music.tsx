"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import Container from "@/components/ui/Container";
import { tracks, type MusicMood } from "@/data/tracks";
import { featuredVideo } from "@/data/video";
import Image from "next/image";
import { dictionaries } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locales";
import {
  pauseAllAudioTracks,
  registerAudioTrack,
} from "@/components/sections/music-audio";
import { activateMediaSource } from "@/components/ui/media-playback";

type MoodFilter = MusicMood | "all";

const moodFilters: MoodFilter[] = ["all", "relax", "swing", "dance"];

export default function Music({ locale }: { locale: Locale }) {
  const audioTracksRef = useRef(new Set<HTMLAudioElement>());
  const text = dictionaries[locale].music;

  const registerAudio = useCallback((audio: HTMLAudioElement | null) => {
    if (audio) {
      return registerAudioTrack(audioTracksRef.current, audio);
    }
  }, []);

  function handlePlay(audio: HTMLAudioElement) {
    activateMediaSource(audio);
  }

  useEffect(
    () => () => {
      pauseAllAudioTracks(audioTracksRef.current);
      audioTracksRef.current.clear();
    },
    [],
  );

  const [selectedMood, setSelectedMood] = useState<MoodFilter>("all");

  const visibleTracks =
    selectedMood === "all"
      ? tracks
      : tracks.filter((track) => track.mood === selectedMood);

  function handleMoodChange(mood: MoodFilter) {
    pauseAllAudioTracks(audioTracksRef.current);
    setSelectedMood(mood);
  }

  return (
    <section id="music" className="py-12 lg:py-16">
      <Container>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {text.heading}
        </h2>

        <p className="mt-4 text-lg">{text.description}</p>

        <div
          role="group"
          aria-label={text.filterLabel}
          className="mt-6 flex flex-wrap gap-3"
        >
          {moodFilters.map((mood) => (
            <button
              key={mood}
              type="button"
              aria-pressed={selectedMood === mood}
              onClick={() => handleMoodChange(mood)}
              className={`touch-manipulation rounded-full border px-5 py-2 text-sm font-medium transition-colors ${
                selectedMood === mood
                  ? "border-primary bg-primary text-white"
                  : "border-border text-foreground hover:border-primary hover:text-primary"
              }`}
            >
              {text.filters[mood]}
            </button>
          ))}
        </div>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-2">
          <Image
            src={featuredVideo.poster}
            alt={text.imageAlt}
            width={1200}
            height={675}
            className="h-auto w-full object-cover"
          />

          {visibleTracks.length > 0 ? (
            <ul className="divide-y divide-border">
              {visibleTracks.map((track) => (
                <li
                  key={track.id}
                  className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between"
                >
                  <h3
                    id={`track-${track.id}`}
                    className="text-xl font-semibold"
                  >
                    {track.title}
                  </h3>

                  <audio
                    ref={registerAudio}
                    controls
                    preload="none"
                    aria-labelledby={`track-${track.id}`}
                    onPlay={(event) => handlePlay(event.currentTarget)}
                    onEnded={() => {
                      pauseAllAudioTracks(audioTracksRef.current);
                    }}
                    className="w-full sm:w-80"
                  >
                    <source src={track.src} type="audio/mpeg" />
                    {text.audioFallback}
                  </audio>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-lg">{text.emptyTracks}</p>
          )}
        </div>
      </Container>
    </section>
  );
}
