import { NextResponse } from "next/server"

import { createAdminClient } from "@/lib/supabase/admin"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)

    const codigo = searchParams.get("codigo")

    if (!codigo) {
      return NextResponse.json(
        {
          error: "Falta el código de invitación",
        },
        {
          status: 400,
        }
      )
    }

    const codigoLimpio = codigo.trim()

    if (!codigoLimpio) {
      return NextResponse.json(
        {
          error: "El código de invitación no es válido",
        },
        {
          status: 400,
        }
      )
    }

    // =========================================================
    // CLIENTE ADMINISTRATIVO
    // =========================================================

    const supabase = createAdminClient()

    // =========================================================
    // BUSCAR INVITACIÓN
    // =========================================================

    const { data: invitacion, error } = await supabase
      .from("invitaciones")
      .select("id, codigo, nombre, max_invitados")
      .eq("codigo", codigoLimpio)
      .single()

    if (error || !invitacion) {
      console.error("Error buscando invitación:", error)

      return NextResponse.json(
        {
          error: "Invitación no encontrada",
        },
        {
          status: 404,
        }
      )
    }

    // =========================================================
    // RESPUESTA
    // =========================================================

    return NextResponse.json({
      invitacion,
    })
  } catch (error) {
    console.error("Error en /api/invitacion:", error)

    return NextResponse.json(
      {
        error: "Error interno del servidor",
      },
      {
        status: 500,
      }
    )
  }
}