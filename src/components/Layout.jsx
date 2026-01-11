import React from 'react';
import { cn } from '../lib/utils';

export function Layout({ children, className }) {
    return (
        <div className={cn("min-h-screen bg-background text-foreground font-sans antialiased", className)}>
            <main className="container mx-auto p-2 md:p-4 max-w-7xl">
                {children}
            </main>
        </div>
    );
}

export function Header({ title, children }) {
    return (
        <header className="flex flex-col md:flex-row items-center justify-between py-6 border-b border-border/40 mb-8 gap-4">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-green-500 flex items-center justify-center">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-5 h-5 text-primary-foreground"
                    >
                        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                    </svg>
                </div>
                <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
            </div>
            <div className="flex items-center gap-4">
                {children}
            </div>
        </header>
    );
}
