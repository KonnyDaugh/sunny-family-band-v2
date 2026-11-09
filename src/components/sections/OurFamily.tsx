import Image from "next/image";
import Container from "@/components/ui/Container";
import { dictionaries } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locales";

export default function OurFamily({ locale }: { locale: Locale }) {
  const text = dictionaries[locale].family;

  return (
    <section
      id="family"
      aria-labelledby="family-heading"
      className="py-12 lg:py-16"
    >
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="overflow-hidden rounded-2xl">
            <Image
              src="/images/our-family.jpg"
              alt={text.imageAlt}
              width={1448}
              height={1086}
              sizes="(min-width: 1152px) 520px, (min-width: 1024px) 46vw, 100vw"
              className="h-auto w-full"
            />
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em]">
              {text.eyebrow}
            </p>

            <h2
              id="family-heading"
              className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
            >
              {text.heading}
            </h2>

            <div className="mt-6 space-y-5 leading-relaxed">
              {text.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}