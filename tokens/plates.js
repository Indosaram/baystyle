/**
 * baystyle Procedural Plates Engine
 * Deterministic 2D Canvas shader plates inspired by Bay's center-cut launch film:
 * - dusk: 8-stop twilight sky gradient
 * - coast: procedural sunset sky, 4 mountain ridges, shimmering 7-wave ocean glint
 * - surf: halftone print-screened sunset coastline (print palette)
 * - raster: kinetic woven interference mesh (mesh palette)
 * - signature: radial halftone dot ripple matrix (dots palette)
 */
(function (root) {
  const { min, max, sin, cos, exp, abs, PI } = Math;
  const clamp = (v) => min(1, max(0, v));

  function randomStream(seed) {
    let s = seed >>> 0;
    return () => {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function makePalette(...stops) {
    return Uint32Array.from({ length: 256 }, (_, i) => {
      const u = (i * (stops.length - 1)) / 255;
      const j = min(stops.length - 2, Math.floor(u));
      const ch = (shift) =>
        Math.floor(((stops[j] >> shift) & 255) * (1 - u + j) + ((stops[j + 1] >> shift) & 255) * (u - j));
      return 0xff000000 | (ch(0) << 16) | (ch(8) << 8) | ch(16);
    });
  }

  const PALETTES = {
    sky: makePalette(0x22182e, 0x66314c, 0xd45344, 0xff884b, 0xffce83, 0xfff3c7),
    water: makePalette(0x130f21, 0x462239, 0x9a4145, 0xf56838, 0xffa660, 0xfff0b1),
    print: makePalette(0x2c1215, 0x8f201c, 0xf94a21, 0xff9051, 0xfff2cc),
    mesh: makePalette(0x1b1023, 0x5c1817, 0xf3431d, 0xff9361, 0xffeebd),
    dots: makePalette(0x100f10, 0x171314, 0x251816, 0x49241b),
  };

  const sample = (table, v) => table[(clamp(v) * 255) | 0];

  function noiseField(width, height, seed) {
    const rng = randomStream(seed);
    const field = new Float32Array(width * height);
    for (let level = 1; level <= 7; level++) {
      const h = 2 ** level;
      const w = h * 2;
      const grid = Float32Array.from({ length: w * h }, () => {
        const u1 = max(1e-6, 1 - rng());
        return Math.sqrt(-2 * Math.log(u1)) * cos(2 * PI * rng());
      });
      const weight = 0.61 ** level;
      for (let y = 0; y < height; y++) {
        const v = max(0, ((y + 0.5) * h) / height - 0.5);
        const row = Math.floor(v);
        const next = min(row + 1, h - 1);
        const fy = v - row;
        for (let x = 0; x < width; x++) {
          const u = max(0, ((x + 0.5) * w) / width - 0.5);
          const col = Math.floor(u);
          const right = min(col + 1, w - 1);
          const fx = u - col;
          const a = grid[row * w + col] * (1 - fx) + grid[row * w + right] * fx;
          const b = grid[next * w + col] * (1 - fx) + grid[next * w + right] * fx;
          field[y * width + x] += weight * (a * (1 - fy) + b * fy);
        }
      }
    }
    return field;
  }

  const WAVES = [
    [21, 39, 5],
    [-13, 61, 7],
    [51, 85, 8],
    [-63, 113, 10],
    [93, 146, 13],
    [-121, 178, 14],
    [133, 249, 16],
  ];
  const RIDGES = [
    [0.54, 1, 206, 91, 59],
    [0.57, -1, 149, 58, 57],
    [0.62, 1, 78, 38, 53],
    [0.64, -1, 39, 27, 46],
  ];
  const HORIZON = 0.582;
  const PERIOD = 16384;
  const COSINE = Float32Array.from({ length: PERIOD }, (_, i) => cos((i * 2 * PI) / PERIOD));
  const coastCache = new Map();

  function buildCoastline(w, h) {
    const base = new Uint32Array(w * h);
    const field = noiseField(w, h, 320);
    const edges = RIDGES.map(([ridge, side], i) => {
      const relief = noiseField(w, 1, 54 + i);
      return relief.map((v, col) => {
        const x = col / w - 0.5;
        return (
          ridge -
          (side * x - 0.07) * (0.52 + i * 0.086) +
          Math.sqrt(max(0, side * x + 0.03)) * (v * 0.078 + 0.034 * sin(x * 41 + i)) +
          0.045 * cos(x * 18 + i * 2.3)
        );
      });
    });
    const first = Math.ceil(h * HORIZON) * w;
    const phases = new Uint16Array((w * h - first) * WAVES.length);
    const screen = new Float32Array(w * h);
    for (let j = 0; j < h; j++) {
      const y = j / h;
      const z = y - HORIZON;
      for (let i = 0; i < w; i++) {
        const x = i / w - 0.5;
        const idx = j * w + i;
        screen[idx] = 0.103 * (cos(((x * 16) / 9 + y) * 425) + sin(((x * 16) / 9 - y) * 425));
        if (y < HORIZON) {
          base[idx] = sample(PALETTES.sky, (y + 0.056 * field[idx] + 0.12 * exp(-abs(x) * 6)) * 1.56);
          for (let k = 0; k < edges.length; k++) {
            if (y <= edges[k][i]) continue;
            const [, , r, g, b] = RIDGES[k];
            const shade = Math.round(field[idx] * 4);
            base[idx] = 0xff000000 | (clamp((b + shade) / 255) * 255 << 16) | (clamp((g + shade) / 255) * 255 << 8) | (clamp((r + shade) / 255) * 255);
          }
        } else {
          const u = x / (max(0.001, z) + 0.184);
          const v = 1 / (max(0.001, z) + 0.2);
          for (let k = 0; k < WAVES.length; k++) {
            const [a, b] = WAVES[k];
            const phase = a * u + v * b + sin(u * 8 + v * 8 + k) * 2 + field[idx] * k * 0.53;
            phases[(idx - first) * WAVES.length + k] = Math.round((phase * PERIOD) / (2 * PI)) & (PERIOD - 1);
          }
        }
      }
    }
    return { base, phases, first, screen };
  }

  function renderCoast(out, w, h, t, halftone) {
    const key = `${w}x${h}`;
    if (!coastCache.has(key)) coastCache.set(key, buildCoastline(w, h));
    const { base, phases, first, screen } = coastCache.get(key);
    out.set(base);
    const offsets = WAVES.map(([, , speed]) => Math.round((t * speed * PERIOD) / (2 * PI)));
    for (let idx = first, p = 0; idx < out.length; idx++) {
      const x = (idx % w) / w - 0.5;
      const z = max(0.001, Math.floor(idx / w) / h - HORIZON);
      let amp = 0;
      for (let k = 0; k < WAVES.length; k++) {
        amp += COSINE[(phases[p++] + offsets[k]) & (PERIOD - 1)] / (1 + k * 0.14);
      }
      const glint = exp(-abs(x + 0.019 * amp) / (z * 0.29 + 0.027));
      out[idx] = sample(
        PALETTES.water,
        0.44 - z * 1.03 + glint * 0.46 + amp * 0.09 + clamp((glint * 1.5 + amp * 0.42 - 1.08) * 2)
      );
    }
    if (halftone) {
      for (let i = 0; i < out.length; i++) {
        const c = out[i];
        const lum = (0.299 * (c & 255) + 0.587 * ((c >> 8) & 255) + 0.114 * ((c >> 16) & 255)) / 255;
        out[i] = sample(PALETTES.print, (lum + screen[i]) * 1.19 - 0.06);
      }
    }
  }

  function renderTexture(out, w, h, t, signature) {
    const xs = Float32Array.from({ length: w }, (_, i) => (i * 1920) / w - 960);
    const us = xs.map((x) => x + 4 * cos(x * 0.027 + t * 6));
    const vs = xs.map((x) => 7 * cos(x * 0.009 - t * 3));
    const sx = xs.map((x) => sin(x * 0.333));
    for (let j = 0; j < h; j++) {
      const y = (j * 1080) / h - 540;
      const du = 18 * sin(y * 0.011 + t * 8);
      const sy = sin(y * 0.333);
      for (let i = 0; i < w; i++) {
        if (signature) {
          const r = Math.sqrt((xs[i] * 0.8) ** 2 + y * y);
          out[j * w + i] = sample(PALETTES.dots, (sx[i] * sy + 0.48 * sin(r * 0.022 - t * 4)) * 0.38 + 0.23);
        } else {
          const u = us[i] + du;
          const v = y + vs[i];
          const field = 0.51 + 0.26 * sin((u + v * 0.04) * 0.009 - t * 8) + 0.24 * cos(v * 0.015 + t * 13);
          const grid = 0.55 + 0.19 * cos(u * 0.81) + 0.13 * sin(v * 1.42) + 0.08 * cos(v * 2.97);
          out[j * w + i] = sample(PALETTES.mesh, grid * field + (cos(0.041 * u + t * 19) > 0.93 ? 0.2 : 0));
        }
      }
    }
  }

  function drawDusk(ctx, w, h, t = 0) {
    const y = -h * t * 0.053;
    const grad = ctx.createLinearGradient(0, y, 0, y + h);
    ["#190f21", "#432041", "#a53244", "#f85529", "#ff8550", "#ffc28c", "#ffe6c9", "#fff8ee"].forEach((stop, i) =>
      grad.addColorStop(i / 7, stop)
    );
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  }

  function renderPlateBuffer(kind, w, h, t = 0.12) {
    const buffer = new ArrayBuffer(w * h * 4);
    const pixels = new Uint32Array(buffer);
    if (kind === "coast" || kind === "surf") {
      renderCoast(pixels, w, h, t, kind === "surf");
    } else {
      renderTexture(pixels, w, h, t, kind === "signature");
    }
    return buffer;
  }

  function drawPlate(canvas, kind, t = 0.12) {
    const w = canvas.width;
    const h = canvas.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (kind === "dusk") {
      drawDusk(ctx, w, h, t);
      return;
    }
    const buffer = renderPlateBuffer(kind, w, h, t);
    ctx.putImageData(new ImageData(new Uint8ClampedArray(buffer), w, h), 0, 0);
  }

  root.BaystylePlates = { drawPlate, drawDusk, renderPlateBuffer, randomStream, clamp };
})(typeof window !== "undefined" ? window : globalThis);
