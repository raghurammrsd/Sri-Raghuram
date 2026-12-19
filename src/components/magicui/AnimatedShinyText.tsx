import React, { type ComponentPropsWithoutRef, type CSSProperties } from 'react';
import { cn } from '../../lib/utils';

export interface AnimatedShinyTextProps extends ComponentPropsWithoutRef<'span'> {
  shimmerWidth?: number;
}

/**
 * Magic UI AnimatedShinyText adapted for Tailwind v3 & Ivory/Burgundy palette.
 */
export const AnimatedShinyText: React.FC<AnimatedShinyTextProps> = ({
  children,
  className,
  shimmerWidth = 110,
  ...props
}) => {
  return (
    <span
      style={
        {
          '--shiny-width': `${shimmerWidth}px`,
          backgroundSize: `${shimmerWidth}px 100%`,
          backgroundPosition: '0 0',
          backgroundRepeat: 'no-repeat',
          backgroundImage:
            'linear-gradient(to right, transparent, rgba(121, 13, 22, 0.85) 50%, transparent)',
        } as CSSProperties
      }
      className={cn(
        'animate-shiny-text bg-clip-text text-black/80 transition-all',
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
