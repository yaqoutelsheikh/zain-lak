import { auth } from "@/auth";
import { NextResponse } from "next/server";

// الصفحات المحمية — تحتاج تسجيل دخول
const protectedRoutes = ["/checkout", "/profile", "/orders"];

// الصفحات العامة فقط — لو مسجّل دخول يروح للرئيسية
const authRoutes = ["/auth/login", "/auth/register"];

export default auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth;

  const isProtected = protectedRoutes.some((route) =>
    nextUrl.pathname.startsWith(route)
  );
  const isAuthRoute = authRoutes.some((route) =>
    nextUrl.pathname.startsWith(route)
  );

  // لو الصفحة محمية والمستخدم مش مسجّل → روّحه للـ login
  if (isProtected && !isLoggedIn) {
    return NextResponse.redirect(new URL("/auth/login", nextUrl));
  }

  // لو مسجّل دخول وحاول يفتح login/register → روّحه للرئيسية
  if (isAuthRoute && isLoggedIn) {
    return NextResponse.redirect(new URL("/", nextUrl));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
