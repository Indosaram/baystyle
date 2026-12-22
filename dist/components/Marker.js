import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { launchColors } from '../tokens.js';
export function Marker({ children, color = 'yellow', progress = 1, className = '', style, ...rest }) {
    const clamped = Math.max(0, Math.min(1, progress));
    return (_jsxs("span", { className: `launch-marker ${className}`.trim(), style: style, ...rest, children: [_jsx("span", { className: "launch-marker__stroke", "aria-hidden": "true", style: {
                    '--marker-color': launchColors[color],
                    '--marker-progress': String(clamped),
                } }), children] }));
}
//# sourceMappingURL=Marker.js.map