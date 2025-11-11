import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  // This is necessary for Next.js runtime compatibility
  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*", "/products/:path*", "/promotions/:path*", "/login"],
}
