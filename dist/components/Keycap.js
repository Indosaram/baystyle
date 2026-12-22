import { jsx as _jsx } from "react/jsx-runtime";
export function Keycap({ children, pressed = false, type = 'button', className = '', ...rest }) {
    return (_jsx("button", { type: type, "data-pressed": pressed ? 'true' : 'false', "aria-pressed": pressed, className: `launch-keycap ${className}`.trim(), ...rest, children: children }));
}
//# sourceMappingURL=Keycap.js.map