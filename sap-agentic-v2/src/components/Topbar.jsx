import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  Settings, 
  Sun, 
  Moon, 
  Menu,
  ChevronDown,
  Globe
} from 'lucide-react';
import useStore from '../store/useStore';
import SettingsModal from './SettingsModal';

const LanguageButton = ({ lang, flag, currentLang, setLang }) => (
  <button 
    onClick={() => setLang(lang)}
    className={`p-1.5 rounded-md transition-all ${
      currentLang === lang 
        ? 'bg-sky-500/20 text-sky-400 ring-1 ring-sky-500/30' 
        : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
    }`}
  >
    <span className={`fi fi-${flag} w-4 h-4 rounded-sm block`}></span>
  </button>
);

const Topbar = () => {
  const { 
    currentLang, 
    setLang, 
    isDarkMode, 
    toggleTheme, 
    setSidebarOpen, 
    setSettingsOpen,
    notifications, 
    t 
  } = useStore();
  const [showNotifs, setShowNotifs] = useState(false);

  return (
    <header className="h-16 flex items-center justify-between px-6 bg-[var(--bg-tertiary)]/80 backdrop-blur-md border-b border-[var(--border-ui)] sticky top-0 z-40">
      <div className="flex items-center gap-4 flex-1">
        <button 
          className="lg:hidden p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          onClick={() => setSidebarOpen(true)}
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="relative group max-w-md w-full ml-2">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)] group-focus-within:text-sky-400 transition-colors" />
          <input 
            type="text" 
            placeholder={t('search_placeholder')}
            className="w-full bg-[var(--bg-secondary)] border border-[var(--border-ui)] rounded-full py-1.5 pl-10 pr-4 text-sm text-[var(--text-primary)] focus:outline-none focus:border-sky-500/50 focus:bg-[var(--bg-secondary)]/80 transition-all shadow-inner"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
{/* Language Switcher */}
        <div className="flex items-center gap-1.5 mr-2 px-1.5 py-1 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-ui)]">
          <LanguageButton lang="en" flag="gb" currentLang={currentLang} setLang={setLang} />
          <LanguageButton lang="es" flag="es" currentLang={currentLang} setLang={setLang} />
          <LanguageButton lang="pt" flag="br" currentLang={currentLang} setLang={setLang} />
        </div>

        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme}
          className="p-2 text-[var(--text-secondary)] hover:text-sky-400 rounded-lg hover:bg-sky-500/10 transition-all"
        >
          {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button 
            className="p-2 text-[var(--text-secondary)] hover:text-sky-400 rounded-lg hover:bg-sky-500/10 transition-all relative"
            onClick={() => setShowNotifs(!showNotifs)}
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-sky-500 text-white text-[9px] font-bold flex items-center justify-center rounded-full border-2 border-[var(--bg-tertiary)]">
              {notifications.length}
            </span>
          </button>
          
          {showNotifs && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setShowNotifs(false)}></div>
              <div className="absolute right-0 mt-2 w-80 bg-[var(--bg-secondary)] border border-[var(--border-ui)] rounded-xl shadow-2xl z-20 overflow-hidden">
                <div className="p-4 border-b border-[var(--border-ui)] flex justify-between items-center bg-[var(--bg-tertiary)]/50">
                  <h3 className="text-xs font-bold text-[var(--text-primary)] uppercase tracking-wider">{t('notif_title')}</h3>
                  <button className="text-[10px] text-sky-400 hover:underline font-semibold uppercase">{t('notif_clear')}</button>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.map(n => (
                    <div key={n.id} className="p-4 border-b border-[var(--border-ui)] last:border-0 hover:bg-[var(--bg-tertiary)]/30 cursor-pointer transition-colors group">
                      <div className="flex gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                          n.type === 'info' ? 'bg-sky-500/10 text-sky-400' :
                          n.type === 'warning' ? 'bg-amber-500/10 text-amber-500' :
                          'bg-emerald-500/10 text-emerald-400'
                        }`}>
                          <Settings className="w-4 h-4" />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="text-sm font-semibold text-[var(--text-primary)] truncate group-hover:text-sky-400 transition-colors uppercase tracking-tight">{n.title}</span>
                          <p className="text-xs text-[var(--text-secondary)] leading-normal mt-1">{n.body}</p>
                          <span className="text-[10px] text-[var(--text-secondary)]/60 mt-2 font-medium">{n.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        <button 
          className="p-2 text-[var(--text-secondary)] hover:text-sky-400 rounded-lg hover:bg-sky-500/10 transition-all"
          onClick={() => setSettingsOpen(true)}
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};

export default Topbar;
