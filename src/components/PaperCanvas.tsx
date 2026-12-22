import React from 'react';

export interface PaperCanvasProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function PaperCanvas({ children, className = '', ...rest }: PaperCanvasProps) {
  return (
    <div className={`bay-launch-root launch-paper ${className}`.trim()} {...rest}>
      {children}
    </div>
  );
}
