
import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import { KPI } from '../types';

export const StatCard = ({ kpi, colorClass }: { kpi: KPI, colorClass: string }) => {
  const isPositive = kpi.trend > 0;
  const isNegative = kpi.trend < 0;

  return (
    <div className={`p-6 rounded-3xl border shadow-sm transition-all hover:shadow-md ${colorClass}`}>
      <div className="flex justify-between items-start mb-4">
        <span className="text-sm font-medium opacity-70">{kpi.label}</span>
        <div className={`flex items-center gap-0.5 px-2 py-1 rounded-full text-xs font-bold ${
          isPositive ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 
          isNegative ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400' : 
          'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400'
        }`}>
          {isPositive ? <ArrowUpRight size={14} /> : isNegative ? <ArrowDownRight size={14} /> : <Minus size={14} />}
          {Math.abs(kpi.trend)}%
        </div>
      </div>
      <div className="flex flex-col">
        <span className="text-3xl font-bold tracking-tight mb-1">{kpi.value}</span>
        {kpi.description && <span className="text-xs opacity-60 font-medium">{kpi.description}</span>}
      </div>
    </div>
  );
};
