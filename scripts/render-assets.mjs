import { spawn, execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const ASSETS = path.join(ROOT, "assets");
const FRAMES = path.join(ROOT, ".tmp-frames");
const QA = path.join(ROOT, ".omo/qa-evidence");
fs.mkdirSync(ASSETS, { recursive: true });
fs.mkdirSync(QA, { recursive: true });
fs.rmSync(FRAMES, { recursive: true, force: true });
fs.mkdirSync(FRAMES, { recursive: true });

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PORT = 9249;

const chrome = spawn(CHROME, [
  "--headless=new",
  "--no-sandbox",
  "--disable-gpu",
  "--hide-scrollbars",
  `--remote-debugging-port=${PORT}`,
  "--user-data-dir=/tmp/baystyle-chrome-ulw",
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
  await new Promise((r) => setTimeout(r, 350));
}

try {
  const { ws, send } = await connectCDP(await waitForTarget());
  await send("Page.enable");
  await send("Runtime.enable");

  // 1. Capture FULL Center-Cut Landing Page (Desktop 1440px + Mobile 390px)
  const landingUrl = pathToFileURL(path.join(ROOT, "examples/landing-page/index.html")).href;
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1080, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: landingUrl });
  await waitReady(send);

  const desk = (await send("Runtime.evaluate", {
    expression: "({ h: document.documentElement.scrollHeight, overflowX: document.documentElement.scrollWidth > window.innerWidth, canvases: document.querySelectorAll('canvas[data-plate]').length })",
    returnByValue: true,
  })).result.value;

  const heroShot = await send("Page.captureScreenshot", {
    format: "png", clip: { x: 0, y: 0, width: 1440, height: 1080, scale: 1 },
  });
  fs.writeFileSync(path.join(ASSETS, "landing-page-hero.png"), Buffer.from(heroShot.data, "base64"));

  const fullShot = await send("Page.captureScreenshot", {
    format: "png", captureBeyondViewport: true, clip: { x: 0, y: 0, width: 1440, height: desk.h, scale: 1 },
  });
  fs.writeFileSync(path.join(ASSETS, "landing-page-full.png"), Buffer.from(fullShot.data, "base64"));

  // Slice full page into 1440x1200 QA panels so independent reviewer inspects every section clearly
  const sliceCount = Math.ceil(desk.h / 1200);
  for (let s = 0; s < sliceCount; s++) {
    const y = s * 1200;
    const h = Math.min(1200, desk.h - y);
    execFileSync("/opt/homebrew/bin/ffmpeg", [
      "-y", "-i", path.join(ASSETS, "landing-page-full.png"),
      "-vf", `crop=1440:${h}:0:${y}`,
      path.join(QA, `page-slice-${s + 1}.png`),
    ], { stdio: "ignore" });
  }

  // Mobile 390px verification
  await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await send("Page.navigate", { url: landingUrl });
  await waitReady(send);
  const mob = (await send("Runtime.evaluate", {
    expression: "({ h: document.documentElement.scrollHeight, overflowX: document.documentElement.scrollWidth > window.innerWidth })",
    returnByValue: true,
  })).result.value;
  const mobShot = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: 390, height: 844, scale: 1 } });
  fs.writeFileSync(path.join(QA, "landing-mobile-hero.png"), Buffer.from(mobShot.data, "base64"));
  console.log(`LANDING_QA desktop=1440x${desk.h} overflowX=${desk.overflowX} plates=${desk.canvases} slices=${sliceCount} | mobile=390x${mob.h} overflowX=${mob.overflowX}`);

  // 2. Capture 6.0s HyperFrames Center-Cut Composition (20fps x 6.0s = 120 frames @ 1280x720)
  await send("Page.addScriptToEvaluateOnNewDocument", { source: "window.__HYPERFRAMES__ = true;" });
  await send("Emulation.setDeviceMetricsOverride", { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: pathToFileURL(path.join(ROOT, "examples/hyperframes-intro/index.html")).href });
  await waitReady(send);

  const FPS = 20;
  const TOTAL = 120;
  for (let i = 0; i < TOTAL; i++) {
    const t = +(i / FPS).toFixed(4);
    await send("Runtime.evaluate", { expression: `window.__renderBaystyleFrame(${t}); true`, returnByValue: true });
    const shot = await send("Page.captureScreenshot", {
      format: "jpeg", quality: 94, clip: { x: 0, y: 0, width: 1920, height: 1080, scale: 2 / 3 },
    });
    fs.writeFileSync(path.join(FRAMES, `frame_${String(i).padStart(4, "0")}.jpg`), Buffer.from(shot.data, "base64"));
  }
  ws.close();

  // Save crisp storyboard stills across the 11 shots
  const stills = [
    ["frame_0005.jpg", "scene-1-draft.png"],    // 0.25s draft
    ["frame_0040.jpg", "scene-2-surf.png"],     // 2.00s halftone surf coastline
    ["frame_0053.jpg", "scene-2-shortcut.png"], // 2.65s mechanical keys
    ["frame_0076.jpg", "scene-3-type.png"],     // 3.80s Arial Black marquee
    ["frame_0088.jpg", "scene-3-bits.png"],     // 4.40s brutalist bits tile wall
    ["frame_0116.jpg", "scene-4-end.png"],      // 5.80s end card
  ];
  for (const [src, dst] of stills) {
    execFileSync("/opt/homebrew/bin/ffmpeg", ["-y", "-i", path.join(FRAMES, src), "-vf", "scale=960:540:flags=lanczos", path.join(ASSETS, dst)], { stdio: "ignore" });
  }

  // Build 720p H.264 MP4
  execFileSync("/opt/homebrew/bin/ffmpeg", [
    "-y", "-framerate", String(FPS), "-i", path.join(FRAMES, "frame_%04d.jpg"),
    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-movflags", "+faststart",
    path.join(ASSETS, "hyperframes-intro-demo.mp4"),
  ], { stdio: "ignore" });

  // Build crisp 720x405 15fps lossless-optimized GIF (per-frame palette, diff_mode=none -> zero dirty-rect white-box corruption)
  const rawGif = "/tmp/baystyle-raw-ulw.gif";
  execFileSync("/opt/homebrew/bin/ffmpeg", [
    "-y", "-i", path.join(ASSETS, "hyperframes-intro-demo.mp4"),
    "-filter_complex", "fps=15,scale=720:405:flags=lanczos,split[s0][s1];[s0]palettegen=stats_mode=single:max_colors=256:reserve_transparent=0[p];[s1][p]paletteuse=new=1:dither=none:diff_mode=none",
    "-loop", "0", rawGif,
  ], { stdio: "ignore" });
  execFileSync("/opt/homebrew/bin/gifsicle", ["-O2", rawGif, "-o", path.join(ASSETS, "hyperframes-intro-demo.gif")], { stdio: "ignore" });
  fs.rmSync(rawGif, { force: true });

  // Build 4x3 frame-by-frame QA contact sheet from the ACTUAL final GIF (0.5s intervals = 12 keyframes)
  execFileSync("/opt/homebrew/bin/ffmpeg", [
    "-y", "-i", path.join(ASSETS, "hyperframes-intro-demo.gif"),
    "-vf", "fps=2,scale=480:270:flags=lanczos,tile=4x3:padding=6:margin=6:color=0x181818",
    path.join(QA, "gif-contact-sheet.png"),
  ], { stdio: "ignore" });

  console.log("ALL_ASSETS_AND_QA_READY");
} finally {
  chrome.kill("SIGTERM");
  fs.rmSync(FRAMES, { recursive: true, force: true });
}
