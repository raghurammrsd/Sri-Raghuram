import React from 'react';
import { motion, type MotionStyle, type Transition } from 'framer-motion';
import { cn } from '../../lib/utils';

interface BorderBeamProps {
  size?: number;
  duration?: number;
  delay?: number;
  colorFrom?: string;
  colorTo?: string;
  transition?: Transition;
  className?: string;
  style?: React.CSSProperties;
  reverse?: boolean;
  initialOffset?: number;
  borderWidth?: number;
}

/**
 * Magic UI BorderBeam adapted for Tailwind v3 + Framer Motion.
 * Uses -inset-[2px] so the beam traces directly along border-2 containers.
 */
export const BorderBeam: React.FC<BorderBeamProps> = ({
  className,
  size = 160,
  delay = 0,
  duration = 6,
  colorFrom = '#790d16',
  colorTo = '#c4a47c',
  transition,
  style,
  reverse = false,
  initialOffset = 0,
  borderWidth = 2.5,
}) => {
  return (
    <div
      className="pointer-events-none absolute -inset-[2px] rounded-[inherit] z-20"
      style={{
        padding: `${borderWidth}px`,
        WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
        WebkitMaskComposite: 'xor',
        maskComposite: 'exclude',
      }}
    >
      <motion.div
        className={cn('absolute aspect-square', className)}
        style={
          {
            width: size,
            offsetPath: `rect(0 auto auto 0 round ${size}px)`,
            background: `linear-gradient(to left, ${colorFrom}, ${colorTo}, transparent)`,
            ...style,
          } as MotionStyle
        }
        initial={{ offsetDistance: `${initialOffset}%` }}
        animate={{
          offsetDistance: reverse
            ? [`${100 - initialOffset}%`, `${-initialOffset}%`]
            : [`${initialOffset}%`, `${100 + initialOffset}%`],
        }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration,
          delay: -delay,
          ...transition,
        }}
      />
    </div>
  );
};
