import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import Script from "next/script";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/shared/FloatingActions";
import "./globals.css";


const heading = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.aravalimarbles.co.in"),
  title: {
    default: "Aravali Marbles Purnea | Tiles, Pipes, Sanitaryware & Interiors",
    template: "%s | Aravali Marbles",
  },
  description:
    "Aravali Marbles in Purnea supplies floor and wall tiles, pipes and fittings, sanitaryware, faucets, plywood, tanks, adhesives, composite granite and interior design services across nearby Bihar.",
  keywords: [
    "Aravali Marbles",
    "Aravali Marbles Purnia",
    "Aravali Marbles Purnea",
    "Tiles Showroom",
    "tiles showroom Purnea",
    "Premium Tiles",
    "Marble & Granite",
    "Floor Tiles",
    "Wall Tiles",
    "Bathroom Tiles",
    "Kitchen Tiles",
    "Sanitary Ware",
    "Luxury Tiles",
    "Home Interior",
    "Interior Design",
    "Tiles Collection",
    "Purnea Tiles Shop",
    "Purnea Marble Shop",
    "Best Tiles Collection",
    "marble shop Purnia",
    "floor and wall tiles",
    "pipes and fittings",
    "sanitaryware and faucets",
    "water tanks",
    "composite granite",
    "interior designer Purnia",
    "अरावली मार्बल्स",
    "अरावली मार्बल्स पूर्णिया",
    "टाइल्स की दुकान",
    "टाइल्स की दुकान पूर्णिया",
    "प्रीमियम टाइल्स",
    "प्रीमियम टाइल्स पूर्णिया",
    "मार्बल और ग्रेनाइट",
    "मार्बल और ग्रेनाइट पूर्णिया",
    "फर्श की टाइल्स",
    "फर्श की टाइल्स पूर्णिया",
    "दीवार की टाइल्स",
    "दीवार की टाइल्स पूर्णिया",
    "बाथरूम टाइल्स",
    "बाथरूम टाइल्स पूर्णिया",
    "किचन टाइल्स",
    "किचन टाइल्स पूर्णिया",
    "सैनिटरी वेयर",
    "सैनिटरी वेयर पूर्णिया",
    "लग्जरी टाइल्स",
    "लग्जरी टाइल्स पूर्णिया",
    "घर की सजावट",
    "घर की सजावट पूर्णिया",
    "इंटीरियर डिजाइन",
    "इंटीरियर डिजाइन पूर्णिया",
    "आधुनिक टाइल्स कलेक्शन",
    "आधुनिक टाइल्स कलेक्शन पूर्णिया",
    "बेहतरीन मार्बल कलेक्शन",
    "बेहतरीन मार्बल कलेक्शन पूर्णिया",
    "पूर्णिया टाइल्स शोरूम",
    "पूर्णिया मार्बल्स",
    "Tiles ki Dukan",
    "Tiles ki Dukan Purnia",
    "Premium Tiles Purnia",
    "Marble aur Granite",
    "Marble aur Granite Purnia",
    "Farsh ki Tiles",
    "Farsh ki Tiles Purnia",
    "Deewar ki Tiles",
    "Deewar ki Tiles Purnia",
    "Bathroom Tiles Purnia",
    "Kitchen Tiles Purnia",
    "Sanitary Ware Purnia",
    "Luxury Tiles Purnia",
    "Ghar ki Sajawat",
    "Ghar ki Sajawat Purnia",
    "Interior Design Purnia",
    "Aadhunik Tiles Collection",
    "Aadhunik Tiles Collection Purnia",
    "Behtareen Marble Collection",
    "Behtareen Marble Collection Purnia",
    "Purnia Tiles Showroom",
    "Purnia Marbles",
  ],
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  applicationName: "Aravali Marbles",
  authors: [{ name: "Aravali Marbles", url: "https://www.aravalimarbles.co.in" }],
  creator: "Aravali Marbles",
  publisher: "Aravali Marbles",
  category: "Building materials and interior design",
  openGraph: {
    title: "Aravali Marbles Purnea | Tiles, Pipes, Sanitaryware & Interiors",
    description:
      "Visit Aravali Marbles for tiles, plumbing products, sanitaryware, plywood, tanks, adhesives, composite granite and interior design services in Purnea.",
    url: "/",
    type: "website",
    locale: "en_IN",
    siteName: "Aravali Marbles",
    images: [
      {
        url: "/og.png",
        width: 1734,
        height: 907,
        alt: "Aravali Marbles showroom and product collections in Purnea",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aravali Marbles Purnea",
    description:
      "Tiles, pipes, sanitaryware, plywood, tanks, adhesives, composite granite and interior designing services.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeGoodsStore"],
    name: "Aravali Marbles",
    url: "https://www.aravalimarbles.co.in",
    logo: "https://www.aravalimarbles.co.in/logo.jpeg",
    image: "https://www.aravalimarbles.co.in/og.png",
    telephone: ["+91-76540-02202", "+91-62039-00400"],
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "NH31, Near Bijendra Public School, Maranga",
      addressLocality: "Purnea",
      addressRegion: "Bihar",
      postalCode: "854303",
      addressCountry: "IN",
    },
    areaServed: ["Purnea", "Purnia", "Katihar", "Araria", "Kishanganj", "Madhepura", "Bhagalpur", "Bihar"],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "19:00",
      },
    ],
    sameAs: [
      "https://www.facebook.com/aravalimarbles.co.in/",
      "https://www.instagram.com/aravali.marbles/",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+91-76540-02202",
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["en", "hi"],
      },
      {
        "@type": "ContactPoint",
        telephone: "+91-62039-00400",
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["en", "hi"],
      },
    ],
    makesOffer: [
      "Floor and wall tiles",
      "Pipes and fittings",
      "Sanitaryware and faucets",
      "Plywood, laminates and doors",
      "Water tanks",
      "Tile adhesives and grouts",
      "Composite granite",
      "Interior designing",
    ],
  };

  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema).replace(/</g, "\\u003c") }}
        />
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '1727771195095068');
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1727771195095068&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        <Header />
        {children}
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
