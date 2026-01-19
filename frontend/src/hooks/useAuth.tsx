'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import api from '@/lib/api';
import { User, LoginRequest, RegisterRequest, AuthResponse } from '@/types';

export function useAuth() {
    const router = useRouter();
    const { user, token, isAuthenticated, isLoading, setAuth, setUser, logout, setLoading } = useAuthStore();

    // Check auth status on mount
    useEffect(() => {
        const checkAuth = async () => {
            const storedToken = localStorage.getItem('access_token');

            // If we have a token but NO user (fresh F5), verify with backend
            if (storedToken && !user) {
                setLoading(true);
                try {
                    const response = await api.get<any>('/auth/me');
                    setUser(response.data);
                } catch (error) {
                    console.error('Session verification failed:', error);
                    // logout() will be handled by API interceptor (401)
                    // or here manually if session simply can't be fetched
                    if (!isAuthenticated) logout();
                } finally {
                    setLoading(false);
                }
            } else {
                setLoading(false);
            }
        };

        checkAuth();
    }, []);

    const login = async (data: LoginRequest) => {
        const response = await api.post<AuthResponse>('/auth/login', data);
        setAuth(response.data.user, response.data.access_token);

        // Redirect based on role
        const role = response.data.user.role;
        if (role === 'admin') {
            router.push('/admin/dashboard');
        } else if (role === 'employer') {
            router.push('/employer/dashboard');
        } else {
            router.push('/candidate/dashboard');
        }

        return response.data;
    };

    const register = async (data: RegisterRequest) => {
        const response = await api.post('/auth/register', data);
        return response.data;
    };

    const signOut = () => {
        logout();
        router.push('/login');
    };

    // Role checks
    const isCandidate = user?.role === 'candidate';
    const isEmployer = user?.role === 'employer';
    const isAdmin = user?.role === 'admin';

    return {
        user,
        token,
        isAuthenticated,
        isLoading,
        isCandidate,
        isEmployer,
        isAdmin,
        login,
        register,
        logout: signOut,
    };
}

// HOC for protected routes
export function withAuth<T extends object>(
    WrappedComponent: React.ComponentType<T>,
    allowedRoles?: ('admin' | 'employer' | 'candidate')[]
) {
    return function ProtectedRoute(props: T) {
        const router = useRouter();
        const { user, isAuthenticated, isLoading } = useAuthStore();

        useEffect(() => {
            if (!isLoading) {
                if (!isAuthenticated) {
                    router.push('/login');
                } else if (allowedRoles && user && !allowedRoles.includes(user.role)) {
                    // Redirect to appropriate dashboard if wrong role
                    if (user.role === 'admin') router.push('/admin/dashboard');
                    else if (user.role === 'employer') router.push('/employer/dashboard');
                    else router.push('/candidate/dashboard');
                }
            }
        }, [isAuthenticated, isLoading, user, router]);

        if (isLoading) {
            return null; // Or loading spinner
        }

        if (!isAuthenticated) {
            return null;
        }

        if (allowedRoles && user && !allowedRoles.includes(user.role)) {
            return null;
        }

        return <WrappedComponent {...props} />;
    };
}
