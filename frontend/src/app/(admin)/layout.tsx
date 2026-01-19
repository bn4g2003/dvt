'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { Sidebar, MobileSidebar, adminMenuItems } from '@/components/common/Sidebar';
import { Header } from '@/components/common/Header';
import { PageLoading } from '@/components/common/Loading';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const { user, isAuthenticated, isLoading } = useAuthStore();

    useEffect(() => {
        if (!isLoading) {
            if (!isAuthenticated) {
                router.push('/login');
            } else if (user?.role !== 'admin') {
                // Redirect to appropriate dashboard
                if (user?.role === 'employer') router.push('/employer/dashboard');
                else if (user?.role === 'candidate') router.push('/candidate/dashboard');
            }
        }
    }, [isAuthenticated, isLoading, user, router]);

    if (isLoading) {
        return <PageLoading />;
    }

    if (!isAuthenticated || user?.role !== 'admin') {
        return <PageLoading />;
    }

    return (
        <div className="flex flex-1">
            <Sidebar items={adminMenuItems} title="Quản trị" />
            <main className="flex-1 overflow-auto">
                <div className="flex items-center gap-4 border-b bg-background px-4 py-3 md:hidden">
                    <MobileSidebar items={adminMenuItems} title="Quản trị" />
                    <h1 className="font-semibold">Menu</h1>
                </div>
                <div className="container mx-auto p-6">{children}</div>
            </main>
        </div>
    );
}
