import type { Metadata } from "next"
import "./globals.css"

import { Header } from "@/components/layout/Header"

export const metadata: Metadata = {
  metadataBase: new URL("https://nataliaymiguel.es"),

  title: "Natalia & Miguel 🤍",
  description:
    "¡Nos casamos! Descubre todos los detalles de nuestra boda y confirma tu asistencia.",

  openGraph: {
    title: "Natalia & Miguel 🤍",
    description:
      "24 de octubre de 2026 · ¡Nos hace muchísima ilusión compartir este día contigo!",
    url: "https://nataliaymiguel.es",
    siteName: "Natalia & Miguel",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "/images/principal_horizontal.jpeg",
        width: 1200,
        height: 630,
        alt: "Natalia & Miguel - 24 de octubre de 2026",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Natalia & Miguel 🤍",
    description: "24 de octubre de 2026 · ¡Nos casamos!",
    images: ["/images/principal_horizontal.jpeg"],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="bg-[#CAD7DE] text-slate-700">
        <Header />
        {children}
      </body>
    </html>
  )
}