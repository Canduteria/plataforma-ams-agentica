import { create } from 'zustand';
import { mockDatabase } from '../data/mockDatabase';
import { TRANSLATIONS } from '../data/translations';
import { sapService } from '../services/sapService';

const useStore = create((set, get) => ({
  // UI State
  currentView: window.location.hash.replace('#/', '') || 'dashboard',
  currentLang: localStorage.getItem('agentic_lang') || 'en',
  isDarkMode: localStorage.getItem('agentic_theme') !== 'light',
  isSidebarOpen: false,
  isSettingsOpen: false,

  isLoading: false,
  error: null,

  // Data State (Initialized from mockDB)
  activityLogs: mockDatabase.activityLogs,
  agents: mockDatabase.agentsData,
  hitlData: mockDatabase.hitlData,
  operators: mockDatabase.operatorsData,
  notifications: [
    { id: 1, type: 'info', icon: 'fa-robot', title: 'IncidentBot active', body: 'Starting analysis of INC-8845 — SM50 timeout detected.', time: 'Just now' },
    { id: 2, type: 'warning', icon: 'fa-triangle-exclamation', title: 'Low confidence threshold', body: 'RootCause Agent reports 68% on INC-8847.', time: '2 min ago' },
    { id: 3, type: 'success', icon: 'fa-check-circle', title: 'Transport validated', body: 'ReleasePilot: TR-X905 passed all QAS validations.', time: '5 min ago' }
  ],

  // LLM / Settings State
  llmProvider: localStorage.getItem('llm_provider') || 'openai|gpt-4o-mini',
  apiKey: localStorage.getItem('openai_api_key') || '',
  isCriticalMode: false,

  // SAP BTP Config
  sapConfig: {
    btpUrl: localStorage.getItem('btp_url') || '',
    authType: localStorage.getItem('btp_auth_type') || 'None',
    clientId: localStorage.getItem('btp_client_id') || '',
  },

  // Actions
  setView: (view) => {
    window.location.hash = `#/${view}`;
    set({ currentView: view, isSidebarOpen: false });
  },
  
  setLang: (lang) => {
    localStorage.setItem('agentic_lang', lang);
    set({ currentLang: lang });
  },

  toggleTheme: () => {
    const newMode = !get().isDarkMode;
    localStorage.setItem('agentic_theme', newMode ? 'dark' : 'light');
    set({ isDarkMode: newMode });
    if (newMode) {
      document.documentElement.classList.remove('light-mode');
    } else {
      document.documentElement.classList.add('light-mode');
    }
  },

  setSidebarOpen: (isOpen) => set({ isSidebarOpen: isOpen }),
  setSettingsOpen: (isOpen) => set({ isSettingsOpen: isOpen }),

  setSettings: (provider, key) => {
    localStorage.setItem('llm_provider', provider);
    localStorage.setItem('openai_api_key', key);
    set({ llmProvider: provider, apiKey: key });
  },

  setSapConfig: (config) => {
    localStorage.setItem('btp_url', config.btpUrl);
    localStorage.setItem('btp_auth_type', config.authType);
    localStorage.setItem('btp_client_id', config.clientId);
    set({ sapConfig: config });
  },

  setCriticalMode: (isCritical) => set({ isCriticalMode: isCritical }),

  // Data Actions
  syncDashboard: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await sapService.getDashboardTelemetry();
      set({ agents: data, isLoading: false });
    } catch (e) {
      set({ error: e.message, isLoading: false });
    }
  },

  syncHITL: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await sapService.getPendingApprovals();
      set({ hitlData: data, isLoading: false });
    } catch (e) {
      set({ error: e.message, isLoading: false });
    }
  },

  syncAudit: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await sapService.getAuditLogs();
      set({ activityLogs: data, isLoading: false });
    } catch (e) {
      set({ error: e.message, isLoading: false });
    }
  },

  addHITLItem: (item) => set((state) => ({
    hitlData: [{ id: Date.now(), ...item }, ...state.hitlData]
  })),

  // Helper for translations
  t: (key) => {
    const lang = get().currentLang;
    return TRANSLATIONS[lang]?.[key] || TRANSLATIONS['en']?.[key] || key;
  }
}));

export default useStore;
