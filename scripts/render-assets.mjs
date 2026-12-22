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
const PORT = 9244;

const chrome = spawn(CHROME, [
  "--headless=new",
  "--no-sandbox",
  "--disable-gpu",
  "--hide-scrollbars",
  `--remote-debugging-port=${PORT}`,
  "--user-data-dir=/tmp/baystyle-chrome-profile",
  "about:blank",
], { stdio: "ignore" });

async function waitForTarget() {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const list = await res.json();
      const page = list.find((t) => t.type === "page");
      if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {}
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error("Chrome CDP did not start in time");
}

function connectCDP(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let nextId = 1;
    const pending = new Map();
    ws.addEventListener("open", () => {
      const send = (method, params = {}) =>
        new Promise((res, rej) => {
          const id = nextId++;
          pending.set(id, { res, rej });
          ws.send(JSON.stringify({ id, method, params }));
        });
      resolve({ ws, send });
    });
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

async function waitPageReady(send) {
  for (let i = 0; i < 60; i++) {
    const r = await send("Runtime.evaluate", {
      expression: "document.readyState",
      returnByValue: true,
    });
    if (r.result?.value === "complete") break;
    await new Promise((r) => setTimeout(r, 100));
  }
  await send("Runtime.evaluate", {
    expression: "document.fonts.ready.then(() => true)",
    awaitPromise: true,
    returnByValue: true,
  });
  await new Promise((r) => setTimeout(r, 350));
}

async function captureFullPage(send, filePath, outPng, width = 1440) {
  await send("Emulation.setDeviceMetricsOverride", {
    width, height: 900, deviceScaleFactor: 1, mobile: false,
  });
  await send("Page.navigate", { url: pathToFileURL(filePath).href });
  await waitPageReady(send);
  const hRes = await send("Runtime.evaluate", {
    expression: "document.documentElement.scrollHeight",
    returnByValue: true,
  });
  const height = hRes.result.value;
  const shot = await send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
    clip: { x: 0, y: 0, width, height, scale: 1 },
  });
  fs.writeFileSync(outPng, Buffer.from(shot.data, "base64"));
  console.log(`Captured ${path.basename(outPng)} (${width}x${height})`);
}

try {
  const wsUrl = await waitForTarget();
  const { ws, send } = await connectCDP(wsUrl);
  await send("Page.enable");
  await send("Runtime.enable");

  // 1. Showcase & Landing Page screenshots
  await captureFullPage(
    send,
    path.join(ROOT, "examples/showcase/index.html"),
    path.join(ASSETS, "showcase-full.png"),
    1440
  );
  await captureFullPage(
    send,
    path.join(ROOT, "examples/landing-page/index.html"),
    path.join(ASSETS, "landing-page-preview.png"),
    1440
  );

  // 2. HyperFrames intro composition frame-by-frame capture (1920x1080 -> 15fps x 10s = 150 frames)
  await send("Page.addScriptToEvaluateOnNewDocument", {
    source: "window.__HYPERFRAMES__ = true;",
  });
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false,
  });
  await send("Page.navigate", {
    url: pathToFileURL(path.join(ROOT, "examples/hyperframes-intro/index.html")).href,
  });
  await waitPageReady(send);

  const FPS = 15;
  const DURATION = 10.0;
  const TOTAL = FPS * DURATION;

  const keyframes = {
    27: "scene-1-paper.png",   // 1.8s
    84: "scene-2-frame.png",   // 5.6s
    128: "scene-3-sunset.png", // 8.53s
  };

  for (let i = 0; i < TOTAL; i++) {
    const t = +(i / FPS).toFixed(4);
    await send("Runtime.evaluate", {
      expression: `window.__timelines["baystyle-intro"].seek(${t}); true`,
      returnByValue: true,
    });
    const shot = await send("Page.captureScreenshot", {
      format: "png",
      clip: { x: 0, y: 0, width: 1920, height: 1080, scale: 1 },
    });
    const buf = Buffer.from(shot.data, "base64");
    const frameFile = path.join(FRAMES, `frame_${String(i).padStart(4, "0")}.png`);
    fs.writeFileSync(frameFile, buf);
    if (keyframes[i]) {
      // Scale storyboard still to crisp 960x540
      execFileSync("/opt/homebrew/bin/ffmpeg", [
        "-y", "-i", frameFile, "-vf", "scale=960:540:flags=lanczos",
        path.join(ASSETS, keyframes[i]),
      ], { stdio: "ignore" });
      console.log(`Saved keyframe ${keyframes[i]} @ ${t}s`);
    }
  }

  ws.close();

  // 3. Encode crisp 800x450 animated GIF (2-pass palettegen/paletteuse)
  const palette = path.join(FRAMES, "palette.png");
  execFileSync("/opt/homebrew/bin/ffmpeg", [
    "-y", "-framerate", String(FPS), "-i", path.join(FRAMES, "frame_%04d.png"),
    "-vf", "scale=800:450:flags=lanczos,palettegen=stats_mode=diff",
    palette,
  ], { stdio: "ignore" });
  execFileSync("/opt/homebrew/bin/ffmpeg", [
    "-y", "-framerate", String(FPS), "-i", path.join(FRAMES, "frame_%04d.png"),
    "-i", palette,
    "-lavfi", "scale=800:450:flags=lanczos[x];[x][1:v]paletteuse=dither=bayer:bayer_scale=3",
    path.join(ASSETS, "hyperframes-intro-demo.gif"),
  ], { stdio: "ignore" });

  // 4. Encode crisp 1280x720 MP4 (H.264 yuv420p +faststart)
  execFileSync("/opt/homebrew/bin/ffmpeg", [
    "-y", "-framerate", String(FPS), "-i", path.join(FRAMES, "frame_%04d.png"),
    "-vf", "scale=1280:720:flags=lanczos",
    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", "-movflags", "+faststart",
    path.join(ASSETS, "hyperframes-intro-demo.mp4"),
  ], { stdio: "ignore" });

  console.log("Rendered GIF + MP4 successfully!");
} finally {
  chrome.kill("SIGTERM");
  fs.rmSync(FRAMES, { recursive: true, force: true });
}
