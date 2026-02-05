import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface EvaluationResult {
    id: string;
    prompt: string;
    score: number;
    components: {
        role: { present: boolean; score: number; feedback: string };
        task: { present: boolean; score: number; feedback: string };
        constraints: { present: boolean; score: number; feedback: string };
        format: { present: boolean; score: number; feedback: string };
        tone: { present: boolean; score: number; feedback: string };
    };
    missingComponents: string[];
    suggestions: string[];
    passed: boolean;
    timestamp: number;
}

interface EvaluationState {
    evaluations: EvaluationResult[];
    currentEvaluation: EvaluationResult | null;

    addEvaluation: (evaluation: EvaluationResult) => void;
    setCurrentEvaluation: (evaluation: EvaluationResult | null) => void;
    getRecentEvaluations: (count?: number) => EvaluationResult[];
    clearEvaluations: () => void;
}

const MAX_CACHED_EVALUATIONS = 5;

export const useEvaluationStore = create<EvaluationState>()(
    persist(
        (set, get) => ({
            evaluations: [],
            currentEvaluation: null,

            addEvaluation: (evaluation) => {
                const current = get().evaluations;
                const updated = [evaluation, ...current].slice(0, MAX_CACHED_EVALUATIONS);
                set({ evaluations: updated, currentEvaluation: evaluation });
            },

            setCurrentEvaluation: (evaluation) => set({ currentEvaluation: evaluation }),

            getRecentEvaluations: (count = 5) => {
                return get().evaluations.slice(0, count);
            },

            clearEvaluations: () => set({ evaluations: [], currentEvaluation: null }),
        }),
        {
            name: 'promptcraft-evaluations',
            partialize: (state) => ({ evaluations: state.evaluations }),
        }
    )
);
