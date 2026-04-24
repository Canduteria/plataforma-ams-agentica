import React from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import SettingsModal from './SettingsModal';
import useStore from '../store/useStore';

const Layout = ({ children }) => {
  const { setSidebarOpen, isSidebarOpen, isSettingsOpen, setSettingsOpen, isCriticalMode } = useStore();

  return (
    <div className={`flex h-screen bg-[var(--bg-tertiary)] text-[var(--text-primary)] font-sans transition-colors duration-500 ${isCriticalMode ? 'critical-mode' : ''}`}>
      <Sidebar />
      
      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-500 ${isCriticalMode ? 'bg-[var(--bg-primary)]' : 'bg-[var(--bg-primary)]'}`}>
        <Topbar />
        
        <main className={`flex-1 overflow-y-auto p-4 lg:p-8 scroll-smooth scrollbar-thin scrollbar-thumb-white/5 scrollbar-track-transparent ${isCriticalMode ? 'critical-glow' : ''}`}>
          <div className="max-w-[1600px] mx-auto">
            {children}
          </div>
        </main>
      </div>

      {/* Global Modals */}
      <SettingsModal isOpen={isSettingsOpen} onClose={() => setSettingsOpen(false)} />

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40 animate-in fade-in duration-300" 
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default Layout;
