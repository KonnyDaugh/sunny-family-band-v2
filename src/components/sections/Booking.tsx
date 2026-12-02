"use client";

import Container from "@/components/ui/Container";
import BookingFields from "@/components/ui/BookingFields";
import { useEffect, useRef, useState, type SubmitEvent } from "react";
import { useBooking } from "@/components/booking/BookingProvider";
import { dictionaries } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locales";

type BookingResponse = {
  ok?: unknown;
  message?: unknown;
};

function isBookingResponse(value: unknown): value is BookingResponse {
  return typeof value === "object" && value !== null;
}

export default function Booking({ locale }: { locale: Locale }) {
  const { selectProgram } = useBooking();
  const text = dictionaries[locale].booking;
  const sendingRef = useRef(false);
  const messageRef = useRef<HTMLParagraphElement>(null);
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (status === "success" || status === "error") {
      messageRef.current?.focus();
    }
  }, [message, status]);

  function getServerError(serverMessage: unknown): string {
    if (typeof serverMessage !== "string") {
      return text.error;
    }

    const rateLimitMatch = serverMessage.match(
      /^Please wait (\d+) seconds before sending another enquiry\.$/,
    );

    if (rateLimitMatch) {
      return text.rateLimit(Number(rateLimitMatch[1]));
    }

    return text.serverErrors[serverMessage] ?? text.error;
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (sendingRef.current) return;

    const form = event.currentTarget;
    const nameInput = form.elements.namedItem("name");
    const emailInput = form.elements.namedItem("email");

    if (
      !(nameInput instanceof HTMLInputElement) ||
      !(emailInput instanceof HTMLInputElement)
    ) {
      setStatus("error");
      setMessage(text.error);
      return;
    }

    nameInput.setCustomValidity(
      nameInput.value.trim() ? "" : text.validation.requiredName,
    );
    emailInput.setCustomValidity(
      !emailInput.value.trim()
        ? text.validation.requiredEmail
        : emailInput.validity.typeMismatch
          ? text.validation.invalidEmail
          : "",
    );

    if (!form.reportValidity()) {
      setStatus("error");
      setMessage(text.validation.summary);
      return;
    }

    const formData = new FormData(form);

    sendingRef.current = true;
    setStatus("sending");
    setMessage(text.sending);

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 60_000);

    try {
      const response = await fetch("/api/booking.php", {
        method: "POST",
        body: formData,
        signal: controller.signal,
      });

      const result: unknown = await response.json();

      if (!response.ok || !isBookingResponse(result) || result.ok !== true) {
        setStatus("error");
        setMessage(
          isBookingResponse(result)
            ? getServerError(result.message)
            : text.error,
        );
        return;
      }

      form.reset();
      selectProgram("");

      setStatus("success");
      setMessage(text.success);
    } catch {
      setStatus("error");
      setMessage(text.networkError);
    } finally {
      window.clearTimeout(timeout);
      sendingRef.current = false;
    }
  }

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="py-12 lg:py-16"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div>
            <p className="text-xs uppercase tracking-[0.2em]">
              {text.eyebrow}
            </p>

            <h2
              id="booking-heading"
              className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
            >
              {text.heading}
            </h2>

            <p className="mt-6 max-w-md text-lg leading-relaxed">
              {text.description}
            </p>

            <p className="mt-4 max-w-md leading-relaxed">
              {text.reassurance}
            </p>
          </div>

          <form
            lang={locale}
            noValidate
            onSubmit={handleSubmit}
            onInput={(event) => {
              if (event.target instanceof HTMLInputElement) {
                event.target.setCustomValidity("");
              }
            }}
            aria-labelledby="booking-heading"
            aria-busy={status === "sending"}
            className="min-w-0 rounded-2xl border border-border p-6 sm:p-8"
          >
            <p className="mb-6 text-sm">
              {text.requiredNote}
            </p>

            <fieldset disabled={status === "sending"} className="min-w-0">
              <BookingFields locale={locale} />
            </fieldset>

            <button
                type="submit"
                disabled={status === "sending"}
                className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-wait disabled:opacity-50 sm:w-auto"
            >
              {status === "sending" ? text.sending : text.submit}
            </button>

            <p
              ref={messageRef}
              tabIndex={status === "success" || status === "error" ? -1 : undefined}
              role={status === "error" ? "alert" : "status"}
              aria-live={status === "error" ? "assertive" : "polite"}
              aria-atomic="true"
              className={`mt-3 rounded-lg text-sm ${
                message
                  ? status === "error"
                    ? "border border-red-300 bg-red-50 px-4 py-3 text-red-800"
                    : status === "success"
                      ? "border border-primary/30 bg-sunshine/20 px-4 py-3 text-foreground"
                      : "text-foreground"
                  : ""
              }`}
            >
              {message}
            </p>
          </form>
        </div>
      </Container>
    </section>
  );
}