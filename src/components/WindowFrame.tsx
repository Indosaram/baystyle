import React from 'react';

export interface WindowFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function WindowFrame({ children, className = '', ...rest }: WindowFrameProps) {
  return (
    <div className={`launch-frame ${className}`.trim()} {...rest}>
      {children}
    </div>
  );
}
