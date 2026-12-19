import { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { proxyToBackend } from '@/lib/api/route-handler';

export const dynamic = 'force-dynamic';

// POST /api/auth/register - user registration
// POST /api/auth/login - user login
// POST /api/auth/logout - user logout
export async function POST(req: NextRequest) {
  const url = req.nextUrl.pathname;
  const segments = url.split('/').filter(Boolean);

  // Handle /api/auth/{action} where action is register, login, logout
  // Expected: ['api', 'auth', 'action']
  if (segments.length === 3) {
    const action = segments[2];
    if (['register', 'login', 'logout'].includes(action)) {
      return proxyToBackend(req, `api/auth/${action}`, {
        method: 'POST',
        body: await req.json()
      });
    }
  }

  return new NextResponse('Not Found', { status: 404 });
}

// GET /api/auth/check - check if user is authenticated
export async function GET(req: NextRequest) {
  const url = req.nextUrl.pathname;
  const segments = url.split('/').filter(Boolean);

  // Expected: ['api', 'auth', 'check']
  if (segments.length === 3 && segments[2] === 'check') {
    return proxyToBackend(req, 'api/auth/check', {
      method: 'GET'
    });
  }

  return new NextResponse('Not Found', { status: 404 });
}