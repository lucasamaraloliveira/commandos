
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLogs } from '../hooks/useLogs';

export const KernelLogs: React.FC = () => {
    const { logs } = useLogs();

    return (
        <div className="fixed bottom-32 left-8 z-20 pointer-events-none hidden lg:block">
            <div className="flex flex-col gap-1">
                <AnimatePresence mode="popLayout">
                    {logs.map((log) => (
                        <motion.div
                            key={log.id}
                            initial={{ opacity: 0, x: -20, filter: 'blur(10px)' }}
                            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                            exit={{ opacity: 0, x: 10, filter: 'blur(5px)' }}
                            transition={{ duration: 0.4 }}
                            className="flex items-center gap-3 font-mono text-[9px] tracking-tight uppercase"
                        >
                            <span className="text-zinc-700">[{log.timestamp}]</span>
                            <span className={`
                ${log.type === 'info' ? 'text-zinc-500' : ''}
                ${log.type === 'success' ? 'text-emerald-500' : ''}
                ${log.type === 'warning' ? 'text-orange-500' : ''}
                ${log.type === 'error' ? 'text-red-500' : ''}
              `}>
                                {log.message}
                            </span>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
};
