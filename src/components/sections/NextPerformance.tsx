"use client";

import { useEffect, useState } from "react";
import Container from "@/components/ui/Container";
import SunIcon from "@/components/ui/SunIcon";
import type { BandEvent } from "@/data/events";
import { dictionaries } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locales";

type NextPerformanceProps = {
  events: BandEvent[];
  locale: Locale;
};

export default function NextPerformance({
  events,
  locale,
}: NextPerformanceProps) {
  const [now, setNow] = useState<number | null>(null);
  const text = dictionaries[locale].performance;

  useEffect(() => {
    const updateNow = () => setNow(Date.now());
    updateNow();

    const nextStart = events
      .map((event) => Date.parse(event.startsAt))
      .filter((timestamp) => Number.isFinite(timestamp) && timestamp > Date.now())
      .sort((a, b) => a - b)[0];

    const timeoutId =
      nextStart === undefined
        ? undefined
        : window.setTimeout(
            updateNow,
            Math.min(nextStart - Date.now() + 1, 2_147_483_647),
          );

    function updateWhenVisible() {
      if (document.visibilityState === "visible") {
        updateNow();
      }
    }

    window.addEventListener("focus", updateNow);
    document.addEventListener("visibilitychange", updateWhenVisible);

    return () => {
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }

      window.removeEventListener("focus", updateNow);
      document.removeEventListener("visibilitychange", updateWhenVisible);
    };
  }, [events, now]);

  const upcomingEvents =
    now === null
      ? []
      : events
          .filter((event) => {
            const timestamp = Date.parse(event.startsAt);
            return Number.isFinite(timestamp) && timestamp > now;
          })
          .sort(
            (a, b) =>
              Date.parse(a.startsAt) - Date.parse(b.startsAt),
          );

  return (
    <section id="live" className="py-12 lg:py-16">
      <Container>
        <div className="flex items-center gap-3">
          <SunIcon className="h-7 w-7 text-sunshine" />

          <p className="text-xs font-semibold uppercase tracking-[0.2em]">
            {text.eyebrow}
          </p>
        </div>

        <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
          {upcomingEvents.length > 0 ? text.heading : text.emptyHeading}
        </h2>

        {upcomingEvents.length > 0 ? (
          <div className="mt-8 space-y-4">
            {upcomingEvents.map((event) => {
              const date = new Date(event.startsAt);
              const dateLocale = locale === "hr" ? "hr-HR" : "en-GB";
              const day = new Intl.DateTimeFormat(dateLocale, {
                day: "2-digit",
                timeZone: "Europe/Zagreb",
              }).format(date);
              const month = new Intl.DateTimeFormat(dateLocale, {
                month: "short",
                timeZone: "Europe/Zagreb",
              }).format(date);
              const weekday = new Intl.DateTimeFormat(dateLocale, {
                weekday: "long",
                timeZone: "Europe/Zagreb",
              }).format(date);
              const time = new Intl.DateTimeFormat(dateLocale, {
                hour: "2-digit",
                minute: "2-digit",
                hour12: false,
                timeZone: "Europe/Zagreb",
              }).format(date);

              return (
                <article
                  key={event.id}
                  className="overflow-hidden rounded-xl border border-border md:flex"
                >
                  <time
                    dateTime={event.startsAt}
                    className="flex shrink-0 flex-col items-center justify-center bg-sunshine/30 px-8 py-6 md:w-40"
                  >
                    <span className="text-5xl font-bold">{day}</span>
                    <span className="mt-1 text-xl font-semibold uppercase">
                      {month}
                    </span>
                    <span className="mt-3 text-xs uppercase tracking-widest">
                      {weekday}
                    </span>
                  </time>

                  <div className="flex flex-1 flex-col gap-6 p-6 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <h3 className="text-2xl font-bold">{event.title}</h3>

                      <p className="mt-3 font-medium">
                        {event.venue} · {time}
                      </p>

                      <p className="mt-1 text-sm">{event.address}</p>

                      {event.timeNote && (
                        <p className="mt-2 text-sm text-primary">
                          {event.timeNote}
                        </p>
                      )}

                      {event.admission && (
                        <p className="mt-4 inline-block rounded-lg bg-sunshine/30 px-3 py-2 text-sm">
                          {event.admission}
                        </p>
                      )}
                    </div>

                    <a
                      href={event.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center justify-center self-start rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
                    >
                      {text.directions}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">
            {text.emptyDescription}
          </p>
        )}
      </Container>
    </section>
  );
}