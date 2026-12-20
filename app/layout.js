import { Fraunces, Figtree } from "next/font/google";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import { OG_IMAGE_URL, SITE_URL } from "../lib/site";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  style: ["normal", "italic"],
});
const body = Figtree({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Happy New Year 2027",
  description: "Wishing you a wonderful upcoming New Year 2027 - and a gift for you.",
  icons: {
    icon: [{ url: "/stk-coding-icon.png", type: "image/png" }],
    shortcut: ["/stk-coding-icon.png"],
    apple: [{ url: "/stk-coding-icon.png", type: "image/png" }],
  },
  openGraph: {
    title: "Happy New Year 2027",
    description: "Wishing you a wonderful upcoming New Year 2027 - and a gift for you.",
    url: "/",
    siteName: "STK Coding",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: OG_IMAGE_URL,
        secureUrl: OG_IMAGE_URL,
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "Happy New Year 2027 client celebration",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Happy New Year 2027",
    description: "Wishing you a wonderful upcoming New Year 2027 - and a gift for you.",
    images: [OG_IMAGE_URL],
  },
};

export const viewport = { themeColor: "#02030f", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <header className="globalOfferStrip" aria-label="Wish sender offer">
          <p>Create Wish Sender for Your Business <strong>₹499</strong></p>
          <Link className="globalHomeLink" href="/">Go to Home</Link>
          <a href="https://wa.me/7978166025" target="_blank" rel="noopener noreferrer">Contact</a>
        </header>
        <div className="appContent">{children}</div>
        <footer className="globalOfferFooter">
          <Link href="/gift-and-offer">
            <svg className="giftOfferIcon" viewBox="0 0 24 24" aria-hidden="true">
              <path className="giftOfferBox" d="M3 9h18v12H3z" />
              <path className="giftOfferRibbon" d="M11 9h2v12h-2zM3 12h18v2H3z" />
              <path className="giftOfferBow" d="M12 9H8.7C6.7 9 5.5 7.8 5.5 6.5S6.5 4.5 7.7 4.5c2 0 3.5 2.1 4.3 4.5Zm0 0h3.3c2 0 3.2-1.2 3.2-2.5S17.5 4.5 16.3 4.5c-2 0-3.5 2.1-4.3 4.5Z" />
            </svg>
            <span>Explore Newyear offer</span>
          </Link>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
