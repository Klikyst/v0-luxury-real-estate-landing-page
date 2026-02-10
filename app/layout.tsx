import React from "react"
import type { Metadata, Viewport } from "next"
import { Geist } from "next/font/google"
import { Playfair_Display } from "next/font/google"
import { SpeedInsights } from "@vercel/speed-insights/next"

import "./globals.css"

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title:
    "Elena Vance | Auckland's #1 Luxury Real Estate Agent | 30-Day Guaranteed Sale",
  description:
    "Sell your Auckland suburban estate in 30 days or pay $0 commission. Elena Vance delivers 104% list-to-sale price with a legally-backed guarantee. Claim your free valuation today.",
  keywords: [
    "Auckland real estate",
    "luxury homes Auckland",
    "guaranteed home sale",
    "Elena Vance",
    "suburban estates",
    "sell my house Auckland",
  ],
  openGraph: {
    title: "Your Estate Sold in 30 Days. Guaranteed. | Elena Vance",
    description:
      "Auckland's most trusted closer. $185M+ in total sales. Claim your guaranteed valuation.",
    type: "website",
    locale: "en_NZ",
    images: [{ url: "/images/hero-bg.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Elena Vance | Guaranteed Luxury Home Sales in Auckland",
    description:
      "Sell your suburban estate in 30 days or pay $0 commission.",
  },
}

export const viewport: Viewport = {
  themeColor: "#1B3022",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-NZ" className={`${geistSans.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased overflow-x-hidden">
        {children}
        <SpeedInsights />
      </body>
    </html>
  )
}
