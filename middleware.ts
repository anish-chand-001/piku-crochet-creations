import { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

export const config = {
  matcher: [
    /*
     * Match all request paths that need authentication
     * - /api/auth (user auth routes - public)
     * - /secure-admin-dashboard/** (admin protected)
     * - /dashboard/** (user dashboard)
     * - /admin/** (admin routes)
     */
    '/api/admin/:path*',
    '/secure-admin-dashboard/:path*',
    '/dashboard/:path*',
  ],
};

export default async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Paths that are always allowed
  const publicPaths = ['/login', '/register', '/forgot-password'];
  const apiPublicPaths = ['/api/auth', '/api/products', '/api/categories'];

  // Allow access to public paths
  if (publicPaths.includes(pathname) || apiPublicPaths.some(path => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  // Check for session token - using JWT from cookies
  const hasSession = request.cookies.has('token') || request.cookies.has('session');

  // Admin routes require admin session
  if (pathname.startsWith('/secure-admin-dashboard') || pathname.startsWith('/api/admin')) {
    if (!hasSession) {
      // Redirect to admin login
      const loginUrl = new URL('/secure-admin-dashboard/login', request.url);
      loginUrl.searchParams.set('callbackUrl', pathname);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  // Default: allow access (App Router handles client-side auth)
  return NextResponse.next();
}