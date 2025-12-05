import type React from "react"
import type { Metadata } from "next"
import { Press_Start_2P } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _pressStart2P = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Open Source Defender - Boss Rush Card Battle",
  description: "Defend the open source world from Big Tech bosses in this retro card battle game!",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-mono antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
