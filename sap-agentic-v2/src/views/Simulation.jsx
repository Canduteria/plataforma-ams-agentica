import React, { useState } from 'react';
import { 
  PlayCircle, 
  Terminal, 
  Database, 
  ShieldAlert, 
  Cpu, 
  ArrowRight,
  Sparkles,
  Zap
} from 'lucide-react';
import useStore from '../store/useStore';
import { TRANSLATIONS } from '../data/translations';

const ScenarioCard = ({ scenario, onSelect, isSelected }) => {
  return (
    <div 
      onClick={() => onSelect(scenario)}
      className={`p-5 rounded-2xl border transition-all cursor-pointer group ${
        isSelected 
          ? 'bg-sky-500/10 border-sky-500 shadow-[0_0_20px_rgba(0,174,239,0.15)] ring-1 ring-sky-500' 
          : 'bg-[var(--bg-secondary)] border-[var(--border-ui)] hover:border-sky-500/30 shadow-xl'
      }`}
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl ${
          isSelected ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/20' : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] group-hover:text-sky-400'
        } transition-all`}>
          <Zap className="w-5 h-5 fill-current" />
        </div>
        <div className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest ${
          isSelected ? 'bg-sky-500 text-white' : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)]'
        }`}>
          {scenario.agent || 'Orchestrator'}
        </div>
      </div>
      <h3 className={`text-sm font-bold tracking-tight mb-2 ${isSelected ? 'text-sky-400' : 'text-[var(--text-primary)]'} uppercase tracking-tight`}>
        {scenario.title}
      </h3>
      <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed truncate-2-lines">
        {scenario.desc}
      </p>
    </div>
  );
};

const Simulation = () => {
  const { t, currentLang, setView, addHITLItem, setCriticalMode } = useStore();
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(-1);
  
  const scenarios = TRANSLATIONS[currentLang]?.sim_scenarios || TRANSLATIONS['en'].sim_scenarios;

  const startSimulation = () => {
    if (!selectedScenario) return;
    setIsSimulating(true);
    setCurrentStepIndex(0);
    setCriticalMode(true);

    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step < selectedScenario.steps.length) {
        setCurrentStepIndex(step);
      } else {
        clearInterval(interval);
        setIsSimulating(false);
        // Desactivar critical mode al terminar o dejarlo para HITL
      }
    }, 2500);
  };

  const closeSimulation = () => {
    setIsSimulating(false);
    setSelectedScenario(null);
    setCurrentStepIndex(-1);
    setCriticalMode(false);
  };

  return (
    <div className="animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[var(--text-primary)] tracking-tight uppercase tracking-tight">{t('sim_title')}</h1>
        <p className="text-[var(--text-secondary)] mt-1">{t('sim_desc')}</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Left: Scenarios Grid */}
        <div className="xl:col-span-1 space-y-6">
          <h3 className="text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest px-1 leading-none">{t('section_available_stories') || 'Available Stories'}</h3>
          <div className="grid grid-cols-1 gap-4 overflow-y-auto max-h-[600px] pr-2 scrollbar-thin scrollbar-thumb-[var(--border-ui)]">
            {scenarios.map(s => (
              <ScenarioCard 
                key={s.id} 
                scenario={s} 
                onSelect={(scn) => {
                  if (!isSimulating) {
                    setSelectedScenario(scn);
                    setCurrentStepIndex(-1);
                  }
                }}
                isSelected={selectedScenario?.id === s.id}
              />
            ))}
          </div>
        </div>

        {/* Right: Simulation Console */}
        <div className="xl:col-span-2 flex flex-col gap-6">
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-ui)] rounded-3xl p-8 flex flex-col min-h-[500px] overflow-hidden shadow-2xl relative">
            <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/5 rounded-full -mr-48 -mt-48 pointer-events-none"></div>
            
            {selectedScenario ? (
              <>
                <div className="flex justify-between items-start mb-10 border-b border-[var(--border-ui)] pb-6">
                  <div className="flex gap-4 items-center">
                    <div className="w-14 h-14 rounded-2xl bg-sky-500/10 flex items-center justify-center text-sky-500 border border-sky-500/20 shadow-inner">
                      <Zap className="w-8 h-8 fill-current" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-[var(--text-primary)] tracking-tight uppercase tracking-tight leading-none mb-1">{selectedScenario.title}</h2>
                      <p className="text-sm text-[var(--text-secondary)] mt-1">{selectedScenario.desc}</p>
                    </div>
                  </div>
                  {!isSimulating && (
                    <button 
                      onClick={startSimulation}
                      className="px-6 py-3 rounded-xl bg-sky-500 text-white font-bold text-sm hover:bg-sky-400 transition-all flex items-center gap-2 shadow-lg shadow-sky-500/30 active:scale-95 uppercase tracking-widest"
                    >
                      <PlayCircle className="w-5 h-5" /> Start Engine
                    </button>
                  )}
                </div>

                <div className="flex-1 space-y-4">
                  {(isSimulating || currentStepIndex >= 0) && selectedScenario.steps.map((step, idx) => {
                    const isVisible = idx <= currentStepIndex;
                    const isCurrent = idx === currentStepIndex;
                    
                    return (
                      <div 
                        key={idx} 
                        className={`transition-all duration-700 flex gap-4 ${
                          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8 h-0 overflow-hidden'
                        }`}
                      >
                        <div className="flex flex-col items-center">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center shadow-lg transition-colors ${
                            isCurrent ? 'bg-sky-500 text-white animate-pulse ring-4 ring-sky-500/20' : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)]'
                          }`}>
                            <span className="text-xs">{step.icon}</span>
                          </div>
                          {idx < selectedScenario.steps.length - 1 && (
                            <div className={`w-0.5 h-8 mt-1 transition-colors ${idx < currentStepIndex ? 'bg-sky-500/30' : 'bg-[var(--border-ui)]'}`}></div>
                          )}
                        </div>
                        <div className="flex-1 pt-1.5 pb-6">
                          <p className={`text-sm font-medium leading-relaxed transition-colors ${
                            isCurrent ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
                          }`}>
                            {step.text}
                          </p>
                          {isCurrent && (
                            <div className="flex items-center gap-2 mt-2">
                              <div className="h-1 flex-1 bg-[var(--bg-tertiary)] rounded-full overflow-hidden max-w-[200px]">
                                <div className="h-full bg-sky-500 w-full animate-shimmer" style={{ background: 'linear-gradient(90deg, transparent, rgba(0,174,239,0.5), transparent)', backgroundSize: '150% 100%' }}></div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}

                  {(currentStepIndex === selectedScenario.steps.length - 1 && !isSimulating) && (
                    <div className="mt-8 p-6 rounded-2xl bg-sky-500/10 border border-sky-500/20 border-dashed animate-in fade-in zoom-in duration-700">
                      <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-xl bg-sky-500 text-white flex items-center justify-center shrink-0">
                          <ShieldAlert className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-[var(--text-primary)] mb-2 leading-none uppercase tracking-tight">{t('sim_notif_title')}</h4>
                          <p className="text-xs text-[var(--text-secondary)] mb-4 leading-relaxed italic border-l-2 border-sky-500/30 pl-3">
                            "{selectedScenario.hitlContext}"
                          </p>
                          <button 
                            onClick={() => {
                              closeSimulation();
                              setView('hitl');
                            }}
                            className="px-4 py-2 rounded-lg bg-sky-500 text-white text-[10px] font-bold hover:bg-sky-400 transition-all flex items-center gap-2 uppercase tracking-widest"
                          >
                            {t('sim_close_btn')} <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center opacity-50">
                <div className="w-20 h-20 rounded-3xl bg-[var(--bg-tertiary)] flex items-center justify-center mb-6 text-[var(--text-secondary)]">
                  <PlayCircle className="w-10 h-10" />
                </div>
                <h3 className="text-lg font-bold text-[var(--text-secondary)] uppercase tracking-tight">Select a story to begin</h3>
                <p className="text-xs text-[var(--text-secondary)]/60 mt-2 max-w-[200px]">Simulate agentic reasoning chains and cross-agent collaboration.</p>
              </div>
            )}
            
            <div className="absolute bottom-6 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[var(--border-ui)] to-transparent"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Simulation;
