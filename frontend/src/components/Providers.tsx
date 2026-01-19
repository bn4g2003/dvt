'use client';

import { useEffect, useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { Toaster } from '@/components/ui/sonner';

interface ProvidersProps {
    children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
    // Prevent hydration mismatch with zustand persist
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
        // Reset loading state on mount (for F5/refresh cases)
        useAuthStore.getState().setLoading(false);
    }, []);

    if (!isClient) {
        return null;
    }

    return (
        <>
            {children}
            <Toaster richColors position="top-right" />
        </>
    );
}
