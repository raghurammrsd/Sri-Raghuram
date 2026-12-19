import React, { type ComponentPropsWithoutRef } from 'react';
import { cn } from '../../lib/utils';

interface MarqueeProps extends ComponentPropsWithoutRef<'div'> {
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  children: React.ReactNode;
  repeat?: number;
  duration?: string;
}

/**
 * Magic UI Marquee adapted for Tailwind v3.
 * Smooth infinite horizontal ticker with pause-on-hover support.
 */
export const Marquee: React.FC<MarqueeProps> = ({
  className,
  reverse = false,
  pauseOnHover = true,
  children,
  repeat = 4,
  duration = '32s',
  ...props
}) => {
  const repeatCount = Math.max(1, Math.floor(repeat));

  return (
    <div
      {...props}
      className={cn(
        'group flex overflow-hidden p-1.5 [--gap:1rem] gap-[var(--gap)]',
        className
      )}
    >
      {Array.from({ length: repeatCount }, (_, i) => (
        <div
          key={i}
          aria-hidden={i > 0 || undefined}
          style={{
            animation: `marquee ${duration} linear infinite`,
            animationDirection: reverse ? 'reverse' : 'normal',
          }}
          className={cn(
            'flex shrink-0 justify-around gap-[var(--gap)] items-center',
            pauseOnHover && 'group-hover:[animation-play-state:paused]'
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
};
