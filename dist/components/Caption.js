import { jsx as _jsx } from "react/jsx-runtime";
export function Caption({ children, as: Tag = 'h2', className = '', ...rest }) {
    return (_jsx(Tag, { className: `launch-caption ${className}`.trim(), ...rest, children: children }));
}
//# sourceMappingURL=Caption.js.map