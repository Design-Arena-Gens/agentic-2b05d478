import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  title: "Surprends-moi",
  description: "Une expérience web dynamique qui vous surprend à chaque interaction.",
  openGraph: {
    title: "Surprends-moi",
    description: "Explorez une mosaïque d'expériences interactives et d'instants inattendus.",
    url: "https://agentic-2b05d478.vercel.app",
    siteName: "Surprends-moi",
    locale: "fr_FR",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Surprends-moi",
    description: "Une expérience web dynamique qui vous surprend à chaque interaction."
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${space.variable}`}>
      <body className="min-h-screen bg-ink-900 text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
