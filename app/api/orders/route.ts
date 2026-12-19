import { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { proxyToBackend } from '@/lib/api/route-handler';

export const dynamic = 'force-dynamic';

// GET /api/orders/me - get user's own orders
export async function GET(req: NextRequest) {
  const url = req.nextUrl.pathname;

  // GET /api/orders/me - user's own orders
  if (url.endsWith('/me')) {
    return proxyToBackend(req, 'api/orders/me');
  }

  // GET /api/orders - all orders (admin)
  return proxyToBackend(req, 'api/orders');
}

// POST /api/orders - create order
export async function POST(req: NextRequest) {
  return proxyToBackend(req, 'api/orders');
}

// PUT /api/orders/:id/status - update order status (admin)
export async function PUT(req: NextRequest) {
  const url = req.nextUrl.pathname;
  const segments = url.split('/').filter(Boolean);

  // Expected: ['api', 'orders', ':id', 'status']
  if (segments.length === 4 && segments[3] === 'status') {
    const orderId = segments[2];
    return proxyToBackend(req, `api/orders/${orderId}/status`, {
      method: 'PUT',
      body: await req.json(),
      headers: { ...Object.fromEntries(req.headers.entries()) }
    });
  }

  return new NextResponse('Not Found', { status: 404 });
}