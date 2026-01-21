
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Globe, Cpu, Zap, Layers } from 'lucide-react';
import { Typewriter } from '../Typewriter';
import { TiltCard } from '../TiltCard';

const services = [
  { title: 'Desenvolvimento Web', desc: 'Interfaces modernas e escaláveis.', icon: Globe },
  { title: 'IA Generativa', desc: 'Integração de modelos avançados.', icon: Cpu },
  { title: 'Performance', desc: 'Otimização máxima de carregamento.', icon: Zap },
  { title: 'Arquitetura', desc: 'Design de sistemas robustos.', icon: Layers },
];

export const ServicesView: React.FC = () => {
  const [headerComplete, setHeaderComplete] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="view-container py-12 sm:py-20"
    >
      <header className="mb-12 sm:mb-20">
        <span className="text-blue-500 font-mono text-xs sm:text-sm uppercase tracking-[0.3em] mb-4 block min-h-[1.5em]">
          <Typewriter text="Explorar / Serviços" speed={30} showCursor={false} />
        </span>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight min-h-[2em]">
          <Typewriter
            text="Potencializando o futuro digital."
            speed={40}
            delay={800}
            onComplete={() => setHeaderComplete(true)}
          />
        </h2>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((s, i) => (
          <TiltCard key={s.title}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={headerComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: i * 0.1 }}
              className="p-6 sm:p-8 glass-card hover:border-blue-500/50 transition-all group hover:bg-zinc-900/80 h-full"
            >
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-6 border border-blue-500/20 group-hover:border-blue-500/50 transition-all">
                <s.icon className="text-blue-500 group-hover:scale-110 transition-transform" size={28} />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2">{s.title}</h3>
              <p className="text-zinc-400 font-light text-sm sm:text-base">{s.desc}</p>
            </motion.div>
          </TiltCard>
        ))}
      </div>
    </motion.div>
  );
};
