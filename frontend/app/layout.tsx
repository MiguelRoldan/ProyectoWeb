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
      <body className="bg-[#CAD7DE] text-slate-700">
      <Header />
      {children}
      </body>
    </html>
  )
}
