import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Aethera Bio | Quantum Bio-Agricultural Systems",
  description: "Re-engineering crop resilience and biosystem dynamics through atmospheric genetic intelligence and quantum bio-agriculture.",
  keywords: ["agricultural innovation", "bio-engineering", "crop genetics", "quantum agriculture", "Aethera Bio", "sustainable farming", "future tech"],
  authors: [{ name: "Aethera Bio Creative Division" }],
  openGraph: {
    title: "Aethera Bio | Quantum Bio-Agricultural Systems",
    description: "Re-engineering crop resilience and biosystem dynamics through atmospheric genetic intelligence and quantum bio-agriculture.",
    url: "https://aethera.bio",
    siteName: "Aethera Bio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aethera Bio | Quantum Bio-Agricultural Systems",
    description: "Re-engineering crop resilience and biosystem dynamics through atmospheric genetic intelligence and quantum bio-agriculture.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="antialiased bg-obsidian text-gray-100">
        <SmoothScroll>
          <CustomCursor />
          <Navbar />
          <div className="relative min-h-screen">
            {children}
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
