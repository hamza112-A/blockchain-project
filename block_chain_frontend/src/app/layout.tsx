import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
// import { Analytics } from "@vercel/analytics/next"
// import { Toaster } from "@/components/ui/toaster"
import { Toaster } from "@/components/ui/toaster"
import { Suspense } from "react"
import "./globals.css"
import { ToastProviderCustom } from "@/hooks/use-toast"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Hamza Khan Blockchain",
  description: "Blockchain frontend application",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ToastProviderCustom>
          <Suspense fallback={null}>
            {children}
            <Toaster />
          </Suspense>
        </ToastProviderCustom>
        {/* <Analytics /> */}
      </body>
    </html>
  )
}
