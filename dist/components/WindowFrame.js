import { jsx as _jsx } from "react/jsx-runtime";
export function WindowFrame({ children, className = '', ...rest }) {
    return (_jsx("div", { className: `launch-frame ${className}`.trim(), ...rest, children: children }));
}
//# sourceMappingURL=WindowFrame.js.map