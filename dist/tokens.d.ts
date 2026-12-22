export declare const bayColors: {
    readonly ink: "#100f10";
    readonly paper: "#fff9ef";
    readonly orange: "#f65225";
    readonly orangeContrast: "#d13d14";
    readonly orangeContrastHover: "#b8330f";
    readonly white: "#ffffff";
    readonly muted: "#aaa5a3";
    readonly typeDark: "#360f0c";
    readonly chassis: "#151419";
    readonly keyTop: "#37363b";
    readonly keyPressed: "#232227";
    readonly keyWell: "#080809";
    readonly dock: "#21191e";
    readonly rowActive: "#302d2d";
    readonly phoneDark: "#181719";
    readonly phoneLight: "#fffcf6";
    readonly globeLine: "rgba(255, 149, 103, 0.5)";
};
export declare const launchColors: {
    readonly paper: "#fff9ef";
    readonly ink: "#100f10";
    readonly orange: "#f65225";
    readonly muted: "#aaa5a3";
    readonly faint: "#8b909b";
    readonly line: "rgba(16, 15, 16, 0.14)";
    readonly frame: "#151419";
    readonly chassis: "#151419";
    readonly rowActive: "#302d2d";
    readonly yellow: "#ffd84d";
    readonly pink: "#ffb3c8";
    readonly green: "#b8e6a0";
    readonly blue: "#a8d5fb";
    readonly pen: "#1f5fe0";
};
export declare const bayPlates: {
    readonly sky: readonly ["#22182e", "#66314c", "#d45344", "#ff884b", "#ffce83", "#fff3c7"];
    readonly water: readonly ["#130f21", "#462239", "#9a4145", "#f56838", "#ffa660", "#fff0b1"];
    readonly print: readonly ["#2c1215", "#8f201c", "#f94a21", "#ff9051", "#fff2cc"];
    readonly mesh: readonly ["#1b1023", "#5c1817", "#f3431d", "#ff9361", "#ffeebd"];
    readonly dots: readonly ["#100f10", "#171314", "#251816", "#49241b"];
};
export declare const launchPlates: {
    readonly sky: readonly ["#22182e", "#66314c", "#d45344", "#ff884b", "#ffce83", "#fff3c7"];
    readonly water: readonly ["#130f21", "#462239", "#9a4145", "#f56838", "#ffa660", "#fff0b1"];
    readonly print: readonly ["#2c1215", "#8f201c", "#f94a21", "#ff9051", "#fff2cc"];
    readonly mesh: readonly ["#1b1023", "#5c1817", "#f3431d", "#ff9361", "#ffeebd"];
    readonly dots: readonly ["#100f10", "#171314", "#251816", "#49241b"];
};
export declare const bayMotion: {
    readonly snap: "cubic-bezier(0.2, 0.8, 0.2, 1)";
    readonly arrive: "cubic-bezier(0.2, 0.8, 0.2, 1)";
    readonly spring: {
        readonly damping: 14;
        readonly mass: 0.8;
    };
    readonly beatFps: 30;
    readonly filmDurationSeconds: 7;
};
export declare const launchMotion: {
    readonly snap: "cubic-bezier(0.2, 0.8, 0.2, 1)";
    readonly arrive: "cubic-bezier(0.2, 0.8, 0.2, 1)";
    readonly spring: {
        readonly damping: 14;
        readonly mass: 0.8;
    };
    readonly beatFps: 30;
    readonly filmDurationSeconds: 7;
};
export type MarkerColor = 'yellow' | 'pink' | 'green' | 'blue';
export type PlateVariant = keyof typeof bayPlates;
//# sourceMappingURL=tokens.d.ts.map