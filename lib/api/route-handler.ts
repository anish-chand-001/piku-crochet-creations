import { NextRequest, NextResponse } from 'next/server';

export async function proxyToBackend(
  req: NextRequest,
  endpoint: string,
  options?: {
    method?: string;
    body?: any;
    headers?: Record<string, string>;
  }
) {
  const baseUrl = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

  const method = options?.method || req.method || 'GET';
  const customHeaders = options?.headers || {};
  const body = options?.body;

  // Build headers - start with original request headers
  const headers: Record<string, string> = {};

  // Forward relevant headers from the original request
  for (const [key, value] of req.headers.entries()) {
    // Skip host header (will be set by fetch)
    // Skip content-length (will be set by fetch)
    if (!['host', 'content-length'].includes(key.toLowerCase())) {
      headers[key] = value;
    }
  }

  // Add custom headers (allows overriding or adding)
  Object.assign(headers, customHeaders);

  // Ensure Content-Type for JSON bodies
  if (body && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  // Add CSRF header for POST/PUT/DELETE requests
  if (['POST', 'PUT', 'DELETE'].includes(method)) {
    headers['x-requested-with'] = 'XMLHttpRequest';
  }

  // Forward session cookies for auth
  const adminToken = req.cookies.get('token')?.value;
  const userToken = req.cookies.get('userToken')?.value;

  const cookieParts: string[] = [];
  if (adminToken) cookieParts.push(`token=${adminToken}`);
  if (userToken) cookieParts.push(`userToken=${userToken}`);

  if (cookieParts.length > 0) {
    headers['Cookie'] = cookieParts.join('; ');
  }

  const url = new URL(`${baseUrl}/${endpoint}`);

  try {
    const response = await fetch(url.toString(), {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });

    return response;
  } catch (error) {
    console.error('Proxy error:', error);
    return new NextResponse(
      JSON.stringify({ error: 'Failed to connect to backend' }),
      { status: 502, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

export async function GET(req: NextRequest, endpoint: string) {
  return proxyToBackend(req, endpoint, { method: 'GET' });
}

export async function POST(req: NextRequest, endpoint: string, body?: any) {
  return proxyToBackend(req, endpoint, { method: 'POST', body });
}

export async function PUT(req: NextRequest, endpoint: string, body?: any) {
  return proxyToBackend(req, endpoint, { method: 'PUT', body });
}

export async function DELETE(req: NextRequest, endpoint: string) {
  return proxyToBackend(req, endpoint, { method: 'DELETE' });
}