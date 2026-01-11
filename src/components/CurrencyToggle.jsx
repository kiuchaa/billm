import React from 'react';
import { cn } from '../lib/utils';

export function CurrencyToggle({ value, onChange }) {
    return (
        <div className="flex items-center p-1 bg-muted rounded-lg border">
            <button
                onClick={() => onChange('USD')}
                className={cn(
                    "px-3 py-1 rounded-md text-sm font-medium transition-all",
                    value === 'USD'
                        ? "bg-background text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                )}
            >
                USD ($)
            </button>
            <button
                onClick={() => onChange('EUR')}
                className={cn(
                    "px-3 py-1 rounded-md text-sm font-medium transition-all",
                    value === 'EUR'
                        ? "bg-background text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                )}
            >
                EUR (€)
            </button>
        </div>
    );
}
