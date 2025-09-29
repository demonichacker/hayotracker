import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { AuthProvider } from "@/contexts/auth-context"
import { DataProvider } from "@/contexts/data-context"
import { ThemeProvider } from "@/contexts/theme-context"
import { PageLoader } from "../components/page-loader"
import "./globals.css"

export const metadata: Metadata = {
  title: "HayoTracker - Automated Invoicing & Smart Cashflow Forecasts",
  description:
    "The all-in-one finance dashboard for freelancers and small businesses. Track payments, predict your future.",
  generator: "v0.app",
}

export const viewport = 'width=device-width, initial-scale=1'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <ThemeProvider>
          <AuthProvider>
            <DataProvider>
              <PageLoader />
              <Suspense fallback={null}>{children}</Suspense>
            </DataProvider>
          </AuthProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
