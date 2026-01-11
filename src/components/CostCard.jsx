import React from 'react';
import { cn } from '../lib/utils';
import { EXCHANGE_RATE_EUR } from '../services/openrouter';

export function CostCard({ model, tokenCount, isCheapest, currency }) {
    const isUSD = currency === 'USD';
    const rate = isUSD ? 1 : EXCHANGE_RATE_EUR;
    const symbol = isUSD ? '$' : '€';

    const inputCost = (tokenCount / 1_000_000) * model.inputPrice * rate;
    // Assumption: Output tokens approx same as input for simple comparison if not specified, 
    // OR just show input cost. 
    // The requirements say "Calculate cost = (Input Token Count / 1,000,000) * Model Input Price".
    // So we focus on Input Cost for now based on the "Input Text".
    const totalCost = inputCost;

    // Formatter
    const formatCost = (val) => {
        if (val === 0) return `${symbol}0.00`;
        if (val < 0.01) return `${symbol}${val.toFixed(6)}`;
        return `${symbol}${val.toFixed(4)}`;
    };

    return (
        <div className={cn(
            "relative p-4 rounded-lg border bg-card text-card-foreground shadow-sm transition-all",
            isCheapest ? "border-primary ring-1 ring-primary shadow-md bg-primary/5" : "hover:border-primary/50"
        )}>
            {isCheapest && (
                <div className="absolute -top-3 left-4 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
                    Best Value
                </div>
            )}
            <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-sm line-clamp-1 mr-2" title={model.name}>{model.name}</h3>
                <span className="text-xs text-muted-foreground font-mono shrink-0">
                    {symbol}{(model.inputPrice * rate).toFixed(2)}/1M
                </span>
            </div>

            <div className="mt-2 text-2xl font-bold tracking-tight text-foreground">
                {formatCost(totalCost)}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
                for {tokenCount.toLocaleString()} tokens
            </div>
        </div>
    );
}
