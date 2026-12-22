import React from 'react';
import { launchColors, type MarkerColor } from '../tokens.js';

export interface MarkerProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  color?: MarkerColor;
  progress?: number;
}

export function Marker({
  children,
  color = 'yellow',
  progress = 1,
  className = '',
  style,
  ...rest
}: MarkerProps) {
  const clamped = Math.max(0, Math.min(1, progress));
  return (
    <span className={`launch-marker ${className}`.trim()} style={style} {...rest}>
      <span
        className="launch-marker__stroke"
        aria-hidden="true"
        style={
          {
            '--marker-color': launchColors[color],
            '--marker-progress': String(clamped),
          } as React.CSSProperties
        }
      />
      {children}
    </span>
  );
}
