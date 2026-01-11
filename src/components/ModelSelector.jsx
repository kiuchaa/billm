import React, { useState } from 'react';
import { cn } from '../lib/utils';
import { Search, Check, Info, Plus, X, Settings2 } from 'lucide-react';
import { createPortal } from 'react-dom';

export function ModelSelector({ models, selectedModelIds, onSelectionChange }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [search, setSearch] = useState("");

    const filteredModels = models.filter(m =>
        m.name.toLowerCase().includes(search.toLowerCase()) ||
        m.id.toLowerCase().includes(search.toLowerCase()) ||
        (m.status && m.status.toLowerCase().includes(search.toLowerCase()))
    );

    const toggleModel = (id) => {
        if (selectedModelIds.includes(id)) {
            onSelectionChange(selectedModelIds.filter(mid => mid !== id));
        } else {
            onSelectionChange([...selectedModelIds, id]);
        }
    };

    const formatContextLength = (len) => {
        if (!len) return 'N/A';
        if (len >= 1000000) return `${(len / 1000000).toFixed(0)}M`;
        if (len >= 1000) return `${(len / 1000).toFixed(0)}k`;
        return len;
    };

    // Compact list: Selected models + a few popular ones if search is empty
    const selectedModels = models.filter(m => selectedModelIds.includes(m.id));

    return (
        <>
            <div className="flex flex-col h-full border rounded-2xl bg-card text-card-foreground shadow-sm overflow-hidden">
                <div className="p-4 border-b bg-muted/30 flex items-center justify-between">
                    <h3 className="text-sm font-semibold flex items-center gap-2">
                        <Settings2 className="w-4 h-4 text-muted-foreground" />
                        Selected Models
                    </h3>
                </div>

                <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar min-h-[150px]">
                    {selectedModels.map(model => (
                        <div
                            key={model.id}
                            className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm bg-primary/5 border border-primary/10"
                        >
                            <div className="flex flex-col items-start overflow-hidden">
                                <span className="truncate font-medium text-primary text-xs">
                                    {model.name}
                                </span>
                                <span className="text-[9px] text-muted-foreground font-mono">
                                    {formatContextLength(model.context_length)} ctx
                                </span>
                            </div>
                            <button
                                onClick={() => toggleModel(model.id)}
                                className="text-muted-foreground hover:text-destructive transition-colors"
                            >
                                <X className="h-3 w-3" />
                            </button>
                        </div>
                    ))}
                    {selectedModels.length === 0 && (
                        <div className="p-6 text-center">
                            <p className="text-xs text-muted-foreground italic">No models selected</p>
                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="mt-2 text-xs text-primary font-medium hover:underline"
                            >
                                Browse models
                            </button>
                        </div>
                    )}
                </div>

                <button
                    onClick={() => setIsModalOpen(true)}
                    className="p-3 border-t bg-muted/50 text-[11px] font-bold text-center text-muted-foreground hover:text-primary hover:bg-muted/80 transition-all flex items-center justify-center gap-2 uppercase tracking-tight"
                >
                    <Search className="w-3.5 h-3.5" />
                    Browse All {models.length} Models
                </button>
            </div>

            {/* Selection Modal */}
            {isModalOpen && createPortal(
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-200">
                    <div
                        className="fixed inset-0 bg-background/80 backdrop-blur-sm"
                        onClick={() => setIsModalOpen(false)}
                    />
                    <div className="relative w-full max-w-2xl max-h-[80vh] bg-card border rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="p-6 border-b bg-muted/30 space-y-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h2 className="text-xl font-bold">Manage Models</h2>
                                    <p className="text-sm text-muted-foreground">Select the models you want to compare costs for.</p>
                                </div>
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="p-2 hover:bg-accent rounded-full transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                            <div className="relative">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <input
                                    autoFocus
                                    type="text"
                                    placeholder="Search by name, provider, or status (popular, legacy)..."
                                    className="w-full bg-background border-2 rounded-xl pl-12 pr-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-primary/20 border-input transition-all"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
                            {filteredModels.map(model => (
                                <button
                                    key={model.id}
                                    onClick={() => toggleModel(model.id)}
                                    className={cn(
                                        "w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm transition-all border",
                                        selectedModelIds.includes(model.id)
                                            ? "bg-primary/5 border-primary/30 ring-1 ring-primary/20"
                                            : "bg-background border-transparent hover:border-input hover:bg-accent"
                                    )}
                                >
                                    <div className="flex flex-col items-start text-left">
                                        <div className="flex items-center gap-2 mb-0.5">
                                            <span className={cn(
                                                "font-semibold text-base transition-colors",
                                                selectedModelIds.includes(model.id) ? "text-primary" : ""
                                            )}>
                                                {model.name}
                                            </span>
                                            {model.status && (
                                                <span className={cn(
                                                    "text-[10px] px-1.5 py-0.5 rounded-md font-bold uppercase tracking-wider",
                                                    model.status === 'Popular' ? "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300" :
                                                        model.status.includes('Legacy') ? "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300" :
                                                            "bg-secondary text-secondary-foreground"
                                                )}>
                                                    {model.status}
                                                </span>
                                            )}
                                        </div>
                                        <span className="text-xs text-muted-foreground font-mono">
                                            {model.id} • {formatContextLength(model.context_length)} Context Limit
                                        </span>
                                    </div>
                                    <div className={cn(
                                        "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
                                        selectedModelIds.includes(model.id)
                                            ? "bg-primary border-primary text-primary-foreground"
                                            : "border-input group-hover:border-primary/50"
                                    )}>
                                        {selectedModelIds.includes(model.id) && <Check className="w-3.5 h-3.5" />}
                                    </div>
                                </button>
                            ))}
                            {filteredModels.length === 0 && (
                                <div className="p-12 text-center">
                                    <Info className="h-12 w-12 text-muted-foreground/20 mx-auto mb-4" />
                                    <p className="text-lg font-medium text-muted-foreground">No models found for "{search}"</p>
                                    <button
                                        onClick={() => setSearch("")}
                                        className="mt-2 text-primary hover:underline"
                                    >
                                        Clear search
                                    </button>
                                </div>
                            )}
                        </div>

                        <div className="p-4 border-t bg-muted/30 flex items-center justify-between">
                            <span className="text-sm font-medium text-muted-foreground">
                                {selectedModelIds.length} models selected
                            </span>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="bg-primary text-primary-foreground px-6 py-2 rounded-xl font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
                            >
                                Done
                            </button>
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </>
    );
}
