import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { cn } from '../../lib/utils';

interface DecryptedTextProps {
  text: string;
  speed?: number;
  maxIterations?: number;
  characters?: string;
  className?: string;
  encryptedClassName?: string;
  animateOn?: 'view' | 'hover';
}

/**
 * React Bits DecryptedText (lightweight, zero-layout-shift monospace scramble reveal).
 */
export const DecryptedText: React.FC<DecryptedTextProps> = ({
  text,
  speed = 38,
  maxIterations = 10,
  characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·/+#',
  className = '',
  encryptedClassName = 'text-[#790d16]/70',
  animateOn = 'view',
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [displayText, setDisplayText] = useState(text);
  const [isScrambling, setIsScrambling] = useState(false);

  const runScramble = () => {
    let iteration = 0;
    setIsScrambling(true);

    const interval = setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < (iteration / maxIterations) * text.length) {
              return text[index];
            }
            return characters[Math.floor(Math.random() * characters.length)];
          })
          .join('')
      );

      iteration += 1;
      if (iteration > maxIterations) {
        clearInterval(interval);
        setDisplayText(text);
        setIsScrambling(false);
      }
    }, speed);

    return () => clearInterval(interval);
  };

  useEffect(() => {
    if (animateOn === 'view' && isInView) {
      return runScramble();
    }
  }, [isInView, text]);

  return (
    <span
      ref={ref}
      onMouseEnter={animateOn === 'hover' ? runScramble : undefined}
      className={cn(isScrambling ? encryptedClassName : className, 'inline-block')}
    >
      {displayText}
    </span>
  );
};
