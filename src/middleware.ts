import { NextRequest, NextResponse } from "next/server";
import { auth } from "./auth";

export const middleware = async (request: NextRequest) => {
  const session = await auth();
  const url = request.nextUrl;
  const pathname = url.pathname;
  const publicPaths = ["/", "/login"];
  if (!session && !publicPaths.includes(pathname)) {
    // If not authenticated and trying to access a protected path, redirect to login
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
};

export const config = {
  matcher: ["/", "/profile"],
};
