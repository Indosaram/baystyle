import { jsx as _jsx } from "react/jsx-runtime";
export function HalftonePlate({ variant = 'sky', halftone = true, children, className = '', ...rest }) {
    return (_jsx("div", { className: `launch-plate launch-plate--${variant} ${halftone ? 'launch-plate--halftone' : ''} ${className}`.trim(), ...rest, children: children }));
}
//# sourceMappingURL=HalftonePlate.js.map