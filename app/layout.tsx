import type { Metadata, Viewport } from "next";
import {
  Fraunces,
  Inter_Tight,
  Space_Mono,
  Oswald,
  Saira,
  Nunito,
  Barlow_Condensed,
} from "next/font/google";
import "./globals.css";
import { metadataPrincipal, schemaLocalBusiness, schemaFAQ } from "@/marketing/seo";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-fraunces",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter-tight",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

const saira = Saira({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-saira",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-nunito",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

export const metadata: Metadata = metadataPrincipal;

export const viewport: Viewport = {
  themeColor: "#1B7A3D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const fontVariables = [
    fraunces.variable,
    interTight.variable,
    spaceMono.variable,
    oswald.variable,
    saira.variable,
    nunito.variable,
    barlowCondensed.variable,
  ].join(" ");

  return (
    <html lang="es-MX" className={fontVariables}>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schemaLocalBusiness),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schemaFAQ),
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
