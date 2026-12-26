import type { Metadata, Viewport } from "next";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import { OrderBagProvider } from "@/components/OrderBagProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/motion/ScrollProgress";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0f1419",
};

export const metadata: Metadata = {
  title: {
    default: "TSUKIMI 月見 — Craft Ramen & Japanese Kitchen",
    template: "%s · TSUKIMI Ramen",
  },
  description:
    "Slow-simmered 18-hour broths, daily-milled Hokkaido wheat noodles, and an intimate twelve-seat hinoki counter. Built with Next.js 15 App Router & Framer Motion.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "TSUKIMI",
  },
  openGraph: {
    title: "TSUKIMI 月見 — Craft Ramen & Japanese Kitchen",
    description:
      "Slow-simmered 18-hour broths, daily-milled Hokkaido wheat noodles, and late-night counter seats.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Noto+Serif+JP:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[var(--yuzu)] selection:text-[var(--sumi)]">
        <MotionConfig reducedMotion="user">
          <OrderBagProvider>
            <ScrollProgress />
            <Navbar />
            <main className="min-h-screen">{children}</main>
            <Footer />
          </OrderBagProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
