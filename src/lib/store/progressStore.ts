import { create } from 'zustand';
import { ProgressData, getProgress, updateProgress } from '../firebase';

interface ProgressState {
    progress: ProgressData | null;
    loading: boolean;
    error: string | null;

    fetchProgress: (uid: string) => Promise<void>;
    updateProgressData: (uid: string, data: Partial<ProgressData>) => Promise<void>;
    addCompletedAssignment: (uid: string, assignmentId: string) => Promise<void>;
    addWeakArea: (uid: string, area: string) => Promise<void>;
    incrementLevel: (uid: string) => Promise<void>;
}

export const useProgressStore = create<ProgressState>((set, get) => ({
    progress: null,
    loading: false,
    error: null,

    fetchProgress: async (uid) => {
        set({ loading: true, error: null });
        try {
            const progress = await getProgress(uid);
            set({ progress, loading: false });
        } catch (error) {
            set({
                error: error instanceof Error ? error.message : 'Failed to fetch progress',
                loading: false
            });
        }
    },

    updateProgressData: async (uid, data) => {
        try {
            await updateProgress(uid, data);
            const current = get().progress;
            if (current) {
                set({ progress: { ...current, ...data } });
            }
        } catch (error) {
            set({ error: error instanceof Error ? error.message : 'Failed to update progress' });
        }
    },

    addCompletedAssignment: async (uid, assignmentId) => {
        const current = get().progress;
        if (!current) return;

        if (!current.completedAssignments.includes(assignmentId)) {
            const updated = [...current.completedAssignments, assignmentId];
            await get().updateProgressData(uid, { completedAssignments: updated });
        }
    },

    addWeakArea: async (uid, area) => {
        const current = get().progress;
        if (!current) return;

        if (!current.weakAreas.includes(area)) {
            const updated = [...current.weakAreas, area];
            await get().updateProgressData(uid, { weakAreas: updated });
        }
    },

    incrementLevel: async (uid) => {
        const current = get().progress;
        if (!current) return;

        await get().updateProgressData(uid, { currentLevel: current.currentLevel + 1 });
    },
}));
