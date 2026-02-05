import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsState {
    academicMode: boolean;
    theme: 'dark';
    soundEnabled: boolean;

    toggleAcademicMode: () => void;
    setSoundEnabled: (enabled: boolean) => void;
}

export const useSettingsStore = create<SettingsState>()(
    persist(
        (set) => ({
            academicMode: false,
            theme: 'dark',
            soundEnabled: true,

            toggleAcademicMode: () => set((state) => ({ academicMode: !state.academicMode })),
            setSoundEnabled: (enabled) => set({ soundEnabled: enabled }),
        }),
        {
            name: 'promptcraft-settings',
        }
    )
);
