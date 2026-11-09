import Container from "@/components/ui/Container";
import { dictionaries } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locales";

export default function Footer({ locale }: { locale: Locale }) {
  const currentYear = new Date().getFullYear();
  const text = dictionaries[locale].footer;

  return (
    <footer className="border-t border-border py-8">
      <Container>
        <div className="flex flex-col gap-4 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold">
            Sunny Family Band
          </p>

          <p>
            {text.location} · {text.copyright(currentYear)}
          </p>
        </div>
      </Container>
    </footer>
  );
}