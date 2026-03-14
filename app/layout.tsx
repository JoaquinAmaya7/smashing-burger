import type { Metadata } from "next"
import { Fredoka, Nunito } from "next/font/google"
import "./globals.css"

const displayFont = Fredoka({
  variable: "--font-display",
  subsets: ["latin"],
})

const bodyFont = Nunito({
  variable: "--font-body",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Smashing Burger",
  description: "Pedi tus burgers favoritas y mandá tu pedido por WhatsApp en segundos.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${displayFont.variable} ${bodyFont.variable} antialiased`}>
        {children}
      </body>
    </html>
  )
}
