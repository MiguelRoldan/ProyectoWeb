"use client"

import { motion } from "framer-motion"
import { MapPinned } from "lucide-react"
export default function Home() {
  return (
    <div className="w-full">

      {/* HERO FULL WIDTH */}
{/* HERO */}
<section className="relative min-h-screen flex items-center justify-center overflow-hidden">

  {/* Fondo móvil */}
  <div
    className="absolute inset-0 bg-cover bg-center lg:hidden"
    style={{ backgroundImage: "url('/images/principal_2.jpeg')" }}
  />

  {/* Fondo escritorio */}
  <div
    className="absolute inset-0 hidden lg:block bg-contain bg-center bg-no-repeat bg-black"
    style={{ backgroundImage: "url('/images/principal_horizontal.jpeg')" }}
  />

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/45" />

  {/* Contenido */}
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{
      duration: 1.4,
      ease: "easeOut",
    }}
    className="relative z-10 flex flex-col items-center text-center text-white px-6"
  >

    <p className="uppercase tracking-[0.45em] text-sm text-white/80 mb-6">
      Nos casamos
    </p>

    <h1 className="font-corsiva text-6xl sm:text-7xl lg:text-8xl leading-none">
      Natalia y Miguel
    </h1>

    <div className="w-24 h-px bg-white/60 my-8" />

    <p className="uppercase tracking-[0.35em] text-lg text-white/90">
      24 Octubre 2026
    </p>

    <motion.a
      href="#confirmacion"
      whileHover={{
        scale: 1.05,
      }}
      whileTap={{
        scale: 0.98,
      }}
      className="
        mt-12
        rounded-full
        border
        border-white/70
        px-10
        py-4
        uppercase
        tracking-[0.25em]
        text-xs
        backdrop-blur-sm
        transition-all
        duration-500
        hover:bg-white
        hover:text-black
      "
    >
      Confirmar asistencia
    </motion.a>

  </motion.div>

  {/* Indicador Scroll */}
  <motion.div
    animate={{
      y: [0, 10, 0],
    }}
    transition={{
      repeat: Infinity,
      duration: 2,
    }}
    className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/70"
  >

    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="28"
      height="28"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19 9l-7 7-7-7"
      />
    </svg>

  </motion.div>

</section>


      {/* CEREMONIA + BANQUETE CON FONDO CONTINUO */}
      <div
        className="bg-repeat bg-[length:800px] bg-center"
        style={{ backgroundImage: "url('/images/fondo.jpeg')" }}
      >

        {/* CEREMONIA */}
        {/* CEREMONIA */}
      <motion.section
        id="ceremonia"
        className="relative py-28 text-white"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{
          duration: 1,
          ease: "easeOut",
        }}
      >

        {/* Oscurecer fondo */}
        <div className="absolute inset-0 bg-black/55" />

        {/* Contenido */}
        <div className="relative mx-auto max-w-3xl px-6 text-center">

          <p className="uppercase tracking-[0.35em] text-sm text-white/70 mb-4">
            Nuestro gran día
          </p>

          <h2 className="font-corsiva text-6xl mb-6">
            Ceremonia
          </h2>

          {/* Línea decorativa */}
          <div className="flex justify-center mb-10">
            <div className="w-24 h-px bg-white/50" />
          </div>

          {/* Lugar */}
          <h3 className="text-2xl font-light tracking-wide">
            Iglesia de Santo Domingo de Silos
          </h3>

          <p className="mt-6 text-lg tracking-widest">
            12:30 h
          </p>

          <p className="mt-3 text-white/80">
            Cta. de la Iglesia
          </p>

          <p className="text-white/80">
            45440 Villaminaya (Toledo)
          </p>

          {/* Botón */}
          <a
            href="https://maps.google.com/?q=Iglesia+de+Santo+Domingo+de+Silos+Villaminaya"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex
              items-center
              gap-3
              mt-12
              border
              border-white/50
              rounded-full
              px-8
              py-3
              text-xs
              uppercase
              tracking-[0.25em]
              hover:bg-white
              hover:text-black
              transition-all
              duration-500
            "
          >
            Ver ubicación
          </a>

        </div>

      </motion.section>


        {/* BANQUETE */}
        {/* BANQUETE */}
        <motion.section
          id="banquete"
          className="relative py-28"
          initial={{
            opacity: 0,
            scale: 0.95,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.9,
            ease: "easeOut",
          }}
        >

          {/* Separador elegante */}
          <div className="flex justify-center mb-12">
            <span className="text-white text-3xl opacity-80">
              ✦
            </span>
          </div>

          <div className="mx-auto max-w-3xl px-6">

            {/* Tarjeta */}
            <div
              className="
                bg-white/75
                backdrop-blur-xl
                rounded-3xl
                shadow-2xl
                border
                border-white/40
                p-12
                text-center
              "
            >

              {/* Título */}
              <h2 className="font-corsiva text-5xl text-gray-800">
                Banquete
              </h2>

              {/* Línea decorativa */}
              <div className="w-20 h-px bg-gray-300 mx-auto my-8" />

              {/* Lugar */}
              <p className="text-2xl text-gray-700">
                Posada de la Cal
              </p>

              {/* Hora */}
              <p className="mt-3 uppercase tracking-[0.25em] text-sm text-gray-500">
                14:00 h
              </p>

              {/* Dirección */}
              <p className="mt-8 text-gray-600 leading-7">
                Ctra. N-401, Km 103
                <br />
                45450 Toledo
              </p>

              {/* Texto */}
              <p className="mt-10 max-w-xl mx-auto text-gray-600 leading-8 italic">
                Después de la ceremonia continuaremos la celebración con una comida
                llena de momentos inolvidables, brindis y muchas ganas de compartir
                este día tan especial junto a todos vosotros.
              </p>

              {/* Botón Google Maps */}
              <a
                href="https://maps.google.com/?q=Posada+de+la+Cal+Toledo"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex
                  items-center
                  gap-3
                  mt-12
                  rounded-full
                  border
                  border-gray-300
                  px-8
                  py-3
                  text-sm
                  uppercase
                  tracking-[0.20em]
                  text-gray-700
                  hover:bg-gray-900
                  hover:text-white
                  hover:border-gray-900
                  transition-all
                  duration-500
                "
              >
                <MapPinned size={18} />
                Cómo llegar
              </a>

            </div>

          </div>

        </motion.section>

        {/* CONFIRMACIÓN */}
        <motion.section
          id="confirmacion"
          className="bg-white py-32"
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
        >

          <div className="mx-auto max-w-2xl px-6">


            {/* Cabecera */}

            <div className="text-center">

              <h2 className="font-corsiva text-6xl text-gray-800">
                Confirmación
              </h2>


              <div className="w-20 h-px bg-gray-300 mx-auto my-8" />


              <p className="
                text-gray-500
                leading-8
                max-w-lg
                mx-auto
              ">
                Nos haría mucha ilusión contar con vuestra presencia.
                Por favor, confirmad vuestra asistencia antes del
                1 de septiembre de 2026.
              </p>

            </div>



            {/* FORMULARIO */}

            <form
              className="
                mt-20
                space-y-10
              "
            >


              {/* Nombre */}

              <div>

                <label
                  className="
                    block
                    text-xs
                    uppercase
                    tracking-[0.25em]
                    text-gray-400
                    mb-3
                  "
                >
                  Nombre y apellidos
                </label>


                <input
                  type="text"
                  className="
                    w-full
                    border-b
                    border-gray-300
                    py-3
                    outline-none
                    text-gray-700
                    focus:border-gray-700
                    transition
                  "
                />

              </div>



              {/* Asistencia */}

              <div>

                <label
                  className="
                    block
                    text-xs
                    uppercase
                    tracking-[0.25em]
                    text-gray-400
                    mb-3
                  "
                >
                  Confirmación de asistencia
                </label>


                <select
                  className="
                    w-full
                    border-b
                    border-gray-300
                    py-3
                    bg-transparent
                    outline-none
                    text-gray-700
                  "
                >

                  <option>
                    Sí asistiré
                  </option>

                  <option>
                    No podré asistir
                  </option>

                </select>


              </div>



              {/* Invitados */}

              <div>

                <label
                  className="
                    block
                    text-xs
                    uppercase
                    tracking-[0.25em]
                    text-gray-400
                    mb-5
                  "
                >
                  Invitados
                </label>


                <div className="space-y-5">


                  <input
                    type="text"
                    placeholder="Nombre invitado"
                    className="
                      w-full
                      border-b
                      border-gray-300
                      py-3
                      outline-none
                    "
                  />


                  <button
                    type="button"
                    className="
                      text-sm
                      text-gray-500
                      hover:text-gray-900
                      transition
                    "
                  >
                    + Añadir invitado
                  </button>


                </div>

              </div>



              {/* Menú */}

              <div>

                <label
                  className="
                    block
                    text-xs
                    uppercase
                    tracking-[0.25em]
                    text-gray-400
                    mb-5
                  "
                >
                  Tipo de menú
                </label>


                <div className="space-y-4 text-gray-600">


                  <label className="flex gap-3 items-center">
                    <input
                      type="radio"
                      name="menu"
                    />
                    Menú normal
                  </label>


                  <label className="flex gap-3 items-center">
                    <input
                      type="radio"
                      name="menu"
                    />
                    Menú vegetariano
                  </label>


                  <label className="flex gap-3 items-center">
                    <input
                      type="radio"
                      name="menu"
                    />
                    Menú infantil
                  </label>


                </div>

              </div>



              {/* Alergias */}

              <div>

                <label
                  className="
                    block
                    text-xs
                    uppercase
                    tracking-[0.25em]
                    text-gray-400
                    mb-3
                  "
                >
                  Alergias e intolerancias
                </label>


                <textarea
                  rows={3}
                  className="
                    w-full
                    border-b
                    border-gray-300
                    py-3
                    outline-none
                    resize-none
                  "
                />

              </div>



              {/* Observaciones */}

              <div>

                <label
                  className="
                    block
                    text-xs
                    uppercase
                    tracking-[0.25em]
                    text-gray-400
                    mb-3
                  "
                >
                  Observaciones
                </label>


                <textarea
                  rows={3}
                  className="
                    w-full
                    border-b
                    border-gray-300
                    py-3
                    outline-none
                    resize-none
                  "
                />

              </div>



              {/* Botón */}

              <div className="pt-8 text-center">

                <button
                  type="submit"
                  className="
                    rounded-full
                    bg-gray-900
                    text-white
                    px-12
                    py-4
                    uppercase
                    tracking-[0.25em]
                    text-xs
                    hover:bg-gray-700
                    transition-all
                    duration-500
                  "
                >
                  Confirmar asistencia
                </button>

              </div>



            </form>


          </div>


        </motion.section>

        
      </div>


    </div>
  )
}