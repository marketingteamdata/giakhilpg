import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    // Check if we are trying to access the admin area
    if (request.nextUrl.pathname.startsWith('/admin')) {
        // If it's already the login page, let them through
        if (request.nextUrl.pathname === '/admin/login') {
            return NextResponse.next();
        }

        // Check for the authentication cookie
        const authCookie = request.cookies.get('admin_auth');

        // If no cookie or wrong value (for simplistic auth), redirect to login
        if (!authCookie || authCookie.value !== 'true') {
            const url = request.nextUrl.clone();
            url.pathname = '/admin/login';
            return NextResponse.redirect(url);
        }
    }

    // Continue for all other paths
    return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
    matcher: '/admin/:path*',
};
