import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Terminal, 
  Download,
  Info,
  ChevronRight,
  ShieldAlert,
  Zap,
  Activity
} from 'lucide-react';
import useStore from '../store/useStore';
import { mockDatabase } from '../data/mockDatabase';

const LogExplorer = () => {
  const { t } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const logs = mockDatabase.fullAuditLogs || [];

  const getLogTypeColor = (result) => {
    switch (result) {
      case 'Success': return 'text-emerald-500 border-emerald-500/20 bg-emerald-500/5';
      case 'Pending HITL': return 'text-sky-400 border-sky-400/20 bg-sky-400/5';
      default: return 'text-amber-500 border-amber-500/20 bg-amber-500/5';
    }
  };

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[var(--text-primary)] tracking-tight uppercase">{t('page_logs_title')}</h1>
          <p className="text-[var(--text-secondary)] mt-1">{t('page_logs_subtitle')}</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[var(--bg-secondary)] border border-[var(--border-ui)] text-[var(--text-secondary)] hover:text-sky-400 rounded-xl text-[10px] font-bold transition-all shadow-xl uppercase tracking-widest active:scale-95">
          <Download className="w-4 h-4" />
          Export Archive
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        {/* Main Log Stream */}
        <div className="xl:col-span-3">
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-ui)] rounded-2xl overflow-hidden shadow-2xl flex flex-col h-[700px]">
            {/* Toolbar */}
            <div className="p-4 border-b border-[var(--border-ui)] bg-[var(--bg-tertiary)]/30 flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)]" />
                <input 
                  type="text" 
                  placeholder="Filter by agent, action or system..."
                  className="w-full bg-[var(--bg-primary)] border border-[var(--border-ui)] rounded-xl py-2 pl-10 pr-4 text-sm text-[var(--text-primary)] focus:outline-none focus:border-sky-500/50 transition-all shadow-inner"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-[var(--bg-tertiary)]/50 border border-[var(--border-ui)] rounded-xl text-[10px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all flex items-center gap-2 uppercase tracking-widest leading-none">
                  <Filter className="w-3.5 h-3.5" />
                  Severity
                </button>
                <div className="w-px h-8 bg-[var(--border-ui)] hidden sm:block"></div>
                <div className="flex items-center px-3 text-[10px] font-bold text-sky-400 gap-2 uppercase tracking-widest leading-none">
                  <Activity className="w-3.5 h-3.5 animate-pulse" />
                  Streaming
                </div>
              </div>
            </div>

            {/* Console Output Table */}
            <div className="flex-1 overflow-auto scrollbar-thin scrollbar-thumb-[var(--border-ui)] scrollbar-track-transparent font-mono">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead className="sticky top-0 z-10 bg-[var(--bg-secondary)] border-b border-[var(--border-ui)]">
                  <tr>
                    <th className="px-6 py-3 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest">Timestamp</th>
                    <th className="px-6 py-3 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest">Agent</th>
                    <th className="px-6 py-3 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest">Execution Trace</th>
                    <th className="px-6 py-3 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest text-right">Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-ui)]/50">
                  {logs.map((log, i) => (
                    <tr key={i} className="hover:bg-[var(--bg-tertiary)]/10 transition-colors group">
                      <td className="px-6 py-4">
                        <span className="text-[11px] text-[var(--text-secondary)] opacity-60">{log.time}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Zap className="w-3 h-3 text-sky-400" />
                          <span className="text-[11px] font-bold text-sky-500 uppercase tracking-tight">{log.agent}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-[11px] text-[var(--text-primary)] leading-relaxed block max-w-lg">
                          {log.action}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className={`inline-block px-2 py-0.5 rounded border text-[10px] font-bold uppercase tracking-widest ${getLogTypeColor(log.result)}`}>
                          {log.result}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Terminal Footer */}
            <div className="p-3 bg-[var(--bg-primary)] border-t border-[var(--border-ui)] flex items-center justify-between font-mono text-[9px] uppercase tracking-widest text-[var(--text-secondary)]">
              <div className="flex items-center gap-4">
                <span>Status: Connected</span>
                <span>Buffer: 100%</span>
                <span className="text-emerald-500">Latency: 45ms</span>
              </div>
              <div className="flex items-center gap-2">
                <span>Page 1 of 12</span>
                <ChevronRight className="w-3 h-3" />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Diagnostics */}
        <div className="space-y-6">
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-ui)] rounded-2xl p-6 shadow-xl relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none transform translate-x-4">
              <Terminal className="w-32 h-32" />
            </div>
            <h3 className="text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest mb-6 leading-none">Diagnostic Metrics</h3>
            <div className="space-y-5">
              {[
                { label: 'Ingestion Rate', value: '4.2 KB/s', color: 'bg-sky-500' },
                { label: 'Parse Efficiency', value: '99.8%', color: 'bg-emerald-500' },
                { label: 'Storage Usage', value: '14 GB', color: 'bg-amber-400' }
              ].map((m, i) => (
                <div key={i}>
                  <div className="flex justify-between text-[9px] mb-1.5 font-bold uppercase tracking-widest">
                    <span className="text-[var(--text-secondary)]">{m.label}</span>
                    <span className="text-[var(--text-primary)]">{m.value}</span>
                  </div>
                  <div className="h-1 w-full bg-[var(--bg-tertiary)] rounded-full overflow-hidden shadow-inner">
                    <div className={`h-full ${m.color}`} style={{ width: '70%', opacity: 0.8 }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-rose-500/5 border border-rose-500/20 rounded-2xl p-6 shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <ShieldAlert className="w-5 h-5 text-rose-500" />
              <span className="text-[10px] font-bold text-[var(--text-primary)] tracking-widest uppercase">System Watcher</span>
            </div>
            <p className="text-[10px] text-[var(--text-secondary)] leading-relaxed italic font-bold opacity-80 uppercase tracking-tight">
              "No critical execution errors detected in the last 6 hours across SID PRD."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogExplorer;
