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
  title: "SokoX Business — Clear inventory for independent shops",
  description:
    "Keep products, orders, and restocks in one clear inventory workspace for small shops.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <body className={brandFont.variable}>{children}</body>
    </html>
  );
}
