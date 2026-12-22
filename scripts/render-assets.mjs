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
const PORT = 9248;

const chrome = spawn(CHROME, [
  "--headless=new",
  "--no-sandbox",
  "--disable-gpu",
  "--hide-scrollbars",
  `--remote-debugging-port=${PORT}`,
  "--user-data-dir=/tmp/baystyle-chrome-full",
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
  await new Promise((r) => setTimeout(r, 300));
}

try {
  const { ws, send } = await connectCDP(await waitForTarget());
  await send("Page.enable");
  await send("Runtime.enable");

  // 1. Capture FULL 9-section landing page + crisp Hero crop
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1080, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: pathToFileURL(path.join(ROOT, "examples/landing-page/index.html")).href });
  await waitReady(send);
  const metrics = (await send("Runtime.evaluate", {
    expression: "({ h: document.documentElement.scrollHeight, overflowX: document.documentElement.scrollWidth > window.innerWidth })",
    returnByValue: true,
  })).result.value;

  const heroShot = await send("Page.captureScreenshot", {
    format: "png", clip: { x: 0, y: 0, width: 1440, height: 1080, scale: 1 },
  });
  fs.writeFileSync(path.join(ASSETS, "landing-page-hero.png"), Buffer.from(heroShot.data, "base64"));

  const fullShot = await send("Page.captureScreenshot", {
    format: "png", captureBeyondViewport: true, clip: { x: 0, y: 0, width: 1440, height: metrics.h, scale: 1 },
  });
  fs.writeFileSync(path.join(ASSETS, "landing-page-full.png"), Buffer.from(fullShot.data, "base64"));
  console.log(`Captured landing page: 1440x${metrics.h}, overflowX=${metrics.overflowX}`);

  // 2. Capture crisp 5.5s HyperFrames composition (20fps x 5.5s = 110 frames @ 1280x720) -> MP4 + 4 crisp stills
  await send("Page.addScriptToEvaluateOnNewDocument", { source: "window.__HYPERFRAMES__ = true;" });
  await send("Emulation.setDeviceMetricsOverride", { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: pathToFileURL(path.join(ROOT, "examples/hyperframes-intro/index.html")).href });
  await waitReady(send);

  const FPS = 20;
  const TOTAL = 110;
  for (let i = 0; i < TOTAL; i++) {
    const t = +(i / FPS).toFixed(4);
    await send("Runtime.evaluate", { expression: `window.__timelines["baystyle-intro"].seek(${t}); true`, returnByValue: true });
    const shot = await send("Page.captureScreenshot", {
      format: "jpeg", quality: 94, clip: { x: 0, y: 0, width: 1920, height: 1080, scale: 2 / 3 },
    });
    fs.writeFileSync(path.join(FRAMES, `frame_${String(i).padStart(4, "0")}.jpg`), Buffer.from(shot.data, "base64"));
  }
  ws.close();

  const stills = [
    ["frame_0006.jpg", "scene-1-draft.png"],    // 0.3s
    ["frame_0052.jpg", "scene-2-shortcut.png"], // 2.6s
    ["frame_0070.jpg", "scene-3-type.png"],     // 3.5s
    ["frame_0104.jpg", "scene-4-end.png"],      // 5.2s
  ];
  for (const [src, dst] of stills) {
    execFileSync("/opt/homebrew/bin/ffmpeg", ["-y", "-i", path.join(FRAMES, src), "-vf", "scale=960:540:flags=lanczos", path.join(ASSETS, dst)], { stdio: "ignore" });
  }

  execFileSync("/opt/homebrew/bin/ffmpeg", [
    "-y", "-framerate", String(FPS), "-i", path.join(FRAMES, "frame_%04d.jpg"),
    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-movflags", "+faststart",
    path.join(ASSETS, "hyperframes-intro-demo.mp4"),
  ], { stdio: "ignore" });

  // Per-frame 256-color palette (no cross-scene dithering slop) + gifsicle -O3 optimization
  const rawGif = "/tmp/baystyle-raw.gif";
  execFileSync("/opt/homebrew/bin/ffmpeg", [
    "-y", "-i", path.join(ASSETS, "hyperframes-intro-demo.mp4"),
    "-filter_complex", "fps=20,scale=960:540:flags=lanczos,split[s0][s1];[s0]palettegen=stats_mode=single:max_colors=256:reserve_transparent=0[p];[s1][p]paletteuse=new=1:dither=none:diff_mode=rectangle",
    "-loop", "0", rawGif,
  ], { stdio: "ignore" });
  execFileSync("/opt/homebrew/bin/gifsicle", ["-O3", "--lossy=30", rawGif, "-o", path.join(ASSETS, "hyperframes-intro-demo.gif")], { stdio: "ignore" });
  fs.rmSync(rawGif, { force: true });

  console.log("ALL CRISP ASSETS RENDERED");
} finally {
  chrome.kill("SIGTERM");
  fs.rmSync(FRAMES, { recursive: true, force: true });
}
