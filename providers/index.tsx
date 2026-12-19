'use client';

import { ReactNode, createElement, useMemo } from 'react';
import { QueryProvider } from './query-client-provider';
import { UserAuthProvider } from '@/lib/contexts/user-auth-context';

/**
 * Shared providers wrapper for the application.
 * Wraps pages with:
 * - QueryClientProvider (TanStack Query)
 * - UserAuthProvider (session + auth state)
 *
 * AdminAuthProvider is intentionally NOT included here because it uses
 * useRouter() which breaks on auth pages in some contexts; it is used
 * per-layout where needed.
 */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryProvider>
      <UserAuthProvider>{children}</UserAuthProvider>
    </QueryProvider>
  );
}

/**
 * Creates a provider-wrapped element programmatically.
 * Usage: withProviders(<PageComponent />)
 */
export function withProviders(Component: React.ComponentType<any>) {
  return function WithProviders(props: any) {
    return createElement(Providers, null, createElement(Component, props));
  };
}