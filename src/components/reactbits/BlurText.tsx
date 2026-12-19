import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { cn } from '../../lib/utils';

interface BlurTextProps {
  text: string;
  delay?: number;
  className?: string;
  animateBy?: 'words' | 'letters';
  direction?: 'top' | 'bottom';
}

/**
 * React Bits BlurText adapted for Framer Motion.
 * Reveals words or letters smoothly with a subtle blur-to-crisp kinetic settle.
 */
export const BlurText: React.FC<BlurTextProps> = ({
  text,
  delay = 45,
  className = '',
  animateBy = 'words',
  direction = 'bottom',
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const elements = animateBy === 'words' ? text.split(' ') : text.split('');
  const yOffset = direction === 'top' ? -14 : 14;

  return (
    <span ref={ref} className={cn('inline-flex flex-wrap justify-center', className)}>
      {elements.map((segment, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, y: yOffset, filter: 'blur(6px)' }}
          animate={
            isInView
              ? { opacity: 1, y: 0, filter: 'blur(0px)' }
              : { opacity: 0, y: yOffset, filter: 'blur(6px)' }
          }
          transition={{
            duration: 0.48,
            delay: (index * delay) / 1000,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block will-change-transform"
        >
          {segment === ' ' ? '\u00A0' : segment}
          {animateBy === 'words' && index < elements.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </span>
  );
};
