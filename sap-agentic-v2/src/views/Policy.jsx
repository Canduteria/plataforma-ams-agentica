import React from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Settings2, 
  AlertCircle,
  Save,
  Info
} from 'lucide-react';
import useStore from '../store/useStore';
import { mockDatabase } from '../data/mockDatabase';

const PolicyRow = ({ policy }) => {
  return (
    <tr className="hover:bg-[var(--bg-tertiary)]/10 transition-colors group">
      <td className="px-6 py-4">
        <div className="flex flex-col">
          <span className="text-xs font-bold text-[var(--text-primary)] group-hover:text-sky-400 transition-colors uppercase tracking-tight leading-snug">{policy.name}</span>
          <span className="text-[10px] text-[var(--text-secondary)] mt-1 max-w-xs font-bold leading-relaxed">{policy.desc}</span>
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <input 
            type="range" 
            className="w-32 accent-sky-500 h-2 bg-[var(--bg-tertiary)] rounded-full appearance-none cursor-pointer border border-[var(--border-ui)] shadow-inner"
            defaultValue={policy.value}
          />
          <span className="text-[10px] font-mono font-bold text-sky-400 w-8 text-right underline decoration-sky-500/30 underline-offset-4">{policy.value}%</span>
        </div>
      </td>
      <td className="px-6 py-4">
        <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold border shadow-sm uppercase tracking-widest ${
          policy.value >= 95 ? 'bg-rose-500/10 text-rose-500 border-rose-500/20' :
          policy.value >= 85 ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' :
          'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
        }`}>
          <AlertCircle className="w-3 h-3" />
          {policy.value >= 95 ? 'CRITICAL' : policy.value >= 85 ? 'HIGH' : 'STANDARD'}
        </div>
      </td>
      <td className="px-6 py-4 text-right">
        <label className="relative inline-flex items-center cursor-pointer">
          <input type="checkbox" defaultChecked className="sr-only peer" />
          <div className="w-10 h-5 bg-[var(--bg-tertiary)] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2.5px] after:left-[2px] after:bg-[var(--text-secondary)] after:border-[var(--border-ui)] after:border after:rounded-full after:h-4 after:w-5 after:transition-all peer-checked:bg-sky-600 peer-checked:after:bg-white shadow-inner"></div>
        </label>
      </td>
    </tr>
  );
};

const Policy = () => {
  const { t } = useStore();
  const policies = mockDatabase.policiesData;

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[var(--text-primary)] tracking-tight uppercase tracking-tight">{t('page_policy_title')}</h1>
          <p className="text-[var(--text-secondary)] mt-1">{t('page_policy_subtitle')}</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-2.5 bg-sky-500 hover:bg-sky-400 text-white rounded-xl text-[10px] font-bold transition-all shadow-lg shadow-sky-500/20 active:scale-95 uppercase tracking-widest leading-none">
          <Save className="w-4 h-4" />
          {t('btn_save')}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-ui)] rounded-2xl overflow-hidden shadow-2xl">
            <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-[var(--border-ui)]">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-[var(--bg-tertiary)]/30 border-b border-[var(--border-ui)]">
                    <th className="px-6 py-4 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest">{t('th_policy')}</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest">{t('th_threshold')}</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest">{t('th_risk')}</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest text-right">{t('th_active')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-ui)]">
                  {policies.map(p => (
                    <PolicyRow key={p.id} policy={p} />
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Info Column */}
        <div className="space-y-6">
          <div className="bg-sky-500/5 border border-sky-500/20 rounded-2xl p-6 shadow-xl relative overflow-hidden backdrop-blur-sm">
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none transform translate-x-4 -translate-y-4">
              <ShieldCheck className="w-32 h-32 text-sky-500" />
            </div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-sky-500/20 text-sky-400 shadow-inner">
                <Info className="w-5 h-5" />
              </div>
              <h3 className="text-[11px] font-bold text-[var(--text-primary)] uppercase tracking-widest leading-none">Governance Engine</h3>
            </div>
            <p className="text-[10px] text-[var(--text-secondary)] leading-relaxed mb-6 font-bold uppercase tracking-tight opacity-80">
              The Policy Engine defines the <span className="text-sky-400">Confidence Threshold</span> for agent autonomy based on organizational risk tolerance.
            </p>
            <ul className="space-y-4">
              <li className="flex gap-3 text-[10px] text-[var(--text-secondary)] leading-relaxed font-bold uppercase tracking-tight">
                <div className="w-2 h-2 rounded-full bg-sky-500 mt-1 shrink-0 shadow-lg shadow-sky-500/50"></div>
                <span>If confidence &gt; threshold: action is <span className="text-[var(--text-primary)] underline decoration-sky-500/30">Auto-Orchestrated</span>.</span>
              </li>
              <li className="flex gap-3 text-[10px] text-[var(--text-secondary)] leading-relaxed font-bold uppercase tracking-tight">
                <div className="w-2 h-2 rounded-full bg-amber-500 mt-1 shrink-0 shadow-lg shadow-amber-500/50"></div>
                <span>If confidence &lt; threshold: action requires <span className="text-[var(--text-primary)] underline decoration-amber-500/30">HITL Governance</span>.</span>
              </li>
            </ul>
          </div>

          <div className="bg-[var(--bg-secondary)] border border-[var(--border-ui)] rounded-2xl p-6 shadow-xl">
            <div className="flex items-center gap-3 mb-6 font-bold text-[var(--text-secondary)] uppercase tracking-widest text-[10px] leading-none">
              <Settings2 className="w-3.5 h-3.5 text-sky-400" /> Advanced Overrides
            </div>
            <button className="w-full py-3 rounded-xl bg-[var(--bg-tertiary)]/50 border border-[var(--border-ui)] text-[10px] font-bold text-[var(--text-secondary)] hover:text-sky-400 transition-all flex items-center justify-center gap-2 uppercase tracking-widest shadow-inner active:scale-95">
              <Lock className="w-3.5 h-3.5" /> Configure RBAC Sync
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Policy;
