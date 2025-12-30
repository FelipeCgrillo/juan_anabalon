import type { Metadata } from "next";
import { Geist, Geist_Mono, Pacifico } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const pacifico = Pacifico({
  weight: "400",
  variable: "--font-signature",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Juan Anabalón | Fotógrafo Profesional",
  description: "Fotografía de Novios, Bautizos y Retratos. Capturando momentos reales, emociones genuinas y detalles que cuentan historias.",
  keywords: ["fotografía", "fotógrafo", "novios", "matrimonios", "bautizos", "retratos", "Juan Anabalón"],
  authors: [{ name: "Juan Anabalón" }],
  openGraph: {
    title: "Juan Anabalón | Fotógrafo Profesional",
    description: "Capturando momentos reales, emociones genuinas y detalles que cuentan historias.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${pacifico.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );

}
