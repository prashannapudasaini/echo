import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MagneticCursor } from "@/components/animations/MagneticCursor";
import "./globals.css";

// Enforce a single font globally
const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "EchoForge Labs | Digital Engineering Studio",
  description: "Transforming your vision into reality with cutting-edge technology.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // Apply the font variable to both sans and mono utility classes in Tailwind
    <html lang="en" className={`${inter.variable} font-sans antialiased`}>
      <body suppressHydrationWarning>
        <SmoothScroll>
          <MagneticCursor />
          <Header />
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}