export const GRAPH_CANVAS_WIDTH = 1720;
export const GRAPH_CANVAS_HEIGHT = 3420;
export const MIN_GRAPH_ZOOM = 0.15;
export const MAX_GRAPH_ZOOM = 1.6;
export const BUTTON_ZOOM_STEP = 0.15;

export function clampZoom(zoom) {
  return Math.min(MAX_GRAPH_ZOOM, Math.max(MIN_GRAPH_ZOOM, Number(zoom.toFixed(3))));
}

/**
 * Keep at least `margin` px of the scaled canvas reachable inside the viewport
 * so users can pan to every corner when zoomed in without losing the graph.
 */
export function clampPan(pan, zoom, containerWidth, containerHeight, canvasWidth = GRAPH_CANVAS_WIDTH, canvasHeight = GRAPH_CANVAS_HEIGHT) {
  const scaledW = canvasWidth * zoom;
  const scaledH = canvasHeight * zoom;
  const minVisible = 120;

  const minX = Math.min(0, containerWidth - scaledW - 40);
  const maxX = Math.max(40, containerWidth - minVisible);
  const clampedMinX = Math.min(minX, -(scaledW - minVisible));

  const minY = Math.min(0, containerHeight - scaledH - 40);
  const maxY = Math.max(40, containerHeight - minVisible);
  const clampedMinY = Math.min(minY, -(scaledH - minVisible));

  return {
    x: Math.min(maxX, Math.max(clampedMinX, pan.x)),
    y: Math.min(maxY, Math.max(clampedMinY, pan.y)),
  };
}

/**
 * Zoom around a specific focal point (e.g. pointer position or viewport center)
 * in container coordinates so the world point under the focal point stays fixed.
 */
export function zoomAroundPoint({
  currentZoom,
  nextZoom,
  pan,
  focalX,
  focalY,
  containerWidth,
  containerHeight,
}) {
  const clampedNext = clampZoom(nextZoom);
  if (clampedNext === currentZoom || currentZoom <= 0) {
    return { zoom: clampedNext, pan };
  }

  // World coordinate currently under (focalX, focalY)
  const worldX = (focalX - pan.x) / currentZoom;
  const worldY = (focalY - pan.y) / currentZoom;

  const nextPan = {
    x: focalX - worldX * clampedNext,
    y: focalY - worldY * clampedNext,
  };

  return {
    zoom: clampedNext,
    pan: clampPan(nextPan, clampedNext, containerWidth, containerHeight),
  };
}

/**
 * Reset view to a readable initial zoom centered horizontally on Stage 1.
 */
export function computeResetView(containerWidth, containerHeight) {
  const w = containerWidth || 1024;
  const h = containerHeight || 680;
  const zoom = w < 640 ? 0.5 : w < 1024 ? 0.65 : 0.78;
  // Stage 1 starts centered around x = 755 + 110 = 865
  const pan = clampPan(
    {
      x: Math.round(w / 2 - 865 * zoom),
      y: 16,
    },
    zoom,
    w,
    h
  );
  return { zoom, pan };
}

/**
 * Fit the entire graph canvas centered inside the container viewport.
 */
export function computeFitView(
  containerWidth,
  containerHeight,
  canvasWidth = GRAPH_CANVAS_WIDTH,
  canvasHeight = GRAPH_CANVAS_HEIGHT
) {
  const w = containerWidth || 1024;
  const h = containerHeight || 680;
  const padding = w < 640 ? 24 : 48;
  const availW = Math.max(120, w - padding);
  const availH = Math.max(120, h - padding);

  const rawZoom = Math.min(availW / canvasWidth, availH / canvasHeight);
  // Fit-to-screen may go down to MIN_GRAPH_ZOOM (e.g. 0.25) or slightly lower if mobile is tiny,
  // but we respect MIN_GRAPH_ZOOM so labels remain navigable.
  const zoom = clampZoom(rawZoom);
  const pan = {
    x: Math.round((w - canvasWidth * zoom) / 2),
    y: Math.round(Math.max(12, (h - canvasHeight * zoom) / 2)),
  };
  return { zoom, pan };
}
