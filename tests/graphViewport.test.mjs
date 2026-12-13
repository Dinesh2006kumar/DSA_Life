import test from "node:test";
import assert from "node:assert/strict";
import {
  GRAPH_CANVAS_WIDTH,
  GRAPH_CANVAS_HEIGHT,
  MIN_GRAPH_ZOOM,
  MAX_GRAPH_ZOOM,
  BUTTON_ZOOM_STEP,
  clampZoom,
  clampPan,
  zoomAroundPoint,
  computeResetView,
  computeFitView,
} from "../lib/graphViewport.js";

test("clampZoom enforces MIN_GRAPH_ZOOM and MAX_GRAPH_ZOOM across repeated zoom operations", () => {
  let zoom = 0.78;
  for (let i = 0; i < 20; i++) {
    zoom = clampZoom(zoom + BUTTON_ZOOM_STEP);
  }
  assert.equal(zoom, MAX_GRAPH_ZOOM);

  for (let i = 0; i < 20; i++) {
    zoom = clampZoom(zoom - BUTTON_ZOOM_STEP);
  }
  assert.equal(zoom, MIN_GRAPH_ZOOM);
});

test("Alternating zoom-in and zoom-out around viewport center preserves focal point and returns cleanly", () => {
  const containerWidth = 1200;
  const containerHeight = 740;
  const initial = computeResetView(containerWidth, containerHeight);
  const focalX = containerWidth / 2;
  const focalY = containerHeight / 2;

  const worldBeforeX = (focalX - initial.pan.x) / initial.zoom;
  const worldBeforeY = (focalY - initial.pan.y) / initial.zoom;

  const zoomedIn = zoomAroundPoint({
    currentZoom: initial.zoom,
    nextZoom: initial.zoom + BUTTON_ZOOM_STEP,
    pan: initial.pan,
    focalX,
    focalY,
    containerWidth,
    containerHeight,
  });

  const worldAfterInX = (focalX - zoomedIn.pan.x) / zoomedIn.zoom;
  const worldAfterInY = (focalY - zoomedIn.pan.y) / zoomedIn.zoom;

  assert.ok(Math.abs(worldAfterInX - worldBeforeX) < 1e-6);
  assert.ok(Math.abs(worldAfterInY - worldBeforeY) < 1e-6);

  const zoomedBack = zoomAroundPoint({
    currentZoom: zoomedIn.zoom,
    nextZoom: zoomedIn.zoom - BUTTON_ZOOM_STEP,
    pan: zoomedIn.pan,
    focalX,
    focalY,
    containerWidth,
    containerHeight,
  });

  assert.equal(zoomedBack.zoom, initial.zoom);
  assert.ok(Math.abs(zoomedBack.pan.x - initial.pan.x) < 1e-6);
  assert.ok(Math.abs(zoomedBack.pan.y - initial.pan.y) < 1e-6);
});

test("Mouse wheel zoom preserves world coordinate directly under arbitrary pointer position", () => {
  const containerWidth = 1000;
  const containerHeight = 680;
  const pan = { x: -120, y: -300 };
  const zoom = 0.8;
  const pointerX = 720;
  const pointerY = 410;

  const worldXBefore = (pointerX - pan.x) / zoom;
  const worldYBefore = (pointerY - pan.y) / zoom;

  const next = zoomAroundPoint({
    currentZoom: zoom,
    nextZoom: zoom * 1.15,
    pan,
    focalX: pointerX,
    focalY: pointerY,
    containerWidth,
    containerHeight,
  });

  const worldXAfter = (pointerX - next.pan.x) / next.zoom;
  const worldYAfter = (pointerY - next.pan.y) / next.zoom;

  assert.ok(Math.abs(worldXAfter - worldXBefore) < 1e-3);
  assert.ok(Math.abs(worldYAfter - worldYBefore) < 1e-3);
});

test("computeFitView fits the entire graph inside desktop, tablet, and mobile viewports", () => {
  for (const [w, h] of [
    [1280, 740],
    [768, 680],
    [375, 560],
  ]) {
    const fit = computeFitView(w, h);
    assert.ok(fit.zoom >= MIN_GRAPH_ZOOM && fit.zoom <= MAX_GRAPH_ZOOM);
    assert.ok(GRAPH_CANVAS_WIDTH * fit.zoom <= w);
    assert.ok(GRAPH_CANVAS_HEIGHT * fit.zoom <= h);
    assert.ok(fit.pan.x >= 0);
    assert.ok(fit.pan.y >= 0);
  }
});

test("computeResetView adapts initial zoom across breakpoints and clampPan handles resize", () => {
  const desktop = computeResetView(1280, 740);
  const tablet = computeResetView(768, 680);
  const mobile = computeResetView(375, 560);

  assert.equal(desktop.zoom, 0.78);
  assert.equal(tablet.zoom, 0.65);
  assert.equal(mobile.zoom, 0.5);

  // Extreme off-screen pan gets clamped back into reachable bounds after resize
  const clamped = clampPan({ x: 5000, y: -10000 }, 1.2, 375, 560);
  assert.ok(clamped.x < 375);
  assert.ok(clamped.y > -(GRAPH_CANVAS_HEIGHT * 1.2));
});
