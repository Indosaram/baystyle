import React from 'react';

export interface CaptionProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
  as?: 'h1' | 'h2' | 'h3' | 'p';
}

export function Caption({ children, as: Tag = 'h2', className = '', ...rest }: CaptionProps) {
  return (
    <Tag className={`launch-caption ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}
