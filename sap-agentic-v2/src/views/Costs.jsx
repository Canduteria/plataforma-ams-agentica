import { 
  BarChart3, 
  TrendingUp, 
  Zap, 
  Euro, 
  PieChart, 
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import KPICard from '../components/KPICard';
import useStore from '../store/useStore';
import { DoughnutChart } from '../components/Charts';
import { mockDatabase } from '../data/mockDatabase';

const Costs = () => {
  const { t } = useStore();
  const operations = mockDatabase.sapOperationsData;

  const distributionData = {
    labels: [...new Set(operations.map(op => op.agent))],
    datasets: [{
      data: [35, 25, 20, 15, 5], // Mock distribution
      backgroundColor: [
        '#00aeef', // sky-500
        '#0ea5e9', // sky-550
        '#38bdf8', // sky-400
        '#7dd3fc', // sky-300
        '#bae6fd'  // sky-200
      ],
      borderWidth: 0,
      hoverOffset: 15
    }]
  };

  return (
    <div className="animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[var(--text-primary)] tracking-tight uppercase tracking-tight">{t('page_costs_title')}</h1>
        <p className="text-[var(--text-secondary)] mt-1">{t('page_costs_subtitle')}</p>
      </div>

      {/* Financial KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
        <KPICard 
          title={t('cost_total')}
          value="€18,245" 
          trend="positive"
          trendValue="+€1,240 vs prev. month"
          icon={Euro}
        />
        <KPICard 
          title={t('cost_tokens')}
          value="4.2M" 
          trend="warning"
          trendValue="High density load"
          icon={Zap}
          variant="warning"
        />
        <KPICard 
          title={t('cost_avg')}
          value="€0.042" 
          trend="positive"
          trendValue="-15% ROI optimization"
          icon={TrendingUp}
          variant="success"
        />
        <KPICard 
          title={t('cost_budget')}
          value="€25,000" 
          trend="default"
          trendValue="73% Consumed"
          icon={PieChart}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-10">
        {/* Main Table: Unit Cost by SAP Operation */}
        <div className="xl:col-span-2 bg-[var(--bg-secondary)] border border-[var(--border-ui)] rounded-2xl overflow-hidden shadow-2xl">
          <div className="px-6 py-4 border-b border-[var(--border-ui)] bg-[var(--bg-tertiary)]/30 flex justify-between items-center">
            <h3 className="text-[10px] font-bold text-[var(--text-secondary)] tracking-tight uppercase tracking-widest leading-none">{t('finops_ops_table_title')}</h3>
            <button className="text-[10px] text-sky-400 font-bold uppercase hover:underline tracking-widest">View All Ops</button>
          </div>
          <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-[var(--border-ui)]">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-[var(--bg-tertiary)]/20">
                  <th className="px-6 py-4 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest border-b border-[var(--border-ui)]">{t('finops_ops_th_operation')}</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest border-b border-[var(--border-ui)]">{t('finops_ops_th_agent')}</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest border-b border-[var(--border-ui)] text-right">{t('finops_ops_th_tokens_avg')}</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest border-b border-[var(--border-ui)] text-right">{t('finops_ops_th_total')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-ui)]">
                {operations.slice(0, 8).map((op, i) => (
                  <tr key={i} className="hover:bg-[var(--bg-tertiary)]/10 transition-colors group">
                    <td className="px-6 py-4">
                      <span className="text-xs font-bold text-[var(--text-primary)] group-hover:text-sky-400 transition-colors block uppercase tracking-tight">{op.operation}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-sky-500 shadow-[0_0_5px_rgba(0,174,239,0.5)]"></div>
                        <span className="text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest">{op.agent}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-[10px] font-mono text-[var(--text-secondary)] font-bold">{(op.tokensAvg / 1000).toFixed(1)}k</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex flex-col items-end">
                        <span className="text-xs font-bold text-emerald-500">€{op.totalCost.toFixed(2)}</span>
                        <span className="text-[9px] text-[var(--text-secondary)] uppercase tracking-tighter font-bold opacity-60">per month</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Sidebar: Quick Insights */}
        <div className="space-y-6">
          {/* Burn Rate Card */}
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-ui)] rounded-2xl p-6 relative overflow-hidden group shadow-xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-700 shadow-inner"></div>
            <h3 className="text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest mb-4 flex items-center gap-2 leading-none">
              <BarChart3 className="w-3.5 h-3.5" /> {t('chart_burn_rate_title')}
            </h3>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-2xl font-bold text-[var(--text-primary)] uppercase tracking-tight">€19,450</span>
              <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">+4% Forecast</span>
            </div>
            <div className="w-full h-2 bg-[var(--bg-tertiary)] rounded-full overflow-hidden mt-4 shadow-inner border border-[var(--border-ui)]">
              <div className="h-full bg-sky-500 rounded-full shadow-lg shadow-sky-500/20" style={{ width: '78%' }}></div>
            </div>
            <p className="text-[9px] text-[var(--text-secondary)] mt-4 font-bold uppercase tracking-widest opacity-60 leading-relaxed">Estimated projection for end of Q2 based on current swarm activity.</p>
          </div>

          {/* Distribution Chart */}
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-ui)] rounded-2xl p-6 shadow-xl">
            <h3 className="text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest mb-6 leading-none">{t('chart_ratio_title')}</h3>
            <div className="h-64 relative">
              <DoughnutChart data={distributionData} />
            </div>
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-[var(--border-ui)] mt-4">
              <div className="flex flex-col gap-1">
                <span className="text-[9px] text-[var(--text-secondary)] font-bold uppercase tracking-widest opacity-60">Agent Cost</span>
                <span className="text-xs font-bold text-[var(--text-primary)] uppercase tracking-tight">€0.06 / TKT</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[9px] text-[var(--text-secondary)] font-bold uppercase tracking-widest opacity-60">Human Cost</span>
                <span className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-tight">€4.50 / TKT</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Costs;
