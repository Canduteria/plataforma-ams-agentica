import React, { useState, useEffect } from 'react';
import { 
  Download, 
  Search, 
  Filter, 
  ChevronRight,
  ShieldCheck,
  Zap,
  UserCheck,
  AlertCircle
} from 'lucide-react';
import useStore from '../store/useStore';
import { mockDatabase } from '../data/mockDatabase';

const Audit = () => {
  const { t, activityLogs, syncAudit, isLoading } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const logs = activityLogs;

  useEffect(() => {
    syncAudit();
  }, []);

  const handleExportCSV = () => {
    const headers = ["Timestamp", "Agent", "Action Description", "Result"];
    const csvRows = [headers.join(",")];
    
    logs.forEach(log => {
      const row = [
        `"${log.time}"`,
        `"${log.agent}"`,
        `"${log.action.replace(/"/g, '""')}"`,
        `"${log.result}"`
      ];
      csvRows.push(row.join(","));
    });

    const csvContent = csvRows.join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `sap_agentic_audit_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getStatusIcon = (result) => {
    switch (result) {
      case 'Success': return <ShieldCheck className="w-4 h-4 text-emerald-500" />;
      case 'Pending HITL': return <UserCheck className="w-4 h-4 text-sky-400" />;
      default: return <AlertCircle className="w-4 h-4 text-amber-500" />;
    }
  };

  const getStatusStyle = (result) => {
    switch (result) {
      case 'Success': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
      case 'Pending HITL': return 'bg-sky-500/10 text-sky-400 border-sky-500/20';
      default: return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
    }
  };

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[var(--text-primary)] tracking-tight uppercase tracking-tight">{t('page_audit_title')}</h1>
          <p className="text-[var(--text-secondary)] mt-1">{t('page_audit_subtitle')}</p>
        </div>
        <button 
          onClick={handleExportCSV}
          className="flex items-center gap-2 px-4 py-2 bg-sky-500 hover:bg-sky-400 text-white rounded-xl text-[10px] font-bold transition-all shadow-lg shadow-sky-500/20 active:scale-95 uppercase tracking-widest"
        >
          <Download className="w-4 h-4" />
          {t('btn_export')}
        </button>
      </div>

      <div className="bg-[var(--bg-secondary)] border border-[var(--border-ui)] rounded-2xl overflow-hidden shadow-2xl">
        {/* Table Filters */}
        <div className="p-4 border-b border-[var(--border-ui)] bg-[var(--bg-tertiary)]/30 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)]" />
            <input 
              type="text" 
              placeholder={t('audit_search_placeholder')}
              className="w-full bg-[var(--bg-primary)] border border-[var(--border-ui)] rounded-xl py-2 pl-10 pr-4 text-sm text-[var(--text-primary)] focus:outline-none focus:border-sky-500/50 transition-all shadow-inner"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-[var(--bg-tertiary)]/50 border border-[var(--border-ui)] rounded-xl text-[10px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all flex items-center gap-2 uppercase tracking-widest">
              <Filter className="w-3.5 h-3.5" />
              {t('filter_all_types')}
            </button>
          </div>
        </div>

        {/* Table Container */}
        <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-[var(--border-ui)] scrollbar-track-transparent">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-[var(--bg-tertiary)]/20">
                <th className="px-6 py-4 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest border-b border-[var(--border-ui)]">{t('th_timestamp')}</th>
                <th className="px-6 py-4 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest border-b border-[var(--border-ui)]">{t('th_agent')}</th>
                <th className="px-6 py-4 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest border-b border-[var(--border-ui)]">{t('th_action')}</th>
                <th className="px-6 py-4 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest border-b border-[var(--border-ui)] text-right">{t('th_type')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-ui)]">
              {logs.map((log, i) => (
                <tr key={i} className="hover:bg-[var(--bg-tertiary)]/10 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-[var(--text-primary)] group-hover:text-sky-400 transition-colors uppercase tracking-tight">{log.time.split(' ')[1]}</span>
                      <span className="text-[10px] text-[var(--text-secondary)] mt-0.5 font-bold">{log.time.split(' ')[0]}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded bg-sky-500/10 flex items-center justify-center text-sky-400 shadow-inner">
                        <Zap className="w-3 h-3" />
                      </div>
                      <span className="text-xs font-bold text-[var(--text-primary)] uppercase tracking-tight">{log.agent}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs text-[var(--text-secondary)] leading-relaxed max-w-sm block">
                      {log.action}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border ${getStatusStyle(log.result)} shadow-sm uppercase tracking-widest`}>
                      {getStatusIcon(log.result)}
                      {log.result}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer / Pagination */}
        <div className="p-4 bg-[var(--bg-tertiary)]/20 border-t border-[var(--border-ui)] flex justify-between items-center text-[var(--text-secondary)]">
          <span className="text-[10px] font-bold tracking-widest uppercase">SHOWING {logs.length} RECORDS</span>
          <div className="flex gap-1">
            <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-[var(--bg-tertiary)]/50 text-[var(--text-secondary)] hover:text-sky-400 transition-all border border-[var(--border-ui)]">
              <ChevronRight className="w-4 h-4 rotate-180" />
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-sky-500 text-white font-bold text-[10px] ring-2 ring-sky-500/30 shadow-lg shadow-sky-500/20">1</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-[var(--bg-tertiary)]/50 text-[var(--text-secondary)] hover:text-sky-400 transition-all text-[10px] font-bold border border-[var(--border-ui)]">2</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-[var(--bg-tertiary)]/50 text-[var(--text-secondary)] hover:text-sky-400 transition-all border border-[var(--border-ui)]">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Audit;
