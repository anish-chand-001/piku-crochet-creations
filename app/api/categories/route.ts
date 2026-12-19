import { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { proxyToBackend } from '@/lib/api/route-handler';

export const dynamic = 'force-dynamic';

// GET /api/categories - list all categories (public)
export async function GET(req: NextRequest) {
  return proxyToBackend(req, 'api/categories');
}

// POST /api/categories - create category (admin)
export async function POST(req: NextRequest) {
  return proxyToBackend(req, 'api/categories', {
    method: 'POST',
    body: await req.json(),
    headers: { ...Object.fromEntries(req.headers.entries()) }
  });
}

// DELETE /api/categories/:id - delete category (admin)
export async function DELETE(req: NextRequest) {
  const url = req.nextUrl.pathname;
  const segments = url.split('/').filter(Boolean);

  if (segments.length === 3) {
    const categoryId = segments[2];
    return proxyToBackend(req, `api/categories/${categoryId}`, {
      method: 'DELETE',
      headers: { ...Object.fromEntries(req.headers.entries()) }
    });
  }

  return new NextResponse('Not Found', { status: 404 });
}