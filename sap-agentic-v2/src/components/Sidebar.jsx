import React from 'react';
import { 
  LayoutDashboard, 
  Cpu, 
  Network, 
  MessageSquare, 
  Server, 
  ShieldCheck, 
  Zap, 
  UserCheck, 
  ClipboardList, 
  Terminal, 
  Users, 
  Key, 
  PlayCircle 
} from 'lucide-react';
import useStore from '../store/useStore';

const NavItem = ({ view, icon: Icon, label, badge, isDemo }) => {
  const { currentView, setView, setSidebarOpen } = useStore();
  const isActive = currentView === view;

  const handleClick = (e) => {
    e.preventDefault();
    setView(view);
    // Auto-close sidebar on mobile
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  };

  return (
    <a
      href="#"
      onClick={handleClick}
      title={label}
      className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 group relative ${
        isActive 
          ? 'bg-sky-500/10 text-sky-400 border border-sky-500/10 shadow-[0_0_20px_rgba(0,174,239,0.05)]' 
          : 'text-slate-500 hover:bg-white/5 hover:text-slate-200'
      }`}
    >
      <Icon className={`w-4 h-4 transition-transform duration-300 ${isActive ? 'text-sky-400 scale-110' : 'text-slate-500 group-hover:text-slate-200 group-hover:scale-110'}`} />
      <span className="flex-1 transition-colors duration-300">{label}</span>
      {badge && (
        <span className="px-1.5 py-0.5 rounded-md text-[10px] bg-sky-500 text-white font-bold leading-none shadow-lg shadow-sky-500/20">
          {badge}
        </span>
      )}
      {isDemo && (
        <span className="px-1.5 py-0.5 rounded-md text-[9px] border border-sky-500/30 text-sky-500 font-bold bg-sky-500/5 group-hover:bg-sky-500/10 transition-colors">
          DEMO
        </span>
      )}
      
      {/* Floating Tooltip for Laptop/Tablets */}
      <div className="absolute left-[105%] px-2 py-1 bg-slate-800 text-white text-[10px] font-bold rounded opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 border border-white/10 shadow-2xl ml-2 block lg:hidden group-hover:block lg:group-hover:hidden">
        {label}
      </div>
    </a>
  );
};

const SectionHeader = ({ label }) => (
  <p className="px-4 mt-6 mb-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none">
    {label}
  </p>
);

const Sidebar = () => {
  const { isSidebarOpen, t } = useStore();

  return (
    <aside className={`
      fixed inset-y-0 left-0 z-50 w-64 bg-[var(--bg-tertiary)] border-r border-[var(--border-ui)] transition-transform duration-300 transform
      ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      lg:translate-x-0 lg:static lg:block flex flex-col
    `}>
      {/* Logo */}
      <div className="h-16 flex items-center gap-3 px-6 border-b border-[var(--border-ui)]">
        <div className="flex items-center">
          <img 
            src="/GlobalLogo_NTTDATA_White_resized.png" 
            alt="NTT DATA" 
            className="h-6 w-auto brightness-100 dark:brightness-100 grayscale-0 inverted-filter"
          />
        </div>
        <div className="flex flex-col border-l border-[var(--border-ui)] pl-3">
          <span className="text-[10px] font-bold text-[var(--text-primary)] leading-tight tracking-tight">SAP AMS</span>
          <span className="text-[9px] text-sky-400 font-medium tracking-wide leading-none">AGENTIC PLATFORM</span>
        </div>
      </div>

      {/* Nav Menu */}
      <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-0.5 scrollbar-thin scrollbar-thumb-[var(--border-ui)]">
        <SectionHeader label={t('nav_section_analytics')} />
        <NavItem view="dashboard" icon={LayoutDashboard} label={t('nav_dashboard')} />
        <NavItem view="costs" icon={Cpu} label={t('nav_costs')} />

        <SectionHeader label={t('nav_section_swarm')} />
        <NavItem view="agents" icon={Network} label={t('nav_agents')} />
        <NavItem view="chat" icon={MessageSquare} label={t('nav_chat')} />

        <SectionHeader label={t('nav_section_platform_v2')} />
        <NavItem view="orchestrator" icon={Server} label={t('nav_orchestrator')} />
        <NavItem view="policy" icon={ShieldCheck} label={t('nav_policy')} />
        <NavItem view="events" icon={Zap} label={t('nav_events')} />

        <SectionHeader label={t('nav_section_control')} />
        <NavItem view="hitl" icon={UserCheck} label={t('nav_hitl')} badge="3" />
        <NavItem view="audit" icon={ClipboardList} label={t('nav_audit')} />
        <NavItem view="logs" icon={Terminal} label={t('nav_logs')} />

        <SectionHeader label={t('nav_section_users')} />
        <NavItem view="operators" icon={Users} label={t('nav_operators')} />
        <NavItem view="roles" icon={Key} label={t('nav_roles')} />

        <div className="pt-4 mt-4 border-t border-white/5">
          <NavItem view="simulation" icon={PlayCircle} label={t('nav_simulation')} isDemo />
        </div>
      </nav>

      {/* User Profile */}
      <div className="p-4 bg-white/2 border-t border-white/5">
        <div className="flex items-center gap-3 p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
          <div className="w-9 h-9 rounded-full bg-sky-500/20 border border-sky-500/20 flex items-center justify-center text-sky-400 font-bold text-xs shadow-inner">
            FJ
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-xs font-semibold text-slate-200 truncate">{t('user_name')}</span>
            <span className="text-[10px] text-slate-500 truncate">{t('user_role')}</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
