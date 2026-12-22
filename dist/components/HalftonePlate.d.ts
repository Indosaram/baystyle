import React from 'react';
import type { PlateVariant } from '../tokens.js';
export interface HalftonePlateProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: PlateVariant;
    halftone?: boolean;
    children?: React.ReactNode;
}
export declare function HalftonePlate({ variant, halftone, children, className, ...rest }: HalftonePlateProps): React.JSX.Element;
//# sourceMappingURL=HalftonePlate.d.ts.map