import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const brandFont = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-brand",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SokoX Business — Inventory, orders and sales in one view",
  description:
    "Review inventory, marketplace orders and in-store sales in your existing SokoX business workspace.",
  generator: "8B Templates",
  openGraph: {
    type: "website",
    title: "SokoX Business — Inventory, orders and sales in one view",
    description:
      "Review inventory, marketplace orders and in-store sales in your existing SokoX business workspace.",
  },
  twitter: { card: "summary" },
};

const motionGate = "if (matchMedia('(prefers-reduced-motion: no-preference)').matches && CSS.supports('animation-timeline: view()')) document.documentElement.setAttribute('data-8b-live', '');";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preload" href="https://fonts.gstatic.com/s/hostgrotesk/v5/co3BmWBnlCJ3U42vbbfdwMjZpFjm.woff2" as="font" type="font/woff2" crossOrigin="" />
        <script dangerouslySetInnerHTML={{ __html: motionGate }} />
      </head>
      <body className={brandFont.variable}>{children}</body>
    </html>
  );
}
