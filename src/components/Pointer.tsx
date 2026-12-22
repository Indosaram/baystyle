import React from 'react';

export interface PointerProps {
  pressed?: boolean;
  size?: number;
  className?: string;
}

export function Pointer({ pressed = false, size = 30, className = '' }: PointerProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      style={{
        transform: `scale(${pressed ? 0.88 : 1})`,
        filter: 'drop-shadow(0 2px 3px rgba(0,0,0,0.3))',
        transition: 'transform 140ms cubic-bezier(0.2, 0.8, 0.2, 1)',
      }}
    >
      <path
        d="M5 2.5v17.2l4.6-4.4 3 6.8 3-1.3-3-6.6h6.3z"
        fill="#000"
        stroke="#fff"
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
    </svg>
  );
}
