import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Canvas Bag — Custom Bulk Apparel, Bags & Hospitality Merch",
  description:
    "Order custom-branded caps, t-shirts, jerseys, trousers, beer mug sleeves, food delivery bags, restaurant uniforms, crossbody bags, and short bags in bulk with your own logo.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <body className="font-sans antialiased bg-white text-brand-obsidian selection:bg-brand-lime selection:text-brand-obsidian">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
