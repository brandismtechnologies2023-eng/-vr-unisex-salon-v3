import Link from "next/link";
import { footer, landingConfig, telHref } from "@/lib/landing/ladies-hair";
import { Wrap } from "./ui";

// The landing page's own footer. Only the Privacy Policy link is kept. The
// bottom padding leaves room for the sticky contact bar below 1100px.
export default function LandingFooter() {
  return (
    <footer className="bg-(--lh-navy) pt-[26px] pb-[calc(86px+env(safe-area-inset-bottom))] text-[13.5px] text-(--lh-paper)/80 wide:pb-6">
      <Wrap className="grid gap-2.5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-x-8">
        <div>
          <p>
            <strong className="font-medium tracking-[.04em] text-(--lh-paper)">{landingConfig.salonName}</strong>
          </p>
          <address className="not-italic">{landingConfig.address}</address>
          <p>
            <a href={telHref} data-track="phone" data-placement="footer" className="text-(--lh-paper) underline">
              {landingConfig.phoneDisplay}
            </a>
            {" · "}
            <a href={`mailto:${landingConfig.email}`} className="text-(--lh-paper) underline">
              {landingConfig.email}
            </a>
          </p>
        </div>
        <nav aria-label="Legal" className="flex flex-wrap gap-x-4">
          <Link
            href="/privacy-policy"
            className="inline-flex min-h-10 items-center text-(--lh-paper) underline underline-offset-4"
          >
            Privacy Policy
          </Link>
        </nav>
        <p className="text-xs text-(--lh-paper)/55 md:col-span-full">
          © {new Date().getFullYear()} {footer.copyright}
        </p>
      </Wrap>
    </footer>
  );
}
