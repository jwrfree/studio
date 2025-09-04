
import { auth } from '@/lib/auth';

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const { nextUrl } = req;
  const isAuthRoute = nextUrl.pathname === '/login' || nextUrl.pathname === '/welcome';
  const isDashboardRoute = nextUrl.pathname.startsWith('/dashboard');

  if (isDashboardRoute && !isLoggedIn) {
    return Response.redirect(new URL('/login', nextUrl));
  }
  
  if (isAuthRoute && isLoggedIn) {
     return Response.redirect(new URL('/dashboard', nextUrl));
  }
});

// See "Matching Paths" below to learn more
export const config = {
  matcher: ['/dashboard/:path*', '/login', '/welcome'],
};
