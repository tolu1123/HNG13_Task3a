import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import AppFooter from "@/components/AppFooter";
import { Toaster } from "@/components/ui/sonner";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Audiophile",
  description: "Your one-stop ecommerce shop for high-quality audio gear",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${manrope.variable} antialiased`}
      >
        {/* <AppHeader /> */}
        {children}
        <AppFooter />
        <Toaster theme="light" className="toaster group font-manrope!" />
      </body>
    </html>
  );
}
