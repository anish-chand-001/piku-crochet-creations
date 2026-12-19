import { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { proxyToBackend } from '@/lib/api/route-handler';

export const dynamic = 'force-dynamic';

// GET /api/auth/google/callback - OAuth callback handler
export async function GET(req: NextRequest) {
  // Forward the OAuth callback to the Express backend
  // The backend will set the JWT cookie and redirect
  return proxyToBackend(req, 'api/auth/google/callback', {
    method: 'GET',
    headers: { ...Object.fromEntries(req.headers.entries()) }
  });
}