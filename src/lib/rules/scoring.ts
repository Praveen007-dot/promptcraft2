// Scoring algorithm for prompt evaluation

export interface ComponentScore {
    present: boolean;
    score: number;
    feedback: string;
    weight: number;
}

export interface ScoringWeights {
    role: number;
    task: number;
    constraints: number;
    format: number;
    tone: number;
}

// Default weights for each component
export const DEFAULT_WEIGHTS: ScoringWeights = {
    role: 20,
    task: 30,
    constraints: 20,
    format: 15,
    tone: 15,
};

// Academic mode weights (stricter requirements)
export const ACADEMIC_WEIGHTS: ScoringWeights = {
    role: 15,
    task: 25,
    constraints: 25,
    format: 20,
    tone: 15,
};

// Passing threshold
export const PASSING_SCORE = 70;

// Calculate weighted total score
export function calculateTotalScore(components: Record<string, ComponentScore>): number {
    let totalWeight = 0;
    let weightedSum = 0;

    Object.values(components).forEach(component => {
        totalWeight += component.weight;
        weightedSum += (component.score / 100) * component.weight;
    });

    if (totalWeight === 0) return 0;

    return Math.round((weightedSum / totalWeight) * 100);
}

// Determine if prompt passes
export function isPassing(score: number): boolean {
    return score >= PASSING_SCORE;
}

// Get score tier
export function getScoreTier(score: number): 'excellent' | 'good' | 'fair' | 'needs-work' {
    if (score >= 90) return 'excellent';
    if (score >= 70) return 'good';
    if (score >= 50) return 'fair';
    return 'needs-work';
}

// Score color for UI
export function getScoreColor(score: number): string {
    if (score >= 90) return '#00ff88';
    if (score >= 70) return '#88ff00';
    if (score >= 50) return '#ffaa00';
    return '#ff4444';
}

// Generate improvement priority based on component scores
export function getImprovementPriority(
    components: Record<string, ComponentScore>
): string[] {
    return Object.entries(components)
        .filter(([, component]) => component.score < 80)
        .sort((a, b) => {
            // Sort by impact: low score * high weight = high priority
            const impactA = (100 - a[1].score) * a[1].weight;
            const impactB = (100 - b[1].score) * b[1].weight;
            return impactB - impactA;
        })
        .map(([name]) => name);
}
