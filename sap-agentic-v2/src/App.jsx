import React, { useEffect } from 'react';
import Layout from './components/Layout';
import useStore from './store/useStore';

import Dashboard from './views/Dashboard';
import Agents from './views/Agents';
import Chat from './views/Chat';
import HITL from './views/HITL';
import Audit from './views/Audit';
import Orchestrator from './views/Orchestrator';
import Costs from './views/Costs';
import Policy from './views/Policy';
import Events from './views/Events';
import Simulation from './views/Simulation';
import Logs from './views/Logs';
import Operators from './views/Operators';
import Roles from './views/Roles';
import { Zap } from 'lucide-react';

const ViewPlaceholder = ({ name }) => (
  <div className="flex flex-col items-center justify-center min-h-[400px] text-center animate-in fade-in duration-500">
    <div className="w-20 h-20 rounded-3xl bg-[var(--bg-secondary)] border border-[var(--border-ui)] flex items-center justify-center mb-6 text-[var(--text-secondary)] shadow-xl shadow-sky-500/5">
      <Zap className="w-10 h-10 text-sky-400" />
    </div>
    <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-2 tracking-tight uppercase tracking-tight">{name}</h1>
    <p className="text-[var(--text-secondary)] max-w-xs font-medium uppercase tracking-widest text-[10px] leading-relaxed">
      View implementation pending for Wave 1 finalization. Check SAP BTP connectivity.
    </p>
  </div>
);

function App() {
  const { currentView, setView } = useStore();

  // Listen for Browser Back/Forward buttons
  useEffect(() => {
    const handleHashChange = () => {
      const view = window.location.hash.replace('#/', '') || 'dashboard';
      if (view !== currentView) {
        setView(view);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [currentView, setView]);

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
    const mainContent = document.querySelector('main');
    if (mainContent) mainContent.scrollTo(0, 0);
  }, [currentView]);

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard />;
      case 'costs': return <Costs />;
      case 'agents': return <Agents />;
      case 'chat': return <Chat />;
      case 'orchestrator': return <Orchestrator />;
      case 'policy': return <Policy />;
      case 'events': return <Events />;
      case 'hitl': return <HITL />;
      case 'audit': return <Audit />;
      case 'simulation': return <Simulation />;
      case 'logs': return <Logs />;
      case 'operators': return <Operators />;
      case 'roles': return <Roles />;
      default: return <Dashboard />;
    }
  };

  return (
    <Layout>
      {renderView()}
    </Layout>
  );
}

export default App;
