import { ReactNode } from 'react';
import { AdminAuthProvider } from '@/lib/contexts/admin-auth-context';
import { DashboardSidebar } from '@/components/dashboard-sidebar';

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <AdminAuthProvider>
      <div className="flex min-h-screen bg-background">
        <DashboardSidebar />
        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </AdminAuthProvider>
  );
}