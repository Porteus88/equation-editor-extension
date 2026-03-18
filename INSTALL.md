# Equation Editor — Installation Guide

## Installing in Chrome or Microsoft Edge

1. Open your browser and go to:
   - **Chrome**: `chrome://extensions`
   - **Edge**: `edge://extensions`

2. Turn on **Developer mode** (toggle in the top-right corner).

3. Click **Load unpacked**.

4. Select the `equation-editor-extension` folder (this folder).

5. The ∑ icon will appear in your browser toolbar.
   - If you don't see it, click the **puzzle piece** icon and pin "Equation Editor".

---

## How to Use

### Writing Equations
- Click the ∑ toolbar icon to open the editor.
- Use the **toolbar tabs** (Basic, ×10ⁿ, Greek, Operators, Trig, Calculus, Chem, Vectors) to insert symbols.
- Type **LaTeX directly** in the input box.
- The **Live Preview** updates instantly as you type.

### Scientific Notation
- Use the **×10ⁿ tab** for quick scientific notation buttons.
- The ×10ⁿ button inserts ` \times 10^{}` — type your exponent between the braces.

### Getting the KaTeX Code
- Click **"Show KaTeX Code"** to reveal the LaTeX/KaTeX source.
- Use **Copy Code** to copy it.

### Inserting into a Page
| Button | What it does |
|--------|-------------|
| **Copy LaTeX** | Copies the raw LaTeX code to clipboard |
| **Copy HTML** | Copies the KaTeX-rendered HTML (for web pages) |
| **Insert** | Tries to insert directly into the focused text field |
| **Save ★** | Saves the equation to your Favorites list |

### Office 365 (Word, PowerPoint)
- **Web (Office Online)**: Click **Insert** — if the cursor is in a text area it will attempt direct insertion.
  If that doesn't work, use **Copy LaTeX**, then in Word Online go to **Insert → Equation → Insert New Equation** and paste (Ctrl+V).
- **Desktop Office**: Use **Copy LaTeX**, open the Equation editor in Word (Insert → Equation), and paste.

### Google Docs
- Click **Insert** — it will try to paste into the focused area.
- If that fails, use **Copy LaTeX** and paste manually into a Google Docs Equation (Insert → Equation).

### Favorites
- Click **★ Favorites** in the header to see saved equations.
- Click any card to **load it** back into the editor for editing.
- Click **✕** on a card to delete it.

### Dark / Light Mode
- Click the **☀ / 🌙** button in the header to toggle.
- Your preference is saved automatically.

### Undo
- Click **↩ Undo** or press **Ctrl+Z** inside the LaTeX input box.

---

## Tips for Chemistry Teachers

| What you want | LaTeX to type |
|---------------|---------------|
| Equilibrium arrows | `\rightleftharpoons` |
| Scientific notation 6.02×10²³ | `6.02 \times 10^{23}` |
| Kₑq | `K_{eq}` |
| ΔH° | `\Delta H^{\circ}` |
| pH formula | `\text{pH} = -\log[\text{H}^+]` |
| Fraction ½ | `\frac{1}{2}` |
| Degrees Celsius | `25^{\circ}\text{C}` |

## Tips for Math Teachers

| What you want | LaTeX to type |
|---------------|---------------|
| Quadratic formula | `\frac{-b \pm \sqrt{b^2-4ac}}{2a}` |
| Definite integral | `\int_{a}^{b} f(x)\,dx` |
| Sigma notation | `\sum_{i=1}^{n} i = \frac{n(n+1)}{2}` |
| Limit | `\lim_{x \to \infty} \frac{1}{x} = 0` |
| Derivative | `\frac{d}{dx}\left(x^2\right) = 2x` |

---

## Troubleshooting

**Preview shows blank / "Invalid LaTeX"**
- Check that your LaTeX is well-formed. Common issues: unclosed `{`, missing `\`.

**Insert button doesn't work**
- Use **Copy LaTeX** instead and paste (Ctrl+V) into your document.

**Extension icon not showing**
- Click the puzzle piece in the toolbar, find "Equation Editor", and click the pin icon.

**KaTeX won't load (offline)**
- The equation preview requires an internet connection (loads KaTeX from CDN).
  A bundled offline version can be created by downloading KaTeX locally — see below.

---

## For Offline / Classroom Use (Optional)

To make the extension work without internet:

1. Download KaTeX from https://github.com/KaTeX/KaTeX/releases
2. Extract the `katex.min.js` and `katex.min.css` and the `fonts/` folder into `equation-editor-extension/libs/`
3. Edit `sandbox.html` — replace the CDN links with:
   ```html
   <link rel="stylesheet" href="libs/katex.min.css">
   <script src="libs/katex.min.js"></script>
   ```
4. Reload the extension in `chrome://extensions`.
