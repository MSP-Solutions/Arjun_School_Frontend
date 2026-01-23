// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Only handle Admin routes
  if (pathname.startsWith("/Admin")) {
    const token = req.cookies.get("school-DBMTJLFB")?.value;

    // ❌ No token
    if (!token) {
      // Allow login page
      if (pathname === "/Admin/login") {
        return NextResponse.next();
      }

      // Redirect everything else to login
      return NextResponse.redirect(
        new URL("/Admin/login", req.url)
      );
    }

    // ✅ Token exists
    if (token) {
      // Prevent going back to login
      if (pathname === "/Admin/login") {
        return NextResponse.redirect(
          new URL("/Admin/dashboard", req.url)
        );
      }

      // Allow all other Admin routes
      return NextResponse.next();
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/Admin/:path*"],
};
