import { NextResponse, NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(request: NextRequest) {
  if (request.nextUrl.pathname === "/api/auth/signin") {
    return NextResponse.json(
      { error: "Acceso no permitido a esta ruta" },
      { status: 403 }
    );
  }

  const token = await getToken({ req: request });

  if (request.nextUrl.pathname.startsWith("/admin")) {
    if (!token) {
      return NextResponse.redirect(new URL("/", request.url));
    }

    if (token.role !== "admin") {
      return NextResponse.redirect(new URL("/unauthorized", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/auth/:path*", "/profile/:path*"], // Aplica a rutas /admin/* y /api/auth/*
};