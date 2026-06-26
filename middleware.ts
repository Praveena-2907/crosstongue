import { NextResponse, type NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('crosstongue_token')?.value;
  const role = request.cookies.get('crosstongue_role')?.value;
  const isAuthenticated = Boolean(token);
  const isAdminRoute = pathname.startsWith('/admin');
  const isStudioRoute = pathname.startsWith('/studio');
  const isEditorContentRoute =
    pathname.startsWith('/admin/modules') || pathname.startsWith('/admin/languages');

  if (!isAuthenticated) {
    const loginUrl = new URL('/login', request.url);

    if (pathname !== '/login') {
      loginUrl.searchParams.set('redirect', pathname);
    }

    return NextResponse.redirect(loginUrl);
  }

  if (isAdminRoute && role !== 'admin') {
    if (role === 'editor' && isEditorContentRoute) {
      return NextResponse.next();
    }

    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  if (isStudioRoute && role !== 'admin' && role !== 'editor') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/map/:path*',
    '/module/:path*',
    '/test/:path*',
    '/leaderboard/:path*',
    '/profile/:path*',
    '/admin/:path*',
    '/studio/:path*',
  ],
};
