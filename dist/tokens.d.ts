export declare const launchColors: {
    readonly paper: "#edeef1";
    readonly ink: "#1c1e23";
    readonly muted: "#5c616d";
    readonly faint: "#8b909b";
    readonly line: "#dfe1e6";
    readonly frame: "#1d1f24";
    readonly yellow: "#ffd84d";
    readonly pink: "#ffb3c8";
    readonly green: "#b8e6a0";
    readonly blue: "#a8d5fb";
    readonly pen: "#1f5fe0";
};
export declare const launchPlates: {
    readonly sky: readonly ["#22182e", "#66314c", "#d45344", "#ff884b", "#ffce83", "#fff3c7"];
    readonly water: readonly ["#130f21", "#462239", "#9a4145", "#f56838", "#ffa660", "#fff0b1"];
    readonly print: readonly ["#2c1215", "#8f201c", "#f94a21", "#ff9051", "#fff2cc"];
    readonly mesh: readonly ["#1b1023", "#5c1817", "#f3431d", "#ff9361", "#ffeebd"];
    readonly dots: readonly ["#100f10", "#171314", "#251816", "#49241b"];
};
export declare const launchMotion: {
    readonly arrive: "cubic-bezier(0.2, 0.8, 0.2, 1)";
    readonly spring: {
        readonly damping: 14;
        readonly mass: 0.8;
    };
    readonly beatFps: 30;
};
export type MarkerColor = 'yellow' | 'pink' | 'green' | 'blue';
export type PlateVariant = keyof typeof launchPlates;
//# sourceMappingURL=tokens.d.ts.map