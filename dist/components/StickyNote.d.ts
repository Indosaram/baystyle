import React from 'react';
import { type MarkerColor } from '../tokens.js';
export interface StickyNoteProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    color?: MarkerColor;
    tilt?: number;
}
export declare function StickyNote({ children, color, tilt, className, style, ...rest }: StickyNoteProps): React.JSX.Element;
//# sourceMappingURL=StickyNote.d.ts.map