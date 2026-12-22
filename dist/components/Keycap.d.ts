import React from 'react';
export interface KeycapProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    pressed?: boolean;
}
export declare function Keycap({ children, pressed, type, className, ...rest }: KeycapProps): React.JSX.Element;
//# sourceMappingURL=Keycap.d.ts.map