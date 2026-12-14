"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";
import type ReCAPTCHAType from "react-google-recaptcha";
import { THANK_YOU_PATH, booking, telHref, waLink } from "@/lib/landing/ladies-hair";
import { ATTRIBUTION_PARAMS, PENDING_LEAD_KEY, trackLanding } from "@/lib/landing/track";
import { trackAppointmentScheduled, trackLeadCreated } from "@/lib/openai-pixel";
import { PhoneIcon, WaIcon, btn } from "./ui";

// Google's reCAPTCHA script is large, so it loads only with the sheet.
const ReCAPTCHA = dynamic(() => import("react-google-recaptcha"), {
  ssr: false,
}) as unknown as typeof import("react-google-recaptcha").default;

type Field = "name" | "phone" | "service";
type Errors = Partial<Record<Field, string>>;

function validate(values: { name: string; cc: string; phone: string; service: string }): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name.";

  const cc = values.cc.trim();
  let digits = values.phone.replace(/[\s\-()]/g, "");
  if (!/^\+\d{1,4}$/.test(cc)) errors.phone = "Please check the country code, e.g. +971.";
  else if (!digits) errors.phone = "Please enter your mobile number.";
  else if (!/^\d+$/.test(digits)) errors.phone = "Please enter digits only.";
  else if (cc === "+971") {
    digits = digits.replace(/^0/, "");
    if (!/^5\d{8}$/.test(digits) && !/^[2-9]\d{7}$/.test(digits)) {
      errors.phone = "Please enter a valid UAE number, e.g. 50 123 4567.";
    }
  } else if (digits.length < 6 || digits.length > 14) errors.phone = "Please check the number.";

  if (!values.service) errors.service = "Please choose a service.";
  return errors;
}

const inputClass =
  "w-full min-h-12 appearance-none rounded-[3px] border border-[rgba(38,41,57,.3)] bg-white px-3 py-2.5 text-base focus:border-(--lh-navy) focus:outline-2 focus:outline-offset-0 focus:outline-[rgba(141,90,69,.35)] aria-invalid:border-(--lh-error)";
const labelClass = "text-[13px] leading-[1.2] font-medium";
const errorClass = "text-[12.5px] text-(--lh-error)";

// Booking request: a bottom sheet on phones, a centred modal from 768px.
// Every "Book" CTA (data-book) opens it. The request goes to /api/contact
// like the site's main form (stored in the admin panel and emailed to the
// salon), then the visitor lands on the thank-you page.
export default function BookingSheet() {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const started = useRef(false);
  const recaptchaRef = useRef<ReCAPTCHAType>(null);
  const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  const [values, setValues] = useState({ name: "", cc: "+971", phone: "", service: "", date: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<{ kind: "idle" | "sending" | "ok" | "error"; text: string }>({ kind: "idle", text: "" });
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
  const [minDate, setMinDate] = useState("");

  const open = useCallback((trigger: HTMLElement | null) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    lastTrigger.current = trigger;
    if (!dialog.open) dialog.showModal();
    document.documentElement.classList.add("is-booking");
    trackLanding("booking_form_open", { cta_placement: trigger?.getAttribute("data-placement") });
    setTimeout(() => formRef.current?.querySelector<HTMLInputElement>("input[name=name]")?.focus(), 60);
  }, []);

  const close = () => dialogRef.current?.close();

  useEffect(() => {
    const now = new Date();
    setMinDate(new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10));

    const onClick = (event: MouseEvent) => {
      const trigger = (event.target as Element | null)?.closest?.("[data-book]") as HTMLElement | null;
      if (!trigger) return;
      event.preventDefault();
      open(trigger);
    };
    document.addEventListener("click", onClick);
    if (window.location.hash === "#book") open(null);

    const dialog = dialogRef.current;
    const onClose = () => {
      document.documentElement.classList.remove("is-booking");
      lastTrigger.current?.focus({ preventScroll: true });
    };
    dialog?.addEventListener("close", onClose);
    return () => {
      document.removeEventListener("click", onClick);
      dialog?.removeEventListener("close", onClose);
      document.documentElement.classList.remove("is-booking");
    };
  }, [open]);

  const update = (field: keyof typeof values, value: string) => {
    if (!started.current) {
      started.current = true;
      trackLanding("form_start", { form_id: "booking_sheet" });
    }
    const next = { ...values, [field]: value };
    setValues(next);
    // Errors show on submit, then clear as each field is corrected.
    if (submitted) setErrors(validate(next));
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = (["name", "phone", "service"] as Field[]).find((f) => found[f]);
      formRef.current?.querySelector<HTMLElement>(`[name=${first}]`)?.focus();
      setStatus({ kind: "error", text: "Please check the highlighted fields." });
      return;
    }
    if (recaptchaSiteKey && !recaptchaToken) {
      setStatus({ kind: "error", text: "Please tick “I'm not a robot” to send your request." });
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const attribution: Record<string, string> = {};
    for (const key of ATTRIBUTION_PARAMS) {
      const value = params.get(key);
      if (value) attribution[key] = value.slice(0, 200);
    }

    setStatus({ kind: "sending", text: "Sending your request…" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "ladies-hair-landing",
          name: values.name.trim(),
          phone: `${values.cc.trim()}${values.phone.replace(/[\s\-()]/g, "").replace(/^0/, "")}`,
          service: values.service,
          date: values.date || undefined,
          attribution,
          recaptchaToken,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));

      // Same conversion signals as the site's main appointment form.
      trackLeadCreated();
      trackAppointmentScheduled();
      const w = window as unknown as { dataLayer?: unknown[] };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({ event: "appointment_form_success" });
      try {
        sessionStorage.setItem(PENDING_LEAD_KEY, JSON.stringify({ service: values.service, ts: Date.now() }));
      } catch {
        /* private mode: the thank-you page just won't count it */
      }
      setStatus({ kind: "ok", text: "Request sent. Taking you to the confirmation page…" });
      setTimeout(() => router.push(THANK_YOU_PATH), 350);
    } catch {
      setStatus({ kind: "error", text: "Sorry, we couldn't send your request. Please try again, or message us on WhatsApp." });
      trackLanding("form_error", { form_id: "booking_sheet" });
      setRecaptchaToken(null);
      recaptchaRef.current?.reset();
    }
  };

  const sending = status.kind === "sending" || status.kind === "ok";

  return (
    <dialog
      ref={dialogRef}
      id="book"
      aria-labelledby="lh-bk-h"
      onClick={(e) => {
        if (e.target === dialogRef.current) close(); // backdrop
      }}
      className="mx-auto mt-auto mb-0 max-h-[calc(100dvh-24px)] w-full max-w-full overflow-auto rounded-t-[14px] border-0 bg-(--lh-paper) p-0 text-(--lh-navy) backdrop:bg-[rgba(20,22,32,.55)] open:animate-[lh-up_.22s_ease-out] md:m-auto md:w-[min(480px,calc(100%-48px))] md:rounded-md"
    >
      <div className="px-4 pt-2.5 pb-[calc(18px+env(safe-area-inset-bottom))] md:px-7 md:py-6">
        <div className="mx-auto mb-2.5 h-1 w-10 rounded-sm bg-[rgba(38,41,57,.2)] md:hidden" aria-hidden />
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="lh-bk-h" className="text-[28px]">
              {booking.title}
            </h2>
            <p className="mt-1 text-[12.5px] text-(--lh-muted)">{booking.note}</p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="-mt-1.5 -mr-2.5 grid h-11 w-11 flex-none cursor-pointer place-items-center border-0 bg-transparent text-[26px] leading-none"
          >
            ×
          </button>
        </div>

        <form ref={formRef} onSubmit={onSubmit} noValidate className="mt-3.5 grid gap-3">
          <div className="grid gap-[5px]">
            <label htmlFor="lh-f-name" className={labelClass}>
              Name
            </label>
            <input
              id="lh-f-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={values.name}
              onChange={(e) => update("name", e.target.value)}
              aria-invalid={!!errors.name}
              aria-describedby="lh-e-name"
              className={inputClass}
            />
            {errors.name && <p id="lh-e-name" className={errorClass}>{errors.name}</p>}
          </div>

          <div className="grid gap-[5px]">
            <span id="lh-l-tel" className={labelClass}>
              Mobile / WhatsApp number
            </span>
            <div className="grid grid-cols-[78px_minmax(0,1fr)] gap-2">
              <input
                name="cc"
                type="tel"
                inputMode="tel"
                autoComplete="tel-country-code"
                maxLength={5}
                aria-label="Country code"
                value={values.cc}
                onChange={(e) => update("cc", e.target.value)}
                aria-invalid={!!errors.phone}
                className={inputClass}
              />
              <input
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                placeholder="50 123 4567"
                required
                value={values.phone}
                onChange={(e) => update("phone", e.target.value)}
                aria-labelledby="lh-l-tel"
                aria-invalid={!!errors.phone}
                aria-describedby="lh-e-phone"
                className={inputClass}
              />
            </div>
            {errors.phone && <p id="lh-e-phone" className={errorClass}>{errors.phone}</p>}
          </div>

          <div className="grid gap-[5px]">
            <label htmlFor="lh-f-service" className={labelClass}>
              Preferred hair service
            </label>
            <div className="relative">
              <select
                id="lh-f-service"
                name="service"
                required
                value={values.service}
                onChange={(e) => update("service", e.target.value)}
                aria-invalid={!!errors.service}
                aria-describedby="lh-e-service"
                className={`${inputClass} pr-9`}
              >
                <option value="">Choose a service</option>
                {booking.serviceOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2" aria-hidden />
            </div>
            {errors.service && <p id="lh-e-service" className={errorClass}>{errors.service}</p>}
          </div>

          <div className="grid gap-[5px]">
            <label htmlFor="lh-f-date" className={labelClass}>
              Preferred date <span className="font-normal text-(--lh-muted)">(optional)</span>
            </label>
            <input
              id="lh-f-date"
              name="date"
              type="date"
              min={minDate}
              value={values.date}
              onChange={(e) => update("date", e.target.value)}
              className={inputClass}
            />
          </div>

          {recaptchaSiteKey && (
            <div className="flex min-h-[78px] justify-center">
              <ReCAPTCHA
                ref={recaptchaRef}
                sitekey={recaptchaSiteKey}
                onChange={(token) => setRecaptchaToken(token)}
                onExpired={() => setRecaptchaToken(null)}
              />
            </div>
          )}

          <button
            type="submit"
            disabled={sending}
            aria-busy={status.kind === "sending"}
            data-track="book"
            data-placement="booking_submit"
            className={btn("navy", "w-full disabled:pointer-events-none disabled:opacity-70")}
          >
            {status.kind === "sending" ? "Sending…" : "Request Appointment"}
          </button>
          {status.text && (
            <p
              role="status"
              aria-live="polite"
              className={`text-[13.5px] ${status.kind === "error" ? "text-(--lh-error)" : status.kind === "ok" ? "text-(--lh-ok)" : ""}`}
            >
              {status.text}
            </p>
          )}
          <p className="text-xs text-(--lh-muted)">
            {booking.privacy}{" "}
            <Link href="/privacy-policy" className="text-(--lh-navy) underline">
              Privacy Policy
            </Link>
          </p>
          <div className="grid grid-cols-2 gap-2">
            <a href={waLink()} target="_blank" rel="noopener" data-track="whatsapp" data-placement="booking_sheet" className={btn("wa", "w-full")}>
              <WaIcon />
              WhatsApp
            </a>
            <a href={telHref} data-track="phone" data-placement="booking_sheet" className={btn("ghost", "w-full")}>
              <PhoneIcon />
              Call
            </a>
          </div>
        </form>
      </div>
    </dialog>
  );
}
