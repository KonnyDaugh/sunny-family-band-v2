import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import NextPerformance from "@/components/sections/NextPerformance";
import { events } from "@/data/events";
import Music from "@/components/sections/Music";
import Programs from "@/components/sections/Programs";
import OurFamily from "@/components/sections/OurFamily";
import Booking from "@/components/sections/Booking";
import BookingProvider from "@/components/booking/BookingProvider";
import Contacts from "@/components/sections/Contacts";
import Footer from "@/components/layout/Footer";
import Gallery from "@/components/sections/Gallery";
import BackToTop from "@/components/ui/BackToTop";
import type { Locale } from "@/i18n/locales";

export default function SitePage({ locale }: { locale: Locale }) {
  return (
    <>
      <Header locale={locale} />

      <main className="flex-1">
        <Hero locale={locale} />
        <NextPerformance events={events} locale={locale} />
        <Music locale={locale} />
        <BookingProvider>
          <Programs locale={locale} />
          <OurFamily locale={locale} />
          <Gallery locale={locale} />
          <Booking locale={locale} />
        </BookingProvider>
        <Contacts locale={locale} />
      </main>
      <Footer locale={locale} />
      <BackToTop locale={locale} />
    </>
  );
}