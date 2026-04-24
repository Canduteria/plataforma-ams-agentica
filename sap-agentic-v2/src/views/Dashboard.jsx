import React, { useEffect } from 'react';
import { 
  Zap, 
  Hourglass, 
  CheckCircle2, 
  Cpu,
  ArrowRight
} from 'lucide-react';
import KPICard from '../components/KPICard';
import useStore from '../store/useStore';
import { LineChart, BarChart } from '../components/Charts';
import { mockDatabase } from '../data/mockDatabase';

const ChartCard = ({ title, subtitle, children }) => (
  <div className="bg-[var(--bg-secondary)] border border-[var(--border-ui)] rounded-2xl p-6 flex flex-col h-[350px] transition-all hover:border-[var(--ntt-cyan)]/10 shadow-xl">
    <div className="flex justify-between items-center mb-6">
      <div>
        <h3 className="text-sm font-bold text-[var(--text-primary)] tracking-tight uppercase tracking-wider leading-none mb-1">{title}</h3>
        <p className="text-[10px] text-[var(--text-secondary)] uppercase tracking-widest mt-1 font-semibold">{subtitle}</p>
      </div>
      <button className="p-1.5 rounded-lg hover:bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
    <div className="flex-1 min-h-0 relative">
      {children}
    </div>
  </div>
);

const Dashboard = () => {
  const { activityLogs, t, syncDashboard, isLoading } = useStore();

  useEffect(() => {
    syncDashboard();
  }, []);

  // 1. Data for Autonomy Line Chart
  const autonomyData = {
    labels: ['W-7', 'W-6', 'W-5', 'W-4', 'W-3', 'W-2', 'W-1', 'Now'],
    datasets: [
      {
        label: t('chart_legend_autonomous'),
        data: [65, 68, 72, 70, 78, 82, 84, 86],
        borderColor: '#00aeef',
        backgroundColor: 'rgba(0, 174, 239, 0.1)',
        fill: true,
        tension: 0.4,
        borderWidth: 3,
        pointRadius: 0,
        pointHoverRadius: 6,
        pointHoverBackgroundColor: '#00aeef',
        pointHoverBorderColor: '#fff',
        pointHoverBorderWidth: 2,
      },
      {
        label: t('chart_legend_human'),
        data: [35, 32, 28, 30, 22, 18, 16, 14],
        borderColor: 'rgba(148, 163, 184, 0.5)',
        borderDash: [5, 5],
        borderWidth: 2,
        pointRadius: 0,
        fill: false,
        tension: 0.4,
      }
    ]
  };

  // 2. Data for Tickets Bar Chart
  const ticketsData = {
    labels: mockDatabase.agentsData.slice(0, 6).map(a => a.name),
    datasets: [
      {
        label: t('chart_legend_autonomous'),
        data: mockDatabase.agentsData.slice(0, 6).map(a => a.tickets),
        backgroundColor: '#00aeef',
        borderRadius: 6,
        barThickness: 20,
      },
      {
        label: 'HITL Escalated',
        data: [5, 8, 3, 12, 4, 6],
        backgroundColor: '#f59e0b',
        borderRadius: 6,
        barThickness: 20,
      }
    ]
  };

  return (
    <div className={`animate-in fade-in duration-500 ${isLoading ? 'opacity-50 pointer-events-none' : ''}`}>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[var(--text-primary)] tracking-tight uppercase tracking-tight">{t('page_dashboard_title')}</h1>
        <p className="text-[var(--text-secondary)] mt-1">{t('page_dashboard_subtitle')}</p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
        <KPICard 
          title={t('kpi_autonomy')}
          value="84%" 
          trend="positive"
          trendValue="+12% esta semana"
          icon={Zap}
        />
        <KPICard 
          title={t('kpi_mttr')}
          value="14 min" 
          trend="positive"
          trendValue="-45 min (vs Manual)"
          icon={Hourglass}
          variant="warning"
        />
        <KPICard 
          title={t('kpi_resolved')}
          value="127" 
          trend="positive"
          trendValue="+23 vs ayer"
          icon={CheckCircle2}
          variant="success"
        />
        <KPICard 
          title={t('kpi_tokens')}
          value="4.2M" 
          trend="warning"
          trendValue="Este mes"
          icon={Cpu}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
        <ChartCard 
          title={t('chart_autonomy_title')}
          subtitle={t('chart_autonomy_period')}
        >
          <LineChart data={autonomyData} />
        </ChartCard>
        
        <ChartCard 
          title={t('chart_tickets_title')}
          subtitle={t('chart_tickets_period')}
        >
          <BarChart 
            data={ticketsData} 
            options={{ 
              scales: { 
                x: { stacked: true }, 
                y: { stacked: true } 
              } 
            }} 
          />
        </ChartCard>
      </div>

      {/* Activity Feed Section */}
      <div className="bg-[var(--bg-secondary)] border border-[var(--border-ui)] rounded-2xl overflow-hidden mb-10 transition-all shadow-xl">
        <div className="px-6 py-4 border-b border-[var(--border-ui)] bg-[var(--bg-tertiary)]/30">
          <h3 className="text-sm font-bold text-[var(--text-primary)] tracking-tight uppercase tracking-widest">{t('section_activity')}</h3>
        </div>
        <div className="p-6">
          <div className="space-y-6">
            {activityLogs.map((log, i) => (
              <div key={i} className="flex gap-4 group transition-all">
                <div className="relative flex flex-col items-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-sky-500 shadow-[0_0_8px_rgba(0,174,239,0.5)] z-10"></div>
                  {i < activityLogs.length - 1 && (
                    <div className="w-0.5 h-full bg-[var(--border-ui)] absolute top-2.5"></div>
                  )}
                </div>
                <div className="flex-1 pb-2">
                  <p className="text-sm text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">{log.text}</p>
                  <span className="text-[10px] text-[var(--text-secondary)]/60 font-bold uppercase tracking-wider mt-1 block tracking-widest leading-none">{log.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
