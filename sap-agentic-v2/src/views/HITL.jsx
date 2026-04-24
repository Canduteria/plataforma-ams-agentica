import React, { useEffect } from 'react';
import { 
  ShieldAlert, 
  Check, 
  X, 
  Info,
  ChevronRight,
  Zap,
  AlertTriangle,
  Cpu,
  Brain
} from 'lucide-react';
import useStore from '../store/useStore';

const HITLCard = ({ item }) => {
  const { t } = useStore();
  
  const getRiskColor = (risk) => {
    switch (risk.toLowerCase()) {
      case 'critical': return 'text-rose-500 bg-rose-500/10 border-rose-500/20 shadow-[0_0_15px_rgba(244,63,94,0.1)]';
      case 'high': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
      default: return 'text-sky-500 bg-sky-500/10 border-sky-500/20';
    }
  };

  return (
    <div className="bg-[var(--bg-secondary)] border border-[var(--border-ui)] rounded-2xl overflow-hidden group hover:border-[var(--border-ui)]/50 transition-all flex flex-col h-full shadow-lg">
      <div className="p-6 flex-1">
        <div className="flex justify-between items-start mb-6">
          <div className="w-12 h-12 rounded-xl bg-[var(--bg-tertiary)] flex items-center justify-center text-[var(--text-secondary)] group-hover:text-sky-400 transition-colors shadow-inner">
            <i className={`fa-solid ${item.icon} text-xl`}></i>
          </div>
          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${getRiskColor(item.risk)} uppercase tracking-wider`}>
            {item.risk} Risk
          </span>
        </div>

        <div className="flex items-center gap-2 mb-2">
          <Zap className="w-3 h-3 text-sky-400" />
          <span className="text-[10px] font-bold text-sky-500 uppercase tracking-widest leading-none">{item.agent}</span>
        </div>
        <h3 className="text-lg font-bold text-[var(--text-primary)] mb-4 line-clamp-2 leading-snug group-hover:text-sky-400 transition-colors">
          {item.action}
        </h3>
        
        <div className="p-4 rounded-xl bg-[var(--bg-tertiary)]/30 border border-[var(--border-ui)] flex gap-3 transform group-hover:translate-x-1 transition-transform">
          <Info className="w-4 h-4 text-[var(--text-secondary)] shrink-0 mt-0.5" />
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed italic truncate-2-lines">
            "{item.context}"
          </p>
        </div>
      </div>

      <div className="p-4 bg-[var(--bg-tertiary)]/20 border-t border-[var(--border-ui)] grid grid-cols-2 gap-3">
        <button className="py-2.5 rounded-xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-xs font-bold hover:bg-emerald-500 hover:text-white transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/5 uppercase tracking-widest">
          <Check className="w-3.5 h-3.5" />
          {t('btn_approve')}
        </button>
        <button className="py-2.5 rounded-xl bg-rose-500/10 text-rose-500 border border-rose-500/20 text-xs font-bold hover:bg-rose-500 hover:text-white transition-all flex items-center justify-center gap-2 uppercase tracking-widest">
          <X className="w-3.5 h-3.5" />
          {t('btn_reject')}
        </button>
      </div>
    </div>
  );
};

const HITL = () => {
  const { hitlData, t, syncHITL, isLoading } = useStore();

  useEffect(() => {
    syncHITL();
  }, []);

  return (
    <div className="animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[var(--text-primary)] tracking-tight uppercase tracking-tight">{t('page_hitl_title')}</h1>
        <p className="text-[var(--text-secondary)] mt-1">{t('page_hitl_subtitle')}</p>
      </div>

      {hitlData.length > 0 ? (
        <div className="bg-[var(--bg-secondary)] border border-[var(--border-ui)] rounded-2xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-[var(--border-ui)] scrollbar-track-transparent">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-[var(--bg-tertiary)]/30 border-b border-[var(--border-ui)]">
                  <th className="p-4 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest">{t('hitl_col_agent')}</th>
                  <th className="p-4 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest">{t('hitl_col_action')}</th>
                  <th className="p-4 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest">{t('hitl_col_risk')}</th>
                  <th className="p-4 text-right text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest">{t('hitl_col_actions')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-ui)]">
                {hitlData.map((item) => (
                  <tr key={item.id} className="hover:bg-[var(--bg-tertiary)]/20 transition-colors group">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-sky-500/10 flex items-center justify-center text-sky-400 shadow-inner">
                          <Cpu className="w-4 h-4" />
                        </div>
                        <span className="text-sm font-bold text-[var(--text-primary)] uppercase tracking-tight leading-none">{item.agent}</span>
                      </div>
                    </td>
                    <td className="p-4 text-sm text-[var(--text-primary)]">{item.action}</td>
                    <td className="p-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold border ${
                        item.risk === 'Critical' 
                          ? 'bg-rose-500/10 text-rose-500 border-rose-500/20' 
                          : item.risk === 'High'
                            ? 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                            : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                      }`}>
                        <AlertTriangle className="w-3 h-3" />
                        {item.risk.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex justify-end gap-2">
                        <button className="p-2 hover:bg-[var(--bg-tertiary)] rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors" title="View Context">
                          <Brain className="w-4 h-4" />
                        </button>
                        <button className="px-3 py-1.5 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-500 hover:text-white border border-emerald-500/20 rounded-lg text-[10px] font-bold transition-all uppercase tracking-widest">
                          {t('btn_approve')}
                        </button>
                        <button className="px-3 py-1.5 bg-rose-500/10 hover:bg-rose-500 text-rose-500 hover:text-white border border-rose-500/20 rounded-lg text-[10px] font-bold transition-all uppercase tracking-widest">
                          {t('btn_reject')}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 text-center bg-[var(--bg-secondary)] border border-[var(--border-ui)] rounded-3xl border-dashed">
          <div className="w-16 h-16 rounded-2xl bg-[var(--bg-tertiary)] flex items-center justify-center mb-6 text-[var(--text-secondary)] shadow-inner">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-[var(--text-primary)] uppercase tracking-tight">{t('hitl_empty_title')}</h2>
          <p className="text-[var(--text-secondary)] mt-2 max-w-xs">{t('hitl_empty_msg')}</p>
        </div>
      )}
    </div>
  );
};

export default HITL;
