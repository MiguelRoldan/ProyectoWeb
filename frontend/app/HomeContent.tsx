"use client"

import { motion } from "framer-motion"
import { MapPinned } from "lucide-react"
import { useEffect, useState } from "react"

const menus = [
  "Menú normal",
  "Menú vegetariano",
  "Menú vegano",
  "Menú infantil",
]

type Companion = {
  nombre: string
  menu: string
  alergias: string
}

type Invitacion = {
  id: number
  codigo: string
  nombre: string
  max_invitados: number
}

type HomeContentProps = {
  codigo: string
}

export default function HomeContent({
  codigo,
}: HomeContentProps) {
  // =========================
  // ESTADOS
  // =========================

  const [invitacion, setInvitacion] =
    useState<Invitacion | null>(null)

  const [loadingInvitacion, setLoadingInvitacion] =
    useState(true)

  const [companions, setCompanions] = useState(0)

  const [asistencia, setAsistencia] = useState("")

  const [sentAttendance, setSentAttendance] =
    useState("")

  const [nombre, setNombre] = useState("")

  const [menu, setMenu] =
    useState("Menú normal")

  const [alergias, setAlergias] =
    useState("")

  const [observaciones, setObservaciones] =
    useState("")

  const [acompanantes, setAcompanantes] =
    useState<Companion[]>([])

  const [sending, setSending] =
    useState(false)

  const [sent, setSent] =
    useState(false)

  const [error, setError] =
    useState("")

  const [timeLeft, setTimeLeft] = useState<{
    days: number
    hours: number
    minutes: number
    seconds: number
  } | null>(null)

  // =========================
  // CUENTA ATRÁS
  // =========================

  useEffect(() => {
    const weddingDate = new Date(
      "2026-10-24T12:30:00"
    ).getTime()

    const updateCountdown = () => {
      const now = new Date().getTime()
      const difference = weddingDate - now

      if (difference <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        })

        return
      }

      const days = Math.floor(
        difference /
          (1000 * 60 * 60 * 24)
      )

      const hours = Math.floor(
        (difference /
          (1000 * 60 * 60)) %
          24
      )

      const minutes = Math.floor(
        (difference /
          (1000 * 60)) %
          60
      )

      const seconds = Math.floor(
        (difference / 1000) % 60
      )

      setTimeLeft({
        days,
        hours,
        minutes,
        seconds,
      })
    }

    updateCountdown()

    const interval = setInterval(
      updateCountdown,
      1000
    )

    return () =>
      clearInterval(interval)
  }, [])

  // =========================
  // CARGAR INVITACIÓN
  // =========================

  useEffect(() => {
    const cargarInvitacion = async () => {
      setLoadingInvitacion(true)
      setInvitacion(null)
      setError("")

      if (!codigo) {
        setLoadingInvitacion(false)
        return
      }

      try {
        const codigoLimpio =
          codigo.trim()

        if (!codigoLimpio) {
          setLoadingInvitacion(false)
          return
        }

        /*
         * IMPORTANTE:
         *
         * El navegador NO consulta Supabase directamente.
         *
         * La petición pasa por:
         *
         *   navegador
         *       ↓
         *   /api/invitacion
         *       ↓
         *   Supabase SERVICE ROLE
         *
         * La SERVICE_ROLE_KEY nunca llega
         * al navegador.
         */

        const response = await fetch(
          `/api/invitacion?codigo=${encodeURIComponent(
            codigoLimpio
          )}`,
          {
            method: "GET",
            cache: "no-store",
          }
        )

        const data =
          await response.json()

        if (!response.ok) {
          throw new Error(
            data.error ||
              "No se encontró la invitación."
          )
        }

        if (
          !data.invitacion ||
          typeof data.invitacion.id !==
            "number" ||
          typeof data.invitacion.codigo !==
            "string" ||
          typeof data.invitacion.nombre !==
            "string" ||
          typeof data.invitacion
            .max_invitados !==
            "number"
        ) {
          throw new Error(
            "La respuesta de la invitación no es válida."
          )
        }

        setInvitacion(
          data.invitacion
        )
      } catch (error) {
        console.error(
          "Error cargando invitación:",
          error
        )

        setInvitacion(null)
      } finally {
        setLoadingInvitacion(false)
      }
    }

    cargarInvitacion()
  }, [codigo])

  // =========================
  // CAMBIO DE ACOMPAÑANTES
  // =========================

  const handleCompanionsChange = (
    number: number
  ) => {
    if (!invitacion) {
      setCompanions(0)
      setAcompanantes([])
      return
    }

    const maxCompanions = Math.max(
      invitacion.max_invitados - 1,
      0
    )

    const safeNumber = Math.min(
      Math.max(number, 0),
      maxCompanions
    )

    setCompanions(safeNumber)

    setAcompanantes((current) => {
      const updated = [...current]

      while (
        updated.length < safeNumber
      ) {
        updated.push({
          nombre: "",
          menu: "Menú normal",
          alergias: "",
        })
      }

      return updated.slice(
        0,
        safeNumber
      )
    })
  }

  // =========================
  // CAMBIO DE DATOS ACOMPAÑANTE
  // =========================

  const updateCompanion = (
    index: number,
    field: keyof Companion,
    value: string
  ) => {
    setAcompanantes((current) => {
      if (!current[index]) {
        return current
      }

      const updated = [...current]

      updated[index] = {
        ...updated[index],
        [field]: value,
      }

      return updated
    })
  }

  // =========================
  // CAMBIO DE ASISTENCIA
  // =========================

  const handleAttendanceChange = (
    value: string
  ) => {
    setAsistencia(value)

    if (
      value === "No podré asistir"
    ) {
      setCompanions(0)
      setAcompanantes([])
      setMenu("Menú normal")
      setAlergias("")
      setObservaciones("")
    }
  }

  // =========================
  // ENVÍO DEL FORMULARIO
  // =========================

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault()

    setError("")

    if (sending) {
      return
    }

    if (!invitacion) {
      setError(
        "No se ha encontrado una invitación válida."
      )

      return
    }

    if (!codigo) {
      setError(
        "No se ha encontrado el código de invitación."
      )

      return
    }

    if (
      asistencia !== "Sí, asistiré" &&
      asistencia !== "No podré asistir"
    ) {
      setError(
        "Selecciona una opción de asistencia."
      )

      return
    }

    if (!nombre.trim()) {
      setError(
        "Debes indicar tu nombre y apellidos."
      )

      return
    }

    /*
     * Protección adicional en cliente.
     *
     * Esto mejora la experiencia del usuario,
     * pero NO sustituye la validación del servidor.
     *
     * El route.ts vuelve a comprobar todo.
     */

    if (
      asistencia === "Sí, asistiré"
    ) {
      const maxCompanions = Math.max(
        invitacion.max_invitados - 1,
        0
      )

      if (
        companions > maxCompanions
      ) {
        setError(
          "El número de acompañantes supera el máximo permitido."
        )

        return
      }

      if (
        acompanantes.length !==
        companions
      ) {
        setError(
          "Los datos de los acompañantes no son válidos."
        )

        return
      }

      if (
        acompanantes.some(
          (acompanante) =>
            !acompanante.nombre.trim()
        )
      ) {
        setError(
          "Debes indicar el nombre de todos los acompañantes."
        )

        return
      }
    }

    setSending(true)

    try {
      /*
       * IMPORTANTE:
       *
       * Estos datos son proporcionados por el cliente
       * y por tanto NO son de confianza.
       *
       * El servidor vuelve a validar:
       *
       * - código
       * - invitacion_id
       * - existencia de la invitación
       * - máximo de invitados
       * - nombres
       * - asistencia
       *
       * La SERVICE_ROLE_KEY solo existe en el servidor.
       */

      const data = {
        codigo: invitacion.codigo,

        invitacion_id:
          invitacion.id,

        nombre:
          nombre.trim(),

        asistencia,

        companions:
          asistencia ===
          "Sí, asistiré"
            ? companions
            : 0,

        menu:
          asistencia ===
          "Sí, asistiré"
            ? menu
            : "",

        alergias:
          asistencia ===
          "Sí, asistiré"
            ? alergias.trim()
            : "",

        observaciones:
          asistencia ===
          "Sí, asistiré"
            ? observaciones.trim()
            : "",

        acompanantes:
          asistencia ===
          "Sí, asistiré"
            ? acompanantes.map(
                (acompanante) => ({
                  nombre:
                    acompanante.nombre.trim(),

                  menu:
                    menus.includes(
                      acompanante.menu
                    )
                      ? acompanante.menu
                      : "Menú normal",

                  alergias:
                    acompanante.alergias.trim(),
                })
              )
            : [],
      }

      const response =
        await fetch(
          "/api/confirmacion",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify(
              data
            ),
          }
        )

      const result =
        await response.json()

      if (!response.ok) {
        throw new Error(
          result.error ||
            "No se pudo enviar la confirmación."
        )
      }

      setSentAttendance(
        asistencia
      )

      setSent(true)

      // Limpiar formulario

      setNombre("")
      setAsistencia("")
      setCompanions(0)
      setMenu("Menú normal")
      setAlergias("")
      setObservaciones("")
      setAcompanantes([])
    } catch (error) {
      console.error(
        "Error enviando confirmación:",
        error
      )

      setError(
        error instanceof Error
          ? error.message
          : "Ha ocurrido un error al enviar la confirmación."
      )
    } finally {
      setSending(false)
    }
  }

  // =========================
  // MENSAJE DESPUÉS DEL ENVÍO
  // =========================

  if (sent) {
    const attending =
      sentAttendance ===
      "Sí, asistiré"

    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-6 py-16">
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1.2,
            ease: "easeOut",
          }}
          className="w-full max-w-2xl text-center"
        >
          <p className="uppercase tracking-[0.45em] text-xs text-gray-400 mb-8">
            Natalia & Miguel
          </p>

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.8,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
            className="text-gray-300 text-2xl mb-8"
          >
            ✦
          </motion.div>

          <h1 className="font-corsiva text-6xl sm:text-7xl text-gray-800">
            {attending
              ? "¡Nos vemos!"
              : "¡Gracias!"}
          </h1>

          <div className="w-20 h-px bg-gray-300 mx-auto my-8" />

          {attending ? (
            <>
              <p className="text-gray-600 leading-8 max-w-lg mx-auto text-lg">
                Nos hace muchísima ilusión saber
                que compartirás este día tan especial
                con nosotros.
              </p>

              <p className="mt-6 text-gray-500 leading-8">
                Ya está todo preparado.
                <br />
                Solo queda disfrutar juntos.
              </p>

              <p className="mt-10 uppercase tracking-[0.25em] text-xs text-gray-400">
                24 · Octubre · 2026
              </p>
            </>
          ) : (
            <>
              <p className="text-gray-600 leading-8 max-w-lg mx-auto text-lg">
                Sentiremos mucho que no puedas
                acompañarnos en este día tan especial.
              </p>

              <p className="mt-6 text-gray-500 leading-8">
                Gracias por hacérnoslo saber.
                <br />
                Nos acordaremos de ti.
              </p>
            </>
          )}

          <div className="flex items-center justify-center gap-4 mt-12">
            <div className="w-12 h-px bg-gray-200" />

            <span className="text-gray-300 text-sm">
              ♡
            </span>

            <div className="w-12 h-px bg-gray-200" />
          </div>

          <p className="font-corsiva text-3xl text-gray-500 mt-10">
            Natalia y Miguel
          </p>
        </motion.div>
      </div>
    )
  }

  // =========================
  // PÁGINA
  // =========================

  return (
    <div className="w-full">

      {/* ================================================= */}
      {/* HERO */}
      {/* ================================================= */}

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

        <div
          className="absolute inset-0 bg-cover bg-center md:hidden"
          style={{
            backgroundImage:
              "url('/images/principal_2.jpeg')",
          }}
        />

        <div
          className="absolute inset-0 hidden md:block bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/images/principal_horizontal.jpeg')",
          }}
        />

        <div className="absolute inset-0 bg-black/40" />

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1.4,
            ease: "easeOut",
          }}
          className="relative z-10 flex flex-col items-center text-center text-white px-6"
        >
          <p className="uppercase tracking-[0.45em] text-sm text-white/80 mb-6">
            Nos casamos
          </p>

          <h1 className="font-corsiva text-5xl sm:text-6xl lg:text-7xl leading-none">
            Natalia y Miguel
          </h1>

          <div className="w-24 h-px bg-white/60 my-8" />

          <p className="uppercase tracking-[0.35em] text-lg text-white/90">
            24 Octubre 2026
          </p>

          {timeLeft && (
            <div className="mt-8 flex items-center gap-4 sm:gap-6 text-white/80">

              <div className="text-center">
                <span className="block text-xl sm:text-2xl font-light tracking-wide">
                  {timeLeft.days}
                </span>

                <span className="block mt-1 text-[9px] uppercase tracking-[0.25em] text-white/60">
                  días
                </span>
              </div>

              <span className="text-white/40 text-lg">
                :
              </span>

              <div className="text-center">
                <span className="block text-xl sm:text-2xl font-light tracking-wide">
                  {String(
                    timeLeft.hours
                  ).padStart(2, "0")}
                </span>

                <span className="block mt-1 text-[9px] uppercase tracking-[0.25em] text-white/60">
                  horas
                </span>
              </div>

              <span className="text-white/40 text-lg">
                :
              </span>

              <div className="text-center">
                <span className="block text-xl sm:text-2xl font-light tracking-wide">
                  {String(
                    timeLeft.minutes
                  ).padStart(2, "0")}
                </span>

                <span className="block mt-1 text-[9px] uppercase tracking-[0.25em] text-white/60">
                  min
                </span>
              </div>

              <span className="text-white/40 text-lg">
                :
              </span>

              <div className="text-center">
                <span className="block text-xl sm:text-2xl font-light tracking-wide">
                  {String(
                    timeLeft.seconds
                  ).padStart(2, "0")}
                </span>

                <span className="block mt-1 text-[9px] uppercase tracking-[0.25em] text-white/60">
                  seg
                </span>
              </div>

            </div>
          )}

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

      {/* ================================================= */}
      {/* CONTENIDO */}
      {/* ================================================= */}

      <div
        className="bg-repeat bg-[length:800px] bg-center"
        style={{
          backgroundImage:
            "url('/images/fondo.jpeg')",
        }}
      >

        {/* ================================================= */}
        {/* CEREMONIA */}
        {/* ================================================= */}

        <motion.section
          id="ceremonia"
          className="relative py-28 text-white"
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.35,
          }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
        >
          <div className="absolute inset-0 bg-black/55" />

          <div className="relative mx-auto max-w-3xl px-6 text-center">

            <p className="uppercase tracking-[0.35em] text-sm text-white/70 mb-4">
              Nuestro gran día
            </p>

            <h2 className="font-corsiva text-6xl mb-6">
              Ceremonia
            </h2>

            <div className="flex justify-center mb-10">
              <div className="w-24 h-px bg-white/50" />
            </div>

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

        {/* ================================================= */}
        {/* BANQUETE */}
        {/* ================================================= */}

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
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.9,
            ease: "easeOut",
          }}
        >
          <div className="flex justify-center mb-12">
            <span className="text-white text-3xl opacity-80">
              ✦
            </span>
          </div>

          <div className="mx-auto max-w-3xl px-6">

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
              <h2 className="font-corsiva text-5xl text-gray-800">
                Banquete
              </h2>

              <div className="w-20 h-px bg-gray-300 mx-auto my-8" />

              <p className="text-2xl text-gray-700">
                Posada de la Cal
              </p>

              <p className="mt-3 uppercase tracking-[0.25em] text-sm text-gray-500">
                14:00 h
              </p>

              <p className="mt-8 text-gray-600 leading-7">
                Ctra. N-401, Km 103
                <br />
                45450 Toledo
              </p>

              <p className="mt-10 max-w-xl mx-auto text-gray-600 leading-8 italic">
                Después de la ceremonia continuaremos
                la celebración con una comida llena de
                momentos inolvidables, brindis y muchas
                ganas de compartir este día tan especial
                junto a todos vosotros.
              </p>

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

        {/* ================================================= */}
        {/* CONFIRMACIÓN */}
        {/* ================================================= */}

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

            {/* CABECERA */}

            <div className="text-center">

              <h2 className="font-corsiva text-6xl text-gray-800">
                Confirmación
              </h2>

              <div className="w-20 h-px bg-gray-300 mx-auto my-8" />

              {invitacion && (
                <p className="font-corsiva text-4xl text-gray-700 mb-6">
                  ¡Hola, {invitacion.nombre}!
                </p>
              )}

              {!codigo && (
                <p className="text-red-500 text-sm mb-6">
                  Esta invitación no contiene un código válido.
                </p>
              )}

              {codigo &&
                !invitacion &&
                !loadingInvitacion && (
                  <p className="text-red-500 text-sm mb-6">
                    No hemos encontrado tu invitación.
                    Comprueba que el enlace sea correcto.
                  </p>
                )}

              <p className="text-gray-500 leading-8 max-w-lg mx-auto">
                Nos haría mucha ilusión contar con
                vuestra presencia. Por favor, confirmad
                vuestra asistencia antes del 10 de octubre
                de 2026.
              </p>

            </div>

            {/* FORMULARIO */}

            <form
              onSubmit={handleSubmit}
              className="mt-20 space-y-10"
            >

              {/* NOMBRE */}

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
                  Nombre y apellidos *
                </label>

                <input
                  type="text"
                  required
                  maxLength={100}
                  value={nombre}
                  onChange={(e) =>
                    setNombre(
                      e.target.value
                    )
                  }
                  className="
                    w-full
                    border-b
                    border-gray-300
                    py-3
                    outline-none
                    text-gray-700
                    focus:border-gray-800
                    transition
                  "
                />
              </div>

              {/* ASISTENCIA */}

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
                  ¿Podrás acompañarnos? *
                </label>

                <select
                  required
                  value={asistencia}
                  onChange={(e) =>
                    handleAttendanceChange(
                      e.target.value
                    )
                  }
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
                  <option value="">
                    Selecciona una opción
                  </option>

                  <option value="Sí, asistiré">
                    Sí, asistiré
                  </option>

                  <option value="No podré asistir">
                    No podré asistir
                  </option>
                </select>
              </div>

              {/* CONTENIDO SI ASISTE */}

              {asistencia ===
                "Sí, asistiré" && (
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 15,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.5,
                  }}
                  className="space-y-10"
                >

                  {/* MENÚ */}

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
                      Tu menú *
                    </label>

                    <select
                      required
                      value={menu}
                      onChange={(e) =>
                        setMenu(
                          e.target.value
                        )
                      }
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
                      {menus.map(
                        (item) => (
                          <option
                            key={item}
                            value={item}
                          >
                            {item}
                          </option>
                        )
                      )}
                    </select>
                  </div>

                  {/* ALERGIAS */}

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
                      Tus alergias o intolerancias
                    </label>

                    <textarea
                      rows={3}
                      maxLength={500}
                      value={alergias}
                      onChange={(e) =>
                        setAlergias(
                          e.target.value
                        )
                      }
                      placeholder="Si no tienes ninguna, puedes dejarlo en blanco"
                      className="
                        w-full
                        border-b
                        border-gray-300
                        py-3
                        resize-none
                        outline-none
                        text-gray-700
                      "
                    />
                  </div>

                  {/* ACOMPAÑANTES */}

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
                      Número de acompañantes
                    </label>

                    <p className="text-sm text-gray-400 mb-4">
                      Puedes añadir hasta{" "}
                      {invitacion
                        ? Math.max(
                            invitacion.max_invitados -
                              1,
                            0
                          )
                        : 0}{" "}
                      acompañantes.
                    </p>

                    <select
                      value={companions}
                      onChange={(e) =>
                        handleCompanionsChange(
                          Number(
                            e.target.value
                          )
                        )
                      }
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
                      {Array.from(
                        {
                          length:
                            invitacion
                              ? Math.max(
                                  invitacion.max_invitados,
                                  1
                                )
                              : 1,
                        },
                        (_, index) =>
                          index
                      ).map(
                        (number) => (
                          <option
                            key={number}
                            value={number}
                          >
                            {number === 0
                              ? "Ninguno"
                              : number === 1
                              ? "1 acompañante"
                              : `${number} acompañantes`}
                          </option>
                        )
                      )}
                    </select>
                  </div>

                  {/* DATOS ACOMPAÑANTES */}

                  {acompanantes.map(
                    (
                      acompanante,
                      index
                    ) => (
                      <motion.div
                        key={index}
                        initial={{
                          opacity: 0,
                          y: 20,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          duration: 0.4,
                        }}
                        className="
                          border
                          border-gray-200
                          rounded-2xl
                          p-6
                          bg-gray-50
                          space-y-6
                        "
                      >
                        <h3
                          className="
                            uppercase
                            tracking-[0.25em]
                            text-xs
                            text-gray-500
                          "
                        >
                          Acompañante{" "}
                          {index + 1}
                        </h3>

                        <input
                          type="text"
                          required
                          maxLength={100}
                          value={
                            acompanante.nombre
                          }
                          onChange={(e) =>
                            updateCompanion(
                              index,
                              "nombre",
                              e.target.value
                            )
                          }
                          placeholder="Nombre y apellidos"
                          className="
                            w-full
                            border-b
                            border-gray-300
                            py-3
                            outline-none
                            bg-transparent
                            text-gray-700
                          "
                        />

                        <select
                          required
                          value={
                            acompanante.menu
                          }
                          onChange={(e) =>
                            updateCompanion(
                              index,
                              "menu",
                              e.target.value
                            )
                          }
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
                          {menus.map(
                            (item) => (
                              <option
                                key={item}
                                value={item}
                              >
                                {item}
                              </option>
                            )
                          )}
                        </select>

                        <textarea
                          rows={2}
                          maxLength={500}
                          value={
                            acompanante.alergias
                          }
                          onChange={(e) =>
                            updateCompanion(
                              index,
                              "alergias",
                              e.target.value
                            )
                          }
                          placeholder="Alergias o intolerancias"
                          className="
                            w-full
                            border-b
                            border-gray-300
                            py-3
                            resize-none
                            outline-none
                            bg-transparent
                            text-gray-700
                          "
                        />
                      </motion.div>
                    )
                  )}

                  {/* OBSERVACIONES */}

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
                      maxLength={1000}
                      placeholder="Si quieres comentarnos cualquier cosa..."
                      value={observaciones}
                      onChange={(e) =>
                        setObservaciones(
                          e.target.value
                        )
                      }
                      className="
                        w-full
                        border-b
                        border-gray-300
                        py-3
                        resize-none
                        outline-none
                        text-gray-700
                      "
                    />
                  </div>

                </motion.div>
              )}

              {/* MENSAJE SI NO ASISTE */}

              {asistencia ===
                "No podré asistir" && (
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 15,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.6,
                  }}
                  className="text-center py-8 px-6"
                >
                  <div className="w-16 h-px bg-gray-300 mx-auto mb-8" />

                  <p
                    className="
                      font-corsiva
                      text-4xl
                      text-gray-700
                      mb-5
                    "
                  >
                    Sentiremos mucho que no puedas
                    acompañarnos
                  </p>

                  <p
                    className="
                      text-gray-500
                      leading-8
                      max-w-md
                      mx-auto
                    "
                  >
                    Gracias por hacérnoslo saber.
                    <br />
                    Nos acordaremos de ti en este día
                    tan especial.
                  </p>

                  <div className="w-16 h-px bg-gray-300 mx-auto mt-8" />
                </motion.div>
              )}

              {/* BOTÓN */}

              <div className="pt-8 text-center">

                <button
                  type="submit"
                  disabled={
                    sending ||
                    !asistencia ||
                    !invitacion ||
                    loadingInvitacion
                  }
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
                    disabled:opacity-40
                    disabled:cursor-not-allowed
                  "
                >
                  {sending
                    ? "Enviando..."
                    : asistencia ===
                      "No podré asistir"
                    ? "Confirmar que no asistiré"
                    : "Confirmar asistencia"}
                </button>

              </div>

              {/* ERROR */}

              {error && (
                <p
                  className="
                    text-center
                    text-sm
                    text-red-500
                    mt-4
                  "
                >
                  {error}
                </p>
              )}

            </form>

          </div>
        </motion.section>

      </div>

      {/* ================================================= */}
      {/* FOOTER */}
      {/* ================================================= */}

      <footer className="bg-[#71838C] text-white">

        <div className="mx-auto max-w-3xl px-6 py-20 text-center">

          <div className="flex items-center justify-center gap-4 mb-8">

            <div className="w-12 h-px bg-white/40" />

            <span className="text-white/70 text-sm">
              ✦
            </span>

            <div className="w-12 h-px bg-white/40" />

          </div>

          <h2
            className="
              font-corsiva
              text-5xl
              sm:text-6xl
              text-white
            "
          >
            Natalia y Miguel
          </h2>

          <p
            className="
              mt-5
              uppercase
              tracking-[0.35em]
              text-xs
              text-white/70
            "
          >
            24 · Octubre · 2026
          </p>

          <p
            className="
              mt-10
              text-sm
              text-white/80
              leading-7
              max-w-md
              mx-auto
            "
          >
            Gracias por acompañarnos en uno de los días
            más importantes de nuestras vidas.
          </p>

          <div className="flex items-center justify-center gap-4 mt-10">

            <div className="w-8 h-px bg-white/30" />

            <span className="text-white/70 text-sm">
              ♡
            </span>

            <div className="w-8 h-px bg-white/30" />

          </div>

          <p
            className="
              mt-8
              text-xs
              tracking-[0.15em]
              text-white/60
            "
          >
            Hecho con amor para un día que recordaremos siempre
          </p>

          <p
            className="
              font-corsiva
              text-2xl
              text-white/80
              mt-5
            "
          >
            N y M
          </p>

        </div>

      </footer>

    </div>
  )
}