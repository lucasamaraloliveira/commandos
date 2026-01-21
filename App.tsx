
import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CommandBar } from './components/CommandBar';
import { InteractiveGrid } from './components/InteractiveGrid';
import { AudioVisualizer } from './components/AudioVisualizer';
import { HomeView } from './components/Views/HomeView';
import { ServicesView } from './components/Views/ServicesView';
import { AboutView } from './components/Views/AboutView';
import { ContactView } from './components/Views/ContactView';
import { ViewType, COMMANDS } from './types';
import { useSound } from './hooks/useSound.tsx';
import { useLogs } from './hooks/useLogs.tsx';
import { KernelLogs } from './components/KernelLogs';
import { Volume2, VolumeX } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [bgColor, setBgColor] = useState('bg-black');
  const { isMuted, toggleMute } = useSound();
  const { addLog } = useLogs();

  useEffect(() => {
    // Initial boot sequence
    const bootSequence = [
      { msg: 'Kernel CommandOS v1.0.4 initialized', type: 'info' as const },
      { msg: 'Audio Synthesis Engine... ONLINE', type: 'success' as const },
      { msg: 'Interactive Grid Rendered @ 60fps', type: 'success' as const }
    ];

    bootSequence.forEach((item, i) => {
      setTimeout(() => addLog(item.msg, item.type), i * 600);
    });
  }, [addLog]);

  const handleCommandSelect = (view: ViewType) => {
    setCurrentView(view);
    const command = COMMANDS.find(c => c.view === view);
    if (command) {
      // Rebranding trigger
      setBgColor(view === 'home' ? 'bg-black' : command.color.replace('bg-', 'bg-gradient-to-br from-zinc-950 to-'));
      addLog(`Navigating to view: ${command.label}`, 'info');
      addLog(`Module ${view}.manifest loaded`, 'success');
    }
  };

  // Helper to get active component
  const renderView = () => {
    switch (currentView) {
      case 'home': return <HomeView key="home" />;
      case 'servicos': return <ServicesView key="servicos" />;
      case 'quem-somos': return <AboutView key="quem-somos" />;
      case 'contato': return <ContactView key="contato" />;
      default: return <HomeView key="default" />;
    }
  };

  const activeCommand = COMMANDS.find(c => c.view === currentView);

  return (
    <div className={`min-h-[100dvh] w-full transition-colors duration-1000 ease-in-out ${currentView === 'home' ? 'bg-black' : 'bg-zinc-950'} flex flex-col items-center selection:bg-white selection:text-black overflow-x-hidden`}>

      {/* Background Layers */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <InteractiveGrid />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40" />
      </div>

      {/* Dynamic Background Effect */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <AnimatePresence mode="wait">
          {currentView !== 'home' && (
            <motion.div
              key={currentView}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.15, scale: 1 }}
              exit={{ opacity: 0, scale: 1.2 }}
              transition={{ duration: 1.5 }}
              className={`absolute top-[-20%] right-[-10%] w-[80vw] h-[80vw] rounded-full blur-[120px] ${activeCommand?.color || 'bg-white'}`}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Main Content Area */}
      <main className="relative z-10 w-full flex-1 flex flex-col items-center justify-start py-32 px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          <div className="w-full max-w-6xl mx-auto flex flex-col items-center">
            {renderView()}
          </div>
        </AnimatePresence>
      </main>

      {/* Persistent Interaction Logs */}
      <KernelLogs />

      {/* Centralized Interaction Hub */}
      <CommandBar
        activeView={currentView}
        onCommandSelect={handleCommandSelect}
      />

      {/* Persistent Footer Hint */}
      <div className="fixed top-8 right-8 z-30 flex items-center gap-6">
        <button
          onClick={toggleMute}
          className="text-zinc-600 hover:text-white transition-colors p-1"
          title={isMuted ? "Ativar som" : "Desativar som"}
        >
          {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
        </button>
        <div className="flex items-center gap-3 text-[10px] text-zinc-600 font-mono tracking-tighter uppercase">
          <AudioVisualizer />
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Sistema Ativo
          </div>
        </div>
      </div>

      {/* Brand Watermark */}
      <div className="fixed top-8 left-6 sm:left-8 z-30 flex items-center gap-2 text-xs sm:text-sm font-bold tracking-tighter text-white/40">
        CMD/OS
      </div>
    </div>
  );
};

export default App;
