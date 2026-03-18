'use strict';

const mf = document.getElementById('mf');
let suppressSync = false;  // prevent echo loops when popup sets value
let mfReady      = false;  // true once MathLive has upgraded the element
let pendingMsgs  = [];     // messages queued before MathLive was ready

/* ── Dispatch a single command to the math-field ── */
function dispatch(msg) {
  switch (msg.type) {

    case 'setValue':
      suppressSync = true;
      mf.value = msg.data || '';
      suppressSync = false;
      parent.postMessage({ type: 'valueChanged', latex: mf.value }, '*');
      break;

    case 'insert': {
      mf.focus();
      // Replace empty {} argument slots with MathLive placeholder markers so they
      // render as visible gray boxes rather than invisible empty space.
      const insertLatex = (msg.data || '').replace(/\{\}/g, '{#?}');
      mf.insert(insertLatex, {
        selectionMode: 'placeholder',
        smartFence:    true,
      });
      suppressSync = true;
      parent.postMessage({ type: 'valueChanged', latex: mf.value }, '*');
      suppressSync = false;
      break;
    }

    case 'focus':
      mf.focus();
      break;

    case 'setTheme':
      document.body.className = msg.data === 'light' ? 'light' : '';
      break;
  }
}

/* ── Configure MathLive once the custom element is registered ── */
function configureMathField() {
  mf.mathVirtualKeyboardPolicy   = 'manual';
  mf.smartFence                  = true;
  mf.smartMode                   = false;
  mf.removeExtraneousParentheses = false;

  mfReady = true;
  pendingMsgs.forEach(dispatch);
  pendingMsgs = [];

  // Forward virtual keyboard open/close so popup can auto-resize the iframe
  try {
    window.mathVirtualKeyboard.addEventListener('virtual-keyboard-toggle', () => {
      parent.postMessage({
        type:    'keyboardToggle',
        visible: window.mathVirtualKeyboard.visible,
        height:  window.mathVirtualKeyboard.boundingRect?.height || 0,
      }, '*');
    });
  } catch (_) { /* mathVirtualKeyboard not available in this build */ }

  parent.postMessage({ type: 'ready' }, '*');
}

if (customElements.get('math-field')) {
  configureMathField();
} else {
  customElements.whenDefined('math-field').then(configureMathField);
}

/* ── Auto-resize: tell popup our content height each time it changes ── */
const resizeObserver = new ResizeObserver(() => {
  parent.postMessage({ type: 'resize', height: mf.offsetHeight }, '*');
});
resizeObserver.observe(mf);

/* ── Forward value changes to popup ── */
mf.addEventListener('input', () => {
  if (suppressSync) return;
  parent.postMessage({ type: 'valueChanged', latex: mf.value }, '*');
});

/* ── Handle commands from popup.js ── */
window.addEventListener('message', (e) => {
  const msg = e.data;
  if (!msg || typeof msg.type !== 'string') return;
  if (!mfReady && (msg.type === 'setValue' || msg.type === 'insert')) {
    pendingMsgs.push(msg);
    return;
  }
  dispatch(msg);
});
