
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Typewriter } from '../Typewriter';

export const HomeView: React.FC = () => {
  const [showDesc, setShowDesc] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-[60vh] text-center"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="w-24 h-24 mb-12 relative"
      >
        <div className="absolute inset-0 bg-white/5 rounded-full blur-2xl animate-pulse" />
        <div className="relative w-full h-full border border-white/10 rounded-full flex items-center justify-center">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="w-3 h-3 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.5)]"
          />
        </div>
      </motion.div>

      <h1 className="text-6xl font-extralight tracking-tight mb-4 min-h-[1.2em]">
        <Typewriter
          text="CommandOS"
          speed={100}
          onComplete={() => setShowDesc(true)}
        />
      </h1>

      <div className="min-h-[3em]">
        {showDesc && (
          <p className="text-zinc-500 max-w-md text-lg font-light leading-relaxed">
            <Typewriter
              text="Uma interface silenciosa. Digite comandos para começar sua jornada."
              speed={30}
              showCursor={true}
            />
          </p>
        )}
      </div>
    </motion.div>
  );
};
