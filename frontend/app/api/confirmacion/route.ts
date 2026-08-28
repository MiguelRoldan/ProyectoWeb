import { NextResponse } from "next/server"
import { Resend } from "resend"
import { createAdminClient } from "@/lib/supabase/admin"

const resend = new Resend(process.env.RESEND_API_KEY)

const MENUS_VALIDOS = [
  "Menú normal",
  "Menú vegetariano",
  "Menú vegano",
  "Menú infantil",
] as const

const ASISTENCIAS_VALIDAS = [
  "Sí, asistiré",
  "No podré asistir",
] as const

type Menu = (typeof MENUS_VALIDOS)[number]
type Asistencia = (typeof ASISTENCIAS_VALIDAS)[number]

type Acompanante = {
  nombre: string
  menu: string
  alergias: string
}

// =========================================================
// UTILIDADES DE SEGURIDAD
// =========================================================

function limpiarTexto(
  value: unknown,
  maxLength: number
): string {
  if (typeof value !== "string") {
    return ""
  }

  return value
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, maxLength)
}

function escaparHTML(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;")
}

function esMenuValido(
  value: unknown
): value is Menu {
  return (
    typeof value === "string" &&
    MENUS_VALIDOS.includes(
      value as Menu
    )
  )
}

function esAsistenciaValida(
  value: unknown
): value is Asistencia {
  return (
    typeof value === "string" &&
    ASISTENCIAS_VALIDAS.includes(
      value as Asistencia
    )
  )
}

// =========================================================
// POST
// =========================================================

export async function POST(
  request: Request
) {
  try {
    // =======================================================
    // LEER DATOS
    // =======================================================

    let data: unknown

    try {
      data = await request.json()
    } catch {
      return NextResponse.json(
        {
          error: "Los datos enviados no son válidos.",
        },
        {
          status: 400,
        }
      )
    }

    if (
      typeof data !== "object" ||
      data === null ||
      Array.isArray(data)
    ) {
      return NextResponse.json(
        {
          error: "Los datos enviados no son válidos.",
        },
        {
          status: 400,
        }
      )
    }

    const body = data as Record<string, unknown>

    // =======================================================
    // DATOS PRINCIPALES
    // =======================================================

    const codigo = limpiarTexto(
      body.codigo,
      100
    )

    const nombre = limpiarTexto(
      body.nombre,
      150
    )

    const invitacionIdRaw =
      body.invitacion_id

    const asistencia = body.asistencia

    const menuRaw = body.menu

    const alergias = limpiarTexto(
      body.alergias,
      1000
    )

    const observaciones = limpiarTexto(
      body.observaciones,
      2000
    )

    // =======================================================
    // VALIDACIONES BÁSICAS
    // =======================================================

    if (
      !codigo ||
      !nombre ||
      !invitacionIdRaw ||
      !asistencia
    ) {
      return NextResponse.json(
        {
          error:
            "Faltan datos obligatorios.",
        },
        {
          status: 400,
        }
      )
    }

    // =======================================================
    // VALIDAR ID DE INVITACIÓN
    // =======================================================

    const invitacionId =
      typeof invitacionIdRaw === "number"
        ? invitacionIdRaw
        : Number(invitacionIdRaw)

    if (
      !Number.isInteger(invitacionId) ||
      invitacionId <= 0
    ) {
      return NextResponse.json(
        {
          error:
            "La invitación no es válida.",
        },
        {
          status: 400,
        }
      )
    }

    // =======================================================
    // VALIDAR ASISTENCIA
    // =======================================================

    if (!esAsistenciaValida(asistencia)) {
      return NextResponse.json(
        {
          error:
            "La opción de asistencia no es válida.",
        },
        {
          status: 400,
        }
      )
    }

    const asistenciaBoolean =
      asistencia === "Sí, asistiré"

    // =======================================================
    // VALIDAR MENÚ PRINCIPAL
    // =======================================================

    let menu: Menu = "Menú normal"

    if (asistenciaBoolean) {
      if (!esMenuValido(menuRaw)) {
        return NextResponse.json(
          {
            error:
              "El menú seleccionado no es válido.",
          },
          {
            status: 400,
          }
        )
      }

      menu = menuRaw
    }

    // =======================================================
    // VALIDAR ACOMPAÑANTES RECIBIDOS
    // =======================================================

    let listaAcompanantes: Acompanante[] = []

    if (
      asistenciaBoolean &&
      Array.isArray(body.acompanantes)
    ) {
      listaAcompanantes =
        body.acompanantes.map(
          (item): Acompanante => {
            if (
              typeof item !== "object" ||
              item === null ||
              Array.isArray(item)
            ) {
              return {
                nombre: "",
                menu: "",
                alergias: "",
              }
            }

            const acompanante =
              item as Record<string, unknown>

            return {
              nombre: limpiarTexto(
                acompanante.nombre,
                150
              ),

              menu: limpiarTexto(
                acompanante.menu,
                100
              ),

              alergias: limpiarTexto(
                acompanante.alergias,
                1000
              ),
            }
          }
        )
    }

    // =======================================================
    // LÍMITE ABSOLUTO DE SEGURIDAD
    // =======================================================

    if (
      listaAcompanantes.length > 20
    ) {
      return NextResponse.json(
        {
          error:
            "El número de acompañantes no es válido.",
        },
        {
          status: 400,
        }
      )
    }

    // =======================================================
    // SUPABASE ADMIN
    // =======================================================

    let supabase

    try {
      supabase = createAdminClient()
    } catch (error) {
      console.error(
        "Error creando cliente administrativo:",
        error
      )

      return NextResponse.json(
        {
          error:
            "Configuración de Supabase incompleta.",
        },
        {
          status: 500,
        }
      )
    }

    // =======================================================
    // COMPROBAR INVITACIÓN
    // =======================================================

    const {
      data: invitacion,
      error: invitacionError,
    } = await supabase
      .from("invitaciones")
      .select(
        "id, codigo, nombre, max_invitados"
      )
      .eq("id", invitacionId)
      .eq("codigo", codigo)
      .single()

    if (
      invitacionError ||
      !invitacion
    ) {
      console.error(
        "Error buscando invitación:",
        invitacionError
      )

      return NextResponse.json(
        {
          error:
            "La invitación no es válida.",
        },
        {
          status: 400,
        }
      )
    }

    // =======================================================
    // VALIDAR MAX_INVITADOS
    // =======================================================

    const maxInvitados =
      Number(invitacion.max_invitados)

    if (
      !Number.isInteger(maxInvitados) ||
      maxInvitados < 1 ||
      maxInvitados > 20
    ) {
      console.error(
        "Configuración inválida de max_invitados:",
        invitacion.max_invitados
      )

      return NextResponse.json(
        {
          error:
            "La configuración de la invitación no es válida.",
        },
        {
          status: 500,
        }
      )
    }

    // =======================================================
    // VALIDAR NÚMERO DE ACOMPAÑANTES
    // =======================================================

    if (
      asistenciaBoolean &&
      listaAcompanantes.length >
        Math.max(maxInvitados - 1, 0)
    ) {
      return NextResponse.json(
        {
          error:
            "El número de acompañantes supera el máximo permitido para esta invitación.",
        },
        {
          status: 400,
        }
      )
    }

    // =======================================================
    // VALIDAR ACOMPAÑANTES
    // =======================================================

    if (asistenciaBoolean) {
      for (
        const acompanante of listaAcompanantes
      ) {
        if (!acompanante.nombre) {
          return NextResponse.json(
            {
              error:
                "Debes indicar el nombre de todos los acompañantes.",
            },
            {
              status: 400,
            }
          )
        }

        if (
          !esMenuValido(
            acompanante.menu
          )
        ) {
          return NextResponse.json(
            {
              error:
                "Uno de los menús de los acompañantes no es válido.",
            },
            {
              status: 400,
            }
          )
        }
      }
    }

    // =======================================================
    // BUSCAR CONFIRMACIÓN EXISTENTE
    // =======================================================

    const {
      data: confirmacionExistente,
      error: buscarError,
    } = await supabase
      .from("confirmaciones")
      .select("id")
      .eq(
        "invitacion_id",
        invitacion.id
      )
      .maybeSingle()

    if (buscarError) {
      console.error(
        "Error buscando confirmación existente:",
        buscarError
      )

      return NextResponse.json(
        {
          error:
            "No se pudo comprobar la confirmación anterior.",
        },
        {
          status: 500,
        }
      )
    }

    // =======================================================
    // CREAR / ACTUALIZAR CONFIRMACIÓN
    // =======================================================

    let confirmacionId: number

    if (confirmacionExistente) {
      // =====================================================
      // ACTUALIZAR
      // =====================================================

      const {
        data: confirmacionActualizada,
        error,
      } = await supabase
        .from("confirmaciones")
        .update({
          nombre,
          asistencia:
            asistenciaBoolean,
          observaciones:
            asistenciaBoolean &&
            observaciones
              ? observaciones
              : null,
        })
        .eq(
          "id",
          confirmacionExistente.id
        )
        .select("id")
        .single()

      if (
        error ||
        !confirmacionActualizada
      ) {
        console.error(
          "Error actualizando confirmación:",
          error
        )

        return NextResponse.json(
          {
            error:
              "No se pudo actualizar la confirmación.",
          },
          {
            status: 500,
          }
        )
      }

      confirmacionId =
        confirmacionActualizada.id

      // =====================================================
      // BORRAR ASISTENTES ANTERIORES
      // =====================================================

      const {
        error: borrarError,
      } = await supabase
        .from("asistentes")
        .delete()
        .eq(
          "confirmacion_id",
          confirmacionId
        )

      if (borrarError) {
        console.error(
          "Error eliminando asistentes anteriores:",
          borrarError
        )

        return NextResponse.json(
          {
            error:
              "No se pudieron actualizar los asistentes.",
          },
          {
            status: 500,
          }
        )
      }
    } else {
      // =====================================================
      // CREAR NUEVA CONFIRMACIÓN
      // =====================================================

      const {
        data: nuevaConfirmacion,
        error,
      } = await supabase
        .from("confirmaciones")
        .insert({
          invitacion_id:
            invitacion.id,

          nombre,

          asistencia:
            asistenciaBoolean,

          observaciones:
            asistenciaBoolean &&
            observaciones
              ? observaciones
              : null,
        })
        .select("id")
        .single()

      if (
        error ||
        !nuevaConfirmacion
      ) {
        console.error(
          "Error creando confirmación:",
          error
        )

        return NextResponse.json(
          {
            error:
              "No se pudo guardar la confirmación.",
          },
          {
            status: 500,
          }
        )
      }

      confirmacionId =
        nuevaConfirmacion.id
    }

    // =======================================================
    // GUARDAR ASISTENTES
    // =======================================================

    if (asistenciaBoolean) {
      const asistentes = [
        {
          confirmacion_id:
            confirmacionId,

          nombre,

          menu,

          alergias:
            alergias || null,
        },

        ...listaAcompanantes.map(
          (acompanante) => ({
            confirmacion_id:
              confirmacionId,

            nombre:
              acompanante.nombre,

            menu:
              acompanante.menu,

            alergias:
              acompanante.alergias ||
              null,
          })
        ),
      ]

      const {
        error: asistentesError,
      } = await supabase
        .from("asistentes")
        .insert(asistentes)

      if (asistentesError) {
        console.error(
          "Error guardando asistentes:",
          asistentesError
        )

        return NextResponse.json(
          {
            error:
              "La confirmación se guardó, pero no se pudieron guardar los asistentes.",
          },
          {
            status: 500,
          }
        )
      }
    }

    // =======================================================
    // PREPARAR DATOS SEGUROS PARA EMAIL
    // =======================================================

    const nombreHTML =
      escaparHTML(nombre)

    const invitacionNombreHTML =
      escaparHTML(
        String(invitacion.nombre)
      )

    const codigoHTML =
      escaparHTML(
        String(invitacion.codigo)
      )

    const asistenciaHTML =
      escaparHTML(asistencia)

    const menuHTML =
      escaparHTML(menu)

    const alergiasHTML =
      escaparHTML(
        alergias || "Ninguna"
      )

    const observacionesHTML =
      escaparHTML(
        observaciones || "Ninguna"
      )

    let acompanantesHTML = ""

    if (
      asistenciaBoolean &&
      listaAcompanantes.length > 0
    ) {
      acompanantesHTML = `
        <h3>Acompañantes</h3>

        <ul>
          ${listaAcompanantes
            .map(
              (acompanante) => `
                <li style="margin-bottom: 15px;">
                  <strong>
                    ${escaparHTML(
                      acompanante.nombre
                    )}
                  </strong>
                  <br />

                  Menú:
                  ${escaparHTML(
                    acompanante.menu
                  )}

                  <br />

                  Alergias/intolerancias:
                  ${
                    acompanante.alergias
                      ? escaparHTML(
                          acompanante.alergias
                        )
                      : "Ninguna"
                  }
                </li>
              `
            )
            .join("")}
        </ul>
      `
    }

    // =======================================================
    // ENVIAR EMAIL
    // =======================================================

    const {
      data: emailData,
      error: emailError,
    } = await resend.emails.send({
      from:
        "Boda Natalia y Miguel <onboarding@resend.dev>",

      to: [
        "3bmiguelroldan@gmail.com",
      ],

      subject:
        `Nueva confirmación de boda - ${nombre}`,

      html: `
        <div
          style="
            font-family: Arial, sans-serif;
            max-width: 600px;
            margin: auto;
            color: #333;
          "
        >

          <h1 style="text-align: center;">
            Nueva confirmación
          </h1>

          <hr />

          <h2>Datos principales</h2>

          <p>
            <strong>Nombre:</strong>
            ${nombreHTML}
          </p>

          <p>
            <strong>Invitación:</strong>
            ${invitacionNombreHTML}
          </p>

          <p>
            <strong>Código:</strong>
            ${codigoHTML}
          </p>

          <p>
            <strong>Asistencia:</strong>
            ${asistenciaHTML}
          </p>

          <p>
            <strong>
              Número de acompañantes:
            </strong>
            ${listaAcompanantes.length}
          </p>

          ${
            asistenciaBoolean
              ? `
                <h3>Menú</h3>

                <p>
                  ${menuHTML}
                </p>

                <h3>
                  Alergias o intolerancias
                </h3>

                <p>
                  ${alergiasHTML}
                </p>

                ${acompanantesHTML}

                <h3>Observaciones</h3>

                <p>
                  ${observacionesHTML}
                </p>
              `
              : `
                <p>
                  Esta persona ha indicado que
                  no podrá asistir.
                </p>
              `
          }

          <hr />

          <p
            style="
              color: #777;
              font-size: 12px;
            "
          >
            Confirmación recibida desde la web
            de Natalia y Miguel.
          </p>

        </div>
      `,
    })

    // =======================================================
    // COMPROBAR EMAIL
    // =======================================================

    if (emailError) {
      console.error(
        "ERROR COMPLETO DE RESEND:",
        emailError
      )

      return NextResponse.json(
        {
          error:
            emailError.message ||
            "No se pudo enviar el correo.",
        },
        {
          status: 500,
        }
      )
    }

    // =======================================================
    // RESPUESTA
    // =======================================================

    return NextResponse.json({
      success: true,

      message:
        "Confirmación guardada y enviada correctamente.",

      confirmacionId,

      emailId:
        emailData?.id,
    })
  } catch (error) {
    // =======================================================
    // ERROR GENERAL
    // =======================================================

    console.error(
      "Error en /api/confirmacion:",
      error
    )

    return NextResponse.json(
      {
        error:
          "Error interno del servidor.",
      },
      {
        status: 500,
      }
    )
  }
}