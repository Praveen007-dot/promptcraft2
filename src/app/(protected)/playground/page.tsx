'use client';

import { useState, useCallback, useEffect } from 'react';
import { useEvaluationStore, useSettingsStore } from '@/lib/store';
import { evaluatePrompt, EvaluationOutput } from '@/lib/rules';
import { MonacoWrapper, FeedbackPanel, Button, Card, AcademicToggle } from '@/components/ui';
import { IconPlay, IconArrowRight } from '@/components/ui/Icons';

export default function PlaygroundPage() {
    const { addEvaluation, getRecentEvaluations } = useEvaluationStore();
    const { academicMode } = useSettingsStore();

    const [prompt, setPrompt] = useState('');
    const [evaluation, setEvaluation] = useState<EvaluationOutput | null>(null);
    const [loading, setLoading] = useState(false);
    const [autoEvaluate, setAutoEvaluate] = useState(true);

    // Debounced evaluation
    useEffect(() => {
        if (!autoEvaluate || prompt.length < 10) {
            return;
        }

        const timer = setTimeout(() => {
            const result = evaluatePrompt({ prompt, academicMode });
            setEvaluation(result);
        }, 500);

        return () => clearTimeout(timer);
    }, [prompt, academicMode, autoEvaluate]);

    const handleEvaluate = useCallback(() => {
        if (!prompt.trim()) return;

        setLoading(true);

        // Simulate slight delay for UX
        setTimeout(() => {
            const result = evaluatePrompt({ prompt, academicMode });
            setEvaluation(result);

            // Store evaluation
            addEvaluation({
                id: Date.now().toString(),
                prompt,
                score: result.score,
                components: result.components,
                missingComponents: result.missingComponents,
                suggestions: result.suggestions,
                passed: result.passed,
                timestamp: Date.now(),
            });

            setLoading(false);
        }, 300);
    }, [prompt, academicMode, addEvaluation]);

    const recentEvaluations = getRecentEvaluations(3);

    return (
        <div className="p-6 lg:p-8 max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-bold mb-1">Practice Playground</h1>
                    <p className="text-[#808090]">
                        Write prompts and get instant feedback on your technique
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <AcademicToggle />

                    <label className="flex items-center gap-2 text-sm text-[#808090]">
                        <input
                            type="checkbox"
                            checked={autoEvaluate}
                            onChange={(e) => setAutoEvaluate(e.target.checked)}
                            className="rounded border-[#2a2a40] bg-[#0a0a0f] text-[#00ff88] focus:ring-[#00ff88]"
                        />
                        Auto-evaluate
                    </label>
                </div>
            </div>

            {/* Main content */}
            <div className="grid lg:grid-cols-2 gap-6">
                {/* Editor section */}
                <div className="space-y-4">
                    <Card variant="bordered" className="p-4">
                        <h2 className="text-sm font-medium text-[#a0a0b0] mb-3">Your Prompt</h2>
                        <MonacoWrapper
                            value={prompt}
                            onChange={setPrompt}
                            placeholder="Write your prompt here...

Example: You are a senior software engineer who specializes in code review. Review the following Python code and provide feedback on:
1. Code quality and readability
2. Potential bugs or issues
3. Performance improvements

Keep your response concise and actionable. Use bullet points for clarity."
                            minHeight={300}
                            maxHeight={500}
                        />

                        <div className="flex items-center justify-between mt-4">
                            <span className="text-sm text-[#606070]">
                                {prompt.length > 0 && (
                                    <>Score: <span className={evaluation?.passed ? 'text-[#00ff88]' : 'text-[#ff4444]'}>{evaluation?.score || 0}</span>/100</>
                                )}
                            </span>

                            <Button
                                onClick={handleEvaluate}
                                disabled={!prompt.trim() || loading}
                                loading={loading}
                                className="group"
                            >
                                <IconPlay size={16} className="mr-2" />
                                Evaluate
                            </Button>
                        </div>
                    </Card>

                    {/* Tips */}
                    <Card variant="glass" className="p-4">
                        <h3 className="text-sm font-medium text-[#a0a0b0] mb-2">Quick Tips</h3>
                        <ul className="text-sm text-[#606070] space-y-1">
                            <li className="flex items-start gap-2">
                                <IconArrowRight size={14} color="#00ff88" className="mt-1 shrink-0" />
                                <span>Start with a clear role: &quot;You are...&quot;</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <IconArrowRight size={14} color="#00ff88" className="mt-1 shrink-0" />
                                <span>Define the specific task with action verbs</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <IconArrowRight size={14} color="#00ff88" className="mt-1 shrink-0" />
                                <span>Add constraints like length or format</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <IconArrowRight size={14} color="#00ff88" className="mt-1 shrink-0" />
                                <span>Specify the desired output format</span>
                            </li>
                        </ul>
                    </Card>
                </div>

                {/* Feedback section */}
                <div className="space-y-4">
                    <FeedbackPanel evaluation={evaluation} loading={loading} />

                    {/* Recent evaluations */}
                    {recentEvaluations.length > 1 && (
                        <Card variant="default" className="p-4">
                            <h3 className="text-sm font-medium text-[#a0a0b0] mb-3">Recent Evaluations</h3>
                            <div className="space-y-2">
                                {recentEvaluations.slice(1).map((eval_item) => (
                                    <div
                                        key={eval_item.id}
                                        className="flex items-center justify-between p-2 rounded-lg bg-[#0a0a0f] text-sm"
                                    >
                                        <span className="text-[#606070] truncate flex-1 mr-2">
                                            {eval_item.prompt.slice(0, 50)}...
                                        </span>
                                        <span
                                            className={`font-medium ${eval_item.passed ? 'text-[#00ff88]' : 'text-[#ff4444]'}`}
                                        >
                                            {eval_item.score}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
}
