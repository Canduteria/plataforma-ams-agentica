import React from 'react';
import { 
  Play, 
  Square, 
  RotateCcw, 
  Activity, 
  Terminal, 
  ChevronRight,
  Zap,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import useStore from '../store/useStore';

const OrchestratorRow = ({ agent }) => {
  const isActive = agent.status === 'Active';
  
  return (
    <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-[var(--bg-tertiary)]/20 border border-transparent hover:border-[var(--border-ui)] transition-all group">
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 shadow-inner ${
        isActive ? 'bg-sky-500/10 text-sky-400' : 'bg-amber-500/10 text-amber-500'
      }`}>
        <Zap className="w-5 h-5" />
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-[var(--text-primary)] uppercase tracking-tight leading-none group-hover:text-sky-400 transition-colors">{agent.name}</span>
          <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold border uppercase tracking-widest ${
            isActive ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-amber-500/10 text-amber-500 border-amber-500/20'
          }`}>
            {agent.status}
          </span>
        </div>
        <p className="text-[10px] text-[var(--text-secondary)] truncate mt-1 uppercase tracking-widest font-bold leading-none opacity-80">
          Last Action: {agent.mttr} ago • Current Task: {agent.tickets} tickets processed
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button className="p-2 rounded-lg bg-[var(--bg-tertiary)]/50 text-[var(--text-secondary)] hover:text-sky-400 hover:bg-sky-500/10 transition-all active:scale-95 border border-[var(--border-ui)]">
          <RotateCcw className="w-4 h-4" />
        </button>
        {isActive ? (
          <button className="p-2 rounded-lg bg-[var(--bg-tertiary)]/50 text-[var(--text-secondary)] hover:text-rose-500 hover:bg-rose-500/10 transition-all active:scale-95 border border-[var(--border-ui)]">
            <Square className="w-4 h-4" />
          </button>
        ) : (
          <button className="p-2 rounded-lg bg-[var(--bg-tertiary)]/50 text-[var(--text-secondary)] hover:text-emerald-500 hover:bg-emerald-500/10 transition-all active:scale-95 border border-[var(--border-ui)]">
            <Play className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

const Orchestrator = () => {
  const { agents, t } = useStore();

  return (
    <div className="animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[var(--text-primary)] tracking-tight uppercase tracking-tight">{t('page_orchestrator_title')}</h1>
        <p className="text-[var(--text-secondary)] mt-1">{t('page_orchestrator_subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Left Column: List of agents */}
        <div className="xl:col-span-2 space-y-6">
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-ui)] rounded-2xl p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-6 border-b border-[var(--border-ui)] pb-4">
              <h3 className="text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest leading-none">Agent Swarm Control</h3>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 rounded-lg bg-sky-500 text-white text-[10px] font-bold hover:bg-sky-400 transition-all flex items-center gap-2 uppercase tracking-widest shadow-lg shadow-sky-500/20">
                  <Play className="w-3 h-3" /> Mass Start
                </button>
                <button className="px-3 py-1.5 rounded-lg bg-[var(--bg-tertiary)]/50 border border-[var(--border-ui)] text-[var(--text-secondary)] text-[10px] font-bold hover:bg-[var(--bg-tertiary)]/80 transition-all uppercase tracking-widest">
                  Stop All
                </button>
              </div>
            </div>
            
            <div className="space-y-1">
              {agents.map(agent => (
                <OrchestratorRow key={agent.id} agent={agent} />
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Status & Insights */}
        <div className="space-y-6">
          {/* Swarm Health Card */}
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-ui)] rounded-2xl p-6 shadow-xl">
            <h3 className="text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest mb-6 leading-none">Swarm Health Matrix</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center bg-[var(--bg-tertiary)]/30 p-4 rounded-xl border border-[var(--border-ui)] shadow-inner">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span className="text-xs font-bold text-[var(--text-primary)] uppercase tracking-tight">Cluster Status</span>
                </div>
                <span className="text-[9px] font-bold text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded-full uppercase tracking-widest border border-emerald-500/20">Stable</span>
              </div>
              <div className="flex justify-between items-center bg-[var(--bg-tertiary)]/30 p-4 rounded-xl border border-[var(--border-ui)] shadow-inner">
                <div className="flex items-center gap-3">
                  <Activity className="w-4 h-4 text-sky-400" />
                  <span className="text-xs font-bold text-[var(--text-primary)] uppercase tracking-tight">Average Load</span>
                </div>
                <span className="text-xs font-bold text-[var(--text-primary)]">42%</span>
              </div>
              <div className="flex justify-between items-center bg-[var(--bg-tertiary)]/30 p-4 rounded-xl border border-[var(--border-ui)] shadow-inner">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                  <span className="text-xs font-bold text-[var(--text-primary)] uppercase tracking-tight">Policy Sync</span>
                </div>
                <span className="text-[9px] font-bold text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-full uppercase tracking-widest border border-amber-500/20">Syncing...</span>
              </div>
            </div>
          </div>

          {/* Console / Terminal Preview */}
          <div className="bg-[var(--bg-primary)] border border-[var(--border-ui)] rounded-2xl p-6 shadow-2xl relative overflow-hidden group">
            <h3 className="text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest mb-4 flex items-center gap-2 leading-none">
              <Terminal className="w-3 h-3" /> Platform Console
            </h3>
            <div className="font-mono text-[10px] space-y-1.5 text-emerald-500/80 leading-relaxed overflow-hidden h-48 scrollbar-hide shadow-inner">
              <p><span className="text-[var(--text-secondary)] opacity-50">[13:30:05]</span> <span className="text-sky-400 font-bold">INFO</span> Orchestrator heartbeat successful.</p>
              <p><span className="text-[var(--text-secondary)] opacity-50">[13:30:12]</span> <span className="text-sky-400 font-bold">INFO</span> Policy Engine updated: HITL-P002 threshold=95%.</p>
              <p><span className="text-[var(--text-secondary)] opacity-50">[13:30:45]</span> <span className="text-emerald-500 font-bold">SUCCESS</span> IncidentBot resolved INC-8841 (AUTONOMOUS).</p>
              <p><span className="text-[var(--text-secondary)] opacity-50">[13:31:02]</span> <span className="text-amber-500 font-bold">WARN</span> RootCause Agent confidence below 70% in INC-8847. Escalating...</p>
              <p><span className="text-[var(--text-secondary)] opacity-50">[13:31:05]</span> <span className="text-sky-400 font-bold">INFO</span> Pushing action to HITL Approval Queue (ID: 12).</p>
              <p><span className="text-[var(--text-secondary)] opacity-50">[13:31:20]</span> <span className="text-sky-400 font-bold">INFO</span> Memory optimization triggered on PRD Node 1.</p>
              <p className="animate-pulse text-emerald-500 font-bold">_</p>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-transparent to-transparent opacity-80 pointer-events-none"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Orchestrator;
