import React from 'react';

export interface HandNoteProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  arrow?: boolean;
}

export function HandNote({ children, arrow = true, className = '', ...rest }: HandNoteProps) {
  return (
    <div className={`launch-hand ${className}`.trim()} {...rest}>
      <span>{children}</span>
      {arrow ? (
        <svg width="36" height="20" viewBox="0 0 36 20" fill="none" aria-hidden="true" style={{ verticalAlign: 'middle', marginLeft: 6 }}>
          <path d="M2 14C12 4 24 4 33 12M27 5l6 7-8 2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : null}
    </div>
  );
}
