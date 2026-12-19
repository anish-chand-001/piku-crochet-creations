import { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { proxyToBackend } from '@/lib/api/route-handler';

export const dynamic = 'force-dynamic';

// GET /api/reviews/:productId - get reviews for a product
export async function GET(req: NextRequest) {
  const url = req.nextUrl.pathname;
  const segments = url.split('/').filter(Boolean);

  // GET /api/reviews/:productId
  if (segments.length === 3) {
    const productId = segments[2];
    return proxyToBackend(req, `api/reviews/${productId}`);
  }

  // GET /api/reviews - this shouldn't happen based on Express routes
  return new NextResponse('Not Found', { status: 404 });
}

// POST /api/reviews/:productId - add review (requires auth)
export async function POST(req: NextRequest) {
  const url = req.nextUrl.pathname;
  const segments = url.split('/').filter(Boolean);

  if (segments.length === 3) {
    const productId = segments[2];
    return proxyToBackend(req, `api/reviews/${productId}`, {
      method: 'POST',
      body: await req.json(),
      headers: { ...Object.fromEntries(req.headers.entries()) }
    });
  }

  return new NextResponse('Not Found', { status: 404 });
}

// PUT /api/reviews/:reviewId - edit review (requires auth)
export async function PUT(req: NextRequest) {
  const url = req.nextUrl.pathname;
  const segments = url.split('/').filter(Boolean);

  if (segments.length === 3) {
    const reviewId = segments[2];
    return proxyToBackend(req, `api/reviews/${reviewId}`, {
      method: 'PUT',
      body: await req.json(),
      headers: { ...Object.fromEntries(req.headers.entries()) }
    });
  }

  return new NextResponse('Not Found', { status: 404 });
}