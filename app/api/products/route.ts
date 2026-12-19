import { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { proxyToBackend } from '@/lib/api/route-handler';

export const dynamic = 'force-dynamic';

// GET /api/products - list all products (public)
export async function GET(req: NextRequest) {
  return proxyToBackend(req, 'api/products');
}

// POST /api/products - create product (admin, with file uploads)
export async function POST(req: NextRequest) {
  return proxyToBackend(req, 'api/products', {
    method: 'POST',
    body: await req.json(),
    headers: { ...Object.fromEntries(req.headers.entries()) }
  });
}

// PUT /api/products/:id - update product (admin, with file uploads)
export async function PUT(req: NextRequest) {
  const url = req.nextUrl.pathname;
  const segments = url.split('/').filter(Boolean);

  if (segments.length === 3) {
    const productId = segments[2];
    return proxyToBackend(req, `api/products/${productId}`, {
      method: 'PUT',
      body: await req.json(),
      headers: { ...Object.fromEntries(req.headers.entries()) }
    });
  }

  return new NextResponse('Not Found', { status: 404 });
}

// DELETE /api/products/:id - delete product (admin)
export async function DELETE(req: NextRequest) {
  const url = req.nextUrl.pathname;
  const segments = url.split('/').filter(Boolean);

  if (segments.length === 3) {
    const productId = segments[2];
    return proxyToBackend(req, `api/products/${productId}`, {
      method: 'DELETE',
      headers: { ...Object.fromEntries(req.headers.entries()) }
    });
  }

  return new NextResponse('Not Found', { status: 404 });
}