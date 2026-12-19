import type React from "react"
import type { Metadata } from "next"
import { Inter, Merriweather, Caveat } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script"
import "./globals.css"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ScrollToTopProvider } from "@/components/scroll-to-top-provider"
import { Toaster } from "@/components/ui/toaster"
import { getContactContent } from "@/lib/content"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const caveat = Caveat({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-caveat" })
const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-merriweather",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://campmoses.org"),
  title: "Camp Moses - Discover Nature, Rediscover Your Soul",
  description:
    "A sanctuary family camp and retreat center in Tapaz, Capiz. Experience life-changing retreats, youth camps, and connect with God in nature.",
  keywords: ["camp", "retreat", "family camp", "Tapaz", "Capiz", "Philippines", "youth ministry", "christian retreat"],
  authors: [{ name: "Camp Moses" }],
  openGraph: {
    title: "Camp Moses - Discover Nature, Rediscover Your Soul",
    description: "A sanctuary family camp and retreat center in Tapaz, Capiz",
    type: "website",
    siteName: "Camp Moses",
    images: [
      {
        url: "/og-social-card.png",
        width: 1200,
        height: 630,
        alt: "Camp Moses - Discover Nature, Rediscover Your Soul",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Camp Moses - Discover Nature, Rediscover Your Soul",
    description: "A sanctuary family camp and retreat center in Tapaz, Capiz",
    images: ["/og-social-card.png"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const contact = getContactContent()

  // Structured Data for Organization and WebSite
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://campmoses.org/#organization",
        name: "Camp Moses",
        url: "https://campmoses.org",
        logo: {
          "@type": "ImageObject",
          url: "https://campmoses.org/logo/Camp%20Moses%20Logo.png",
          width: 400,
          height: 400,
        },
        sameAs: [
          contact.facebookUrl,
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: `+63-${contact.phone}`,
          contactType: "customer service",
          areaServed: "PH",
          availableLanguage: "English",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Tapaz",
          addressRegion: "Capiz",
          addressCountry: "PH",
        },
        description: "A Christian retreat center dedicated to facilitating life-changing experiences where people can encounter God, strengthen family bonds, and find renewal in the beauty of His creation.",
        foundingDate: "2010",
        nonprofitStatus: "Nonprofit501c3",
      },
      {
        "@type": "WebSite",
        "@id": "https://campmoses.org/#website",
        url: "https://campmoses.org",
        name: "Camp Moses - Christian Retreat Center",
        description: "Experience life-changing Christian retreats at Camp Moses in Tapaz, Capiz, Philippines. Family camps, youth programs, and spiritual renewal in nature with God.",
        publisher: {
          "@id": "https://campmoses.org/#organization",
        },
        potentialAction: {
          "@type": "SearchAction",
          target: "https://campmoses.org/search?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
    ],
  }

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body suppressHydrationWarning className={`${inter.className} ${merriweather.variable} ${caveat.variable} font-sans antialiased`}>
        <ScrollToTopProvider>
          <Navbar />
          {children}
          <Footer />
          <Analytics />
          {process.env.NEXT_PUBLIC_GA_ID && (
            <>
              <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
                strategy="afterInteractive"
              />
              <Script id="google-analytics" strategy="afterInteractive">
                {`
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
                `}
              </Script>
            </>
          )}
          <Toaster />
        </ScrollToTopProvider>
      </body>
    </html>
  )
}
