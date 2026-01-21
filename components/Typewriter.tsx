
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface TypewriterProps {
    text: string;
    speed?: number;
    delay?: number;
    className?: string;
    onComplete?: () => void;
    showCursor?: boolean;
}

export const Typewriter: React.FC<TypewriterProps> = ({
    text,
    speed = 50,
    delay = 0,
    className = "",
    onComplete,
    showCursor = true
}) => {
    const [displayedText, setDisplayedText] = useState("");
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        let timeout: NodeJS.Timeout;
        let currentIndex = 0;

        const startTyping = () => {
            if (currentIndex <= text.length) {
                setDisplayedText(text.slice(0, currentIndex));
                currentIndex++;
                timeout = setTimeout(startTyping, speed);
            } else {
                setIsComplete(true);
                if (onComplete) onComplete();
            }
        };

        const initialDelay = setTimeout(startTyping, delay);

        return () => {
            clearTimeout(initialDelay);
            clearTimeout(timeout);
        };
    }, [text, speed, delay, onComplete]);

    return (
        <span className={`${className} relative inline-block text-left`}>
            <span className="whitespace-pre-wrap">{displayedText}</span>
            {showCursor && (
                <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="inline-block w-[0.1em] sm:w-[0.15em] h-[1em] sm:h-[1.1em] bg-current ml-1 align-middle"
                />
            )}
        </span>
    );
};
