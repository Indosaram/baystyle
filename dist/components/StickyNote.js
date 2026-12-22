import { jsx as _jsx } from "react/jsx-runtime";
import { launchColors } from '../tokens.js';
export function StickyNote({ children, color = 'yellow', tilt = -3, className = '', style, ...rest }) {
    return (_jsx("div", { className: `launch-sticky ${className}`.trim(), style: {
            '--sticky-color': launchColors[color],
            '--sticky-tilt': `${tilt}deg`,
            ...style,
        }, ...rest, children: children }));
}
//# sourceMappingURL=StickyNote.js.map