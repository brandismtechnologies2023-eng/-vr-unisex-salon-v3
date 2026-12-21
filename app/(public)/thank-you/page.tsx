import type { Metadata } from "next";
import Link from "next/link";
import { CircleCheck } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Thank You | ${siteConfig.name}`,
  description: "We've received your appointment request.",
  robots: { index: false, follow: false },
};

// Shown after the appointment form (home and contact pages) is sent.
export default function ThankYouPage() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center sm:py-28">
      <CircleCheck className="h-14 w-14 text-third" strokeWidth={1.5} />
      <h1 className="mt-5 text-3xl font-bold text-secondary sm:text-4xl">Thank You!</h1>
      <p className="mt-3 leading-relaxed text-zinc-600">
        We&apos;ve received your appointment request. Our team will contact you shortly to confirm it.
      </p>
      <p className="mt-6 text-sm text-zinc-500">
        Need it today?{" "}
        <a
          href={whatsappLink("Hi, I've just requested an appointment on your website. Is a slot available today?")}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-secondary underline underline-offset-4"
        >
          WhatsApp us
        </a>
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-secondary px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-secondary/90"
      >
        Back to Home
      </Link>
    </section>
  );
}
