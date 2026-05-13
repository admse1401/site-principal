import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Rotas protegidas
  const protectedRoutes = ['/dashboard'];

  // Verificar se a rota é protegida
  const isProtected = protectedRoutes.some((route) => pathname.startsWith(route));

  if (isProtected && !pathname.includes('/login')) {
    // Verificar autenticação (usar localStorage não funciona em middleware, usar cookies)
    const isAuthenticated = request.cookies.get('alianca-tur-auth')?.value;

    if (!isAuthenticated) {
      // Redirecionar para login
      return NextResponse.redirect(new URL('/dashboard/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*'],
};
