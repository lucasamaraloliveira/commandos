
import React, { createContext, useContext, useState, useCallback } from 'react';

interface LogEntry {
    id: string;
    message: string;
    timestamp: string;
    type: 'info' | 'success' | 'warning' | 'error';
}

interface LogContextType {
    logs: LogEntry[];
    addLog: (message: string, type?: LogEntry['type']) => void;
    clearLogs: () => void;
}

const LogContext = createContext<LogContextType | undefined>(undefined);

export const LogProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [logs, setLogs] = useState<LogEntry[]>([]);

    const addLog = useCallback((message: string, type: LogEntry['type'] = 'info') => {
        const timestamp = new Date().toLocaleTimeString('pt-BR', {
            hour12: false,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });

        const newLog: LogEntry = {
            id: Math.random().toString(36).substring(2, 9),
            message: `> ${message}`,
            timestamp,
            type
        };

        setLogs(prev => [newLog, ...prev].slice(0, 5)); // Keep last 5 logs
    }, []);

    const clearLogs = useCallback(() => setLogs([]), []);

    return (
        <LogContext.Provider value={{ logs, addLog, clearLogs }}>
            {children}
        </LogContext.Provider>
    );
};

export const useLogs = () => {
    const context = useContext(LogContext);
    if (!context) throw new Error('useLogs must be used within a LogProvider');
    return context;
};
