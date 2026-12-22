import React from 'react';
import { launchColors, type MarkerColor } from '../tokens.js';

export interface StickyNoteProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  color?: MarkerColor;
  tilt?: number;
}

export function StickyNote({
  children,
  color = 'yellow',
  tilt = -3,
  className = '',
  style,
  ...rest
}: StickyNoteProps) {
  return (
    <div
      className={`launch-sticky ${className}`.trim()}
      style={
        {
          '--sticky-color': launchColors[color],
          '--sticky-tilt': `${tilt}deg`,
          ...style,
        } as React.CSSProperties
      }
      {...rest}
    >
      {children}
    </div>
  );
}
