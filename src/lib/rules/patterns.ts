// Patterns for detecting prompt components
// These are used by the rule-based evaluation engine

export const ROLE_PATTERNS = {
    keywords: [
        'you are', 'act as', 'behave as', 'assume the role',
        'pretend to be', 'imagine you are', 'as a', 'playing the role',
        'your role is', 'take on the persona', 'expert in', 'specialist in',
    ],
    contextIndicators: [
        'professional', 'expert', 'experienced', 'senior',
        'assistant', 'advisor', 'consultant', 'teacher',
        'developer', 'engineer', 'analyst', 'writer',
    ],
};

export const TASK_PATTERNS = {
    actionVerbs: [
        'write', 'create', 'generate', 'explain', 'analyze', 'summarize',
        'list', 'describe', 'compare', 'design', 'develop', 'help',
        'provide', 'suggest', 'recommend', 'evaluate', 'review',
        'translate', 'convert', 'calculate', 'solve', 'answer',
    ],
    clarityIndicators: [
        'step by step', 'in detail', 'specifically', 'exactly',
        'precisely', 'clearly', 'thoroughly', 'comprehensively',
    ],
};

export const CONSTRAINT_PATTERNS = {
    keywords: [
        'must', 'should', 'only', 'avoid', 'do not', 'don\'t',
        'never', 'always', 'within', 'limit', 'maximum', 'minimum',
        'at least', 'at most', 'no more than', 'no less than',
        'ensure', 'make sure', 'keep', 'restrict', 'exclude',
    ],
    quantifiers: [
        /\d+\s*(words?|sentences?|paragraphs?|lines?|items?|points?)/i,
        /\d+\s*(minutes?|seconds?|hours?)/i,
        /(less|more)\s+than\s+\d+/i,
        /between\s+\d+\s+and\s+\d+/i,
    ],
};

export const FORMAT_PATTERNS = {
    keywords: [
        'format', 'structure', 'organize', 'arrange', 'layout',
        'present', 'display', 'output', 'return', 'give me',
    ],
    formatTypes: [
        'json', 'markdown', 'html', 'csv', 'xml', 'yaml',
        'bullet points', 'numbered list', 'table', 'code block',
        'paragraph', 'outline', 'sections', 'headers',
    ],
    structureIndicators: [
        'first', 'second', 'third', 'then', 'next', 'finally',
        'heading', 'subheading', 'title', 'section',
    ],
};

export const TONE_PATTERNS = {
    keywords: [
        'tone', 'style', 'manner', 'voice', 'write like',
        'sound', 'feel', 'approach',
    ],
    toneTypes: [
        'professional', 'casual', 'formal', 'informal', 'friendly',
        'authoritative', 'conversational', 'technical', 'simple',
        'academic', 'persuasive', 'objective', 'subjective',
        'enthusiastic', 'neutral', 'empathetic', 'direct',
    ],
    audienceIndicators: [
        'for beginners', 'for experts', 'for children', 'for professionals',
        'technical audience', 'general audience', 'non-technical',
    ],
};

export const ACADEMIC_MODE_PATTERNS = {
    prohibitedIntents: [
        'write my essay', 'do my homework', 'complete my assignment',
        'answer my exam', 'cheat', 'plagiarize',
    ],
    requiredElements: [
        'cite', 'source', 'reference', 'academic', 'scholarly',
        'research', 'evidence', 'analysis',
    ],
    acceptableIntents: [
        'explain', 'help me understand', 'clarify', 'teach me',
        'what is', 'how does', 'why is', 'compare and contrast',
    ],
};

// Helper function to check if text matches any pattern
export function matchesAnyPattern(text: string, patterns: string[]): boolean {
    const lowerText = text.toLowerCase();
    return patterns.some(pattern => lowerText.includes(pattern.toLowerCase()));
}

// Helper function to check regex patterns
export function matchesAnyRegex(text: string, patterns: RegExp[]): boolean {
    return patterns.some(pattern => pattern.test(text));
}

// Helper function to count pattern matches
export function countPatternMatches(text: string, patterns: string[]): number {
    const lowerText = text.toLowerCase();
    return patterns.filter(pattern => lowerText.includes(pattern.toLowerCase())).length;
}
