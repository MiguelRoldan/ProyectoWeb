import { NextRequest, NextResponse } from "next/server"

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Rutas que NO deben tratarse como códigos de invitación
  const excludedPaths = [
    "/about",
    "/ui",
    "/prueba-supabase",
    "/rsvp",
    "/api",
    "/_next",
    "/favicon.ico",
  ]

  // Si es una ruta excluida, dejamos que Next.js la gestione normalmente
  if (
    excludedPaths.some(
      (path) =>
        pathname === path ||
        pathname.startsWith(`${path}/`)
    )
  ) {
    return NextResponse.next()
  }

  // La página principal "/" también sigue funcionando normalmente
  if (pathname === "/") {
    return NextResponse.next()
  }

  // Extraemos el último segmento de la URL
  const codigo = pathname.slice(1)

  // Solo aceptamos códigos alfanuméricos
  if (!/^[a-zA-Z0-9_-]+$/.test(codigo)) {
    return NextResponse.next()
  }

  // Reescribimos internamente:
  //
  // /xxxxx
  //
  //      ↓
  //
  // /?codigo=xxxxx
  //
  // La URL del navegador NO cambia.
  const url = request.nextUrl.clone()

  url.pathname = "/"
  url.searchParams.set("codigo", codigo)

  return NextResponse.rewrite(url)
}

export const config = {
  matcher: [
    /*
     * Ejecutar el proxy para las rutas que no sean
     * archivos estáticos de Next.js.
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
}