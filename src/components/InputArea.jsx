import React, { useEffect, useState, useMemo, useRef } from 'react';
import { countTokens, getTokens } from '../services/tokenizer';
import { cn } from '../lib/utils';
import { FileCode, Type } from 'lucide-react';

const HIGHLIGHT_COLORS = [
    'rgba(59, 130, 246, 0.2)',
    'rgba(16, 185, 129, 0.2)',
    'rgba(245, 158, 11, 0.2)',
    'rgba(139, 92, 246, 0.2)',
    'rgba(236, 72, 153, 0.2)',
];

export function InputArea({ value, onChange, placeholder }) {
    const [tokenCount, setTokenCount] = useState(0);
    const textareaRef = useRef(null);
    const highlightRef = useRef(null);

    const tokens = useMemo(() => {
        return getTokens(value);
    }, [value]);

    useEffect(() => {
        setTokenCount(tokens.length);
    }, [tokens]);

    const handleScroll = () => {
        if (textareaRef.current && highlightRef.current) {
            highlightRef.current.scrollTop = textareaRef.current.scrollTop;
            highlightRef.current.scrollLeft = textareaRef.current.scrollLeft;
        }
    };

    return (
        <div className="flex flex-col gap-2 h-full min-h-[400px]">
            <div className="flex items-center justify-between">
                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex items-center gap-2">
                    {value.trim().startsWith('{') ? <FileCode className="w-4 h-4" /> : <Type className="w-4 h-4" />}
                    Input Text / Context
                </label>
                <span className={cn(
                    "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                    "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
                    "font-mono"
                )}>
                    {tokenCount.toLocaleString()} tokens
                </span>
            </div>
            <div className="relative flex-1 overflow-hidden rounded-md border border-input bg-background ring-offset-background focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2">
                {/* Highlight Layer */}
                <div
                    ref={highlightRef}
                    className={cn(
                        "absolute inset-0 px-3 py-2 text-sm font-mono leading-relaxed whitespace-pre-wrap break-words overflow-auto pointer-events-none border border-transparent",
                        "text-transparent"
                    )}
                    aria-hidden="true"
                >
                    {tokens.map((token, i) => (
                        <span
                            key={i}
                            style={{
                                backgroundColor: HIGHLIGHT_COLORS[i % HIGHLIGHT_COLORS.length],
                                borderRadius: '1px'
                            }}
                        >
                            {token}
                        </span>
                    ))}
                    {/* Extra character for trailing newline visibility */}
                    {value.endsWith('\n') ? '\n' : ''}
                </div>

                {/* Interactive Textarea */}
                <textarea
                    ref={textareaRef}
                    className={cn(
                        "relative z-10 block w-full h-full bg-transparent px-3 py-2 text-sm font-mono leading-relaxed resize-none focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 overflow-auto",
                        "text-foreground"
                    )}
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onScroll={handleScroll}
                />
            </div>
        </div>
    );
}
