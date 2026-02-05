import { EvaluationOutput } from './evaluator';

export type ToneType = 'professional' | 'creative' | 'academic' | 'technical' | 'casual';

interface OptimizationOptions {
    tone: ToneType;
    preserveOriginal?: boolean;
}

export function optimizePrompt(
    originalPrompt: string,
    evaluation: EvaluationOutput,
    options: OptimizationOptions
): string {
    const original = originalPrompt.trim();

    // Build a COMPLETE, master-level prompt with ALL components
    let optimized = '';

    // 1. ALWAYS add a strong role (even if one exists, enhance it)
    const roleIntro = getRoleIntroduction(options.tone);
    optimized = `${roleIntro}, `;

    // 2. Integrate original prompt with task enhancement
    const enhancedTask = enhanceTaskClarity(original, evaluation.components.task.present);
    optimized += enhancedTask;

    // 3. ALWAYS add format, constraints, and tone for completeness
    const enhancements: string[] = [];

    // Always add format instruction for clarity
    enhancements.push(getFormatInstruction(options.tone));

    // Always add constraints for precision
    enhancements.push(getConstraintsInstruction(options.tone));

    // Always specify tone
    enhancements.push(getToneInstruction(options.tone));

    // Combine enhancements into natural sentences
    optimized += '. ' + enhancements.join(', and ') + '.';

    // Clean up any double periods or spacing issues
    optimized = optimized.replace(/\.\./g, '.').replace(/\s+/g, ' ').trim();

    return optimized;
}

// Helper functions for natural language generation
function getRoleIntroduction(tone: ToneType): string {
    const roles: Record<ToneType, string> = {
        professional: 'You are a highly skilled professional expert',
        creative: 'You are an imaginative creative specialist',
        academic: 'You are a distinguished academic researcher with extensive expertise',
        technical: 'You are a senior technical architect with deep domain knowledge',
        casual: 'You are a friendly and knowledgeable guide',
    };
    return roles[tone];
}

function enhanceTaskClarity(original: string, hasTask: boolean): string {
    // If the original is a question, make it more directive
    if (original.includes('?')) {
        return `please provide a comprehensive explanation that addresses: ${original}`;
    }

    // If task is missing or weak, add context
    if (!hasTask || original.length < 50) {
        return `your task is to ${original}`;
    }

    return original;
}

function getFormatInstruction(tone: ToneType): string {
    const formats: Record<ToneType, string> = {
        professional: 'structure your response with clear headings and logical sections',
        creative: 'present your ideas in an engaging, well-organized narrative',
        academic: 'organize your response using proper academic structure with clear argumentation',
        technical: 'provide your response in a systematic format with detailed technical breakdowns',
        casual: 'organize your answer in an easy-to-follow format',
    };
    return formats[tone];
}

function getConstraintsInstruction(tone: ToneType): string {
    const constraints: Record<ToneType, string> = {
        professional: 'ensure your response is concise yet comprehensive, focusing on actionable insights',
        creative: 'keep your explanation rich with detail while maintaining clarity and focus',
        academic: 'maintain scholarly rigor while ensuring accessibility and precision',
        technical: 'balance technical depth with clarity, providing sufficient detail without overwhelming',
        casual: 'keep things clear and to the point without unnecessary complexity',
    };
    return constraints[tone];
}

function getToneInstruction(tone: ToneType): string {
    const tones: Record<ToneType, string> = {
        professional: 'maintain a professional, authoritative tone throughout',
        creative: 'use vivid language and engaging storytelling where appropriate',
        academic: 'employ formal academic discourse with objective analysis',
        technical: 'use precise technical terminology and maintain analytical objectivity',
        casual: 'communicate in a friendly, conversational manner',
    };
    return tones[tone];
}

export function generateDiffHighlights(original: string, optimized: string): {
    added: string[];
    original: string;
    optimized: string;
} {
    // Simple diff: identify what was added
    const added: string[] = [];

    // Extract additions (text present in optimized but not in original)
    const originalLines = original.trim().split('\n');
    const optimizedLines = optimized.trim().split('\n');

    optimizedLines.forEach(line => {
        if (!originalLines.includes(line) && line.trim()) {
            added.push(line);
        }
    });

    return { added, original: original.trim(), optimized: optimized.trim() };
}
