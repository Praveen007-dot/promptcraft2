'use client';

import { useState, useEffect, useCallback, lazy, Suspense } from 'react';

// Lazy load Monaco Editor
const Editor = lazy(() => import('@monaco-editor/react'));

interface MonacoWrapperProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    minHeight?: number;
    maxHeight?: number;
    readOnly?: boolean;
}

function LoadingPlaceholder({ minHeight }: { minHeight: number }) {
    return (
        <div
            className="flex items-center justify-center bg-[#12121a] rounded-lg border border-[#2a2a40]"
            style={{ minHeight }}
        >
            <div className="flex items-center gap-3 text-[#606070]">
                <div className="animate-spin w-5 h-5 border-2 border-[#00ff88] border-t-transparent rounded-full" />
                <span>Loading editor...</span>
            </div>
        </div>
    );
}

export function MonacoWrapper({
    value,
    onChange,
    placeholder = 'Write your prompt here...',
    minHeight = 200,
    maxHeight = 500,
    readOnly = false,
}: MonacoWrapperProps) {
    const [mounted, setMounted] = useState(false);
    const [height, setHeight] = useState(minHeight);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Auto-resize based on content
    const handleEditorMount = useCallback((editor: unknown) => {
        const monacoEditor = editor as { getModel: () => { getLineCount: () => number }; onDidContentSizeChange: (fn: (e: { contentHeight: number }) => void) => void };
        const updateHeight = () => {
            const lineCount = monacoEditor.getModel()?.getLineCount() || 1;
            const newHeight = Math.min(Math.max(lineCount * 20 + 40, minHeight), maxHeight);
            setHeight(newHeight);
        };

        updateHeight();
        monacoEditor.onDidContentSizeChange(updateHeight);
    }, [minHeight, maxHeight]);

    if (!mounted) {
        return <LoadingPlaceholder minHeight={minHeight} />;
    }

    return (
        <div className="relative rounded-lg overflow-hidden border border-[#2a2a40] bg-[#12121a]">
            {/* Placeholder overlay */}
            {!value && (
                <div className="absolute top-4 left-[60px] text-[#404050] pointer-events-none z-10">
                    {placeholder}
                </div>
            )}

            <Suspense fallback={<LoadingPlaceholder minHeight={minHeight} />}>
                <Editor
                    height={height}
                    defaultLanguage="markdown"
                    theme="vs-dark"
                    value={value}
                    onChange={(val) => onChange(val || '')}
                    onMount={handleEditorMount}
                    options={{
                        minimap: { enabled: false },
                        lineNumbers: 'on',
                        lineNumbersMinChars: 3,
                        glyphMargin: false,
                        folding: false,
                        lineDecorationsWidth: 0,
                        scrollBeyondLastLine: false,
                        wordWrap: 'on',
                        wrappingStrategy: 'advanced',
                        padding: { top: 16, bottom: 16 },
                        fontSize: 14,
                        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                        renderLineHighlight: 'all',
                        cursorBlinking: 'smooth',
                        cursorSmoothCaretAnimation: 'on',
                        smoothScrolling: true,
                        readOnly,
                        contextmenu: true,
                        quickSuggestions: false,
                        suggestOnTriggerCharacters: false,
                        acceptSuggestionOnEnter: 'off',
                        tabCompletion: 'off',
                        wordBasedSuggestions: 'off',
                        scrollbar: {
                            vertical: 'auto',
                            horizontal: 'hidden',
                            verticalScrollbarSize: 8,
                        },
                    }}
                />
            </Suspense>

            {/* Character count */}
            <div className="absolute bottom-2 right-4 text-xs text-[#404050]">
                {value.length} characters
            </div>
        </div>
    );
}

export default MonacoWrapper;
