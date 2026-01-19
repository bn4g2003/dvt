import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '@/types';

interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;

    // Actions
    setAuth: (user: User, token: string) => void;
    setUser: (user: User) => void;
    logout: () => void;
    setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: true,

            setAuth: (user: User, token: string) => {
                localStorage.setItem('access_token', token);
                set({ user, token, isAuthenticated: true, isLoading: false });
            },

            setUser: (user: User) => {
                set({ user });
            },

            logout: () => {
                localStorage.removeItem('access_token');
                // Clear any other auth related items
                set({ user: null, token: null, isAuthenticated: false, isLoading: false });

                // Optional: force clear persist storage if needed
                useAuthStore.persist.clearStorage();
            },

            setLoading: (loading: boolean) => {
                set({ isLoading: loading });
            },
        }),
        {
            name: 'auth-storage',
            partialize: (state) => ({
                user: state.user,
                token: state.token,
                isAuthenticated: state.isAuthenticated,
            }),
        }
    )
);

// Listen for storage changes in other tabs to sync logout
if (typeof window !== 'undefined') {
    window.addEventListener('storage', (event) => {
        if (event.key === 'auth-storage') {
            // Zustand will handle sync automatically via persist middleware on reload,
            // but this helps with immediate reaction if the user clears storage.
            if (!event.newValue) {
                useAuthStore.getState().logout();
            }
        }
    });
}

// Selectors for convenience
export const useUser = () => useAuthStore((state) => state.user);
export const useIsAuthenticated = () => useAuthStore((state) => state.isAuthenticated);
export const useIsLoading = () => useAuthStore((state) => state.isLoading);
