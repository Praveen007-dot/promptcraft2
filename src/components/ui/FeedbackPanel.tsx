'use client';

import { EvaluationOutput } from '@/lib/rules';
import { getScoreColor, getScoreTier } from '@/lib/rules';
import { IconCheck, IconWarning, IconError, IconArrowRight } from './Icons';
import { Card } from './Card';

interface FeedbackPanelProps {
    evaluation: EvaluationOutput | null;
    loading?: boolean;
}

function ComponentStatus({
    name,
    present,
    score,
    feedback
}: {
    name: string;
    present: boolean;
    score: number;
    feedback: string;
}) {
    const color = present ? (score >= 70 ? '#00ff88' : '#ffaa00') : '#ff4444';

    return (
        <div className="flex items-start gap-3 py-2">
            <div className="mt-1">
                {present ? (
                    score >= 70 ? (
                        <IconCheck size={16} color={color} />
                    ) : (
                        <IconWarning size={16} color={color} />
                    )
                ) : (
                    <IconError size={16} color={color} />
                )}
            </div>
            <div className="flex-1">
                <div className="flex items-center justify-between">
                    <span className="text-sm font-medium capitalize" style={{ color }}>
                        {name}
                    </span>
                    <span className="text-xs text-[#606070]">{score}/100</span>
                </div>
                <p className="text-xs text-[#808090] mt-0.5">{feedback}</p>
            </div>
        </div>
    );
}

function SuggestionItem({ suggestion }: { suggestion: string }) {
    return (
        <div className="flex items-start gap-2 py-1.5">
            <IconArrowRight size={14} color="#00ff88" className="mt-0.5 shrink-0" />
            <span className="text-sm text-[#a0a0b0]">{suggestion}</span>
        </div>
    );
}

export function FeedbackPanel({ evaluation, loading = false }: FeedbackPanelProps) {
    if (loading) {
        return (
            <Card variant="bordered" className="p-4">
                <div className="flex items-center gap-3">
                    <div className="animate-spin w-5 h-5 border-2 border-[#00ff88] border-t-transparent rounded-full" />
                    <span className="text-[#606070]">Analyzing prompt...</span>
                </div>
            </Card>
        );
    }

    if (!evaluation) {
        return (
            <Card variant="bordered" className="p-6 text-center">
                <p className="text-[#606070]">
                    Start typing to see live feedback
                </p>
            </Card>
        );
    }

    const { score, components, suggestions, passed, academicViolation } = evaluation;
    const scoreColor = getScoreColor(score);
    const tier = getScoreTier(score);

    // Academic violation state
    if (academicViolation) {
        return (
            <Card variant="bordered" className="p-4 border-[#ff4444]/50">
                <div className="flex items-start gap-3 mb-4">
                    <IconError size={24} color="#ff4444" />
                    <div>
                        <h3 className="text-[#ff4444] font-semibold">Academic Mode Violation</h3>
                        <p className="text-sm text-[#808090] mt-1">{academicViolation}</p>
                    </div>
                </div>
            </Card>
        );
    }

    return (
        <Card variant="bordered" className="overflow-hidden">
            {/* Score Header */}
            <div
                className="p-4 border-b border-[#2a2a40]"
                style={{ backgroundColor: `${scoreColor}10` }}
            >
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-bold" style={{ color: scoreColor }}>
                                {score}
                            </span>
                            <span className="text-[#606070]">/ 100</span>
                        </div>
                        <p className="text-sm text-[#808090] capitalize mt-1">
                            {tier.replace('-', ' ')}
                        </p>
                    </div>

                    <div
                        className={`px-3 py-1 rounded-full text-sm font-medium ${passed
                                ? 'bg-[#00ff88]/20 text-[#00ff88]'
                                : 'bg-[#ff4444]/20 text-[#ff4444]'
                            }`}
                    >
                        {passed ? 'Passing' : 'Needs Work'}
                    </div>
                </div>
            </div>

            {/* Component Breakdown */}
            <div className="p-4 border-b border-[#2a2a40]">
                <h4 className="text-xs uppercase tracking-wider text-[#606070] mb-3">
                    Component Analysis
                </h4>
                <div className="space-y-1 divide-y divide-[#1a1a2e]">
                    <ComponentStatus
                        name="Role"
                        present={components.role.present}
                        score={components.role.score}
                        feedback={components.role.feedback}
                    />
                    <ComponentStatus
                        name="Task"
                        present={components.task.present}
                        score={components.task.score}
                        feedback={components.task.feedback}
                    />
                    <ComponentStatus
                        name="Constraints"
                        present={components.constraints.present}
                        score={components.constraints.score}
                        feedback={components.constraints.feedback}
                    />
                    <ComponentStatus
                        name="Format"
                        present={components.format.present}
                        score={components.format.score}
                        feedback={components.format.feedback}
                    />
                    <ComponentStatus
                        name="Tone"
                        present={components.tone.present}
                        score={components.tone.score}
                        feedback={components.tone.feedback}
                    />
                </div>
            </div>

            {/* Suggestions */}
            {suggestions.length > 0 && (
                <div className="p-4">
                    <h4 className="text-xs uppercase tracking-wider text-[#606070] mb-2">
                        Suggestions
                    </h4>
                    <div className="space-y-1">
                        {suggestions.map((suggestion, index) => (
                            <SuggestionItem key={index} suggestion={suggestion} />
                        ))}
                    </div>
                </div>
            )}
        </Card>
    );
}

export default FeedbackPanel;
