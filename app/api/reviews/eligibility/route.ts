import { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { proxyToBackend } from '@/lib/api/route-handler';

export const dynamic = 'force-dynamic';

// GET /api/reviews/eligibility/:productId - check if user can review
export async function GET(req: NextRequest) {
  const url = req.nextUrl.pathname;
  const segments = url.split('/').filter(Boolean);

  // Expected: ['api', 'reviews', 'eligibility', 'productId']
  if (segments.length === 4 && segments[2] === 'eligibility') {
    const productId = segments[3];
    return proxyToBackend(req, `api/reviews/eligibility/${productId}`);
  }

  return new NextResponse('Not Found', { status: 404 });
}