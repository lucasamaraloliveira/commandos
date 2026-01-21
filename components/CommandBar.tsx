
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Command, COMMANDS, ViewType } from '../types';
import { Search, Command as CommandIcon, ArrowRight } from 'lucide-react';
import { useSound } from '../hooks/useSound.tsx';
import { useLogs } from '../hooks/useLogs.tsx';

interface CommandBarProps {
  onCommandSelect: (view: ViewType) => void;
  activeView: ViewType;
}

export const CommandBar: React.FC<CommandBarProps> = ({ onCommandSelect, activeView }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { playTick, playSelect, playOpen, playClose } = useSound();
  const { addLog } = useLogs();

  const filteredCommands = COMMANDS.filter(c =>
    c.keyword.toLowerCase().includes(query.toLowerCase()) ||
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen) {
      playOpen();
      addLog('Accessing Interface Command Hub', 'info');
    } else {
      playClose();
    }
  }, [isOpen, playOpen, playClose]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setSelectedIndex(0);
    }
  }, [isOpen]);

  const handleSelect = (view: ViewType) => {
    onCommandSelect(view);
    setIsOpen(false);
    setQuery('');
  };

  const onInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      setSelectedIndex(prev => (prev + 1) % filteredCommands.length);
      playTick();
    } else if (e.key === 'ArrowUp') {
      setSelectedIndex(prev => (prev - 1 + filteredCommands.length) % filteredCommands.length);
      playTick();
    } else if (e.key === 'Enter') {
      if (filteredCommands[selectedIndex]) {
        playSelect();
        handleSelect(filteredCommands[selectedIndex].view);
      }
    }
  };

  return (
    <>
      {/* Search Trigger (Invisible/Minimal) */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-40">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-3 px-6 py-3 bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-full text-zinc-400 text-sm shadow-2xl transition-all hover:border-zinc-700 hover:text-white group"
        >
          <CommandIcon size={16} />
          <span>Pressione <kbd className="bg-zinc-800 px-1.5 py-0.5 rounded text-xs font-mono">⌘K</kbd> para comandos</span>
        </motion.button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: -20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: -20 }}
              className="relative w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden"
            >
              <div className="flex items-center px-5 py-4 border-b border-zinc-800 gap-4">
                <Search size={20} className="text-zinc-500" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={onInputKeyDown}
                  placeholder="Digite um comando (ex: /serviços)..."
                  className="bg-transparent border-none outline-none text-lg text-white w-full placeholder:text-zinc-600 font-light"
                />
              </div>

              <div className="max-h-[400px] overflow-y-auto py-2">
                {filteredCommands.length > 0 ? (
                  filteredCommands.map((cmd, idx) => (
                    <button
                      key={cmd.id}
                      onClick={() => {
                        playSelect();
                        handleSelect(cmd.view);
                      }}
                      onMouseEnter={() => {
                        if (selectedIndex !== idx) playTick();
                        setSelectedIndex(idx);
                      }}
                      className={`w-full flex items-center justify-between px-5 py-4 transition-colors text-left ${selectedIndex === idx ? 'bg-zinc-800' : 'bg-transparent'
                        }`}
                    >
                      <div className="flex flex-col">
                        <span className={`text-sm font-medium ${selectedIndex === idx ? 'text-white' : 'text-zinc-400'}`}>
                          {cmd.label}
                        </span>
                        <span className="text-xs text-zinc-500 font-mono mt-1">{cmd.keyword}</span>
                      </div>
                      {selectedIndex === idx && (
                        <motion.div layoutId="arrow" className="text-zinc-400">
                          <ArrowRight size={16} />
                        </motion.div>
                      )}
                    </button>
                  ))
                ) : (
                  <div className="px-5 py-10 text-center text-zinc-500">
                    Nenhum comando encontrado para "{query}"
                  </div>
                )}
              </div>

              <div className="px-5 py-3 border-t border-zinc-800 bg-zinc-950/50 flex items-center justify-between text-[10px] uppercase tracking-widest text-zinc-600 font-semibold">
                <span>Navegar: ↑↓</span>
                <span>Selecionar: Enter</span>
                <span>Sair: Esc</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
