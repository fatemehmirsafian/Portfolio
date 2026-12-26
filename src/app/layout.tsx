import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, Vazirmatn } from "next/font/google";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-vazirmatn",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "فاطمه میرصفیان | معمار — Fatemeh Mirsafian | Architect",
  description:
    "پورتفولیوی تخصصی فاطمه میرصفیان در زمینه معماری، طراحی نما، طراحی داخلی و طراحی ویلا | Portfolio of Fatemeh Mirsafian specializing in Architecture, Facade Design, Interior Design, and Villa Design.",
  keywords: [
    "Fatemeh Mirsafian",
    "فاطمه میرصفیان",
    "معماری",
    "طراحی نما",
    "طراحی داخلی",
    "طراحی ویلا",
    "Architecture",
    "Facade Design",
    "Interior Design",
    "Villa Design",
  ],
  openGraph: {
    title: "Fatemeh Mirsafian | Architecture • Facade • Interior • Villa",
    description:
      "Selected architectural works in contemporary residences, bespoke facades, minimalist interiors, and private villas.",
    type: "website",
    images: ["/images/villa-lavasan.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} ${plusJakartaSans.variable} ${cormorantGaramond.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-obsidian text-ivory antialiased">
        {children}
      </body>
    </html>
  );
}
