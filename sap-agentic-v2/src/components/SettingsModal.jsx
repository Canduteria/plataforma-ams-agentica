import React, { useState } from 'react';
import { 
  X, 
  Settings, 
  Key, 
  Cpu, 
  ShieldCheck, 
  Check,
  Save
} from 'lucide-react';
import useStore from '../store/useStore';

const SettingsModal = ({ isOpen, onClose }) => {
  const { llmProvider, apiKey, sapConfig, setSettings, setSapConfig, t } = useStore();
  const [activeTab, setActiveTab] = useState('ai');
  
  // AI State
  const [provider, setProvider] = useState(llmProvider);
  const [key, setKey] = useState(apiKey);
  
  // SAP State
  const [btpUrl, setBtpUrl] = useState(sapConfig.btpUrl);
  const [authType, setAuthType] = useState(sapConfig.authType);
  const [clientId, setClientId] = useState(sapConfig.clientId);
  
  const [isSaved, setIsSaved] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    setSettings(provider, key);
    setSapConfig({ btpUrl, authType, clientId });
    
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto px-4 py-8 sm:px-6">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-md animate-in fade-in duration-300" onClick={onClose}></div>
      
      <div className="relative w-full max-w-xl mx-auto my-auto min-h-0 bg-[var(--bg-secondary)] border border-[var(--border-ui)] rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="p-6 border-b border-[var(--border-ui)] flex justify-between items-center bg-[var(--bg-tertiary)]/30">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400 shadow-inner">
              <Settings className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-[var(--text-primary)] tracking-tight uppercase tracking-wider">System Settings</h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex bg-[var(--bg-primary)] p-1 mx-6 mt-6 rounded-xl border border-[var(--border-ui)]">
          <button 
            onClick={() => setActiveTab('ai')}
            className={`flex-1 py-2 px-4 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${
              activeTab === 'ai' ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/10' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            AI Orchestration
          </button>
          <button 
            onClick={() => setActiveTab('sap')}
            className={`flex-1 py-2 px-4 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${
              activeTab === 'sap' ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/10' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            SAP Integration
          </button>
        </div>

        <div className="p-8 max-h-[60vh] overflow-y-auto scrollbar-thin scrollbar-thumb-[var(--border-ui)]">
          {activeTab === 'ai' ? (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
              {/* LLM Provider */}
              <div className="space-y-4">
                <label className="flex items-center gap-2 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest leading-none mb-1">
                  <Cpu className="w-3.5 h-3.5" /> LLM Orchestration Provider
                </label>
                <div className="grid grid-cols-1 gap-3">
                  {[
                    { id: 'openai|gpt-4o-mini', name: 'OpenAI (GPT-4o mini)', icon: 'openai' },
                    { id: 'openai|gpt-4o', name: 'OpenAI (GPT-4o)', icon: 'openai' },
                    { id: 'openai|o1-mini', name: 'OpenAI (o1-mini)', icon: 'openai' },
                    { id: 'anthropic|claude-3-5-sonnet-20240620', name: 'Anthropic (Claude 3.5 Sonnet)', icon: 'anthropic' }
                  ].map(p => (
                    <button
                      key={p.id}
                      onClick={() => setProvider(p.id)}
                      className={`w-full flex justify-between items-center p-4 rounded-xl border transition-all ${
                        provider === p.id 
                          ? 'bg-sky-500/10 border-sky-500/50 text-sky-500 shadow-lg shadow-sky-500/5' 
                          : 'bg-[var(--bg-tertiary)] border-[var(--border-ui)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]/80'
                      }`}
                    >
                      <span className="text-sm font-bold uppercase tracking-tight">{p.name}</span>
                      {provider === p.id && <Check className="w-4 h-4 text-sky-400" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* API Key */}
              <div className="space-y-4">
                <label className="flex items-center gap-2 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest leading-none mb-1">
                  <Key className="w-3.5 h-3.5" /> API Credential Authorization
                </label>
                <div className="relative group">
                  <input 
                    type="password" 
                    value={key}
                    onChange={(e) => setKey(e.target.value)}
                    placeholder="sk-xxxx..."
                    className="w-full bg-[var(--bg-tertiary)] border border-[var(--border-ui)] rounded-xl py-3 px-4 text-sm text-[var(--text-primary)] focus:outline-none focus:border-sky-500/50 transition-all font-mono shadow-inner"
                  />
                  <div className="absolute top-0 right-0 h-full flex items-center pr-4 pointer-events-none opacity-50">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
              {/* BTP Endpoint */}
              <div className="space-y-4">
                <label className="flex items-center gap-2 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest leading-none">
                  SAP BTP Gateway Endpoint
                </label>
                <input 
                  type="text" 
                  value={btpUrl}
                  onChange={(e) => setBtpUrl(e.target.value)}
                  placeholder="https://my-btp-proxy.hana.ondemand.com"
                  className="w-full bg-[var(--bg-tertiary)] border border-[var(--border-ui)] rounded-xl py-3 px-4 text-sm text-[var(--text-primary)] focus:outline-none focus:border-sky-500/50 transition-all shadow-inner"
                />
              </div>

              {/* Auth Type */}
              <div className="space-y-4">
                <label className="flex items-center gap-2 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest leading-none">
                  Authentication Methodology
                </label>
                <select 
                  value={authType}
                  onChange={(e) => setAuthType(e.target.value)}
                  className="w-full bg-[var(--bg-tertiary)] border border-[var(--border-ui)] rounded-xl py-3 px-4 text-sm text-[var(--text-primary)] focus:outline-none focus:border-sky-500/50 transition-all shadow-inner border-r-8 border-transparent"
                >
                  <option value="None">None (Mock Mode)</option>
                  <option value="OAuth">SAP XSUAA OAuth 2.0</option>
                  <option value="Basic">Basic Authentication (RFC Bridge)</option>
                </select>
              </div>

              {/* Client ID */}
              <div className="space-y-4">
                <label className="flex items-center gap-2 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest leading-none">
                  Application Client ID / App Key
                </label>
                <input 
                  type="text" 
                  value={clientId}
                  onChange={(e) => setClientId(e.target.value)}
                  placeholder="sb-xxxx!t1234"
                  className="w-full bg-[var(--bg-tertiary)] border border-[var(--border-ui)] rounded-xl py-3 px-4 text-sm text-[var(--text-primary)] focus:outline-none focus:border-sky-500/50 transition-all font-mono shadow-inner"
                />
              </div>
            </div>
          )}
        </div>

        <div className="p-6 bg-[var(--bg-tertiary)]/20 border-t border-[var(--border-ui)]">
          <button 
            onClick={handleSave}
            disabled={isSaved}
            className={`w-full py-3.5 rounded-2xl flex items-center justify-center gap-2 text-sm font-bold transition-all shadow-xl uppercase tracking-widest ${
              isSaved 
                ? 'bg-emerald-500 text-white shadow-emerald-500/20' 
                : 'bg-sky-500 hover:bg-sky-400 text-white shadow-sky-500/20 active:scale-95'
            }`}
          >
            {isSaved ? (
              <>
                <Check className="w-4 h-4" /> CONFIGURATION DEPLOYED
              </>
            ) : (
              <>
                <Save className="w-4 h-4" /> SAVE CONFIGURATION
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
