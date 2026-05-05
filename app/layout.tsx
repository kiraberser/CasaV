import type { Metadata, Viewport } from "next";
import "./globals.css";
import { metadataPrincipal, schemaLocalBusiness } from "@/marketing/seo";

export const metadata: Metadata = metadataPrincipal;

export const viewport: Viewport = {
  themeColor: "#0A0E13",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-MX">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schemaLocalBusiness),
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
