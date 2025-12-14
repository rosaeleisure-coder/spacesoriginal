import { withAuth } from 'next-auth/middleware';

export default withAuth({
  callbacks: {
    authorized: ({ token, req }) => {
      const { pathname } = req.nextUrl;
      // Allow the admin login page without a session
      if (pathname === '/admin/login') {
        return true;
      }
      // Protect admin pages
      if (pathname.startsWith('/admin')) {
        return !!token;
      }
      // Protect admin APIs
      if (pathname.startsWith('/api/admin')) {
        return !!token;
      }
      return true;
    },
  },
});

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*'],
};
