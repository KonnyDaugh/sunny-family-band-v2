"use client";

import { useEffect, useState } from "react";
import { dictionaries } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locales";

export default function BackToTop({ locale }: { locale: Locale }) {
  const [isVisible, setIsVisible] = useState(false);
  const label = dictionaries[locale].backToTop;

  useEffect(() => {
    function updateVisibility() {
      setIsVisible(window.scrollY > 400);
    }

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });

    window.visualViewport?.addEventListener("scroll", updateVisibility, {
      passive: true,
    });
    window.visualViewport?.addEventListener("resize", updateVisibility, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.visualViewport?.removeEventListener("scroll", updateVisibility);
      window.visualViewport?.removeEventListener("resize", updateVisibility);
    };
  }, []);

  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => {
        const prefersReducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;

        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? "instant" : "smooth",
        });
      }}
      className={`fixed right-[calc(1rem+env(safe-area-inset-right,0px))] bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] z-50 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-[opacity,transform,background-color] duration-200 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:right-6 sm:bottom-6 ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-2 opacity-0"
      }`}
      tabIndex={isVisible ? 0 : -1}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="h-6 w-6"
      >
        <path
          d="M12 19V5m0 0L6 11m6-6 6 6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
