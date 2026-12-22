import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function HandNote({ children, arrow = true, className = '', ...rest }) {
    return (_jsxs("div", { className: `launch-hand ${className}`.trim(), ...rest, children: [_jsx("span", { children: children }), arrow ? (_jsx("svg", { width: "36", height: "20", viewBox: "0 0 36 20", fill: "none", "aria-hidden": "true", style: { verticalAlign: 'middle', marginLeft: 6 }, children: _jsx("path", { d: "M2 14C12 4 24 4 33 12M27 5l6 7-8 2", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }) })) : null] }));
}
//# sourceMappingURL=HandNote.js.map