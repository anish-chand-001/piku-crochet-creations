import { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { proxyToBackend } from '@/lib/api/route-handler';

export const dynamic = 'force-dynamic';

// POST /api/admin/login - admin login
// POST /api/admin/logout - admin logout
// POST /api/admin/register - admin registration
// POST /api/admin/forgot-password - admin forgot password
// POST /api/admin/reset-password/:token - admin reset password with token
export async function POST(req: NextRequest) {
  const url = req.nextUrl.pathname;
  const segments = url.split('/').filter(Boolean);

  // Handle /api/admin/login, logout, register, forgot-password
  // Expected: ['api', 'admin', 'action'] for login, logout, register, forgot-password
  if (segments.length === 3) {
    const action = segments[2];
    if (['login', 'logout', 'register', 'forgot-password'].includes(action)) {
      return proxyToBackend(req, `api/admin/${action}`, {
        method: 'POST',
        body: await req.json()
      });
    }
  }

  // Handle /api/admin/reset-password/:token
  // Expected: ['api', 'admin', 'reset-password', 'token']
  if (segments.length === 4 && segments[2] === 'reset-password') {
    const token = segments[3];
    return proxyToBackend(req, `api/admin/reset-password/${token}`, {
      method: 'POST',
      body: await req.json()
    });
  }

  return new NextResponse('Not Found', { status: 404 });
}

// GET /api/admin/check
export async function GET(req: NextRequest) {
  const url = req.nextUrl.pathname;
  const segments = url.split('/').filter(Boolean);

  // Expected: ['api', 'admin', 'check']
  if (segments.length === 3 && segments[2] === 'check') {
    return proxyToBackend(req, 'api/admin/check', {
      method: 'GET',
      headers: { ...Object.fromEntries(req.headers.entries()) }
    });
  }

  return new NextResponse('Not Found', { status: 404 });
}