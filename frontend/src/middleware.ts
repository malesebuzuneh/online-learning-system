import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const userStr = request.cookies.get('user')?.value;
  
  // Check localStorage via headers (client-side check needed)
  const { pathname } = request.nextUrl;

  // Public routes
  const publicRoutes = ['/', '/login', '/register'];
  if (publicRoutes.includes(pathname)) {
    return NextResponse.next();
  }

  // Protected routes - role-based
  if (pathname.startsWith('/admin')) {
    // Admin routes - check in client component
    return NextResponse.next();
  }

  if (pathname.startsWith('/instructor')) {
    // Instructor routes - check in client component
    return NextResponse.next();
  }

  if (pathname.startsWith('/student')) {
    // Student routes - check in client component
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
