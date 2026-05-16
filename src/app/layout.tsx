import type { Metadata } from "next";
import { Inter, Bodoni_Moda } from "next/font/google";
import { MobileBar } from "@/components/MobileBar";
import { PageFade } from "@/components/PageFade";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const display = Bodoni_Moda({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "FED by Made — Modern Bistro, Locally Sourced Flavors",
  description:
    "Balinese-owned Restaurant and Bar in Seminyak's Creative Hub. Open Wednesday – Sunday, 6pm – 11pm.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${display.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-paper text-ink">
        <MobileBar />
        <PageFade>{children}</PageFade>
      </body>
    </html>
  );
}
