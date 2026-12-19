import { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { proxyToBackend } from '@/lib/api/route-handler';

export const dynamic = 'force-dynamic';

// GET /api/stats - get site statistics (admin only)
export async function GET(req: NextRequest) {
  return proxyToBackend(req, 'api/stats');
}