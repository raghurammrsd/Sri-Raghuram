import React, { useId } from 'react';
import { cn } from '../../lib/utils';

interface DotPatternProps extends React.SVGProps<SVGSVGElement> {
  width?: number;
  height?: number;
  cx?: number;
  cy?: number;
  cr?: number;
  className?: string;
}

/**
 * Magic UI DotPattern (zero-lag SVG <pattern> implementation).
 * Adds an architectural precision dot matrix behind sections.
 */
export const DotPattern: React.FC<DotPatternProps> = ({
  width = 22,
  height = 22,
  cx = 1,
  cy = 1,
  cr = 1.1,
  className,
  ...props
}) => {
  const id = useId();

  return (
    <svg
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 h-full w-full fill-[#966b44]/25',
        className
      )}
      {...props}
    >
      <defs>
        <pattern
          id={id}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          patternContentUnits="userSpaceOnUse"
        >
          <circle cx={cx} cy={cy} r={cr} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${id})`} />
    </svg>
  );
};
