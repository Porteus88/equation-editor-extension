/* ============================================================
   Equation Editor — content.js
   Tracks the last focused editable element so the popup can
   paste a rendered equation into it even after focus moves
   to the extension popup.
   ============================================================ */

'use strict';

// ── Track last focused editable element ──────────────────────
// When the user clicks the extension popup, the page loses focus.
// We remember the last element that had focus so we can paste into it.
let lastFocused = null;

document.addEventListener('focusin', (e) => {
  if (isEditable(e.target)) {
    lastFocused = e.target;
  }
}, true);

// Also capture clicks in case focusin doesn't fire (some editors)
document.addEventListener('mousedown', (e) => {
  if (isEditable(e.target)) {
    lastFocused = e.target;
  }
}, true);

function isEditable(el) {
  if (!el) return false;
  return el.isContentEditable ||
    el.tagName === 'TEXTAREA' ||
    (el.tagName === 'INPUT' && /^(text|search|url|email|)$/i.test(el.type || ''));
}

// ── Message listener ──────────────────────────────────────────
chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {

  if (msg.type === 'pasteEquation') {
    // Primary action: paste rendered KaTeX HTML into the last focused element.
    // The rendered HTML looks like the real equation (no HTML editing required).
    try {
      const ok = pasteRenderedEquation(msg.html, msg.latex, msg.katexCssUrl);
      sendResponse({ success: ok });
    } catch (e) {
      sendResponse({ success: false, error: e.message });
    }
    return true;
  }

  if (msg.type === 'insert') {
    // Legacy: insert raw LaTeX text
    try {
      const ok = insertLatexText(msg.latex);
      sendResponse({ success: ok });
    } catch (e) {
      sendResponse({ success: false, error: e.message });
    }
    return true;
  }
});

// ── Paste rendered KaTeX HTML ─────────────────────────────────
function pasteRenderedEquation(html, latex, katexCssUrl) {
  const target = lastFocused || document.activeElement;

  // ── Contenteditable (rich-text editors, LMS, Word Online, Gmail…) ──
  if (target && target.isContentEditable) {
    // Inject KaTeX stylesheet into the page so the equation renders with fonts
    injectKatexCss(katexCssUrl);

    target.focus();

    // Wrap in a non-editable inline span so it acts as an "equation object"
    const wrapper = `<span class="eq-editor-eq" data-latex="${escAttr(latex)}" contenteditable="false" style="display:inline-block;vertical-align:middle;padding:0 2px;">${html}</span>`;

    // Use execCommand insertHTML (works in most browsers/editors)
    const inserted = document.execCommand('insertHTML', false, wrapper);
    if (inserted) return true;

    // Fallback: use Selection API
    const sel = window.getSelection();
    if (sel && sel.rangeCount) {
      const range = sel.getRangeAt(0);
      range.deleteContents();
      const frag = range.createContextualFragment(wrapper);
      const last = frag.lastChild;
      range.insertNode(frag);
      if (last) {
        range.setStartAfter(last);
        range.collapse(true);
        sel.removeAllRanges();
        sel.addRange(range);
      }
      // Fire input event so reactive editors (React, Vue) pick up the change
      target.dispatchEvent(new InputEvent('input', { bubbles: true }));
      return true;
    }
    return false;
  }

  // ── Plain textarea / text input ──
  if (target && (target.tagName === 'TEXTAREA' ||
      (target.tagName === 'INPUT' && /^(text|search|url|email|)$/i.test(target.type || '')))) {
    // Can't paste HTML into plain-text fields — insert the LaTeX source instead
    target.focus();
    insertIntoTextInput(target, latex);
    return true;
  }

  // ── Google Docs (uses a hidden textarea + canvas) ──
  const docsInput = document.querySelector('.docs-texteventtarget-iframe');
  if (docsInput && docsInput.contentDocument) {
    injectKatexCss(katexCssUrl);
    // Docs doesn't accept arbitrary HTML — fall back to LaTeX text
    const ta = docsInput.contentDocument.activeElement;
    if (ta) {
      ta.focus();
      document.execCommand('insertText', false, latex);
      return true;
    }
  }

  return false;
}

// ── Insert raw LaTeX text (legacy "Insert LaTeX" button) ──────
function insertLatexText(latex) {
  const target = lastFocused || document.activeElement;

  if (target && target.isContentEditable) {
    target.focus();
    const inserted = document.execCommand('insertText', false, latex);
    if (inserted) return true;
    const sel = window.getSelection();
    if (sel && sel.rangeCount) {
      const range = sel.getRangeAt(0);
      range.deleteContents();
      range.insertNode(document.createTextNode(latex));
      range.collapse(false);
      sel.removeAllRanges();
      sel.addRange(range);
      return true;
    }
  }

  if (target && (target.tagName === 'TEXTAREA' || target.tagName === 'INPUT')) {
    target.focus();
    insertIntoTextInput(target, latex);
    return true;
  }

  return false;
}

// ── Inject KaTeX CSS into the host page ──────────────────────
// Uses the extension's locally bundled CSS (web_accessible_resources).
// This makes pasted equations render with proper KaTeX fonts on any page.
const KATEX_LINK_ID = 'eq-editor-katex-styles';

function injectKatexCss(cssUrl) {
  if (!cssUrl) return;
  if (document.getElementById(KATEX_LINK_ID)) return; // already injected

  const link = document.createElement('link');
  link.id   = KATEX_LINK_ID;
  link.rel  = 'stylesheet';
  link.type = 'text/css';
  link.href = cssUrl;
  (document.head || document.documentElement).appendChild(link);
}

// ── Insert text into a plain <textarea> or <input> ────────────
function insertIntoTextInput(el, text) {
  const start = el.selectionStart || 0;
  const end   = el.selectionEnd   || 0;
  el.value = el.value.slice(0, start) + text + el.value.slice(end);
  const pos = start + text.length;
  el.setSelectionRange(pos, pos);
  el.dispatchEvent(new Event('input',  { bubbles: true }));
  el.dispatchEvent(new Event('change', { bubbles: true }));
}

// ── Helpers ───────────────────────────────────────────────────
function escAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
