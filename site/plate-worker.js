// Renders plate frames off the main thread. The build prepends tokens/plates.js,
// which defines BaystylePlates, so the worker never resolves a URL of its own.

onmessage = ({ data: { kind, width, height, t } }) => {
  const canvas = new OffscreenCanvas(width, height);
  BaystylePlates.drawPlate(canvas, kind, t);
  const bitmap = canvas.transferToImageBitmap();
  postMessage({ kind, bitmap }, [bitmap]);
};
