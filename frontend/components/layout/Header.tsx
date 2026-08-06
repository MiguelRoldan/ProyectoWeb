"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Cormorant_Garamond, Montserrat } from "next/font/google"

const titleFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
})

const bodyFont = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
})

export function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
    }

    window.addEventListener("scroll", onScroll)

    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8">

        <div className="flex justify-between items-center h-20">

          <h1
            className={`${titleFont.className} text-3xl tracking-[0.18em] ${
              scrolled ? "text-slate-700" : "text-white"
            }`}
          >
            Natalia & Miguel
          </h1>

          <nav
            className={`${bodyFont.className} hidden md:flex items-center gap-10 uppercase text-xs tracking-[0.30em] ${
              scrolled ? "text-slate-600" : "text-white"
            }`}
          >
            <Link href="#ceremonia">Ceremonia</Link>

            <Link href="#banquete">Celebración</Link>

            <Link href="#confirmacion">Confirmar</Link>
          </nav>

        </div>

      </div>

      <div
        className={`h-px transition-all duration-500 ${
          scrolled ? "bg-slate-200" : "bg-white/20"
        }`}
      />

    </header>
  )
}