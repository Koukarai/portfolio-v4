import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";
import Nav from "@/components/Nav";
import ThemeProvider from "@/components/ThemeProvider";
import { site } from "@/data/content";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Terrence | Full-stack developer in Enugu",
  description:
    "I build websites and apps for businesses in Nigeria, including the bookings, payments and dashboards behind them.",
  // og:title, og:description and og:image are filled in automatically. The
  // first two from the fields above, the image from app/opengraph-image.tsx.
  // Only the fields Next cannot infer are set here; declaring `images` would
  // override the generated one.
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: site.url,
    siteName: "Terrence",
  },
  icons: {
    icon: "/icon-black-square.png",
    shortcut: "/icon-black-square.png",
    apple: "/icon-black-square.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col bg-background text-foreground antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <MotionProvider>
            <Nav />
            <main className="flex flex-1 flex-col">{children}</main>
            <Footer />
          </MotionProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
