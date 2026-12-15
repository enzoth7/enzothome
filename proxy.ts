import { NextResponse, type NextRequest } from "next/server";
import { internalPath, publicPath } from "@/src/lib/routes";

/* Idiomas del sitio público.
   La dirección decide el idioma: español sin prefijo (/casos), inglés bajo /en (/en/projects).
   No hay cambio automático por país ni por navegador: Google y la gente ven lo mismo en cada dirección. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // /es/... no es una dirección pública: el español va sin prefijo.
  if (pathname === "/es" || pathname.startsWith("/es/")) {
    return redirect(request, publicPath("es", pathname.slice(3) || "/"));
  }

  const match = internalPath(pathname);
  if (!match) {
    // /en con el nombre interno de una página (/en/about-me) → su dirección en inglés (/en/about).
    if (pathname.startsWith("/en/")) {
      const english = publicPath("en", pathname.slice(3));
      if (english !== pathname && internalPath(english)) return redirect(request, english);
    }
    return NextResponse.next();
  }

  // Una sola dirección por página: /en/services/sistemas-internos → /en/services/internal-systems.
  const canonical = publicPath(match.language, match.path);
  if (canonical !== pathname) return redirect(request, canonical);

  const target = request.nextUrl.clone();
  target.pathname = `/${match.language}${match.path === "/" ? "" : match.path}`;
  const headers = new Headers(request.headers);
  headers.set("x-site-language", match.language);
  return NextResponse.rewrite(target, { request: { headers } });
}

function redirect(request: NextRequest, pathname: string) {
  const target = request.nextUrl.clone();
  target.pathname = pathname;
  return NextResponse.redirect(target, 308);
}

export const config = {
  // Todo menos la API, los archivos de Next y los archivos con extensión (imágenes, videos, íconos).
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
