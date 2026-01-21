
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useSound } from '../hooks/useSound.tsx';

export const AudioVisualizer: React.FC = () => {
    const { analyser, isMuted } = useSound();
    const [data, setData] = useState<number[]>(new Array(8).fill(0));
    const animationRef = useRef<number>(null);

    useEffect(() => {
        if (!analyser || isMuted) {
            setData(new Array(8).fill(0));
            return;
        }

        const dataArray = new Uint8Array(analyser.frequencyBinCount);

        const update = () => {
            analyser.getByteFrequencyData(dataArray);

            // Take 8 samples from the lower frequencies
            const filteredData = Array.from(dataArray.slice(0, 8)).map(v => v / 255);
            setData(filteredData);

            animationRef.current = requestAnimationFrame(update);
        };

        update();

        return () => {
            if (animationRef.current) cancelAnimationFrame(animationRef.current);
        };
    }, [analyser, isMuted]);

    return (
        <div className="flex items-end gap-0.5 h-3">
            {data.map((val, i) => (
                <motion.div
                    key={i}
                    animate={{
                        height: `${Math.max(2, val * 12)}px`,
                        opacity: isMuted ? 0.2 : [0.4, 1, 0.4]
                    }}
                    transition={{
                        height: { type: "spring", stiffness: 300, damping: 20 },
                        opacity: { duration: 2, repeat: Infinity }
                    }}
                    className="w-0.5 bg-emerald-500 rounded-full"
                />
            ))}
        </div>
    );
};
