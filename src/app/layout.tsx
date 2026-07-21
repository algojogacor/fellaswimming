import type { Metadata } from "next";
import { Bricolage_Grotesque, Newsreader } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Fella Swimming — Belajar Renang dengan Percaya Diri",
  description:
    "Program belajar renang untuk membantu peserta berkembang dengan lebih nyaman, terarah, dan percaya diri. Tersedia untuk berbagai usia, dari toddler hingga dewasa.",
  keywords: [
    "les renang",
    "belajar berenang",
    "kursus renang",
    "Fella Swimming",
    "kelas renang anak",
    "kelas renang dewasa",
  ],
  authors: [{ name: "Fella Swimming" }],
  icons: {
    icon: [{ url: "/logo.svg", type: "image/svg+xml" }],
    shortcut: ["/logo.svg"],
  },
  openGraph: {
    title: "Fella Swimming — Belajar Renang dengan Percaya Diri",
    description:
      "Program belajar renang yang dirancang untuk membantu setiap peserta berkembang secara bertahap, nyaman, dan sesuai dengan kemampuannya.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fella Swimming",
    description: "Belajar renang dengan lebih nyaman, terarah, dan percaya diri.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${newsreader.variable} ${bricolage.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
