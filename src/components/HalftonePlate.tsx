import React from 'react';
import type { PlateVariant } from '../tokens.js';

export interface HalftonePlateProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: PlateVariant;
  halftone?: boolean;
  children?: React.ReactNode;
}

export function HalftonePlate({
  variant = 'sky',
  halftone = true,
  children,
  className = '',
  ...rest
}: HalftonePlateProps) {
  return (
    <div
      className={`launch-plate launch-plate--${variant} ${halftone ? 'launch-plate--halftone' : ''} ${className}`.trim()}
      {...rest}
    >
      {children}
    </div>
  );
}
