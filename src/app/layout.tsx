import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Premium Dental Care | Your Smile, Our Priority",
  description: "Experience world-class dental care with advanced technology and expert professionals. We offer comprehensive services for a healthy, beautiful smile.",
  keywords: "dentist, dental care, premium dentistry, teeth whitening, dental implants, emergency dentist",
  openGraph: {
    title: "Premium Dental Care",
    description: "Experience world-class dental care with advanced technology.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable}`}>
        {children}
      </body>
    </html>
  );
}
