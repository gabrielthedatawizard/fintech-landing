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
    "Review products, stock, marketplace orders, and in-store sales from your existing SokoX business.",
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
