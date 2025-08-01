import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    // Tambahkan logika tambahan jika diperlukan
  },
  {
    callbacks: {
      authorized: ({ token }) => {
        // Halaman yang dilindungi hanya bisa diakses jika ada token
        return !!token;
      },
    },
    pages: {
      signIn: "/login",
    },
  }
);

export const config = {
  matcher: ["/dashboard/:path*"], // Sesuaikan dengan route yang ingin dilindungi
};
