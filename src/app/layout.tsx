import type { Metadata, Viewport } from "next";
import { Alata, Instrument_Sans, Spline_Sans_Mono } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteChromeGate } from "@/components/SiteChrome";
import { siteConfig } from "@/lib/site-config";

const CLARITY_PROJECT_ID = "zb7r4lb2wt";

const alata = Alata({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-alata",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const splineSansMono = Spline_Sans_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-spline-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Sites que vendem. Solução entregue quentinha.`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Sites profissionais no modelo Website as a Service (WaaS): contratação inicial transparente, mensalidade pré-paga fixa e portal do cliente pra acompanhar cada etapa.",
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: [
    "sites profissionais",
    "website as a service",
    "waas",
    "sites para pequenas empresas",
    "criação de site",
    "site com mensalidade",
    "MarmitaCode",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Sites que vendem.`,
    description:
      "Website as a Service para pequenos negócios: taxa inicial transparente, mensalidade pré-paga de R$ 47,90 e portal do cliente pra acompanhar seu projeto.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Sites que vendem.`,
    description:
      "Website as a Service para pequenos negócios: taxa inicial transparente, mensalidade pré-paga de R$ 47,90.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: { canonical: siteConfig.url },
};

export const viewport: Viewport = {
  themeColor: "#F8F9FA",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${alata.variable} ${instrumentSans.variable} ${splineSansMono.variable}`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <SiteHeader />
        <div className="pt-16">{children}</div>
        <SiteChromeGate>
          <SiteFooter />
        </SiteChromeGate>
        <Analytics />
        <Script id="ms-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");`}
        </Script>
      </body>
    </html>
  );
}
