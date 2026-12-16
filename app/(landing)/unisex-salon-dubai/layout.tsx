import localFont from "next/font/local";
import ContactClickTracker from "@/components/shared/ContactClickTracker";
import UnisexFooter from "@/components/landing/unisex/UnisexFooter";
import UnisexHeader from "@/components/landing/unisex/UnisexHeader";
import UnisexTracker from "@/components/landing/unisex/UnisexTracker";

// "Option C: Client Concept" ad landing page, with its own header, footer,
// fonts and colours. Like the ladies' hair page it sits outside the site's
// (public) layout, so neither layout's chrome shows on the other's pages.
// Fonts are the same files as the ladies' hair page. Base styles sit in
// @layer base so Tailwind utilities (margins, colours) override them.

const lcSerif = localFont({
  src: [
    { path: "../ladies-hair-service-package/fonts/cg-500.woff2", weight: "500 600", style: "normal" },
    { path: "../ladies-hair-service-package/fonts/cg-500i.woff2", weight: "500", style: "italic" },
  ],
  variable: "--lc-serif",
  display: "swap",
});

const lcSans = localFont({
  src: "../ladies-hair-service-package/fonts/jost.woff2",
  weight: "400 600",
  variable: "--lc-sans",
  display: "swap",
});

const pageCss = `
html,body{overflow-x:clip}
html{scroll-behavior:smooth;scroll-padding-top:60px}
@layer base{
.lc{--lc-navy:#262939;--lc-navy-2:#1d2030;--lc-paper:#fbf8f4;--lc-ivory:#f3ede4;--lc-champagne:#e9dccb;--lc-muted:#6a6870;--lc-line:rgba(38,41,57,.14);--lc-line-d:rgba(251,248,244,.18);--lc-rose:#efc1af;--lc-rose-deep:#8d5a45;--lc-wa:#25d366;--lc-wa-ink:#0b2615;font:400 16px/1.5 var(--lc-sans),"Helvetica Neue",Arial,sans-serif;color:var(--lc-navy);background:var(--lc-paper);min-height:100vh;display:flex;flex-direction:column}
:where(.lc) :where(h1,h2){margin:0;font-family:var(--lc-serif),"Times New Roman",serif;font-weight:500;line-height:1.02;letter-spacing:-.01em}
:where(.lc) :where(h1,h2) em{font-style:italic;color:var(--lc-rose)}
.lc :focus-visible{outline:2px solid var(--lc-rose);outline-offset:3px}
}
@keyframes lc-nudge{0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.lc *{animation:none!important;transition:none!important}}
`;

export default function UnisexLandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`lc ${lcSerif.variable} ${lcSans.variable}`}>
      <style>{pageCss}</style>
      <UnisexHeader />
      <main id="top" className="flex-1">
        {children}
      </main>
      <UnisexFooter />
      <UnisexTracker />
      <ContactClickTracker />
    </div>
  );
}
