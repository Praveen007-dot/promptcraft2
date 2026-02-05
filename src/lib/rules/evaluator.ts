// Core prompt evaluation engine (rule-based, no AI)

import {
    ROLE_PATTERNS,
    TASK_PATTERNS,
    CONSTRAINT_PATTERNS,
    FORMAT_PATTERNS,
    TONE_PATTERNS,
    ACADEMIC_MODE_PATTERNS,
    matchesAnyPattern,
    matchesAnyRegex,
    countPatternMatches,
} from './patterns';

import {
    ComponentScore,
    ScoringWeights,
    DEFAULT_WEIGHTS,
    ACADEMIC_WEIGHTS,
    calculateTotalScore,
    isPassing,
    getImprovementPriority,
} from './scoring';

export interface EvaluationInput {
    prompt: string;
    academicMode?: boolean;
    assignmentConstraints?: string[];
    requiredOutput?: string;
}

export interface ComponentEvaluation {
    present: boolean;
    score: number;
    feedback: string;
}

export interface EvaluationOutput {
    score: number;
    components: {
        role: ComponentEvaluation;
        task: ComponentEvaluation;
        constraints: ComponentEvaluation;
        format: ComponentEvaluation;
        tone: ComponentEvaluation;
    };
    missingComponents: string[];
    suggestions: string[];
    passed: boolean;
    academicViolation?: string;
}

// Main evaluation function
export function evaluatePrompt(input: EvaluationInput): EvaluationOutput {
    const { prompt, academicMode = false, assignmentConstraints, requiredOutput } = input;

    // Check for academic mode violations first
    if (academicMode) {
        const violation = checkAcademicViolation(prompt);
        if (violation) {
            return {
                score: 0,
                components: {
                    role: { present: false, score: 0, feedback: 'Academic violation detected' },
                    task: { present: false, score: 0, feedback: 'Academic violation detected' },
                    constraints: { present: false, score: 0, feedback: 'Academic violation detected' },
                    format: { present: false, score: 0, feedback: 'Academic violation detected' },
                    tone: { present: false, score: 0, feedback: 'Academic violation detected' },
                },
                missingComponents: ['all'],
                suggestions: ['Please revise your prompt to focus on learning, not completion.'],
                passed: false,
                academicViolation: violation,
            };
        }
    }

    const weights: ScoringWeights = academicMode ? ACADEMIC_WEIGHTS : DEFAULT_WEIGHTS;

    // Evaluate each component
    const roleEval = evaluateRole(prompt);
    const taskEval = evaluateTask(prompt);
    const constraintsEval = evaluateConstraints(prompt, assignmentConstraints);
    const formatEval = evaluateFormat(prompt, requiredOutput);
    const toneEval = evaluateTone(prompt, academicMode);

    // Build component scores with weights
    const components: Record<string, ComponentScore> = {
        role: { ...roleEval, weight: weights.role },
        task: { ...taskEval, weight: weights.task },
        constraints: { ...constraintsEval, weight: weights.constraints },
        format: { ...formatEval, weight: weights.format },
        tone: { ...toneEval, weight: weights.tone },
    };

    // Calculate total score
    const score = calculateTotalScore(components);

    // Get missing components
    const missingComponents = Object.entries(components)
        .filter(([, comp]) => !comp.present)
        .map(([name]) => name);

    // Generate suggestions
    const suggestions = generateSuggestions(components, prompt);

    return {
        score,
        components: {
            role: roleEval,
            task: taskEval,
            constraints: constraintsEval,
            format: formatEval,
            tone: toneEval,
        },
        missingComponents,
        suggestions,
        passed: isPassing(score),
    };
}

// Check for academic mode violations
function checkAcademicViolation(prompt: string): string | null {
    const lowerPrompt = prompt.toLowerCase();

    for (const prohibited of ACADEMIC_MODE_PATTERNS.prohibitedIntents) {
        if (lowerPrompt.includes(prohibited)) {
            return `Your prompt appears to request "${prohibited}". Academic mode is designed to help you learn, not to complete work for you. Try asking for explanations or guidance instead.`;
        }
    }

    return null;
}

// Evaluate role definition
function evaluateRole(prompt: string): ComponentEvaluation {
    const hasRoleKeyword = matchesAnyPattern(prompt, ROLE_PATTERNS.keywords);
    const hasContextIndicator = matchesAnyPattern(prompt, ROLE_PATTERNS.contextIndicators);

    if (hasRoleKeyword && hasContextIndicator) {
        return {
            present: true,
            score: 100,
            feedback: 'Excellent! Clear role definition with specific context.',
        };
    }

    if (hasRoleKeyword) {
        return {
            present: true,
            score: 75,
            feedback: 'Role is defined, but adding more context would improve results.',
        };
    }

    if (hasContextIndicator) {
        return {
            present: true,
            score: 50,
            feedback: 'Context is implied, but an explicit role definition would be clearer.',
        };
    }

    return {
        present: false,
        score: 0,
        feedback: 'No role definition found. Start with "You are..." or "Act as..."',
    };
}

// Evaluate task clarity
function evaluateTask(prompt: string): ComponentEvaluation {
    const actionVerbCount = countPatternMatches(prompt, TASK_PATTERNS.actionVerbs);
    const hasClarityIndicators = matchesAnyPattern(prompt, TASK_PATTERNS.clarityIndicators);
    const wordCount = prompt.split(/\s+/).length;

    // Check for clear task structure
    const hasQuestion = /\?/.test(prompt);
    const hasImperative = actionVerbCount > 0;

    let score = 0;
    let feedback = '';

    if (hasImperative) {
        score += 40;
    }

    if (actionVerbCount >= 2) {
        score += 20;
    }

    if (hasClarityIndicators) {
        score += 20;
    }

    if (wordCount >= 10 && wordCount <= 200) {
        score += 20;
    } else if (wordCount < 10) {
        feedback = 'Your prompt is very short. Add more detail for better results.';
    }

    if (score >= 80) {
        feedback = 'Clear and specific task with good detail.';
    } else if (score >= 50) {
        feedback = 'Task is defined but could be more specific.';
    } else if (score > 0) {
        feedback = 'Task is vague. Use action verbs and be specific about what you need.';
    } else {
        feedback = 'No clear task found. What do you want the AI to do?';
    }

    return {
        present: score > 0,
        score: Math.min(score, 100),
        feedback,
    };
}

// Evaluate constraints
function evaluateConstraints(prompt: string, assignmentConstraints?: string[]): ComponentEvaluation {
    const hasConstraintKeywords = matchesAnyPattern(prompt, CONSTRAINT_PATTERNS.keywords);
    const hasQuantifiers = matchesAnyRegex(prompt, CONSTRAINT_PATTERNS.quantifiers);

    let score = 0;
    let feedback = '';

    if (hasConstraintKeywords) {
        score += 50;
    }

    if (hasQuantifiers) {
        score += 30;
    }

    // Check if assignment constraints are met
    if (assignmentConstraints && assignmentConstraints.length > 0) {
        const metConstraints = assignmentConstraints.filter(c =>
            prompt.toLowerCase().includes(c.toLowerCase())
        ).length;
        const constraintScore = (metConstraints / assignmentConstraints.length) * 20;
        score += constraintScore;

        if (metConstraints < assignmentConstraints.length) {
            feedback = `Missing ${assignmentConstraints.length - metConstraints} required constraints.`;
        }
    } else {
        score += 20; // No assignment constraints to check
    }

    if (score >= 80) {
        feedback = feedback || 'Good use of constraints and boundaries.';
    } else if (score >= 40) {
        feedback = feedback || 'Some constraints present. Consider adding limits or requirements.';
    } else {
        feedback = 'No constraints found. Add limits like word count, scope, or exclusions.';
    }

    return {
        present: score > 0,
        score: Math.min(score, 100),
        feedback,
    };
}

// Evaluate output format
function evaluateFormat(prompt: string, requiredOutput?: string): ComponentEvaluation {
    const hasFormatKeywords = matchesAnyPattern(prompt, FORMAT_PATTERNS.keywords);
    const hasFormatType = matchesAnyPattern(prompt, FORMAT_PATTERNS.formatTypes);
    const hasStructure = matchesAnyPattern(prompt, FORMAT_PATTERNS.structureIndicators);

    let score = 0;
    let feedback = '';

    if (hasFormatKeywords) {
        score += 30;
    }

    if (hasFormatType) {
        score += 40;
    }

    if (hasStructure) {
        score += 30;
    }

    // Check required output format
    if (requiredOutput) {
        if (prompt.toLowerCase().includes(requiredOutput.toLowerCase())) {
            score = Math.min(score + 20, 100);
        } else {
            feedback = `Required output format "${requiredOutput}" not specified.`;
            score = Math.max(score - 20, 0);
        }
    }

    if (score >= 80) {
        feedback = feedback || 'Clear output format specification.';
    } else if (score >= 40) {
        feedback = feedback || 'Format is partially specified. Be more explicit about structure.';
    } else {
        feedback = 'No output format specified. Add format like "in JSON", "as bullet points", etc.';
    }

    return {
        present: score > 0,
        score: Math.min(score, 100),
        feedback,
    };
}

// Evaluate tone and audience
function evaluateTone(prompt: string, academicMode: boolean): ComponentEvaluation {
    const hasToneKeywords = matchesAnyPattern(prompt, TONE_PATTERNS.keywords);
    const hasToneType = matchesAnyPattern(prompt, TONE_PATTERNS.toneTypes);
    const hasAudience = matchesAnyPattern(prompt, TONE_PATTERNS.audienceIndicators);

    let score = 0;
    let feedback = '';

    if (hasToneKeywords) {
        score += 30;
    }

    if (hasToneType) {
        score += 40;
    }

    if (hasAudience) {
        score += 30;
    }

    // Academic mode bonus for academic tone
    if (academicMode) {
        const hasAcademicTone = matchesAnyPattern(prompt, ['academic', 'scholarly', 'formal', 'professional']);
        if (hasAcademicTone) {
            score = Math.min(score + 20, 100);
        } else if (score > 0) {
            feedback = 'Consider specifying academic tone for better results.';
        }
    }

    if (score >= 80) {
        feedback = feedback || 'Clear tone and audience specification.';
    } else if (score >= 40) {
        feedback = feedback || 'Tone is implied but could be more explicit.';
    } else {
        feedback = 'No tone specified. Add tone like "professional", "casual", or target audience.';
    }

    return {
        present: score > 0,
        score: Math.min(score, 100),
        feedback,
    };
}

// Generate improvement suggestions
function generateSuggestions(
    components: Record<string, ComponentScore>,
    prompt: string
): string[] {
    const suggestions: string[] = [];
    const priorities = getImprovementPriority(components);

    for (const component of priorities.slice(0, 3)) {
        switch (component) {
            case 'role':
                suggestions.push('Add a role definition: "You are a [role] who [context]..."');
                break;
            case 'task':
                suggestions.push('Be specific about the task: Use action verbs and describe exactly what you need.');
                break;
            case 'constraints':
                suggestions.push('Add constraints: Specify length, scope, things to avoid, or requirements.');
                break;
            case 'format':
                suggestions.push('Specify output format: JSON, bullet points, table, paragraphs, etc.');
                break;
            case 'tone':
                suggestions.push('Define the tone: Professional, casual, technical level, target audience.');
                break;
        }
    }

    // Add general suggestions based on prompt length
    const wordCount = prompt.split(/\s+/).length;
    if (wordCount < 10) {
        suggestions.push('Your prompt is very short. More detail typically yields better results.');
    } else if (wordCount > 300) {
        suggestions.push('Your prompt is very long. Consider breaking it into clear sections.');
    }

    return suggestions;
}

// Quick validation (client-side pre-check)
export function quickValidate(prompt: string): { valid: boolean; issues: string[] } {
    const issues: string[] = [];

    if (!prompt || prompt.trim().length === 0) {
        issues.push('Prompt is empty');
    } else if (prompt.trim().length < 10) {
        issues.push('Prompt is too short');
    }

    const wordCount = prompt.split(/\s+/).length;
    if (wordCount > 500) {
        issues.push('Prompt exceeds recommended length');
    }

    return {
        valid: issues.length === 0,
        issues,
    };
}

export { PASSING_SCORE } from './scoring';
