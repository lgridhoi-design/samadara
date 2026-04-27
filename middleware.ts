// middleware.ts  (root project, sejajar dengan app/)
import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export default withAuth(
  function middleware(req: NextRequest & { nextauth: { token: any } }) {
    const { pathname } = req.nextUrl;
    const token        = (req as any).nextauth?.token;



    // ── Jika profil sudah lengkap tapi coba akses /complete-profile ──
    if (pathname.startsWith("/complete-profile")) {
      if (token?.isProfileComplete) {
        const url = req.nextUrl.clone();
        url.pathname = "/booking";
        url.searchParams.delete("from");
        return NextResponse.redirect(url);
      }
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      // withAuth hanya jalan jika ada token (sudah login)
      // Route yang tidak ada di matcher tidak tersentuh middleware ini
      authorized: ({ token }) => !!token,
    },
  }
);

// ── Terapkan middleware hanya pada route ini ──────────────
export const config = {
  matcher: [
    "/complete-profile/:path*",
    "/dashboard/:path*",
    "/profile/:path*",
  ],
};