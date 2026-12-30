import type { Metadata, Viewport } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";


const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});


const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  title: {
    default: "Craftora | Furniture, Upholstery & Interiors",
    template: "%s | Craftora",
  },
  description:
    "Bespoke furniture, tailored upholstery and interior woodwork made for your home.",
  keywords: [
    "Craftora",
    "bespoke furniture",
    "custom upholstery",
    "interior woodwork",
    "made-to-measure furniture",
  ],
  openGraph: {
    title: "Craftora | Made to belong",
    description:
      "Furniture and considered interiors, shaped around your space and the way you live.",
    type: "website",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1020,
        height: 768,
        alt: "Warm, made-to-measure kitchen cabinetry",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Craftora | Made to belong",
    description:
      "Furniture and considered interiors, shaped around your space and the way you live.",
  },
  icons: {
    icon: "/logos/lo.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#29231e",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${montserrat.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}