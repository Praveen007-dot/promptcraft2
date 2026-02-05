'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { IconProgress, IconCheck, IconArrowRight } from '@/components/ui/Icons';
import { initializeApp, getApps } from 'firebase/app';
import { getAuth, onAuthStateChanged, User } from 'firebase/auth';

function getFirebaseAuth() {
    const firebaseConfig = {
        apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
        authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
        projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    };
    let app;
    if (getApps().length === 0) {
        app = initializeApp(firebaseConfig);
    } else {
        app = getApps()[0];
    }
    return getAuth(app);
}

interface Assignment {
    id: number;
    title: string;
    scenario: string;
    requirements: string[];
    hints: string[];
    passScore: number;
    level: 'Beginner' | 'Intermediate' | 'Advanced';
    completed?: boolean;
}

const ASSIGNMENTS: Assignment[] = [
    // MODULE 1: Introduction to Prompting (Beginner)
    {
        id: 1,
        title: 'Email Assistant - Prompt Fundamentals',
        scenario: 'Your manager needs you to draft professional emails quickly. Apply the 5 components framework (Role, Task, Context, Format, Constraints) to create a versatile email generation prompt.',
        requirements: [
            'Define a clear professional role for the AI',
            'Specify email types (inquiry, follow-up, proposal, etc.)',
            'Provide context template (recipient, purpose, background)',
            'Set format structure (greeting, body, closing)',
            'Add tone and length constraints'
        ],
        hints: [
            'Review Module 1 Lesson 2: The 5 Components',
            'Include all 5 components in your prompt',
            'Test with different email scenarios'
        ],
        passScore: 50,
        level: 'Beginner'
    },

    // MODULE 2: Role Definition (Beginner)
    {
        id: 2,
        title: 'Expert Consultant - Role Mastery',
        scenario: 'You need advice from different expert perspectives. Create prompts that assign specific professional roles with appropriate expertise levels and communication styles.',
        requirements: [
            'Define 3 different expert roles (e.g., tech consultant, marketing strategist, financial advisor)',
            'Specify expertise level for each role',
            'Set appropriate communication style (formal, conversational, technical)',
            'Include domain-specific knowledge expectations',
            'Test same question with different roles'
        ],
        hints: [
            'Review Module 2: Role Definition lessons',
            'Consider role + audience combinations',
            'Notice how role affects the response quality'
        ],
        passScore: 50,
        level: 'Beginner'
    },

    // MODULE 3: Task Clarity (Beginner)
    {
        id: 3,
        title: 'Task Precision - Action Verbs',
        scenario: 'Your team struggles with vague AI requests. Create a prompt template library with crystal-clear task definitions using strong action verbs.',
        requirements: [
            'Use specific action verbs (analyze, create, compare, transform)',
            'Define clear deliverables for each task',
            'Break complex tasks into step-by-step sequences',
            'Include success criteria',
            'Specify scope boundaries'
        ],
        hints: [
            'Review Module 3: Task Clarity lessons',
            'Avoid weak verbs like "help" or "tell me about"',
            'Be specific about what you want created/analyzed'
        ],
        passScore: 50,
        level: 'Beginner'
    },

    // MODULE 4: Constraints & Formatting (Intermediate)
    {
        id: 4,
        title: 'JSON Data Generator - Format Mastery',
        scenario: 'You need AI to output structured data in JSON format for your application. Create a prompt that generates perfectly formatted JSON with specific constraints.',
        requirements: [
            'Specify exact JSON structure/schema',
            'Define data types and constraints',
            'Include validation rules',
            'Set field requirements (required vs optional)',
            'Handle edge cases and null values'
        ],
        hints: [
            'Review Module 4: Constraints & Formatting',
            'Provide example JSON structure',
            'Be explicit about data formats (dates, numbers, strings)'
        ],
        passScore: 55,
        level: 'Intermediate'
    },

    // MODULE 5: Chain-of-Thought Prompting (Intermediate)
    {
        id: 5,
        title: 'Math Problem Solver - CoT Reasoning',
        scenario: 'Students need help solving complex math problems with step-by-step explanations. Create a Chain-of-Thought prompt that shows clear reasoning.',
        requirements: [
            'Request step-by-step reasoning ("Let\'s think step by step")',
            'Ask for each calculation to be shown',
            'Include reasoning for each step',
            'Verify final answer',
            'Test with multi-step word problems'
        ],
        hints: [
            'Review Module 5: Chain-of-Thought lessons',
            'Use zero-shot CoT or provide few-shot examples',
            'Complex problems benefit most from CoT'
        ],
        passScore: 55,
        level: 'Intermediate'
    },

    // MODULE 6: Few-Shot Learning (Intermediate)
    {
        id: 6,
        title: 'Text Classifier - Few-Shot Examples',
        scenario: 'Build a sentiment classifier for customer reviews using few-shot learning. Teach the AI by example rather than lengthy instructions.',
        requirements: [
            'Provide 3-5 diverse training examples',
            'Show clear input→output pattern',
            'Include edge cases in examples',
            'Maintain consistent formatting',
            'Test classification accuracy'
        ],
        hints: [
            'Review Module 6: Few-Shot Learning',
            'Quality of examples matters more than quantity',
            'Show variety: positive, negative, neutral, mixed'
        ],
        passScore: 55,
        level: 'Intermediate'
    },

    // MODULE 7: Advanced Techniques (Advanced)
    {
        id: 7,
        title: 'Prompt Optimizer - Meta-Prompting',
        scenario: 'Your team writes mediocre prompts. Create a meta-prompt that analyzes and improves other prompts using chain prompting and optimization techniques.',
        requirements: [
            'Design a prompt chain: analyze → identify issues → suggest improvements → generate optimized version',
            'Include evaluation criteria',
            'Request before/after comparison',
            'Add optimization strategies',
            'Test with various prompt types'
        ],
        hints: [
            'Review Module 7: Advanced Techniques',
            'Use the AI to help write better prompts',
            'Consider iterative refinement approach'
        ],
        passScore: 60,
        level: 'Advanced'
    },

    // MODULE 8: Prompt Chaining & Decomposition (Advanced)
    {
        id: 8,
        title: 'Research Pipeline - Multi-Step Chain',
        scenario: 'Conduct comprehensive research on a complex topic. Design a prompt chain that breaks research into manageable steps with context management.',
        requirements: [
            'Design 4-5 sequential prompts (research → analyze → synthesize → conclude)',
            'Manage context passing between steps',
            'Include validation/quality checks',
            'Handle contradictory information',
            'Create structured final output'
        ],
        hints: [
            'Review Module 8: Prompt Chaining',
            'Each step should have single focused purpose',
            'Pass only necessary context to next step'
        ],
        passScore: 60,
        level: 'Advanced'
    },

    // MODULE 9: Advanced Prompt Techniques (Advanced)
    {
        id: 9,
        title: 'Multi-Path Solver - Tree of Thoughts',
        scenario: 'Solve open-ended problems by exploring multiple solution paths using Tree of Thoughts and self-consistency techniques.',
        requirements: [
            'Design Tree of Thoughts structure (3+ solution paths)',
            'Evaluate pros/cons of each path',
            'Use self-consistency (multiple approaches)',
            'Include feasibility ratings',
            'Synthesize best solution with justification'
        ],
        hints: [
            'Review Module 9: ToT and Self-Consistency',
            'Explore divergent thinking before converging',
            'Compare outputs for consistency'
        ],
        passScore: 60,
        level: 'Advanced'
    },

    // MODULE 10: Domain-Specific Applications (Advanced)
    {
        id: 10,
        title: 'Code Review System - Domain Application',
        scenario: 'Build a comprehensive code review system that combines multiple prompting techniques for production-quality code analysis.',
        requirements: [
            'Create domain-specific code review prompt',
            'Include security, performance, and style checks',
            'Generate categorized feedback with severity',
            'Provide line-specific improvements',
            'Combine CoT, few-shot, and formatting techniques'
        ],
        hints: [
            'Review Module 10: Domain-Specific Applications',
            'Combine techniques from multiple modules',
            'Specify programming language and standards'
        ],
        passScore: 60,
        level: 'Advanced'
    }
];

export default function AssignmentsPage() {
    const [mounted, setMounted] = useState(false);
    const [user, setUser] = useState<User | null>(null);
    const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
    const [completedIds, setCompletedIds] = useState<number[]>([]);
    const [promptInput, setPromptInput] = useState('');
    const [score, setScore] = useState<number | null>(null);
    const [feedback, setFeedback] = useState<string[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        setMounted(true);
        const auth = getFirebaseAuth();
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            setUser(currentUser);
            if (currentUser) {
                // Load completed assignments from Firebase
                try {
                    const { getUserProgress } = await import('@/lib/firebase/progress');
                    const progress = await getUserProgress(currentUser.uid);
                    // Convert string IDs to numbers
                    const ids = progress.completedAssignments.map(id => parseInt(id, 10)).filter(id => !isNaN(id));
                    setCompletedIds(ids);
                } catch (error) {
                    console.error('Error loading completed assignments:', error);
                }
            }
        });
        return () => unsubscribe();
    }, []);

    if (!mounted) {
        return (
            <div className="p-8">
                <div className="animate-pulse space-y-4">
                    <div className="h-8 bg-[#1a1a2e] rounded w-1/4"></div>
                    <div className="h-4 bg-[#1a1a2e] rounded w-1/2"></div>
                    <div className="grid gap-4 mt-8">
                        {[1, 2, 3, 4, 5].map(i => (
                            <div key={i} className="h-32 bg-[#1a1a2e] rounded"></div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    const getLevelColor = (level: string) => {
        switch (level) {
            case 'Beginner': return 'text-green-400 bg-green-400/10';
            case 'Intermediate': return 'text-yellow-400 bg-yellow-400/10';
            case 'Advanced': return 'text-red-400 bg-red-400/10';
            default: return 'text-gray-400 bg-gray-400/10';
        }
    };



    if (selectedAssignment) {
        return (
            <div className="p-8 max-w-4xl mx-auto">
                <button
                    onClick={() => setSelectedAssignment(null)}
                    className="flex items-center gap-2 text-[#808090] hover:text-[#00ff88] mb-6 transition-colors"
                >
                    ← Back to Assignments
                </button>

                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-4">
                        <span className={`px-3 py-1 rounded-full text-xs ${getLevelColor(selectedAssignment.level)}`}>
                            {selectedAssignment.level}
                        </span>
                        <span className="text-[#606070] text-sm">Pass Score: {selectedAssignment.passScore}%</span>
                    </div>
                    <h1 className="text-3xl font-bold mb-4">{selectedAssignment.title}</h1>
                </div>

                <div className="space-y-6">
                    <div className="bg-[#12121a] rounded-xl p-6 border border-[#2a2a40]">
                        <h2 className="text-lg font-semibold mb-3 text-[#00ff88]">Scenario</h2>
                        <p className="text-[#c0c0d0] leading-relaxed">{selectedAssignment.scenario}</p>
                    </div>

                    <div className="bg-[#12121a] rounded-xl p-6 border border-[#2a2a40]">
                        <h2 className="text-lg font-semibold mb-3 text-[#00ff88]">Requirements</h2>
                        <p className="text-[#808090] text-sm mb-4">Your prompt must include:</p>
                        <ul className="space-y-2">
                            {selectedAssignment.requirements.map((req, index) => (
                                <li key={index} className="flex items-start gap-3 text-[#c0c0d0]">
                                    <span className="w-5 h-5 rounded-full bg-[#00ff88]/10 text-[#00ff88] text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                                        {index + 1}
                                    </span>
                                    {req}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="bg-[#1a1a2e]/50 rounded-xl p-6 border border-[#2a2a40]">
                        <h2 className="text-lg font-semibold mb-3 text-yellow-400">Hints</h2>
                        <ul className="space-y-2">
                            {selectedAssignment.hints.map((hint, index) => (
                                <li key={index} className="flex items-start gap-3 text-[#a0a0b0]">
                                    <span className="text-yellow-400">💡</span>
                                    {hint}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Submission Form */}
                    <div className="bg-[#12121a] rounded-xl p-6 border border-[#2a2a40]">
                        <h2 className="text-lg font-semibold mb-3 text-[#00ff88]">Submit Your Prompt</h2>
                        <textarea
                            value={promptInput}
                            onChange={(e) => setPromptInput(e.target.value)}
                            placeholder="Write your prompt here... Include all the requirements listed above."
                            className="w-full h-40 bg-[#0a0a0f] border border-[#2a2a40] rounded-lg p-4 text-[#e0e0e0] placeholder-[#606070] resize-none focus:border-[#00ff88] focus:outline-none transition-colors"
                        />
                        <div className="flex gap-3 mt-4">
                            <button
                                onClick={async () => {
                                    if (!promptInput.trim() || !selectedAssignment) return;
                                    setIsSubmitting(true);
                                    setScore(null);
                                    setFeedback([]);

                                    // Simulate evaluation based on requirements
                                    await new Promise(resolve => setTimeout(resolve, 1000));

                                    const requirements = selectedAssignment.requirements;
                                    const prompt = promptInput.toLowerCase();
                                    let matchedCount = 0;
                                    const fb: string[] = [];

                                    // Check each requirement (simplified check)
                                    requirements.forEach((req, i) => {
                                        const keywords = req.toLowerCase().split(' ').filter(w => w.length > 4);
                                        const matched = keywords.some(kw => prompt.includes(kw.slice(0, 5)));
                                        if (matched) {
                                            matchedCount++;
                                            fb.push(`✅ Requirement ${i + 1}: Met`);
                                        } else {
                                            fb.push(`❌ Requirement ${i + 1}: Missing - ${req}`);
                                        }
                                    });

                                    // Add bonus for length and structure
                                    if (prompt.length > 200) matchedCount += 0.5;
                                    if (prompt.includes('act as') || prompt.includes('you are')) matchedCount += 0.3;

                                    const calculatedScore = Math.min(100, Math.round((matchedCount / requirements.length) * 100));
                                    setScore(calculatedScore);
                                    setFeedback(fb);

                                    // Mark as completed if passed and save to Firebase
                                    if (calculatedScore >= selectedAssignment.passScore && user) {
                                        try {
                                            const { completeAssignment } = await import('@/lib/firebase/progress');
                                            await completeAssignment(user.uid, selectedAssignment.id.toString());
                                            setCompletedIds(prev => [...prev, selectedAssignment.id]);
                                            fb.push('🎉 Assignment completed! +100 XP awarded!');
                                            setFeedback([...fb]);
                                        } catch (error) {
                                            console.error('Error saving completion:', error);
                                        }
                                    } else if (calculatedScore >= selectedAssignment.passScore) {
                                        setCompletedIds(prev => [...prev, selectedAssignment.id]);
                                    }

                                    setIsSubmitting(false);
                                }}
                                disabled={isSubmitting || !promptInput.trim()}
                                className="flex-1 py-4 rounded-xl bg-[#00ff88] text-[#0a0a0f] font-semibold hover:shadow-[0_0_30px_rgba(0,255,136,0.4)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? 'Evaluating...' : 'Submit Assignment'}
                            </button>
                            <Link
                                href="/playground"
                                className="px-6 py-4 rounded-xl border border-[#2a2a40] text-[#808090] hover:border-[#00ff88] hover:text-[#00ff88] transition-all"
                            >
                                Open Playground
                            </Link>
                        </div>
                    </div>

                    {/* Score Display */}
                    {score !== null && (
                        <div className={`rounded-xl p-6 border ${score >= selectedAssignment.passScore ? 'bg-green-500/10 border-green-500/30' : 'bg-red-500/10 border-red-500/30'}`}>
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-lg font-semibold">Your Score</h2>
                                <span className={`text-3xl font-bold ${score >= selectedAssignment.passScore ? 'text-green-400' : 'text-red-400'}`}>
                                    {score}%
                                </span>
                            </div>
                            <div className="flex items-center gap-2 mb-4">
                                <span className="text-[#808090]">Pass Score: {selectedAssignment.passScore}%</span>
                                {score >= selectedAssignment.passScore ? (
                                    <span className="px-3 py-1 rounded-full text-xs bg-green-500/20 text-green-400">✓ PASSED</span>
                                ) : (
                                    <span className="px-3 py-1 rounded-full text-xs bg-red-500/20 text-red-400">✗ TRY AGAIN</span>
                                )}
                            </div>
                            <div className="space-y-1">
                                {feedback.map((fb, i) => (
                                    <p key={i} className="text-sm text-[#a0a0b0]">{fb}</p>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    const groupedAssignments = {
        Beginner: ASSIGNMENTS.filter(a => a.level === 'Beginner'),
        Intermediate: ASSIGNMENTS.filter(a => a.level === 'Intermediate'),
        Advanced: ASSIGNMENTS.filter(a => a.level === 'Advanced'),
    };

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Assignments</h1>
                <p className="text-[#808090]">
                    Apply your skills with real-world prompt engineering challenges.
                </p>
            </div>

            {Object.entries(groupedAssignments).map(([level, assignments]) => (
                <div key={level} className="mb-8">
                    <h2 className={`text-xl font-semibold mb-4 ${getLevelColor(level).split(' ')[0]}`}>
                        {level} Assignments
                    </h2>
                    <div className="space-y-3">
                        {assignments.map((assignment) => {
                            const completed = completedIds.includes(assignment.id);

                            return (
                                <button
                                    key={assignment.id}
                                    onClick={() => setSelectedAssignment(assignment)}
                                    className={`w-full text-left p-5 rounded-xl border transition-all ${completed
                                        ? 'bg-[#00ff88]/5 border-[#00ff88]/30'
                                        : 'bg-[#12121a] border-[#2a2a40] hover:border-[#00ff88]/50'
                                        }`}
                                >
                                    <div className="flex items-start gap-4">
                                        <div className={`p-2 rounded-lg ${completed
                                            ? 'bg-[#00ff88]/20 text-[#00ff88]'
                                            : 'bg-[#00ff88]/10 text-[#00ff88]'
                                            }`}>
                                            {completed ? <IconCheck size={20} /> : <IconProgress size={20} />}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-1">
                                                <h3 className="font-medium">
                                                    {assignment.title}
                                                </h3>
                                                {completed && (
                                                    <span className="px-2 py-0.5 rounded-full text-xs bg-[#00ff88]/10 text-[#00ff88]">
                                                        Completed
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-sm text-[#808090] line-clamp-2">{assignment.scenario}</p>
                                            <p className="text-xs text-[#606070] mt-2">
                                                Pass score: {assignment.passScore}% • {assignment.requirements.length} requirements
                                            </p>
                                        </div>
                                        <IconArrowRight size={16} className="text-[#606070] mt-2" />
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            ))}
        </div>
    );
}
