import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const host = request.headers.get("host") || "";

  // Ne pas traiter les routes API, _next, static, etc.
  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/static") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // Détecter le tenant potentiel depuis l'URL ou le domaine
  let tenantSlug: string | null = null;

  // 1. Vérifier si on a un segment [tenant] dans l'URL
  const tenantMatch = pathname.match(/^\/([^\/]+)/);
  if (tenantMatch) {
    tenantSlug = tenantMatch[1];
  }

  // 2. Détecter par domaine/sous-domaine
  const cleanHost = host.split(":")[0];
  const subdomain = cleanHost.split(".")[0];

  // Créer la réponse avec les headers pour que les layouts/pages puissent récupérer ces infos
  const response = NextResponse.next();

  // Passer les informations via headers (pas de requête DB dans le middleware)
  response.headers.set("x-hostname", cleanHost);
  
  if (subdomain && subdomain !== "www" && subdomain !== "localhost") {
    response.headers.set("x-subdomain", subdomain);
  }

  if (tenantSlug) {
    response.headers.set("x-url-slug", tenantSlug);
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.).*)",
  ],
};

