import React from 'react';
export interface CaptionProps extends React.HTMLAttributes<HTMLHeadingElement> {
    children: React.ReactNode;
    as?: 'h1' | 'h2' | 'h3' | 'p';
}
export declare function Caption({ children, as: Tag, className, ...rest }: CaptionProps): React.JSX.Element;
//# sourceMappingURL=Caption.d.ts.map