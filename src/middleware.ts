import { NextRequest, NextResponse } from "next/server";
import { auth } from "./auth";

export const middleware = async (request: NextRequest) => {
  const session = await auth();
  const url = request.nextUrl;
  const pathname = url.pathname;

  const publicPaths = ["/", "/portal", "/api/auth/:path*"];
  const protectedPaths = ["/dashboard", "/profile"];

  const isProtected = protectedPaths.some((p) => pathname.startsWith(p));

  if (isProtected && !session) {
    const signInUrl = new URL("/portal", request.url);
    signInUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(signInUrl);
  }

  return NextResponse.next();
};

export const config = {
  matcher: ["/", "/portal", "/dashboard/:path*", "/profile/:path*"],
};
