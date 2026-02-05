import { create } from 'zustand';
import { User } from 'firebase/auth';
import { onAuthChange } from '../firebase';

interface AuthState {
    user: User | null;
    loading: boolean;
    initialized: boolean;
    setUser: (user: User | null) => void;
    setLoading: (loading: boolean) => void;
    initialize: () => () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
    user: null,
    loading: true,
    initialized: false,

    setUser: (user) => set({ user, loading: false }),
    setLoading: (loading) => set({ loading }),

    initialize: () => {
        // Prevent double initialization
        if (get().initialized) {
            return () => { };
        }

        set({ initialized: true });

        const unsubscribe = onAuthChange((user) => {
            set({ user, loading: false });
        });

        // If onAuthChange returns immediately (no Firebase), set loading false
        setTimeout(() => {
            if (get().loading) {
                set({ loading: false });
            }
        }, 1000);

        return unsubscribe;
    },
}));
