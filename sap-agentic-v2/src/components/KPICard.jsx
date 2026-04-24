import React from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';

const KPICard = ({ title, value, trend, trendValue, icon: Icon, variant = 'default' }) => {
  const isPositive = trend === 'positive';
  const isWarning = trend === 'warning';

  return (
    <div className="bg-[var(--bg-secondary)] border border-[var(--border-ui)] rounded-2xl p-6 transition-all hover:border-[var(--ntt-cyan)]/30 hover:shadow-[0_8px_30px_rgb(0,0,0,0.05)] group">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl ${
          variant === 'default' ? 'bg-sky-500/10 text-sky-400 group-hover:bg-sky-500 group-hover:text-white' : 
          variant === 'warning' ? 'bg-amber-500/10 text-amber-500 group-hover:bg-amber-500 group-hover:text-white' :
          'bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white'
        } transition-all duration-300 shadow-inner`}>
          <Icon className="w-6 h-6" />
        </div>
        {(trendValue || trend) && (
          <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold border ${
            isPositive ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' :
            isWarning ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' :
            'bg-slate-500/10 text-slate-500 border-slate-500/20'
          }`}>
            {isPositive ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
            {trendValue}
          </div>
        )}
      </div>
      
      <div className="flex flex-col">
        <span className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-widest leading-none mb-1">{title}</span>
        <h2 className="text-3xl font-bold text-[var(--text-primary)] group-hover:text-sky-400 transition-colors uppercase tracking-tight">{value}</h2>
      </div>
    </div>
  );
};

export default KPICard;
