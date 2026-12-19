/**
 * API URL configuration
 * In production, uses relative /api path.
 * In development, proxies to Express backend on port 5000
 */
export const API_URL = typeof window !== 'undefined' && process.env.NODE_ENV === 'production'
  ? '/api'
  : 'http://localhost:5000/api';

export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';