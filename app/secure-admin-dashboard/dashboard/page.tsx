'use client';

import { useAdminAuth } from '@/lib/contexts/admin-auth-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function AdminDashboard() {
  const { user, logout } = useAdminAuth();

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>

      {user ? (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Admin Panel</CardTitle>
              <CardDescription>Manage your crochet business</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Welcome, {user.name}!</p>
              <Button onClick={logout} variant="destructive" className="mt-4">
                Logout
              </Button>
            </CardContent>
          </Card>
        </>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Access Denied</CardTitle>
            <CardDescription>You need to log in to access this page</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/secure-admin-dashboard/login">Go to Login</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}