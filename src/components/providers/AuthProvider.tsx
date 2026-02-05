'use client';

import { useEffect, ReactNode } from 'react';
import { useAuthStore } from '@/lib/store';

interface AuthProviderProps {
    children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
    const { initialize, initialized } = useAuthStore();

    useEffect(() => {
        if (!initialized) {
            const unsubscribe = initialize();
            return () => unsubscribe();
        }
    }, [initialize, initialized]);

    return <>{children}</>;
}

export default AuthProvider;
