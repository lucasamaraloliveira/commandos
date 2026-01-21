import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Typewriter } from '../Typewriter';

export const AboutView: React.FC = () => {
  const [headerComplete, setHeaderComplete] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="view-container py-12 sm:py-20"
    >
      <header className="mb-12 sm:mb-20">
        <span className="text-emerald-500 font-mono text-xs sm:text-sm uppercase tracking-[0.3em] mb-4 block min-h-[1.5em]">
          <Typewriter text="Conhecer / Quem Somos" speed={30} showCursor={false} />
        </span>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight max-w-3xl min-h-[2em]">
          <Typewriter
            text="Nascidos da obsessão pela simplicidade."
            speed={40}
            delay={800}
            onComplete={() => setHeaderComplete(true)}
          />
        </h2>
      </header>

      <div className="flex flex-col lg:flex-row gap-12 sm:gap-20 items-stretch">
        <motion.div
          className="flex-1 space-y-6 sm:space-y-8"
          initial={{ opacity: 0, x: -20 }}
          animate={headerComplete ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="space-y-6">
            <p className="text-zinc-400 text-lg sm:text-xl font-light leading-relaxed">
              Acreditamos que a tecnologia deve ser invisível. Nossos sistemas são projetados para responder antes mesmo de você perguntar.
            </p>
            <p className="text-zinc-400 text-lg sm:text-xl font-light leading-relaxed">
              Localizados no coração do Brasil, servimos clientes globais que buscam elegância técnica e resultados exponenciais.
            </p>
          </div>

          <div className="pt-8 border-t border-zinc-800 flex gap-12 uppercase tracking-widest text-[10px] sm:text-xs text-zinc-500 font-bold">
            <div className="flex flex-col gap-2">
              <span className="text-emerald-500">Fundação</span>
              <span>2024</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-emerald-500">Localização</span>
              <span>São Paulo</span>
            </div>
          </div>
        </motion.div>

        <div className="flex-1 grid grid-cols-2 gap-4 h-[300px] sm:h-[450px]">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={headerComplete ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 1 }}
            className="bg-zinc-900 rounded-2xl sm:rounded-3xl border border-zinc-800 overflow-hidden relative"
          >
            <img src="https://picsum.photos/400/600?grayscale&v=1" className="object-cover w-full h-full opacity-40 hover:opacity-70 transition-opacity duration-700" alt="Process" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={headerComplete ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 1 }}
            className="bg-zinc-900 rounded-2xl sm:rounded-3xl border border-zinc-800 overflow-hidden relative mt-8 sm:mt-12"
          >
            <img src="https://picsum.photos/400/600?grayscale&v=2" className="object-cover w-full h-full opacity-40 hover:opacity-70 transition-opacity duration-700" alt="Result" />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};
