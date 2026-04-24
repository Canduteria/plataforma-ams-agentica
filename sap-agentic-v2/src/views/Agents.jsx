import React from 'react';
import { 
  Circle, 
  Activity, 
  Clock, 
  Rocket 
} from 'lucide-react';
import useStore from '../store/useStore';

const AgentCard = ({ agent, t }) => {
  const isActive = agent.status === 'Active';
  
  return (
    <div className="bg-[var(--bg-secondary)] border border-[var(--border-ui)] rounded-2xl p-6 transition-all hover:bg-[var(--bg-tertiary)]/30 group hover:border-[var(--ntt-cyan)]/30 shadow-xl">
      <div className="flex justify-between items-start mb-6">
        <div className="w-12 h-12 rounded-xl bg-sky-500/10 flex items-center justify-center text-sky-400 group-hover:bg-sky-500 group-hover:text-white transition-all shadow-inner">
          <i className={`fa-solid ${agent.icon} text-xl`}></i>
        </div>
        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold ${
          isActive ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
        }`}>
          <Circle className={`w-2 h-2 fill-current ${isActive ? 'animate-pulse' : ''}`} />
          {agent.status.toUpperCase()}
        </div>
      </div>

      <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2 group-hover:text-sky-400 transition-colors uppercase tracking-tight">{agent.name}</h3>
      <div className="flex flex-wrap gap-1.5 mb-6">
        {(agent.modules || []).map((m, i) => (
          <span key={i} className="px-2 py-0.5 rounded text-[9px] font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20 uppercase tracking-wide">
            {m}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 py-4 border-t border-[var(--border-ui)]">
        <div className="flex flex-col">
          <span className="text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest leading-none mb-1">{t('metric_autonomy')}</span>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-sm font-bold text-[var(--text-primary)]">{agent.autonomy}%</span>
            <div className="flex-1 h-1.5 bg-[var(--bg-tertiary)] rounded-full overflow-hidden">
              <div 
                className="h-full bg-sky-500 rounded-full" 
                style={{ width: `${agent.autonomy}%` }}
              ></div>
            </div>
          </div>
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest leading-none mb-1">{t('metric_mttr')}</span>
          <div className="flex items-center gap-1.5 mt-1">
            <Clock className="w-3 h-3 text-[var(--text-secondary)]" />
            <span className="text-sm font-bold text-[var(--text-primary)]">{agent.mttr}</span>
          </div>
        </div>
      </div>

      <button className="w-full mt-2 py-2 rounded-xl bg-[var(--bg-tertiary)]/50 border border-[var(--border-ui)] text-xs font-bold text-[var(--text-secondary)] hover:bg-sky-500 hover:text-white hover:border-sky-500 transition-all flex items-center justify-center gap-2 uppercase tracking-widest">
        <Activity className="w-3 h-3" />
        View Performance
      </button>
    </div>
  );
};


const Agents = () => {
  const { agents, t } = useStore();

  return (
    <div className="animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[var(--text-primary)] tracking-tight uppercase tracking-tight">{t('page_agents_title')}</h1>
        <p className="text-[var(--text-secondary)] mt-1">{t('page_agents_subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
        {agents.map(agent => (
          <AgentCard key={agent.id} agent={agent} t={t} />
        ))}
      </div>
    </div>
  );
};

export default Agents;
