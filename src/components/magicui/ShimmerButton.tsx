import React, { type CSSProperties } from 'react';
import { cn } from '../../lib/utils';

export interface ShimmerButtonProps {
  shimmerColor?: string;
  shimmerSize?: string;
  borderRadius?: string;
  shimmerDuration?: string;
  background?: string;
  className?: string;
  children?: React.ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  download?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

/**
 * Magic UI ShimmerButton adapted for Tailwind v3 and supporting both <button> and <a>.
 */
export const ShimmerButton: React.FC<ShimmerButtonProps> = ({
  shimmerColor = '#e5d3af',
  shimmerSize = '0.08em',
  shimmerDuration = '2.8s',
  borderRadius = '9999px',
  background = '#790d16',
  className,
  children,
  href,
  target,
  rel,
  download,
  onClick,
  type = 'button',
}) => {
  const style = {
    '--spread': '90deg',
    '--shimmer-color': shimmerColor,
    '--radius': borderRadius,
    '--speed': shimmerDuration,
    '--cut': shimmerSize,
    '--bg': background,
    borderRadius,
    background,
  } as CSSProperties;

  const content = (
    <>
      {/* Perimeter Shimmer Spark */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ borderRadius }}
      >
        <span
          className="animate-spin-around absolute -inset-[100%] block"
          style={{
            background: `conic-gradient(from calc(270deg - 45deg), transparent 0, ${shimmerColor} 90deg, transparent 90deg)`,
          }}
        />
      </span>

      {/* Inner Solid Background Mask */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute transition-colors duration-300 group-hover:brightness-90"
        style={{
          inset: shimmerSize,
          borderRadius,
          background,
        }}
      />

      {/* Subtle Glass Highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 shadow-[inset_0_-6px_10px_rgba(255,255,255,0.16)] group-hover:shadow-[inset_0_-6px_14px_rgba(255,255,255,0.28)] transition-all duration-300"
        style={{ borderRadius }}
      />

      {/* Button Content */}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </>
  );

  const sharedClasses = cn(
    'group relative z-0 inline-flex cursor-pointer items-center justify-center overflow-hidden border border-[#790d16]/30 whitespace-nowrap text-white transform-gpu transition-all duration-300 hover:scale-[1.03] active:scale-95',
    className
  );

  if (href) {
    return (
      <a href={href} target={target} rel={rel} download={download} onClick={onClick} style={style} className={sharedClasses}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} style={style} className={sharedClasses}>
      {content}
    </button>
  );
};
