import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import { getSeoSettings } from "@/lib/content/seo-settings";
import { getSetting } from "@/lib/content/settings";
import { OPENAI_PIXEL_ID } from "@/lib/openai-pixel";

// Only the weights the UI actually uses — 300/800 were loaded but never
// applied, costing two extra render-blocking font files.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const GTM_ID = "GTM-NCM5VKP7";

// Dynamic so the admin panel's "Search engine visibility" toggle takes effect
// without a redeploy. Applies to every page unless a page overrides it.
export async function generateMetadata(): Promise<Metadata> {
  const [{ allowIndexing }, meta] = await Promise.all([
    getSeoSettings(),
    getSetting("siteMeta"),
  ]);
  return {
    title: `${siteConfig.name} | ${meta.titleSuffix}`,
    description: meta.description ?? siteConfig.description,
    robots: allowIndexing
      ? { index: true, follow: true }
      : { index: false, follow: false },
  };
}

// Root layout is intentionally bare (just html/body/font). The public site
// chrome (navbar/footer) lives in app/(public)/layout.tsx; the admin panel
// has its own shell in app/vddbinew/layout.tsx.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <head>
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`,
          }}
        />
        {/* OpenAI Pixel — one setup script per page */}
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(w,d,s,u){if(w.oaiq)return;var q=function(){q.q.push(arguments)};q.q=[];w.oaiq=q;var j=d.createElement(s);j.async=1;j.src=u;var f=d.getElementsByTagName(s)[0];f.parentNode.insertBefore(j,f);}(window,document,"script","https://bzrcdn.openai.com/sdk/oaiq.min.js");oaiq("init",{pixelId:"${OPENAI_PIXEL_ID}",debug:true});`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {children}
        {/* Adds the ad source (UTMs) to WhatsApp messages at tap time. */}
        <Script src="/js/vr-wa-utm.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
