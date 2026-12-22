import { spawn, execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const ASSETS = path.join(ROOT, "assets");
const FRAMES = path.join(ROOT, ".tmp-frames");
fs.mkdirSync(ASSETS, { recursive: true });
fs.rmSync(FRAMES, { recursive: true, force: true });
fs.mkdirSync(FRAMES, { recursive: true });

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PORT = 9247;

const chrome = spawn(CHROME, [
  "--headless=new",
  "--no-sandbox",
  "--disable-gpu",
  "--hide-scrollbars",
  `--remote-debugging-port=${PORT}`,
  "--user-data-dir=/tmp/baystyle-chrome-cc",
  "about:blank",
], { stdio: "ignore" });

async function waitForTarget() {
  for (let i = 0; i < 60; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const page = list.find((t) => t.type === "page");
      if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {}
    await new Promise((r) => setTimeout(r, 120));
  }
  throw new Error("CDP timeout");
}

function connectCDP(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let nextId = 1;
    const pending = new Map();
    ws.addEventListener("open", () => resolve({
      ws,
      send: (method, params = {}) => new Promise((res, rej) => {
        const id = nextId++;
        pending.set(id, { res, rej });
        ws.send(JSON.stringify({ id, method, params }));
      }),
    }));
    ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) rej(new Error(msg.error.message));
        else res(msg.result);
      }
    });
    ws.addEventListener("error", reject);
  });
}

async function waitReady(send) {
  for (let i = 0; i < 60; i++) {
    const r = await send("Runtime.evaluate", { expression: "document.readyState", returnByValue: true });
    if (r.result?.value === "complete") break;
    await new Promise((r) => setTimeout(r, 100));
  }
  await send("Runtime.evaluate", { expression: "document.fonts.ready.then(() => true)", awaitPromise: true, returnByValue: true });
  await new Promise((r) => setTimeout(r, 250));
}

try {
  const { ws, send } = await connectCDP(await waitForTarget());
  await send("Page.enable");
  await send("Runtime.enable");

  // 1. Capture new center-cut landing page
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: pathToFileURL(path.join(ROOT, "examples/landing-page/index.html")).href });
  await waitReady(send);
  const h = (await send("Runtime.evaluate", { expression: "document.documentElement.scrollHeight", returnByValue: true })).result.value;
  const lpShot = await send("Page.captureScreenshot", {
    format: "png", captureBeyondViewport: true, clip: { x: 0, y: 0, width: 1440, height: h, scale: 1 },
  });
  fs.writeFileSync(path.join(ASSETS, "landing-page-preview.png"), Buffer.from(lpShot.data, "base64"));
  console.log("Captured landing-page-preview.png");

  // 2. Capture 7-second center-cut HyperFrames composition (12fps x 7s = 84 frames @ 960x540)
  await send("Page.addScriptToEvaluateOnNewDocument", { source: "window.__HYPERFRAMES__ = true;" });
  await send("Emulation.setDeviceMetricsOverride", { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: pathToFileURL(path.join(ROOT, "examples/hyperframes-intro/index.html")).href });
  await waitReady(send);

  const FPS = 12;
  const TOTAL = 84; // 7.0s
  for (let i = 0; i < TOTAL; i++) {
    const t = +(i / FPS).toFixed(4);
    await send("Runtime.evaluate", { expression: `window.__timelines["baystyle-intro"].seek(${t}); true`, returnByValue: true });
    const shot = await send("Page.captureScreenshot", {
      format: "jpeg", quality: 92, clip: { x: 0, y: 0, width: 1920, height: 1080, scale: 0.5 },
    });
    fs.writeFileSync(path.join(FRAMES, `frame_${String(i).padStart(4, "0")}.jpg`), Buffer.from(shot.data, "base64"));
  }
  ws.close();

  // Save 4 iconic center-cut storyboard stills
  const stills = [
    ["frame_0004.jpg", "scene-1-draft.png"],    // 0.33s draft grid
    ["frame_0031.jpg", "scene-2-shortcut.png"], // 2.58s dark mechanical ⌘T
    ["frame_0053.jpg", "scene-3-type.png"],     // 4.41s Arial Black orange marquee
    ["frame_0081.jpg", "scene-4-end.png"],      // 6.75s end card
  ];
  for (const [src, dst] of stills) {
    execFileSync("/opt/homebrew/bin/ffmpeg", ["-y", "-i", path.join(FRAMES, src), path.join(ASSETS, dst)], { stdio: "ignore" });
  }

  // Encode GIF + MP4
  const palette = path.join(FRAMES, "palette.png");
  execFileSync("/opt/homebrew/bin/ffmpeg", [
    "-y", "-framerate", String(FPS), "-i", path.join(FRAMES, "frame_%04d.jpg"),
    "-vf", "scale=800:450:flags=lanczos,palettegen=stats_mode=diff", palette,
  ], { stdio: "ignore" });
  execFileSync("/opt/homebrew/bin/ffmpeg", [
    "-y", "-framerate", String(FPS), "-i", path.join(FRAMES, "frame_%04d.jpg"),
    "-i", palette,
    "-lavfi", "scale=800:450:flags=lanczos[x];[x][1:v]paletteuse=dither=bayer:bayer_scale=3",
    path.join(ASSETS, "hyperframes-intro-demo.gif"),
  ], { stdio: "ignore" });
  execFileSync("/opt/homebrew/bin/ffmpeg", [
    "-y", "-framerate", String(FPS), "-i", path.join(FRAMES, "frame_%04d.jpg"),
    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", "-movflags", "+faststart",
    path.join(ASSETS, "hyperframes-intro-demo.mp4"),
  ], { stdio: "ignore" });

  console.log("ALL CENTER-CUT ASSETS RENDERED");
} finally {
  chrome.kill("SIGTERM");
  fs.rmSync(FRAMES, { recursive: true, force: true });
}
