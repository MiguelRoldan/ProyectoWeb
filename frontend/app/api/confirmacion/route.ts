import { NextResponse } from "next/server"
import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: Request) {
  try {
    const data = await request.json()

    const {
      nombre,
      asistencia,
      companions,
      menu,
      alergias,
      observaciones,
      acompanantes,
    } = data

    // Validación básica
    if (!nombre || !asistencia) {
      return NextResponse.json(
        {
          error: "Faltan datos obligatorios",
        },
        {
          status: 400,
        }
      )
    }

    // Construimos la información de los acompañantes
    let acompanantesHTML = ""

    if (acompanantes && acompanantes.length > 0) {
      acompanantesHTML = `
        <h3>Acompañantes</h3>
        <ul>
          ${acompanantes
            .map(
              (acompanante: {
                nombre: string
                menu: string
                alergias: string
              }) => `
                <li style="margin-bottom: 15px;">
                  <strong>${acompanante.nombre}</strong><br />
                  Menú: ${acompanante.menu}<br />
                  Alergias/intolerancias: ${
                    acompanante.alergias || "Ninguna"
                  }
                </li>
              `
            )
            .join("")}
        </ul>
      `
    }

    const { data: emailData, error } = await resend.emails.send({
      from: "Boda Natalia y Miguel <onboarding@resend.dev>",
      to: ["3bmiguelroldan@gmail.com"],
      subject: `Nueva confirmación de boda - ${nombre}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">

          <h1 style="text-align: center;">
            Nueva confirmación
          </h1>

          <hr />

          <h2>Datos principales</h2>

          <p>
            <strong>Nombre:</strong> ${nombre}
          </p>

          <p>
            <strong>Asistencia:</strong> ${asistencia}
          </p>

          <p>
            <strong>Número de acompañantes:</strong> ${companions}
          </p>

          <h3>Tu menú</h3>

          <p>
            ${menu}
          </p>

          <h3>Alergias o intolerancias</h3>

          <p>
            ${alergias || "Ninguna"}
          </p>

          ${acompanantesHTML}

          <h3>Observaciones</h3>

          <p>
            ${observaciones || "Ninguna"}
          </p>

          <hr />

          <p style="color: #777; font-size: 12px;">
            Confirmación recibida desde la web de Natalia y Miguel.
          </p>

        </div>
      `,
    })

    if (error) {
      console.error("ERROR COMPLETO DE RESEND:", error)

      return NextResponse.json(
        {
          error: error.message || "No se pudo enviar el correo",
        },
        {
          status: 500,
        }
      )
    }

    return NextResponse.json({
      success: true,
      message: "Confirmación enviada correctamente",
      emailId: emailData?.id,
    })
  } catch (error) {
    console.error("Error en /api/confirmacion:", error)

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