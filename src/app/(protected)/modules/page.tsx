'use client';

import { useState, useEffect } from 'react';
import { IconModule, IconArrowRight } from '@/components/ui/Icons';
import { MODULES, type Module, type Lesson } from '@/lib/data/modules';

export default function ModulesPage() {
    const [mounted, setMounted] = useState(false);
    const [selectedModule, setSelectedModule] = useState<Module | null>(null);
    const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);


    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <div className="p-8">
                <div className="animate-pulse space-y-4">
                    <div className="h-8 bg-[#1a1a2e] rounded w-1/4"></div>
                    <div className="h-4 bg-[#1a1a2e] rounded w-1/2"></div>
                    <div className="grid gap-4 mt-8">
                        {[1, 2, 3, 4, 5].map(i => (
                            <div key={i} className="h-24 bg-[#1a1a2e] rounded"></div>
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



    if (selectedLesson && selectedModule) {
        return (
            <div className="p-8 max-w-4xl mx-auto">
                <button
                    onClick={() => setSelectedLesson(null)}
                    className="flex items-center gap-2 text-[#808090] hover:text-[#00ff88] mb-6 transition-colors"
                >
                    ← Back to {selectedModule.title}
                </button>

                <div className="mb-8">
                    <span className={`px-3 py-1 rounded-full text-xs ${getLevelColor(selectedModule.level)}`}>
                        Module {selectedModule.id}
                    </span>
                    <h1 className="text-3xl font-bold mt-4 mb-2">{selectedLesson.title}</h1>
                </div>

                <div className="prose prose-invert max-w-none">
                    <div className="bg-[#12121a] rounded-xl p-6 border border-[#2a2a40] whitespace-pre-wrap text-[#c0c0d0] leading-relaxed">
                        {selectedLesson.content}
                    </div>

                    {selectedLesson.example && (
                        <div className="mt-8 space-y-4">
                            <h3 className="text-xl font-semibold text-[#00ff88]">Example</h3>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="bg-[#ff4444]/10 border border-[#ff4444]/30 rounded-xl p-4">
                                    <p className="text-[#ff4444] text-sm font-medium mb-2">❌ Weak Prompt</p>
                                    <p className="text-[#c0c0d0] text-sm">{selectedLesson.example.bad}</p>
                                </div>
                                <div className="bg-[#00ff88]/10 border border-[#00ff88]/30 rounded-xl p-4">
                                    <p className="text-[#00ff88] text-sm font-medium mb-2">✅ Strong Prompt</p>
                                    <p className="text-[#c0c0d0] text-sm">{selectedLesson.example.good}</p>
                                </div>
                            </div>

                            <div className="bg-[#1a1a2e] rounded-xl p-4 border border-[#2a2a40]">
                                <p className="text-[#808090] text-sm">
                                    <strong className="text-[#a0a0b0]">Why it's better:</strong> {selectedLesson.example.explanation}
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                <div className="mt-8 flex justify-between">
                    <button
                        onClick={() => setSelectedLesson(null)}
                        className="px-4 py-2 rounded-lg bg-[#1a1a2e] text-[#808090] hover:text-[#e0e0e8] transition-colors"
                    >
                        ← Back to Module
                    </button>
                </div>
            </div>
        );
    }

    if (selectedModule) {
        return (
            <div className="p-8 max-w-4xl mx-auto">
                <button
                    onClick={() => setSelectedModule(null)}
                    className="flex items-center gap-2 text-[#808090] hover:text-[#00ff88] mb-6 transition-colors"
                >
                    ← Back to Modules
                </button>

                <div className="mb-8">
                    <span className={`px-3 py-1 rounded-full text-xs ${getLevelColor(selectedModule.level)}`}>
                        {selectedModule.level}
                    </span>
                    <h1 className="text-3xl font-bold mt-4 mb-2">{selectedModule.title}</h1>
                    <p className="text-[#808090]">{selectedModule.description}</p>
                </div>

                <h2 className="text-xl font-semibold mb-4">Lessons</h2>
                <div className="space-y-3">
                    {selectedModule.lessons.map((lesson, index) => (
                        <button
                            key={lesson.id}
                            onClick={() => setSelectedLesson(lesson)}
                            className="w-full text-left p-4 rounded-xl bg-[#12121a] border border-[#2a2a40] hover:border-[#00ff88]/50 transition-all group"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-8 h-8 rounded-full bg-[#00ff88]/10 flex items-center justify-center text-[#00ff88] text-sm font-medium">
                                    {index + 1}
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-medium group-hover:text-[#00ff88] transition-colors">
                                        {lesson.title}
                                    </h3>
                                </div>
                                <IconArrowRight size={16} className="text-[#606070] group-hover:text-[#00ff88] group-hover:translate-x-1 transition-all" />
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Learning Modules</h1>
                <p className="text-[#808090]">
                    Master prompt engineering through structured lessons and practical examples.
                </p>
            </div>

            <div className="space-y-4">
                {MODULES.map((module) => (
                    <button
                        key={module.id}
                        onClick={() => setSelectedModule(module)}
                        className="w-full text-left p-6 rounded-xl border transition-all bg-[#12121a] border-[#2a2a40] hover:border-[#00ff88]/50 hover:shadow-[0_0_20px_rgba(0,255,136,0.1)]"
                    >
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-lg bg-[#00ff88]/10 text-[#00ff88]">
                                <IconModule size={24} />
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-1">
                                    <h3 className="font-semibold">
                                        Module {module.id}: {module.title}
                                    </h3>
                                    <span className={`px-2 py-0.5 rounded-full text-xs ${getLevelColor(module.level)}`}>
                                        {module.level}
                                    </span>
                                </div>
                                <p className="text-sm text-[#808090] mb-2">{module.description}</p>
                                <p className="text-xs text-[#606070]">{module.lessons.length} lessons</p>
                            </div>
                            <IconArrowRight size={20} className="text-[#606070]" />
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
}
