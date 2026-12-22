import React from 'react';
import { type MarkerColor } from '../tokens.js';
export interface MarkerProps extends React.HTMLAttributes<HTMLSpanElement> {
    children: React.ReactNode;
    color?: MarkerColor;
    progress?: number;
}
export declare function Marker({ children, color, progress, className, style, ...rest }: MarkerProps): React.JSX.Element;
//# sourceMappingURL=Marker.d.ts.map