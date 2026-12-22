import { jsx as _jsx } from "react/jsx-runtime";
export function PaperCanvas({ children, className = '', ...rest }) {
    return (_jsx("div", { className: `bay-launch-root launch-paper ${className}`.trim(), ...rest, children: children }));
}
//# sourceMappingURL=PaperCanvas.js.map