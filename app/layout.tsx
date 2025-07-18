
import "./globals.css";
import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ClientSessionProvider } from "@/components/ClientSessionProvider"; // Ajusta la ruta
import { AuthProvider } from "@/context/auth-context";
import { CartProvider } from "@/context/cart-context";
import Footer from "@/components/nav/footer";
import LayoutWrapper from "@/components/LayoutWrapper";
import { WebPushProvider } from "@/context/web-push-context";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "ClimbGear - Premium Climbing Equipment",
  description:
    "Your trusted partner for climbing adventures. Shop premium climbing gear, ropes, harnesses, and safety equipment.",
  keywords: ["climbing gear", "climbing equipment", "ropes", "harnesses", "climbing shoes", "outdoor gear"],
  authors: [{ name: "ClimbGear Team" }],
  creator: "ClimbGear",
  publisher: "ClimbGear",
  manifest: "/manifest.json",
  icons: {
    apple: [
      {
        rel: "icon",
        url: "/carabiner_icon.svg",
        type: "image/svg+xml",
      },
    ],
    other: [
      {
        rel: "icon",
        url: "/carabiner_icon.svg",
        type: "image/svg+xml",
      },
    ],
  },
  
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://climbgear.com",
    title: "ClimbGear - Premium Climbing Equipment",
    description:
      "Your trusted partner for climbing adventures. Shop premium climbing gear, ropes, harnesses, and safety equipment.",
    siteName: "ClimbGear",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ClimbGear - Premium Climbing Equipment",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ClimbGear - Premium Climbing Equipment",
    description:
      "Your trusted partner for climbing adventures. Shop premium climbing gear, ropes, harnesses, and safety equipment.",
    images: ["/og-image.jpg"],
    creator: "@climbgear",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/carabiner_icon.svg" />
        <meta name="theme-color" content="#10b981" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased">
        <ClientSessionProvider>
          <AuthProvider>
            <WebPushProvider>
              <CartProvider>
                <LayoutWrapper>{children}</LayoutWrapper>
                <Footer />
              </CartProvider>
            </WebPushProvider>
          </AuthProvider>
        </ClientSessionProvider>
      </body>
    </html>
  );
}