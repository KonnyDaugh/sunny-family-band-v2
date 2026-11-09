"use client";

import Container from "@/components/ui/Container";
import { programs } from "@/data/programs";
import Image from "next/image";
import { useBooking } from "@/components/booking/BookingProvider";
import { dictionaries } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locales";

export default function Programs({ locale }: { locale: Locale }) {
  const { selectedProgram, selectProgram } = useBooking();
  const text = dictionaries[locale].programs;

  return (
    <section
      id="programs"
      aria-labelledby="programs-heading"
      className="py-12 lg:py-16"
    >
      <Container>
        <p className="text-xs uppercase tracking-[0.2em]">
          {text.eyebrow}
        </p>

        <h2
          id="programs-heading"
          className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
        >
          {text.heading}
        </h2>

        <p className="mt-4 max-w-xl text-lg leading-relaxed">
          {text.description}
        </p>

        <ul className="mt-8 grid gap-6 lg:grid-cols-3">
          {programs.map((program) => {
            const programText = text.items[program.id];

            return (
              <li
                key={program.id}
                className={`flex flex-col overflow-hidden rounded-2xl border ${
                  selectedProgram === program.id
                    ? "border-sunshine bg-sunshine/20"
                    : "border-border bg-background"
                }`}
              >
                <div className="relative aspect-4/3">
                  <Image
                    src={program.image}
                    alt={programText.imageAlt}
                    fill
                    sizes="(min-width: 1152px) 346px, (min-width: 1024px) 31vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 lg:p-8">
                  <h3 className="text-2xl font-bold">
                    {programText.title}
                  </h3>

                  <p className="mt-4 leading-relaxed">
                    {programText.description}
                  </p>

                  <p className="mt-6 text-sm leading-relaxed">
                    {programText.lineup}
                  </p>

                  <div className="mt-auto pt-8">
                    <a
                      href="#booking"
                      aria-label={programText.enquireLabel}
                      onClick={() => selectProgram(program.id)}
                      className={`inline-flex w-full items-center justify-center rounded-lg border px-4 py-3 text-center text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
                        selectedProgram === program.id
                          ? "border-primary bg-primary text-white hover:border-primary-hover hover:bg-primary-hover"
                          : "border-primary text-primary hover:bg-primary hover:text-white"
                      }`}
                    >
                      {text.enquire}
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}