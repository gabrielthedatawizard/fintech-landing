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
  title: "Nasaq — A clearer way to move your money",
  description:
    "A thoughtful everyday money account for spending, saving, and sending with more confidence.",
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
