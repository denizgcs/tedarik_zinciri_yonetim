
import React from 'react';

export const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode; }> = ({ title, value, icon }) => (
    <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-md flex items-center gap-4 animate-fade-in">
        <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900/50 text-primary-600 dark:text-primary-300">
            {icon}
        </div>
        <div>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{title}</p>
            <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">{value}</p>
        </div>
    </div>
);

export const ChartContainer: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md animate-fade-in-down">
        <div className="flex items-center gap-3 mb-4">
            <div className="text-primary-600 dark:text-primary-400">{icon}</div>
            <h2 className="text-lg font-bold text-slate-800 dark:text-white">{title}</h2>
        </div>
        <div className="h-72 w-full">
            {children}
        </div>
    </div>
);

export const COLORS = ['#14b8a6', '#3b82f6', '#f97316', '#8b5cf6', '#ec4899', '#facc15'];

export const parseDateString = (dateStr: string): Date => {
    const parts = dateStr.split('-');
    if (parts.length === 3) {
        return new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
    }
    // Fallback for full ISO strings that might be parsed
    const date = new Date(dateStr);
    if (!isNaN(date.getTime())) {
        return date;
    }
    return new Date(); // Should not happen with yyyy-MM-dd format
};
