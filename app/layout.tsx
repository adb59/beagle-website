import type { Metadata } from "next"
import { Inter, Space_Grotesk } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/layout/Header"
import { BeagleBotWidget } from "@/components/Chatbot/BeagleBotWidget"
import Script from "next/script"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Beagle AI Solutions | AI Automation for B2B Companies",
  description:
    "We design, deploy, and orchestrate autonomous AI agents that handle workflows, ops, and customer-facing tasks. Service-as-a-Software model delivering working systems, not reports.",
  keywords: [
    "AI automation",
    "AI agents",
    "voice AI",
    "workflow automation",
    "B2B AI consulting",
    "n8n",
    "enterprise AI",
  ],
  openGraph: {
    title: "Beagle AI Solutions | AI Automation for B2B Companies",
    description:
      "Agents of transformation for your business. We deliver working AI systems, not reports.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Beagle AI Solutions | AI Automation for B2B Companies",
    description:
      "Agents of transformation for your business. We deliver working AI systems, not reports.",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased">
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
        <Script
          src="https://assets.calendly.com/assets/external/widget.js"
          strategy="lazyOnload"
        />
        <Header />
        <main className="pt-16">{children}</main>
        <BeagleBotWidget />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Beagle AI Solutions",
              url: "https://beagleaisolutions.com",
              description:
                "B2B AI automation consulting. We design, deploy, and orchestrate autonomous AI agents using a Service-as-a-Software model.",
              slogan: "Agents of transformation for your business",
              knowsAbout: [
                "AI Automation",
                "AI Agents",
                "Voice AI",
                "Workflow Automation",
                "n8n",
                "Enterprise AI Implementation",
              ],
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "Sales",
                email: "info@beaglecorp.com",
              },
            }),
          }}
        />
      </body>
    </html>
  )
}
