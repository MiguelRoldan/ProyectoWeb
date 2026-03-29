"use client"

import { motion } from "framer-motion"

export default function Home() {
  return (
    <div className="flex flex-col items-center text-center">
      
      {/* HERO */}
      <section className="min-h-[80vh] flex flex-col items-center justify-center gap-6">
        
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-sm uppercase tracking-widest text-gray-500"
        >
          Nos casamos
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-4xl sm:text-5xl md:text-6xl font-light"
        >
          Miguel & [Nombre]
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-gray-600"
        >
          15 de Junio de 2026
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <a
            href="#confirmacion"
            className="mt-4 inline-block rounded-lg border px-6 py-3 text-sm hover:bg-black hover:text-white transition"
          >
            Confirmar asistencia
          </a>
        </motion.div>

      </section>

    </div>
  )
}