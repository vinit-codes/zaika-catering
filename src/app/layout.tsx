import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ZAIQA Catering Service | Premium Catering in Kolkata",
  description:
    "Custom catering for weddings, parties, corporate events and special celebrations in Kolkata. Plan your menu with ZAIQA Catering Service.",
  keywords: [
    "catering service Kolkata",
    "wedding caterer Kolkata",
    "party catering Kolkata",
    "Mughlai catering Kolkata",
    "ZAIQA Catering Service",
  ],
  openGraph: {
    title: "ZAIQA Catering Service | Taste Made Memorable",
    description:
      "Premium food, thoughtful presentation and customised catering for celebrations across Kolkata.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "ZAIQA Catering Service",
    description:
      "Custom catering for weddings, parties and special events in Kolkata.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable}`}>{children}</body>
    </html>
  );
}
