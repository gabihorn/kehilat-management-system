import type React from "react"
import type { Metadata } from "next"
import { Inter, Noto_Sans_Hebrew as Hebrew } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })
const hebrewFont = Hebrew({
  subsets: ["hebrew"],
  variable: "--font-hebrew",
})

export const metadata: Metadata = {
  title: "Kehilat Management Suite",
  description: "Comprehensive community management system for Jewish communities",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${hebrewFont.variable}`}>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
