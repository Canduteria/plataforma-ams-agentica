import React from 'react';
import { 
  ShieldCheck, 
  UserCheck, 
  Lock, 
  RotateCw,
  Zap,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import useStore from '../store/useStore';
import { mockDatabase } from '../data/mockDatabase';

const Roles = () => {
  const { t } = useStore();
  const rolesData = mockDatabase.rolesData || [];

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[var(--text-primary)] tracking-tight uppercase">{t('page_roles_title')}</h1>
          <p className="text-[var(--text-secondary)] mt-1">{t('page_roles_subtitle')}</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-sky-500 hover:bg-sky-400 text-white rounded-xl text-[10px] font-bold transition-all shadow-lg shadow-sky-500/20 uppercase tracking-widest active:scale-95 leading-none">
          <RotateCw className="w-4 h-4" />
          Sync SAP Roles
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        <div className="xl:col-span-3">
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-ui)] rounded-2xl overflow-hidden shadow-2xl">
            <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-[var(--border-ui)]">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead>
                  <tr className="bg-[var(--bg-tertiary)]/20 border-b border-[var(--border-ui)]">
                    <th className="px-6 py-4 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest leading-none">SAP User</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest leading-none">Composite Role</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest leading-none text-center">Status</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest leading-none text-right">Last Sync</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-ui)]">
                  {rolesData.map((role, i) => (
                    <tr key={i} className="hover:bg-[var(--bg-tertiary)]/10 transition-colors group">
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-[var(--bg-tertiary)] flex items-center justify-center text-[var(--text-secondary)] group-hover:text-sky-400 transition-all font-bold text-xs border border-[var(--border-ui)] shadow-inner">
                            {role.user.charAt(0).toUpperCase()}
                          </div>
                          <span className="text-sm font-bold text-[var(--text-primary)] group-hover:text-sky-400 transition-colors uppercase tracking-tight">{role.user}</span>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2">
                          <Lock className="w-3.5 h-3.5 text-amber-500 opacity-60" />
                          <span className="text-xs font-mono text-[var(--text-secondary)] font-bold">{role.role}</span>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex justify-center">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-bold border shadow-sm uppercase tracking-widest ${
                            role.status === 'Active' || role.status === 'System'
                              ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                              : 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                          }`}>
                            <CheckCircle2 className="w-2.5 h-2.5" />
                            {role.status}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-5 text-right">
                        <span className="text-[10px] font-bold text-[var(--text-secondary)] opacity-60 uppercase tracking-widest">{role.login}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="p-4 bg-[var(--bg-tertiary)]/30 border-t border-[var(--border-ui)] flex items-center gap-4 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest leading-none">
              <span className="flex items-center gap-1.5 text-emerald-500">
                <ShieldCheck className="w-3.5 h-3.5" /> Identity Store Synchronized
              </span>
              <span className="opacity-50">|</span>
              <span>Next delta sync: 14:00 (Every 4h)</span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-ui)] rounded-2xl p-6 shadow-xl">
            <h3 className="text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest mb-6 leading-none">Permission Matrix</h3>
            <div className="space-y-4">
              {[
                { label: 'Admin Access', value: 3, total: 34, color: 'bg-sky-500' },
                { label: 'Developer', value: 12, total: 34, color: 'bg-emerald-500' },
                { label: 'Standard Users', value: 19, total: 34, color: 'bg-amber-500' }
              ].map((p, i) => (
                <div key={i} className="group cursor-default">
                  <div className="flex justify-between items-center mb-2 font-bold uppercase tracking-widest text-[9px]">
                    <span className="text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">{p.label}</span>
                    <span className="text-[var(--text-primary)]">{p.value}</span>
                  </div>
                  <div className="h-1.5 w-full bg-[var(--bg-tertiary)] rounded-full overflow-hidden shadow-inner border border-[var(--border-ui)]/30">
                    <div className={`h-full ${p.color} transition-all duration-1000`} style={{ width: `${(p.value/p.total)*100}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-500/5 border border-amber-500/20 rounded-2xl p-6 shadow-xl relative overflow-hidden backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="w-5 h-5 text-amber-500" />
              <span className="text-[10px] font-bold text-[var(--text-primary)] tracking-widest uppercase">Security Advisory</span>
            </div>
            <p className="text-[10px] text-[var(--text-secondary)] leading-relaxed italic font-bold opacity-80 uppercase tracking-tight">
              "3 users currently mapped to Z_SAP_ALL without an approved exception ticket. Remediation triggered."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Roles;
