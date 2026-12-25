import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SiteNav from "./_components/SiteNav";
import SiteFooter from "./_components/SiteFooter";
import DemoModalProvider from "./_components/DemoModal";
import Breadcrumb from "./_components/Breadcrumb";
import { Analytics } from "@vercel/analytics/next";

// Títulos en Space Grotesk, etiquetas en JetBrains Mono y cuerpo en DM Sans, en todo el sitio.
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Veris · Digital Trust Infrastructure",
  description:
    "Verifica datos. No documentos. Veris reemplaza el PDF por evidencia criptográfica — verificable en segundos.",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${body.variable} ${display.variable} ${mono.variable}`}>
      <body>
        <DemoModalProvider>
          <SiteNav />
          <Breadcrumb />
          {children}
          <SiteFooter />
        </DemoModalProvider>
        <Analytics />
      </body>
    </html>
  );
}
