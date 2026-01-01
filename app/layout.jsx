import "./globals.css";
import { Inter, Fraunces } from "next/font/google";

const fontSans = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const fontDisplay = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

export const metadata = {
  title: "Quick Dry Cleaner | Premium Dry Cleaning & Laundry (India)",
  description:
    "Quick Dry Cleaner offers premium dry cleaning, laundry, stain removal, and pressing with fast turnaround. Call or WhatsApp for pickup & delivery.",
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Quick Dry Cleaner",
    telephone: "+91 9891666919",
    url: "https://example.com",
    sameAs: [],
  };

  return (
    <html lang="en" className={`${fontSans.variable} ${fontDisplay.variable}`.trim()}>
      <body className="min-h-dvh bg-white text-slate-900 antialiased font-sans">
        {children}

        <script
          type="application/ld+json"
          // JSON-LD should be a string.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
