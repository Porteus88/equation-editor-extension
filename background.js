/* ============================================================
   Equation Editor — background.js (Service Worker)
   ============================================================ */

'use strict';

// Generate the extension toolbar icon dynamically using OffscreenCanvas
function makeIconData(size) {
  const canvas = new OffscreenCanvas(size, size);
  const ctx    = canvas.getContext('2d');

  // Background — purple gradient rounded rect
  const r = size * 0.18;
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#5046e4');
  grad.addColorStop(1, '#9580ff');
  ctx.fillStyle = grad;

  ctx.beginPath();
  ctx.moveTo(r, 0);
  ctx.lineTo(size - r, 0);
  ctx.quadraticCurveTo(size, 0, size, r);
  ctx.lineTo(size, size - r);
  ctx.quadraticCurveTo(size, size, size - r, size);
  ctx.lineTo(r, size);
  ctx.quadraticCurveTo(0, size, 0, size - r);
  ctx.lineTo(0, r);
  ctx.quadraticCurveTo(0, 0, r, 0);
  ctx.closePath();
  ctx.fill();

  // Sigma symbol ∑
  ctx.fillStyle = '#ffffff';
  ctx.font = `bold ${Math.round(size * 0.62)}px serif`;
  ctx.textAlign    = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('∑', size / 2, size * 0.52);

  return ctx.getImageData(0, 0, size, size);
}

chrome.runtime.onInstalled.addListener(() => {
  try {
    chrome.action.setIcon({
      imageData: {
        16:  makeIconData(16),
        32:  makeIconData(32),
        48:  makeIconData(48),
        128: makeIconData(128)
      }
    });
  } catch (e) {
    // Icon generation failed — browser will use fallback
    console.warn('Equation Editor: could not set dynamic icon:', e);
  }
});

// Re-apply icon on startup
self.addEventListener('activate', () => {
  try {
    chrome.action.setIcon({
      imageData: {
        16:  makeIconData(16),
        48:  makeIconData(48),
        128: makeIconData(128)
      }
    });
  } catch (e) { /* ignore */ }
});
