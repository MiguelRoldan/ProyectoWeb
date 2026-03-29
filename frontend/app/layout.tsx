import "./globals.css"
import { Header } from "@/components/layout/Header"

export const metadata = {
  title: "Next.js UI",
  description: "Estructura de interfaz moderna",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <Header />
        {children}
      </body>
    </html>
  )
}
