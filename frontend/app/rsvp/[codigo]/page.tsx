import { createClient } from "@/lib/supabase/server"

type PageProps = {
  params: Promise<{
    codigo: string
  }>
}

export default async function RSVPPage({ params }: PageProps) {
  const { codigo } = await params

  const supabase = await createClient()

  const { data: invitacion, error } = await supabase
    .from("invitaciones")
    .select("*")
    .eq("codigo", codigo)
    .single()

  if (error || !invitacion) {
    return (
      <main className="min-h-screen flex items-center justify-center p-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold">
            Invitación no encontrada
          </h1>

          <p className="mt-4">
            Código: {codigo}
          </p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#CAD7DE] px-6 py-12">
      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow-xl">

        {/* CABECERA */}

        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
            Natalia & Miguel
          </p>

          <h1 className="mt-6 text-4xl font-semibold text-slate-700">
            ¡Hola, {invitacion.nombre}!
          </h1>

          <p className="mt-4 text-slate-600">
            Nos hace muchísima ilusión compartir este día con vosotros.
          </p>
        </div>

        {/* CONFIRMACIÓN */}

        <div className="mt-10">
          <h2 className="text-xl font-semibold text-slate-700">
            ¿Vais a asistir?
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">

            <button
              type="button"
              className="rounded-xl border border-slate-300 px-5 py-4 transition hover:bg-slate-50"
            >
              Sí, asistiremos
            </button>

            <button
              type="button"
              className="rounded-xl border border-slate-300 px-5 py-4 transition hover:bg-slate-50"
            >
              No podremos asistir
            </button>

          </div>
        </div>

        {/* NÚMERO DE INVITADOS */}

        <div className="mt-10">
          <h2 className="text-xl font-semibold text-slate-700">
            ¿Cuántas personas asistiréis?
          </h2>

          <div className="mt-4 flex gap-3">

            {Array.from(
              { length: invitacion.max_invitados },
              (_, index) => index + 1
            ).map((numero) => (
              <button
                key={numero}
                type="button"
                className="h-12 w-12 rounded-full border border-slate-300 transition hover:bg-slate-100"
              >
                {numero}
              </button>
            ))}

          </div>
        </div>

        {/* INVITADO 1 */}

        <div className="mt-10 rounded-xl border border-slate-200 p-6">

          <h3 className="text-lg font-semibold text-slate-700">
            Invitado 1
          </h3>

          <div className="mt-5">

            <label className="text-sm text-slate-600">
              Nombre y apellidos
            </label>

            <input
              type="text"
              placeholder="Nombre y apellidos"
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-slate-600"
            />

          </div>

          <div className="mt-5">

            <label className="text-sm text-slate-600">
              Tipo de menú
            </label>

            <select
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-600"
              defaultValue="normal"
            >
              <option value="normal">
                Menú normal
              </option>

              <option value="vegetariano">
                Menú vegetariano
              </option>

              <option value="vegano">
                Menú vegano
              </option>

              <option value="infantil">
                Menú infantil
              </option>
            </select>

          </div>

          <div className="mt-5">

            <label className="text-sm text-slate-600">
              Alergias o intolerancias
            </label>

            <input
              type="text"
              placeholder="Ninguna"
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-slate-600"
            />

          </div>

        </div>

        {/* INVITADO 2 */}

        <div className="mt-6 rounded-xl border border-slate-200 p-6">

          <h3 className="text-lg font-semibold text-slate-700">
            Invitado 2
          </h3>

          <div className="mt-5">

            <label className="text-sm text-slate-600">
              Nombre y apellidos
            </label>

            <input
              type="text"
              placeholder="Nombre y apellidos"
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-slate-600"
            />

          </div>

          <div className="mt-5">

            <label className="text-sm text-slate-600">
              Tipo de menú
            </label>

            <select
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-600"
              defaultValue="normal"
            >
              <option value="normal">
                Menú normal
              </option>

              <option value="vegetariano">
                Menú vegetariano
              </option>

              <option value="vegano">
                Menú vegano
              </option>

              <option value="infantil">
                Menú infantil
              </option>
            </select>

          </div>

          <div className="mt-5">

            <label className="text-sm text-slate-600">
              Alergias o intolerancias
            </label>

            <input
              type="text"
              placeholder="Ninguna"
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-slate-600"
            />

          </div>

        </div>

        {/* OBSERVACIONES */}

        <div className="mt-8">

          <label className="text-sm text-slate-600">
            Observaciones
          </label>

          <textarea
            rows={4}
            placeholder="Cualquier cosa que queráis comentarnos..."
            className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-slate-600"
          />

        </div>

        {/* BOTÓN */}

        <button
          type="button"
          className="mt-8 w-full rounded-xl bg-slate-700 px-6 py-4 font-semibold text-white transition hover:bg-slate-800"
        >
          Confirmar asistencia
        </button>

      </div>
    </main>
  )
}