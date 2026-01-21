import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Phone, MapPin } from 'lucide-react';
import { Typewriter } from '../Typewriter';

export const ContactView: React.FC = () => {
  const [headerComplete, setHeaderComplete] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="view-container py-12 sm:py-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-20">
        <div>
          <span className="text-orange-500 font-mono text-xs sm:text-sm uppercase tracking-[0.3em] mb-4 block min-h-[1.5em]">
            <Typewriter text="Falar / Contato" speed={30} showCursor={false} />
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-10 leading-tight min-h-[2em]">
            <Typewriter
              text="Vamos construir algo incrível."
              speed={40}
              delay={800}
              onComplete={() => setHeaderComplete(true)}
            />
          </h2>

          <motion.div
            className="space-y-6 sm:space-y-8"
            initial={{ opacity: 0, y: 20 }}
            animate={headerComplete ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            {[
              { icon: Mail, label: 'Email', value: 'ola@commandos.tech', color: 'text-orange-500' },
              { icon: Phone, label: 'Telefone', value: '+55 (11) 99999-9999', color: 'text-orange-500' },
              { icon: MapPin, label: 'Localização', value: 'São Paulo, SP - Brasil', color: 'text-orange-500' }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 sm:gap-6 text-zinc-400 group">
                <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-orange-500 group-hover:border-orange-500/50 transition-colors shadow-lg">
                  <item.icon size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest text-zinc-600 font-bold">{item.label}</span>
                  <span className="text-sm sm:text-base group-hover:text-white transition-colors">{item.value}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="glass-card p-6 sm:p-10"
          initial={{ opacity: 0, x: 20 }}
          animate={headerComplete ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <div className="space-y-6 sm:space-y-8">
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-zinc-500 mb-3 font-bold">Seu Nome</label>
                <input className="w-full bg-black/40 border border-zinc-800 rounded-xl px-5 py-4 outline-none focus:border-orange-500/50 focus:bg-black/60 transition-all text-white placeholder:text-zinc-700" placeholder="Nome Completo" />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-zinc-500 mb-3 font-bold">Mensagem</label>
                <textarea rows={4} className="w-full bg-black/40 border border-zinc-800 rounded-xl px-5 py-4 outline-none focus:border-orange-500/50 focus:bg-black/60 transition-all text-white resize-none placeholder:text-zinc-700" placeholder="Como podemos impulsionar seu projeto?" />
              </div>
            </div>
            <button className="w-full bg-white text-black hover:bg-orange-500 hover:text-white font-bold py-4 sm:py-5 rounded-xl transition-all flex items-center justify-center gap-3 group">
              Enviar Proposta
              <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
