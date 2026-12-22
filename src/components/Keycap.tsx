import React from 'react';

export interface KeycapProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  pressed?: boolean;
}

export function Keycap({
  children,
  pressed = false,
  type = 'button',
  className = '',
  ...rest
}: KeycapProps) {
  return (
    <button
      type={type}
      data-pressed={pressed ? 'true' : 'false'}
      aria-pressed={pressed}
      className={`launch-keycap ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}
