"use client"

import { motion } from "framer-motion"

export default function Home() {
  return (
    <div className="w-full">

      {/* HERO FULL WIDTH */}
      <section className="relative h-screen w-full flex items-center justify-center">

        {/* Imagen fondo */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/principal.jpeg')" }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Contenido */}
        <div className="relative z-10 flex flex-col items-center text-center gap-6 text-white px-4">

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-sm uppercase tracking-widest text-white/80"
          >
            Nos casamos
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-4xl sm:text-5xl md:text-6xl font-light"
          >
            Natalia & Miguel
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-white/80 text-lg"
          >
            24 de Octubre de 2026
          </motion.p>

          <motion.a
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            href="#confirmacion"
            className="mt-4 inline-block rounded-lg border border-white px-6 py-3 text-sm hover:bg-white hover:text-black transition"
          >
            Confirmar asistencia
          </motion.a>

        </div>

      </section>
      {/* CEREMONIA */}
      <section
        className="py-20 bg-repeat bg-[length:400px]"
        style={{ backgroundImage: "url('/images/fondo.jpeg')" }}
      >

        <div className="mx-auto max-w-3xl px-6">

          <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg p-10 text-center">

            <h2 className="text-3xl font-light mb-6">
              Ceremonia
            </h2>

            <p className="text-gray-700 mb-2">
              Iglesia de San Juan
            </p>

            <p className="text-gray-700 mb-2">
              17:00h
            </p>

            <p className="text-gray-500 text-sm">
              Dirección pendiente de confirmar
            </p>

          </div>

        </div>

      </section>

      <section className="relative py-20">

  {/* Imagen */}
  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{ backgroundImage: "url('/images/fondo.jpeg')" }}
  />

  {/* Overlay claro */}
  <div className="absolute inset-0 bg-white/80" />

  {/* Contenido */}
  <div className="relative mx-auto max-w-3xl px-4 text-center">

    <h2 className="text-3xl font-light mb-6">
      Ceremonia
    </h2>

    <p className="text-gray-700 mb-2">
      Iglesia de San Juan
    </p>

    <p className="text-gray-700 mb-2">
      17:00h
    </p>

    <p className="text-gray-500 text-sm">
      Dirección pendiente de confirmar
    </p>

  </div>
</section>

<section className="relative py-20 text-white">

  {/* Imagen */}
  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{ backgroundImage: "url('/images/fondo.jpeg')" }}
  />

  {/* Degradado */}
  <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-transparent" />

  {/* Contenido */}
  <div className="relative mx-auto max-w-3xl px-4 text-center">

    <h2 className="text-3xl font-light mb-6">
      Ceremonia
    </h2>

    <p className="mb-2">
      Iglesia de San Juan
    </p>

    <p className="mb-2">
      17:00h
    </p>

    <p className="text-sm text-white/80">
      Dirección pendiente de confirmar
    </p>

  </div>
</section>
<section
  className="py-20 bg-cover bg-center"
  style={{ backgroundImage: "url('/images/fondo.jpeg')" }}
>

  {/* Contenido centrado */}
  <div className="mx-auto max-w-3xl px-6">

    {/* Caja blanca */}
    <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg p-10 text-center">

      <h2 className="text-3xl font-light mb-6">
        Ceremonia
      </h2>

      <p className="text-gray-700 mb-2">
        Iglesia de San Juan
      </p>

      <p className="text-gray-700 mb-2">
        17:00h
      </p>

      <p className="text-gray-500 text-sm">
        Dirección pendiente de confirmar
      </p>

    </div>

  </div>

</section>
      {/* BANQUETE */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-3xl px-4 text-center">

          <h2 className="text-3xl font-light mb-6">
            Banquete
          </h2>

          <p className="text-gray-600 mb-2">
            Posada de la Cal
          </p>

          <p className="text-gray-600 mb-2">
            14:00h
          </p>

          <p className="text-gray-500 text-sm">
            Celebración y comida
          </p>

        </div>
      </section>

    </div>
  )
}