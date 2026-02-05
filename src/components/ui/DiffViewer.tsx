import React from 'react';

interface DiffViewerProps {
    original: string;
    optimized: string;
    added: string[];
}

export function DiffViewer({ original, optimized, added }: DiffViewerProps) {
    // Highlight added content in the optimized version
    const renderOptimizedWithHighlights = () => {
        const lines = optimized.split('\n');

        return lines.map((line, index) => {
            const isAdded = added.some(addedLine => line.includes(addedLine));

            return (
                <div
                    key={index}
                    className={`px-3 py-1 ${isAdded
                            ? 'bg-[#00ff88]/10 border-l-2 border-[#00ff88]'
                            : ''
                        }`}
                >
                    {line || '\u00A0'}
                </div>
            );
        });
    };

    return (
        <div className="grid md:grid-cols-2 gap-4">
            {/* Original */}
            <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-[#808090] mb-2">
                    <div className="w-3 h-3 rounded-full bg-[#ff4444]/20 border border-[#ff4444]" />
                    <span className="font-medium">Original</span>
                </div>
                <div className="bg-[#0a0a0f] border border-[#2a2a40] rounded-lg overflow-hidden">
                    <div className="font-mono text-sm text-[#a0a0b0]">
                        {original.split('\n').map((line, index) => (
                            <div key={index} className="px-3 py-1">
                                {line || '\u00A0'}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Optimized with highlights */}
            <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-[#808090] mb-2">
                    <div className="w-3 h-3 rounded-full bg-[#00ff88]/20 border border-[#00ff88]" />
                    <span className="font-medium">Optimized (Green = Added)</span>
                </div>
                <div className="bg-[#0a0a0f] border border-[#00ff88]/30 rounded-lg overflow-hidden">
                    <div className="font-mono text-sm text-[#a0a0b0]">
                        {renderOptimizedWithHighlights()}
                    </div>
                </div>
            </div>
        </div>
    );
}
