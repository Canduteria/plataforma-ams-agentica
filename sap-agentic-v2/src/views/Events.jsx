import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  Activity, 
  History, 
  Search, 
  Filter,
  ArrowDownCircle,
  AlertTriangle
} from 'lucide-react';
import useStore from '../store/useStore';

const EventRow = ({ event }) => {
  return (
    <div className="flex items-start gap-6 p-4 rounded-xl hover:bg-[var(--bg-tertiary)]/20 border border-transparent hover:border-[var(--border-ui)] transition-all group animate-in slide-in-from-right duration-300">
      <div className="flex flex-col items-center shrink-0">
        <span className="text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest leading-none">13:42</span>
        <div className="w-px h-6 bg-[var(--border-ui)] my-1.5 opacity-50"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-sky-500 shadow-[0_0_8px_rgba(0,174,239,0.5)]"></div>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-[9px] font-bold text-[var(--text-secondary)] bg-[var(--bg-tertiary)]/50 px-2 py-0.5 rounded border border-[var(--border-ui)] uppercase tracking-widest shadow-inner">SID: PRD</span>
          <span className="text-[10px] font-bold text-sky-400 uppercase tracking-widest leading-none underline decoration-sky-500/30 underline-offset-4">{event.agent || 'SYSTEM'}</span>
        </div>
        <p className="text-sm text-[var(--text-primary)] font-bold group-hover:text-sky-400 transition-colors leading-relaxed uppercase tracking-tight">{event.text}</p>
      </div>

      <div className={`px-2.5 py-1 rounded-md text-[10px] font-bold border shadow-sm uppercase tracking-widest shrink-0 ${
        event.type === 'warning' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : 
        event.type === 'error' ? 'bg-rose-500/10 text-rose-500 border-rose-500/20' : 
        'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
      }`}>
        {event.type?.toUpperCase() || 'INFO'}
      </div>
    </div>
  );
};

const Events = () => {
  const { t } = useStore();
  const [events, setEvents] = useState([
    { id: 1, text: "IncidentBot initiated deep scan on HANA memory leak.", agent: "IncidentBot", type: "info" },
    { id: 2, text: "Policy Engine blocked unauthorized SU01 password reset.", agent: "Orchestrator", type: "warning" },
    { id: 3, text: "New SAP OSS Note (3452180) indexed in RAG Store.", agent: "RAG", type: "success" },
    { id: 4, text: "InterfaceWatcher detected high volume of IDoc errors (51).", agent: "InterfaceWatcher", type: "error" },
    { id: 5, text: "BasisMaster optimized SAP Work Processes in PRD node 1.", agent: "BasisMaster", type: "success" }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[var(--text-primary)] tracking-tight uppercase tracking-tight">{t('page_events_title')}</h1>
          <p className="text-[var(--text-secondary)] mt-1">{t('page_events_subtitle')}</p>
        </div>
        <div className="flex gap-2">
          <div className="px-4 py-2.5 rounded-xl bg-[var(--bg-secondary)] border border-sky-500/30 flex items-center gap-3 text-sky-400 text-[10px] font-bold shadow-lg shadow-sky-500/10 uppercase tracking-widest backdrop-blur-sm">
            <Activity className="w-4 h-4 animate-pulse" /> LIVE TELEMETRY STREAM
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        <div className="xl:col-span-3 space-y-6">
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-ui)] rounded-2xl p-6 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/5 rounded-full -mr-32 -mt-32 pointer-events-none shadow-inner"></div>
            
            <div className="flex justify-between items-center mb-8 border-b border-[var(--border-ui)] pb-4">
              <div className="flex items-center gap-3">
                <History className="w-5 h-5 text-sky-400" />
                <h3 className="text-[10px] font-bold text-[var(--text-secondary)] tracking-widest uppercase leading-none">Swarm Activity Feed</h3>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-lg bg-[var(--bg-tertiary)]/50 text-[var(--text-secondary)] hover:text-sky-400 transition-all border border-[var(--border-ui)]"><Filter className="w-4 h-4" /></button>
                <button className="p-2 rounded-lg bg-[var(--bg-tertiary)]/50 text-[var(--text-secondary)] hover:text-sky-400 transition-all border border-[var(--border-ui)]"><Search className="w-4 h-4" /></button>
              </div>
            </div>

            <div className="space-y-1">
              {events.map(ev => (
                <EventRow key={ev.id} event={ev} />
              ))}
            </div>

            <button className="w-full mt-8 py-3 rounded-xl border border-dashed border-[var(--border-ui)] text-[var(--text-secondary)] text-[10px] font-bold hover:border-sky-500/50 hover:text-sky-500 transition-all flex items-center justify-center gap-2 uppercase tracking-widest bg-[var(--bg-tertiary)]/10">
              <ArrowDownCircle className="w-4 h-4" /> Load historical archive
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-ui)] rounded-2xl p-6 shadow-xl">
            <h4 className="text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest mb-6 leading-none">Severity Distribution</h4>
            <div className="space-y-5">
              {[
                { label: 'Errors', count: 4, color: 'bg-rose-500' },
                { label: 'Warnings', count: 12, color: 'bg-amber-500' },
                { label: 'Info', count: 85, color: 'bg-emerald-500' }
              ].map((s, i) => (
                <div key={i}>
                  <div className="flex justify-between text-[9px] mb-2 font-bold uppercase tracking-widest">
                    <span className="text-[var(--text-secondary)]">{s.label}</span>
                    <span className="text-[var(--text-primary)] font-mono">{s.count}%</span>
                  </div>
                  <div className="h-2 w-full bg-[var(--bg-tertiary)] rounded-full overflow-hidden border border-[var(--border-ui)] shadow-inner">
                    <div className={`h-full ${s.color} shadow-lg`} style={{ width: `${s.count}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-500/5 border border-amber-500/20 rounded-2xl p-6 shadow-xl relative overflow-hidden backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              <span className="text-[10px] font-bold text-[var(--text-primary)] tracking-widest uppercase">Anomaly Radar</span>
            </div>
            <p className="text-[10px] text-[var(--text-secondary)] leading-relaxed italic font-bold opacity-80 uppercase tracking-tight">
              "Detected unusual frequency of Transport Requests in SID QAS during non-standard maintenance window."
            </p>
          </div>
        </div>
      </div>
    </div>
);
};

export default Events;
