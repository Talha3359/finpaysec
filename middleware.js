import { NextResponse } from 'next/server';

export function middleware(request) {
    const session = request.cookies.get('session');
    const adminSession = request.cookies.get('admin_session');
    const { pathname } = request.nextUrl;

    // Protected user routes
    const protectedRoutes = ['/dashboard'];
    const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route));

    // Protected admin routes
    const adminRoutes = ['/admin/dashboard'];
    const isAdminRoute = adminRoutes.some(route => pathname.startsWith(route));

    // Redirect to login if accessing protected route without session
    if (isProtectedRoute && !session) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    // Redirect to admin login if accessing admin route without admin session
    if (isAdminRoute && !adminSession) {
        return NextResponse.redirect(new URL('/admin/login', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/dashboard/:path*', '/admin/dashboard/:path*'],
};
