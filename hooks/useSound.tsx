
import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';

interface SoundContextType {
    isMuted: boolean;
    toggleMute: () => void;
    playTick: () => void;
    playSelect: () => void;
    playOpen: () => void;
    playClose: () => void;
    analyser: AnalyserNode | null;
}

const SoundContext = createContext<SoundContextType | undefined>(undefined);

export const SoundProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isMuted, setIsMuted] = useState(() => {
        const saved = localStorage.getItem('sound-muted');
        return saved ? JSON.parse(saved) : false;
    });

    const audioContext = useRef<AudioContext | null>(null);
    const analyser = useRef<AnalyserNode | null>(null);

    useEffect(() => {
        localStorage.setItem('sound-muted', JSON.stringify(isMuted));
    }, [isMuted]);

    const initAudio = () => {
        if (!audioContext.current) {
            audioContext.current = new (window.AudioContext || (window as any).webkitAudioContext)();
            analyser.current = audioContext.current.createAnalyser();
            analyser.current.fftSize = 32;
            analyser.current.connect(audioContext.current.destination);
        }
    };

    const playSound = useCallback((freq: number, type: OscillatorType, duration: number, volume: number, fadeOut = true) => {
        if (isMuted) return;
        initAudio();
        if (!audioContext.current) return;

        const ctx = audioContext.current;
        if (ctx.state === 'suspended') ctx.resume();

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        gain.gain.setValueAtTime(volume, ctx.currentTime);
        if (fadeOut) {
            gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
        }

        osc.connect(gain);
        if (analyser.current) gain.connect(analyser.current);
        else gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + duration);
    }, [isMuted]);

    const playTick = useCallback(() => playSound(1200, 'sine', 0.03, 0.05), [playSound]);

    const playSelect = useCallback(() => {
        playSound(400, 'sine', 0.1, 0.1);
        setTimeout(() => playSound(800, 'sine', 0.1, 0.08), 40);
    }, [playSound]);

    const playOpen = useCallback(() => {
        if (isMuted) return;
        initAudio();
        const ctx = audioContext.current!;
        if (ctx.state === 'suspended') ctx.resume();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.setValueAtTime(150, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 0.05);
        gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.15);
        osc.connect(gain);
        if (analyser.current) gain.connect(analyser.current);
        else gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.15);
    }, [isMuted]);

    const playClose = useCallback(() => {
        if (isMuted) return;
        initAudio();
        const ctx = audioContext.current!;
        if (ctx.state === 'suspended') ctx.resume();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.1);
        osc.connect(gain);
        if (analyser.current) gain.connect(analyser.current);
        else gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.1);
    }, [isMuted]);

    const toggleMute = () => setIsMuted(!isMuted);

    return (
        <SoundContext.Provider value={{ isMuted, toggleMute, playTick, playSelect, playOpen, playClose, analyser: analyser.current }}>
            {children}
        </SoundContext.Provider>
    );
};

export const useSound = () => {
    const context = useContext(SoundContext);
    if (context === undefined) {
        throw new Error('useSound must be used within a SoundProvider');
    }
    return context;
};
