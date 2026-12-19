'use client';

import { ReactNode } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { UserAuthProvider } from '@/lib/contexts/user-auth-context';

export default function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <UserAuthProvider>
      <div className="flex min-h-screen items-center justify-center bg-muted p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Register</CardTitle>
          </CardHeader>
          <CardContent>{children}</CardContent>
        </Card>
      </div>
    </UserAuthProvider>
  );
}