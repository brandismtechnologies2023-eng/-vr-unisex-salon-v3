import localFont from "next/font/local";
import ContactClickTracker from "@/components/shared/ContactClickTracker";
import LandingFooter from "@/components/landing/ladies-hair/LandingFooter";
import LandingHeader from "@/components/landing/ladies-hair/LandingHeader";
import LandingTracker from "@/components/landing/ladies-hair/LandingTracker";

// Ad landing page with its own header, footer, fonts and colours. It sits in
// the (landing) route group, outside the site's (public) layout, so the
// site's navbar, footer and floating buttons don't appear here — and this
// header/footer appear nowhere else.

const lhSerif = localFont({
  src: [
    { path: "./fonts/cg-500.woff2", weight: "500 600", style: "normal" },
    { path: "./fonts/cg-500i.woff2", weight: "500", style: "italic" },
  ],
  variable: "--lh-serif",
  display: "swap",
});

const lhSans = localFont({
  src: "./fonts/jost.woff2",
  weight: "400 600",
  variable: "--lh-sans",
  display: "swap",
});

// Design tokens and base type for this page only. html/body use clip instead
// of the site's overflow-x: hidden, which would stop the header sticking.
const pageCss = `
html,body{overflow-x:clip}
html{scroll-padding-top:76px}
.lh{--lh-navy:#262939;--lh-navy-2:#2f3346;--lh-paper:#fbf8f4;--lh-ivory:#f3ede4;--lh-champagne:#e9dccb;--lh-ink-soft:#4b4d5c;--lh-muted:#6a6870;--lh-line:rgba(38,41,57,.13);--lh-line-d:rgba(251,248,244,.16);--lh-rose:#efc1af;--lh-rose-deep:#8d5a45;--lh-wa:#25d366;--lh-wa-ink:#0b2615;--lh-error:#a3322a;--lh-ok:#1f6b3c;font:400 16px/1.5 var(--lh-sans),"Helvetica Neue",Arial,sans-serif;color:var(--lh-navy);background:var(--lh-paper);min-height:100vh;display:flex;flex-direction:column}
.lh h1,.lh h2,.lh h3{margin:0;font-family:var(--lh-serif),"Times New Roman",serif;font-weight:500;line-height:1.05;letter-spacing:-.005em}
.lh :focus-visible{outline:2px solid var(--lh-rose-deep);outline-offset:2px}
@keyframes lh-up{from{transform:translateY(30px);opacity:0}to{transform:none;opacity:1}}
@media (min-width:768px){@keyframes lh-up{from{transform:translateY(12px);opacity:0}to{transform:none;opacity:1}}}
@media (prefers-reduced-motion:reduce){.lh *{animation:none!important;transition:none!important}}
`;

export default function LadiesHairLandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`lh ${lhSerif.variable} ${lhSans.variable}`}>
      <style>{pageCss}</style>
      <LandingHeader />
      <main id="top" className="flex-1">
        {children}
      </main>
      <LandingFooter />
      <LandingTracker />
      <ContactClickTracker />
    </div>
  );
}
