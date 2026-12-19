import { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { proxyToBackend } from '@/lib/api/route-handler';

export const dynamic = 'force-dynamic';

// GET /api/wishlist - get user's wishlist
export async function GET(req: NextRequest) {
  return proxyToBackend(req, 'api/wishlist');
}

// POST /api/wishlist/:productId - add to wishlist
export async function POST(req: NextRequest) {
  const url = req.nextUrl.pathname;
  const segments = url.split('/').filter(Boolean);

  if (segments.length === 3) {
    const productId = segments[2];
    return proxyToBackend(req, `api/wishlist/${productId}`, {
      method: 'POST',
      body: await req.json(),
      headers: { ...Object.fromEntries(req.headers.entries()) }
    });
  }

  return new NextResponse('Not Found', { status: 404 });
}

// DELETE /api/wishlist/:productId - remove from wishlist
export async function DELETE(req: NextRequest) {
  const url = req.nextUrl.pathname;
  const segments = url.split('/').filter(Boolean);

  if (segments.length === 3) {
    const productId = segments[2];
    return proxyToBackend(req, `api/wishlist/${productId}`, {
      method: 'DELETE',
      headers: { ...Object.fromEntries(req.headers.entries()) }
    });
  }

  return new NextResponse('Not Found', { status: 404 });
}