import { createClient } from "@/lib/supabase/server"

export default async function PruebaSupabase() {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("invitaciones")
    .select("*")
    .eq("codigo", "PRUEBA123")
    .single()

  if (error) {
    return (
      <div className="p-10">
        <h1 className="text-2xl font-bold">
          Error conectando con Supabase
        </h1>

        <pre className="mt-4 whitespace-pre-wrap">
          {error.message}
        </pre>
      </div>
    )
  }

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">
        Supabase funciona correctamente
      </h1>

      <div className="mt-6 space-y-2">
        <p>
          <strong>Código:</strong> {data.codigo}
        </p>

        <p>
          <strong>Nombre:</strong> {data.nombre}
        </p>

        <p>
          <strong>Invitados:</strong> {data.max_invitados}
        </p>
      </div>
    </div>
  )
}