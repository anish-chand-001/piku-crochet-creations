import { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { proxyToBackend } from '@/lib/api/route-handler';

export const dynamic = 'force-dynamic';

// GET /api/cart - get current cart
export async function GET(req: NextRequest) {
  return proxyToBackend(req, 'api/cart');
}

// POST /api/cart - add item to cart
export async function POST(req: NextRequest) {
  return proxyToBackend(req, 'api/cart', {
    method: 'POST',
    body: await req.json(),
    headers: { ...Object.fromEntries(req.headers.entries()) }
  });
}

// PUT /api/cart/:productId - update item quantity in cart
export async function PUT(req: NextRequest) {
  const url = req.nextUrl.pathname;
  const segments = url.split('/').filter(Boolean);

  if (segments.length === 3) {
    const productId = segments[2];
    return proxyToBackend(req, `api/cart/${productId}`, {
      method: 'PUT',
      body: await req.json(),
      headers: { ...Object.fromEntries(req.headers.entries()) }
    });
  }

  return new NextResponse('Not Found', { status: 404 });
}

// DELETE /api/cart/:productId - remove item from cart
export async function DELETE(req: NextRequest) {
  const url = req.nextUrl.pathname;
  const segments = url.split('/').filter(Boolean);

  if (segments.length === 3) {
    const productId = segments[2];
    return proxyToBackend(req, `api/cart/${productId}`, {
      method: 'DELETE',
      headers: { ...Object.fromEntries(req.headers.entries()) }
    });
  }

  // DELETE /api/cart - clear cart
  return proxyToBackend(req, 'api/cart', {
    method: 'DELETE',
    headers: { ...Object.fromEntries(req.headers.entries()) }
  });
}