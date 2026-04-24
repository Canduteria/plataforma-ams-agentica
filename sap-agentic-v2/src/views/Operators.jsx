import React from 'react';
import { 
  Users, 
  MessageSquare, 
  TrendingUp, 
  ShieldCheck,
  Zap,
  Activity,
  Award
} from 'lucide-react';
import useStore from '../store/useStore';
import { mockDatabase } from '../data/mockDatabase';

const OperatorCard = ({ operator, t }) => {
  return (
    <div className="bg-[var(--bg-secondary)] border border-[var(--border-ui)] rounded-2xl p-6 transition-all hover:bg-[var(--bg-tertiary)]/30 group hover:border-sky-500/30 shadow-xl relative overflow-hidden">
      {/* Background Accent */}
      <div className={`absolute top-0 right-0 w-24 h-24 opacity-[0.03] -mr-8 -mt-8 pointer-events-none group-hover:scale-125 transition-transform duration-700`} style={{ color: operator.color }}>
        <Users className="w-full h-full" />
      </div>

      <div className="flex items-center gap-4 mb-6">
        <div className="relative">
          <div className="w-14 h-14 rounded-2xl bg-[var(--bg-tertiary)] flex items-center justify-center text-xl font-bold border-2 border-[var(--border-ui)] shadow-inner transition-all group-hover:border-sky-500/50" style={{ color: operator.color }}>
            {operator.avatar}
          </div>
          <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-[var(--bg-secondary)] shadow-sm ${
            operator.status === 'Online' ? 'bg-emerald-500' : 'bg-amber-500'
          }`}></div>
        </div>
        <div className="min-w-0">
          <h3 className="text-lg font-bold text-[var(--text-primary)] leading-tight truncate uppercase tracking-tight">{operator.name}</h3>
          <p className="text-[10px] text-[var(--text-secondary)] font-bold uppercase tracking-widest leading-none mt-1 opacity-70">
            {operator.role} • <span className="text-sky-500">{operator.level}</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="p-3 rounded-xl bg-[var(--bg-tertiary)]/40 border border-[var(--border-ui)]/50">
          <div className="text-[9px] font-bold text-[var(--text-secondary)] uppercase tracking-widest mb-1 leading-none">Response Time</div>
          <div className="text-sm font-bold text-[var(--text-primary)] font-mono">{operator.avgResponseMin}m</div>
        </div>
        <div className="p-3 rounded-xl bg-[var(--bg-tertiary)]/40 border border-[var(--border-ui)]/50">
          <div className="text-[9px] font-bold text-[var(--text-secondary)] uppercase tracking-widest mb-1 leading-none">Active Tickets</div>
          <div className="text-sm font-bold text-sky-400 font-mono">{operator.activeTickets}</div>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
          <span className="text-[var(--text-secondary)]">HITL Reliability</span>
          <span className="text-emerald-500">{(operator.hitlApproved / (operator.hitlApproved + operator.hitlRejected) * 100).toFixed(0)}%</span>
        </div>
        <div className="h-1.5 w-full bg-[var(--bg-tertiary)] rounded-full overflow-hidden shadow-inner border border-[var(--border-ui)]/30">
          <div className="h-full bg-emerald-500 rounded-full" style={{ width: '92%' }}></div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-6">
        {operator.agents.map((a, i) => (
          <span key={i} className="px-2 py-0.5 rounded-md text-[8px] font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20 uppercase tracking-widest">
            {a}
          </span>
        ))}
      </div>

      <button className="w-full py-2.5 rounded-xl bg-sky-500/10 text-sky-500 border border-sky-500/20 text-[10px] font-bold hover:bg-sky-500 hover:text-white transition-all flex items-center justify-center gap-2 uppercase tracking-widest">
        <MessageSquare className="w-3.5 h-3.5" />
        Start Collision Session
      </button>
    </div>
  );
};

const Operators = () => {
  const { t } = useStore();
  const operators = mockDatabase.operatorsData || [];

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[var(--text-primary)] tracking-tight uppercase">{t('page_operators_title')}</h1>
          <p className="text-[var(--text-secondary)] mt-1">{t('page_operators_subtitle')}</p>
        </div>
        <div className="flex gap-2">
           <div className="px-4 py-2 bg-[var(--bg-secondary)] border border-[var(--border-ui)] rounded-xl flex items-center gap-3 text-[10px] font-bold text-sky-400 uppercase tracking-widest shadow-xl">
            <Activity className="w-4 h-4 animate-pulse" /> Live Availability
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
        {operators.map(op => (
          <OperatorCard key={op.id} operator={op} t={t} />
        ))}
        
        {/* Add New Operator Placeholder */}
        <button className="border-2 border-dashed border-[var(--border-ui)] rounded-2xl flex flex-col items-center justify-center py-12 px-6 group hover:border-sky-500/50 hover:bg-sky-500/5 transition-all text-[var(--text-secondary)] hover:text-sky-400">
          <div className="w-12 h-12 rounded-xl bg-[var(--bg-tertiary)]/50 flex items-center justify-center mb-4 transition-all group-hover:scale-110">
            <Award className="w-6 h-6" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-center leading-relaxed">
            Provision New<br/>Operator Profile
          </span>
        </button>
      </div>
    </div>
  );
};

export default Operators;
