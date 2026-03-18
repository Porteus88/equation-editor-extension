/* ============================================================
   Equation Editor — popup.js
   ============================================================ */

'use strict';

// ── Toolbar Definitions ─────────────────────────────────────
const TOOLBAR_GROUPS = [
  {
    id: 'basic',
    label: 'Basic',
    symbols: [
      { display: 'a/b',    tooltip: 'Fraction',             latex: '\\frac{}{}' },
      { display: '√x',     tooltip: 'Square Root',          latex: '\\sqrt{}' },
      { display: 'ⁿ√x',    tooltip: 'nth Root',             latex: '\\sqrt[n]{}' },
      { display: 'xⁿ',     tooltip: 'Power / Exponent',     latex: '^{}' },
      { display: 'xₙ',     tooltip: 'Subscript',            latex: '_{}' },
      { display: 'x²',     tooltip: 'Squared',              latex: '^{2}' },
      { display: 'x³',     tooltip: 'Cubed',                latex: '^{3}' },
      { display: '()',      tooltip: 'Parentheses',          latex: '\\left(\\right)' },
      { display: '[]',      tooltip: 'Brackets',             latex: '\\left[\\right]' },
      { display: '|x|',    tooltip: 'Absolute Value',       latex: '\\left|\\right|' },
      { display: '{ }',    tooltip: 'Curly Braces',         latex: '\\left\\{\\right\\}' },
      { display: '…',      tooltip: 'Ellipsis (dots)',       latex: '\\ldots' },
      { display: 'n!',     tooltip: 'Factorial',            latex: 'n!' },
      { display: '|',      tooltip: 'Vertical Bar',         latex: '|' },
      { display: '≡',      tooltip: 'Identical To',         latex: '\\equiv' },
      { display: 'a:b',    tooltip: 'Ratio',                latex: ':' },
    ]
  },
  {
    id: 'sci',
    label: '×10ⁿ',
    symbols: [
      { display: '×10ⁿ',   tooltip: 'Scientific Notation (a × 10^n)', latex: ' \\times 10^{}', cls: 'sci-notation' },
      { display: '×10⁻ⁿ',  tooltip: 'Scientific Notation negative exponent', latex: ' \\times 10^{-}', cls: 'sci-notation' },
      { display: '×10³',   tooltip: '× 10³ (kilo)',         latex: ' \\times 10^{3}', cls: 'sci-notation' },
      { display: '×10⁶',   tooltip: '× 10⁶ (mega)',         latex: ' \\times 10^{6}', cls: 'sci-notation' },
      { display: '×10⁹',   tooltip: '× 10⁹ (giga)',         latex: ' \\times 10^{9}', cls: 'sci-notation' },
      { display: '×10⁻³',  tooltip: '× 10⁻³ (milli)',       latex: ' \\times 10^{-3}', cls: 'sci-notation' },
      { display: '×10⁻⁶',  tooltip: '× 10⁻⁶ (micro)',       latex: ' \\times 10^{-6}', cls: 'sci-notation' },
      { display: '×10⁻⁹',  tooltip: '× 10⁻⁹ (nano)',        latex: ' \\times 10^{-9}', cls: 'sci-notation' },
      { display: '×10²³',  tooltip: "Avogadro's Number",    latex: '6.022 \\times 10^{23}', cls: 'sci-notation' },
      { display: 'eⁿ',     tooltip: 'Euler exponential',    latex: 'e^{}' },
      { display: 'sig fig', tooltip: 'Significant Figures format', latex: '\\underset{\\text{s.f.}}{}' },
    ]
  },
  {
    id: 'greek',
    label: 'Greek',
    symbols: [
      { display: 'α', tooltip: 'alpha',   latex: '\\alpha' },
      { display: 'β', tooltip: 'beta',    latex: '\\beta' },
      { display: 'γ', tooltip: 'gamma',   latex: '\\gamma' },
      { display: 'δ', tooltip: 'delta',   latex: '\\delta' },
      { display: 'ε', tooltip: 'epsilon', latex: '\\epsilon' },
      { display: 'ζ', tooltip: 'zeta',    latex: '\\zeta' },
      { display: 'η', tooltip: 'eta',     latex: '\\eta' },
      { display: 'θ', tooltip: 'theta',   latex: '\\theta' },
      { display: 'ι', tooltip: 'iota',    latex: '\\iota' },
      { display: 'κ', tooltip: 'kappa',   latex: '\\kappa' },
      { display: 'λ', tooltip: 'lambda',  latex: '\\lambda' },
      { display: 'μ', tooltip: 'mu',      latex: '\\mu' },
      { display: 'ν', tooltip: 'nu',      latex: '\\nu' },
      { display: 'ξ', tooltip: 'xi',      latex: '\\xi' },
      { display: 'π', tooltip: 'pi',      latex: '\\pi' },
      { display: 'ρ', tooltip: 'rho',     latex: '\\rho' },
      { display: 'σ', tooltip: 'sigma',   latex: '\\sigma' },
      { display: 'τ', tooltip: 'tau',     latex: '\\tau' },
      { display: 'υ', tooltip: 'upsilon', latex: '\\upsilon' },
      { display: 'φ', tooltip: 'phi',     latex: '\\phi' },
      { display: 'χ', tooltip: 'chi',     latex: '\\chi' },
      { display: 'ψ', tooltip: 'psi',     latex: '\\psi' },
      { display: 'ω', tooltip: 'omega',   latex: '\\omega' },
      { display: 'Γ', tooltip: 'Gamma',   latex: '\\Gamma' },
      { display: 'Δ', tooltip: 'Delta',   latex: '\\Delta' },
      { display: 'Θ', tooltip: 'Theta',   latex: '\\Theta' },
      { display: 'Λ', tooltip: 'Lambda',  latex: '\\Lambda' },
      { display: 'Ξ', tooltip: 'Xi',      latex: '\\Xi' },
      { display: 'Π', tooltip: 'Pi',      latex: '\\Pi' },
      { display: 'Σ', tooltip: 'Sigma',   latex: '\\Sigma' },
      { display: 'Υ', tooltip: 'Upsilon', latex: '\\Upsilon' },
      { display: 'Φ', tooltip: 'Phi',     latex: '\\Phi' },
      { display: 'Ψ', tooltip: 'Psi',     latex: '\\Psi' },
      { display: 'Ω', tooltip: 'Omega',   latex: '\\Omega' },
    ]
  },
  {
    id: 'operators',
    label: 'Operators',
    symbols: [
      { display: '±',  tooltip: 'plus-minus',        latex: '\\pm' },
      { display: '∓',  tooltip: 'minus-plus',        latex: '\\mp' },
      { display: '×',  tooltip: 'multiply (times)',  latex: '\\times' },
      { display: '÷',  tooltip: 'divide',            latex: '\\div' },
      { display: '·',  tooltip: 'dot product',       latex: '\\cdot' },
      { display: '≤',  tooltip: 'less or equal',     latex: '\\leq' },
      { display: '≥',  tooltip: 'greater or equal',  latex: '\\geq' },
      { display: '≠',  tooltip: 'not equal',         latex: '\\neq' },
      { display: '≈',  tooltip: 'approximately',     latex: '\\approx' },
      { display: '~',  tooltip: 'similar to',        latex: '\\sim' },
      { display: '∝',  tooltip: 'proportional to',  latex: '\\propto' },
      { display: '∞',  tooltip: 'infinity',          latex: '\\infty' },
      { display: '√',  tooltip: 'radical',           latex: '\\surd' },
      { display: '∈',  tooltip: 'element of',        latex: '\\in' },
      { display: '∉',  tooltip: 'not element of',    latex: '\\notin' },
      { display: '∪',  tooltip: 'union',             latex: '\\cup' },
      { display: '∩',  tooltip: 'intersection',      latex: '\\cap' },
      { display: '⊂',  tooltip: 'subset',            latex: '\\subset' },
      { display: '⊃',  tooltip: 'superset',          latex: '\\supset' },
      { display: '∅',  tooltip: 'empty set',         latex: '\\emptyset' },
      { display: '∀',  tooltip: 'for all',           latex: '\\forall' },
      { display: '∃',  tooltip: 'there exists',      latex: '\\exists' },
      { display: '¬',  tooltip: 'logical not',       latex: '\\neg' },
      { display: '∧',  tooltip: 'logical and',       latex: '\\wedge' },
      { display: '∨',  tooltip: 'logical or',        latex: '\\vee' },
    ]
  },
  {
    id: 'trig',
    label: 'Trig / Functions',
    symbols: [
      { display: 'sin',    tooltip: 'sine',            latex: '\\sin' },
      { display: 'cos',    tooltip: 'cosine',          latex: '\\cos' },
      { display: 'tan',    tooltip: 'tangent',         latex: '\\tan' },
      { display: 'csc',    tooltip: 'cosecant',        latex: '\\csc' },
      { display: 'sec',    tooltip: 'secant',          latex: '\\sec' },
      { display: 'cot',    tooltip: 'cotangent',       latex: '\\cot' },
      { display: 'sin⁻¹',  tooltip: 'arcsin',          latex: '\\arcsin' },
      { display: 'cos⁻¹',  tooltip: 'arccos',          latex: '\\arccos' },
      { display: 'tan⁻¹',  tooltip: 'arctan',          latex: '\\arctan' },
      { display: 'sinh',   tooltip: 'hyperbolic sine', latex: '\\sinh' },
      { display: 'cosh',   tooltip: 'hyperbolic cos',  latex: '\\cosh' },
      { display: 'tanh',   tooltip: 'hyperbolic tan',  latex: '\\tanh' },
      { display: 'log',    tooltip: 'common log',      latex: '\\log' },
      { display: 'log_b',  tooltip: 'log base b',      latex: '\\log_{b}' },
      { display: 'ln',     tooltip: 'natural log',     latex: '\\ln' },
      { display: 'exp',    tooltip: 'exponential',     latex: '\\exp' },
      { display: '°',      tooltip: 'degrees (°)',     latex: '^{\\circ}' },
      { display: 'rad',    tooltip: 'radians label',   latex: '\\text{ rad}' },
      { display: 'max',    tooltip: 'maximum',         latex: '\\max' },
      { display: 'min',    tooltip: 'minimum',         latex: '\\min' },
      { display: 'mod',    tooltip: 'modulo',          latex: '\\bmod' },
      { display: '⌊x⌋',   tooltip: 'floor',           latex: '\\lfloor x \\rfloor' },
      { display: '⌈x⌉',   tooltip: 'ceiling',         latex: '\\lceil x \\rceil' },
    ]
  },
  {
    id: 'calculus',
    label: 'Calculus',
    symbols: [
      { display: '∫',       tooltip: 'Indefinite integral',       latex: '\\int' },
      { display: '∫_a^b',   tooltip: 'Definite integral',         latex: '\\int_{a}^{b}' },
      { display: '∬',       tooltip: 'Double integral',           latex: '\\iint' },
      { display: '∮',       tooltip: 'Contour integral',          latex: '\\oint' },
      { display: 'd/dx',    tooltip: 'First derivative',          latex: '\\frac{d}{dx}' },
      { display: 'd²/dx²',  tooltip: 'Second derivative',         latex: '\\frac{d^{2}}{dx^{2}}' },
      { display: 'dy/dx',   tooltip: 'Leibniz notation',          latex: '\\frac{dy}{dx}' },
      { display: '∂/∂x',    tooltip: 'Partial derivative',        latex: '\\frac{\\partial}{\\partial x}' },
      { display: "f'",      tooltip: 'Prime notation',            latex: "f'" },
      { display: "f''",     tooltip: 'Double prime',              latex: "f''" },
      { display: 'Σ',       tooltip: 'Summation',                 latex: '\\sum_{i=1}^{n}' },
      { display: 'Π',       tooltip: 'Product notation',          latex: '\\prod_{i=1}^{n}' },
      { display: 'lim',     tooltip: 'Limit',                     latex: '\\lim_{x \\to}' },
      { display: 'lim→∞',   tooltip: 'Limit to infinity',         latex: '\\lim_{x \\to \\infty}' },
      { display: '∇',       tooltip: 'Gradient / Del',            latex: '\\nabla' },
      { display: 'dx',      tooltip: 'Differential dx',           latex: '\\,dx' },
      { display: 'Δx',      tooltip: 'Change in x',               latex: '\\Delta x' },
    ]
  },
  {
    id: 'chemistry',
    label: 'Chem',
    symbols: [
      { display: '⇌',   tooltip: 'Equilibrium arrows',       latex: '\\rightleftharpoons' },
      { display: '→',   tooltip: 'Reaction arrow (right)',   latex: '\\rightarrow' },
      { display: '←',   tooltip: 'Reaction arrow (left)',    latex: '\\leftarrow' },
      { display: '↑',   tooltip: 'Gas produced (up)',        latex: '\\uparrow' },
      { display: '↓',   tooltip: 'Precipitate (down)',       latex: '\\downarrow' },
      { display: 'Δ',   tooltip: 'Heat applied',             latex: '\\Delta' },
      { display: '°C',  tooltip: 'Degrees Celsius',          latex: '^{\\circ}\\text{C}' },
      { display: '°K',  tooltip: 'Kelvin',                   latex: '\\text{K}' },
      { display: 'ΔH',  tooltip: 'Enthalpy change',          latex: '\\Delta H' },
      { display: 'ΔG',  tooltip: 'Gibbs free energy',        latex: '\\Delta G' },
      { display: 'ΔS',  tooltip: 'Entropy change',           latex: '\\Delta S' },
      { display: 'Keq', tooltip: 'Equilibrium constant',     latex: 'K_{eq}' },
      { display: 'Ka',  tooltip: 'Acid dissociation const.', latex: 'K_a' },
      { display: 'Kb',  tooltip: 'Base dissociation const.', latex: 'K_b' },
      { display: 'Kw',  tooltip: 'Water dissociation const.',latex: 'K_w' },
      { display: 'Ksp', tooltip: 'Solubility product',       latex: 'K_{sp}' },
      { display: 'pH',  tooltip: 'pH notation',              latex: '\\text{pH} = -\\log[\\text{H}^+]' },
      { display: '(s)', tooltip: 'Solid state',              latex: '\\text{(s)}' },
      { display: '(l)', tooltip: 'Liquid state',             latex: '\\text{(l)}' },
      { display: '(g)', tooltip: 'Gas state',                latex: '\\text{(g)}' },
      { display: '(aq)',tooltip: 'Aqueous state',            latex: '\\text{(aq)}' },
      { display: '½',   tooltip: 'One half (stoich.)',       latex: '\\frac{1}{2}' },
      { display: '³⁄₂', tooltip: 'Three halves (stoich.)',   latex: '\\frac{3}{2}' },
      { display: 'mol', tooltip: 'mol unit',                 latex: '\\text{ mol}' },
      { display: 'M',   tooltip: 'Molarity (M)',             latex: '\\text{ mol/L}' },
      { display: 'J/K', tooltip: 'Joules/Kelvin',            latex: '\\text{ J/K}' },
      { display: 'kJ',  tooltip: 'kiloJoules',               latex: '\\text{ kJ}' },
    ]
  },
  {
    id: 'vectors',
    label: 'Vectors / Matrices',
    symbols: [
      { display: 'v⃗',    tooltip: 'Vector (arrow)',            latex: '\\vec{v}' },
      { display: '‖v‖',  tooltip: 'Vector magnitude',          latex: '\\|\\vec{v}\\|' },
      { display: 'v̂',    tooltip: 'Unit vector (hat)',          latex: '\\hat{v}' },
      { display: 'a·b',  tooltip: 'Dot product',               latex: '\\vec{a} \\cdot \\vec{b}' },
      { display: 'a×b',  tooltip: 'Cross product',             latex: '\\vec{a} \\times \\vec{b}' },
      { display: '[2×2]', tooltip: '2×2 matrix',               latex: '\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}' },
      { display: '[3×3]', tooltip: '3×3 matrix',               latex: '\\begin{pmatrix} a & b & c \\\\ d & e & f \\\\ g & h & i \\end{pmatrix}' },
      { display: 'det',  tooltip: 'Determinant',               latex: '\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}' },
      { display: 'col',  tooltip: 'Column vector',             latex: '\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix}' },
      { display: 'î',    tooltip: 'i-hat unit vector',         latex: '\\hat{i}' },
      { display: 'ĵ',    tooltip: 'j-hat unit vector',         latex: '\\hat{j}' },
      { display: 'k̂',    tooltip: 'k-hat unit vector',         latex: '\\hat{k}' },
    ]
  }
];

// ── Template Toolbar Definitions ─────────────────────────────
// vis  = inner HTML for the visual button preview
// lbl  = short label shown below the visual
// latex = LaTeX string to insert
// cur   = cursor offset from start of inserted latex (null = auto-find first {})

const TEMPLATE_GROUPS = [
  // ── STRUCTURE ──────────────────────────────────────────────
  {
    id: 'tpl-struct', label: 'Structure',
    templates: [
      {
        vis: `<span class="tv-frac"><span style="font-size:11px">a</span><span class="tv-bar"></span><span style="font-size:11px">b</span></span>`,
        lbl: 'Fraction', latex: '\\frac{}{}', cur: 6
      },
      {
        vis: `<span class="tv-frac"><span style="font-size:13px">a</span><span class="tv-bar" style="width:26px"></span><span style="font-size:13px">b</span></span>`,
        lbl: 'Display Frac', latex: '\\dfrac{}{}', cur: 7
      },
      {
        vis: `<span style="display:inline-flex;align-items:center;gap:2px;font-size:13px">n<span class="tv-frac"><span style="font-size:9px">a</span><span class="tv-bar" style="width:14px"></span><span style="font-size:9px">b</span></span></span>`,
        lbl: 'Mixed #', latex: '{} \\frac{}{}', cur: 1
      },
      {
        vis: `<span class="tv-pow-wrap">x<sup>n</sup></span>`,
        lbl: 'Power xⁿ', latex: '^{}', cur: 2
      },
      {
        vis: `<span class="tv-sub-wrap">x<sub>n</sub></span>`,
        lbl: 'Subscript x_n', latex: '_{}', cur: 2
      },
      {
        vis: `<span class="tv-both-wrap">x<span class="tv-scripts"><span>m</span><span>n</span></span></span>`,
        lbl: 'Super + Sub', latex: '^{}_{}', cur: 2
      },
      {
        vis: `<span class="tv-sqrt-wrap"><span class="tv-sqrt-rad">√</span><span class="tv-sqrt-arg">x</span></span>`,
        lbl: 'Sq. Root', latex: '\\sqrt{}', cur: 6
      },
      {
        vis: `<span class="tv-nroot-wrap"><span class="tv-nroot-n">n</span><span class="tv-sqrt-rad">√</span><span class="tv-sqrt-arg">x</span></span>`,
        lbl: 'nth Root', latex: '\\sqrt[n]{}', cur: 9
      },
      {
        vis: `<span style="font-size:15px">|x|</span>`,
        lbl: 'Abs. Value', latex: '\\left|\\right|', cur: 6
      },
      {
        vis: `<span style="font-size:15px">(x)</span>`,
        lbl: 'Parens ( )', latex: '\\left(\\right)', cur: 6
      },
      {
        vis: `<span style="font-size:15px">[x]</span>`,
        lbl: 'Brackets [ ]', latex: '\\left[\\right]', cur: 6
      },
      {
        vis: `<span style="font-size:14px">{x}</span>`,
        lbl: 'Braces { }', latex: '\\left\\{\\right\\}', cur: 7
      },
      {
        vis: `<span style="display:inline-flex;align-items:center;gap:1px;font-size:14px">(<span class="tv-frac"><span style="font-size:10px">n</span><span style="height:0;width:14px;display:block"></span><span style="font-size:10px">k</span></span>)</span>`,
        lbl: 'Binomial', latex: '\\binom{}{}', cur: 7
      },
      {
        vis: `<span style="font-size:14px">‖x‖</span>`,
        lbl: 'Norm ‖ ‖', latex: '\\left\\|\\right\\|', cur: 7
      },
      {
        vis: `<span style="font-size:11px;display:inline-flex;flex-direction:column;align-items:center"><span style="font-family:monospace">\text{}</span></span>`,
        lbl: 'Text/Label', latex: '\\text{}', cur: 6
      },
    ]
  },

  // ── BIG OPERATORS ──────────────────────────────────────────
  {
    id: 'tpl-bigops', label: 'Σ ∫ Ops',
    templates: [
      {
        vis: `<span style="font-size:22px">Σ</span>`,
        lbl: 'Sum', latex: '\\sum', cur: 4
      },
      {
        vis: `<span class="tv-bigop-stack"><span class="tv-small">n</span><span style="font-size:20px">Σ</span><span class="tv-small">i=1</span></span>`,
        lbl: 'Sum + Limits', latex: '\\sum_{}^{}', cur: 6
      },
      {
        vis: `<span style="font-size:22px">Π</span>`,
        lbl: 'Product', latex: '\\prod', cur: 5
      },
      {
        vis: `<span class="tv-bigop-stack"><span class="tv-small">n</span><span style="font-size:20px">Π</span><span class="tv-small">i=1</span></span>`,
        lbl: 'Prod + Limits', latex: '\\prod_{}^{}', cur: 6
      },
      {
        vis: `<span style="font-size:24px">∫</span>`,
        lbl: 'Integral ∫', latex: '\\int', cur: 4
      },
      {
        vis: `<span style="display:inline-flex;align-items:center;gap:1px"><span style="font-size:24px;line-height:1">∫</span><span style="display:flex;flex-direction:column;font-size:8px;line-height:1.5"><span>b</span><span>a</span></span></span>`,
        lbl: 'Def. Integral', latex: '\\int_{}^{}', cur: 6
      },
      {
        vis: `<span style="font-size:22px">∬</span>`,
        lbl: 'Double ∫', latex: '\\iint', cur: 5
      },
      {
        vis: `<span style="font-size:22px">∭</span>`,
        lbl: 'Triple ∫', latex: '\\iiint', cur: 6
      },
      {
        vis: `<span style="font-size:22px">∮</span>`,
        lbl: 'Contour ∮', latex: '\\oint', cur: 5
      },
      {
        vis: `<span style="display:flex;flex-direction:column;align-items:center;font-size:13px;line-height:1.2">lim<span class="tv-small">x→a</span></span>`,
        lbl: 'Limit x→a', latex: '\\lim_{x \\to}', cur: 12
      },
      {
        vis: `<span style="display:flex;flex-direction:column;align-items:center;font-size:13px;line-height:1.2">lim<span class="tv-small">x→∞</span></span>`,
        lbl: 'Lim x→∞', latex: '\\lim_{x \\to \\infty}', cur: null
      },
      {
        vis: `<span style="display:flex;flex-direction:column;align-items:center;font-size:13px;line-height:1.2">lim<span class="tv-small">x→0</span></span>`,
        lbl: 'Lim x→0', latex: '\\lim_{x \\to 0}', cur: null
      },
      {
        vis: `<span style="font-size:13px;display:flex;flex-direction:column;align-items:center;line-height:1.2">max<span class="tv-small">□</span></span>`,
        lbl: 'Max w/limit', latex: '\\max_{}', cur: 6
      },
      {
        vis: `<span style="font-size:13px;display:flex;flex-direction:column;align-items:center;line-height:1.2">min<span class="tv-small">□</span></span>`,
        lbl: 'Min w/limit', latex: '\\min_{}', cur: 6
      },
    ]
  },

  // ── ARROWS ─────────────────────────────────────────────────
  {
    id: 'tpl-arrows', label: 'Arrows',
    templates: [
      { vis: `<span style="font-size:18px">→</span>`,  lbl: 'Right →',    latex: '\\rightarrow' },
      { vis: `<span style="font-size:18px">←</span>`,  lbl: 'Left ←',     latex: '\\leftarrow' },
      { vis: `<span style="font-size:18px">↔</span>`,  lbl: 'Both ↔',     latex: '\\leftrightarrow' },
      { vis: `<span style="font-size:18px">⇒</span>`,  lbl: 'Implies ⇒',  latex: '\\Rightarrow' },
      { vis: `<span style="font-size:18px">⇐</span>`,  lbl: 'Left ⇐',     latex: '\\Leftarrow' },
      { vis: `<span style="font-size:18px">⇔</span>`,  lbl: 'Iff ⇔',      latex: '\\Leftrightarrow' },
      { vis: `<span style="font-size:15px">⟶</span>`,  lbl: 'Long →',     latex: '\\longrightarrow' },
      { vis: `<span style="font-size:15px">⟵</span>`,  lbl: 'Long ←',     latex: '\\longleftarrow' },
      { vis: `<span style="font-size:15px">⟷</span>`,  lbl: 'Long ↔',     latex: '\\longleftrightarrow' },
      { vis: `<span style="font-size:18px">⟹</span>`,  lbl: 'Long ⟹',    latex: '\\Longrightarrow' },
      { vis: `<span style="font-size:18px">⟺</span>`,  lbl: 'Long ⟺',    latex: '\\Longleftrightarrow' },
      { vis: `<span style="font-size:18px">↦</span>`,  lbl: 'Maps to ↦',  latex: '\\mapsto' },
      { vis: `<span style="font-size:18px">↑</span>`,  lbl: 'Up ↑',       latex: '\\uparrow' },
      { vis: `<span style="font-size:18px">↓</span>`,  lbl: 'Down ↓',     latex: '\\downarrow' },
      { vis: `<span style="font-size:18px">↕</span>`,  lbl: 'Up-Down ↕',  latex: '\\updownarrow' },
      { vis: `<span style="font-size:18px">⇑</span>`,  lbl: 'Dbl Up ⇑',   latex: '\\Uparrow' },
      { vis: `<span style="font-size:18px">⇓</span>`,  lbl: 'Dbl Down ⇓', latex: '\\Downarrow' },
      { vis: `<span style="font-size:18px">↗</span>`,  lbl: 'NE ↗',       latex: '\\nearrow' },
      { vis: `<span style="font-size:18px">↘</span>`,  lbl: 'SE ↘',       latex: '\\searrow' },
      { vis: `<span style="font-size:18px">↙</span>`,  lbl: 'SW ↙',       latex: '\\swarrow' },
      { vis: `<span style="font-size:18px">↖</span>`,  lbl: 'NW ↖',       latex: '\\nwarrow' },
      { vis: `<span style="font-size:16px">⇌</span>`,  lbl: 'Equil ⇌',    latex: '\\rightleftharpoons' },
      { vis: `<span style="font-size:16px">⇋</span>`,  lbl: 'L-Equil ⇋',  latex: '\\leftrightharpoons' },
      {
        vis: `<span class="tv-labeled-arr"><span class="tv-arr-label">a</span><span class="tv-arr-sym">→</span></span>`,
        lbl: 'Arrow+text', latex: '\\xrightarrow{}', cur: 13
      },
      {
        vis: `<span class="tv-labeled-arr"><span class="tv-arr-label">a</span><span class="tv-arr-sym">←</span></span>`,
        lbl: '←+text', latex: '\\xleftarrow{}', cur: 12
      },
      {
        vis: `<span class="tv-labeled-arr"><span class="tv-arr-sym" style="font-size:11px">→</span><span>ab</span></span>`,
        lbl: 'Over →', latex: '\\overrightarrow{}', cur: 16
      },
      {
        vis: `<span class="tv-labeled-arr"><span class="tv-arr-sym" style="font-size:11px">←</span><span>ab</span></span>`,
        lbl: 'Over ←', latex: '\\overleftarrow{}', cur: 15
      },
    ]
  },

  // ── DELIMITERS ─────────────────────────────────────────────
  {
    id: 'tpl-delim', label: 'Delimiters',
    templates: [
      { vis: `<span class="tv-delim">(x)</span>`,   lbl: 'Auto ( )',   latex: '\\left(\\right)',     cur: 6 },
      { vis: `<span class="tv-delim">[x]</span>`,   lbl: 'Auto [ ]',   latex: '\\left[\\right]',     cur: 6 },
      { vis: `<span class="tv-delim">{x}</span>`,   lbl: 'Auto { }',   latex: '\\left\\{\\right\\}', cur: 7 },
      { vis: `<span class="tv-delim">|x|</span>`,   lbl: 'Auto | |',   latex: '\\left|\\right|',     cur: 6 },
      { vis: `<span class="tv-delim">‖x‖</span>`,   lbl: 'Auto ‖ ‖',   latex: '\\left\\|\\right\\|', cur: 7 },
      { vis: `<span class="tv-delim">⌊x⌋</span>`,   lbl: 'Floor ⌊ ⌋',  latex: '\\lfloor x \\rfloor'         },
      { vis: `<span class="tv-delim">⌈x⌉</span>`,   lbl: 'Ceil ⌈ ⌉',   latex: '\\lceil x \\rceil'           },
      { vis: `<span class="tv-delim">⟨x⟩</span>`,   lbl: 'Angle ⟨ ⟩',  latex: '\\langle x \\rangle'         },
      { vis: `<span class="tv-big-delim">⌊<span class="tv-frac" style="font-size:9px"><span>a</span><span class="tv-bar" style="width:12px"></span><span>b</span></span>⌋</span>`, lbl: 'Big Floor', latex: '\\left\\lfloor\\right\\rfloor', cur: 12 },
      { vis: `<span class="tv-big-delim">(<span class="tv-frac" style="font-size:9px"><span>a</span><span class="tv-bar" style="width:12px"></span><span>b</span></span>)</span>`, lbl: 'Big Parens', latex: '\\bigg(\\bigg)',  cur: 6 },
      { vis: `<span class="tv-big-delim">[<span class="tv-frac" style="font-size:9px"><span>a</span><span class="tv-bar" style="width:12px"></span><span>b</span></span>]</span>`, lbl: 'Big Brackets', latex: '\\bigg[\\bigg]', cur: 6 },
      { vis: `<span class="tv-big-delim">{<span class="tv-frac" style="font-size:9px"><span>a</span><span class="tv-bar" style="width:12px"></span><span>b</span></span>}</span>`, lbl: 'Big Braces', latex: '\\bigg\\{\\bigg\\}', cur: 6 },
    ]
  },

  // ── ACCENTS ────────────────────────────────────────────────
  {
    id: 'tpl-accents', label: 'Accents',
    templates: [
      { vis: `<span style="text-decoration:overline;font-size:15px">x</span>`,   lbl: 'Overline',    latex: '\\overline{}',   cur: 10 },
      { vis: `<span style="text-decoration:underline;font-size:15px">x</span>`,  lbl: 'Underline',   latex: '\\underline{}',  cur: 11 },
      { vis: `<span style="font-size:15px">x̂</span>`,                             lbl: 'Hat',         latex: '\\hat{}',        cur: 5  },
      { vis: `<span style="font-size:14px">x̂</span>`,                             lbl: 'Wide Hat',    latex: '\\widehat{}',    cur: 9  },
      { vis: `<span style="font-size:15px">x̃</span>`,                             lbl: 'Tilde',       latex: '\\tilde{}',      cur: 7  },
      { vis: `<span style="font-size:14px">x̃</span>`,                             lbl: 'Wide Tilde',  latex: '\\widetilde{}',  cur: 11 },
      { vis: `<span style="font-size:15px">x⃗</span>`,                             lbl: 'Vec Arrow',   latex: '\\vec{}',        cur: 5  },
      { vis: `<span style="font-size:15px">ẋ</span>`,                             lbl: 'Dot (vel.)',  latex: '\\dot{}',        cur: 5  },
      { vis: `<span style="font-size:15px">ẍ</span>`,                             lbl: 'Ddot (acc.)', latex: '\\ddot{}',       cur: 6  },
      { vis: `<span style="font-size:14px">x̄</span>`,                             lbl: 'Bar (mean)',  latex: '\\bar{}',        cur: 5  },
      {
        vis: `<span class="tv-brace-stack"><span class="tv-brace-sym">⏞</span><span>x+y</span></span>`,
        lbl: 'Overbrace', latex: '\\overbrace{}^{}', cur: 11
      },
      {
        vis: `<span class="tv-brace-stack"><span>x+y</span><span class="tv-brace-sym">⏟</span></span>`,
        lbl: 'Underbrace', latex: '\\underbrace{}_{}', cur: 12
      },
      { vis: `<span style="text-decoration:line-through;font-size:15px">x</span>`, lbl: 'Cancel',  latex: '\\cancel{}',  cur: 8 },
      { vis: `<span class="tv-boxed">x</span>`,                                     lbl: 'Boxed',   latex: '\\boxed{}',   cur: 7 },
      {
        vis: `<span class="tv-overset"><span class="tv-small" style="font-size:9px">a</span><span style="font-size:14px">b</span></span>`,
        lbl: 'Overset', latex: '\\overset{}{}', cur: 9
      },
      {
        vis: `<span class="tv-overset"><span style="font-size:14px">b</span><span class="tv-small" style="font-size:9px">a</span></span>`,
        lbl: 'Underset', latex: '\\underset{}{}', cur: 10
      },
      {
        vis: `<span style="font-size:13px">a<sup style="font-size:8px">b</sup>c</span>`,
        lbl: 'Stackrel', latex: '\\stackrel{}{}', cur: 11
      },
    ]
  },

  // ── MATRICES ───────────────────────────────────────────────
  {
    id: 'tpl-matrix', label: 'Matrices',
    templates: [
      {
        vis: `<span style="font-size:11px;display:flex;flex-direction:column;align-items:center;gap:1px">${'<span style="display:flex;gap:4px"><span>a</span><span>b</span></span>'.repeat(2)}</span>`,
        lbl: '2×2 Matrix', latex: '\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}', cur: null
      },
      {
        vis: `<span style="font-size:10px;display:flex;flex-direction:column;align-items:center;gap:1px">${'<span style="display:flex;gap:3px"><span>a</span><span>b</span><span>c</span></span>'.repeat(3)}</span>`,
        lbl: '3×3 Matrix', latex: '\\begin{pmatrix} a & b & c \\\\ d & e & f \\\\ g & h & i \\end{pmatrix}', cur: null
      },
      {
        vis: `<span style="font-size:11px;display:flex;flex-direction:column;align-items:center;gap:1px">${'<span style="display:flex;gap:4px"><span>a</span><span>b</span></span>'.repeat(2)}</span>`,
        lbl: '2×2 Bracket', latex: '\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}', cur: null
      },
      {
        vis: `<span style="font-size:11px;display:flex;flex-direction:column;align-items:center;gap:1px">${'<span style="display:flex;gap:4px"><span>a</span><span>b</span></span>'.repeat(2)}</span>`,
        lbl: '2×2 Det |M|', latex: '\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix}', cur: null
      },
      {
        vis: `<span style="display:flex;flex-direction:column;align-items:center;font-size:11px;gap:1px"><span>a</span><span>b</span><span>c</span></span>`,
        lbl: 'Column Vec', latex: '\\begin{pmatrix} a \\\\ b \\\\ c \\end{pmatrix}', cur: null
      },
      {
        vis: `<span style="font-size:11px;display:flex;gap:4px"><span>a</span><span>b</span><span>c</span></span>`,
        lbl: 'Row Vec', latex: '\\begin{pmatrix} a & b & c \\end{pmatrix}', cur: null
      },
      {
        vis: `<span style="font-size:12px">det M</span>`,
        lbl: 'Determinant', latex: '\\det\\begin{pmatrix}  &  \\\\  &  \\end{pmatrix}', cur: null
      },
      {
        vis: `<span style="font-size:11px;display:flex;flex-direction:column;align-items:center;gap:1px"><span style="display:flex;gap:4px"><span>a</span><span>…</span><span>b</span></span><span>⋮</span><span style="display:flex;gap:4px"><span>c</span><span>…</span><span>d</span></span></span>`,
        lbl: 'm×n Matrix', latex: '\\begin{pmatrix} a_{11} & \\cdots & a_{1n} \\\\ \\vdots & \\ddots & \\vdots \\\\ a_{m1} & \\cdots & a_{mn} \\end{pmatrix}', cur: null
      },
      {
        vis: `<span style="font-size:11px;display:flex;flex-direction:column;align-items:flex-start;gap:1px"><span style="display:flex;gap:4px"><span>a &</span></span><span style="display:flex;gap:4px"><span>b &</span></span></span>`,
        lbl: 'Cases { }', latex: '\\begin{cases} a & \\text{if } x > 0 \\\\ b & \\text{otherwise} \\end{cases}', cur: null
      },
      {
        vis: `<span style="font-size:12px">align</span>`,
        lbl: 'Aligned =', latex: '\\begin{aligned} a &= b \\\\ c &= d \\end{aligned}', cur: null
      },
    ]
  },
];

// ── State ──────────────────────────────────────────────────────
let currentLatex   = '';      // single source of truth for the equation
let currentTab     = 'basic';
let favorites      = [];
let undoStack      = [];      // stores LaTeX snapshots before toolbar insertions
let iframeReady    = false;   // true once sandbox.html signals ready
let isSyncFromIframe = false; // prevents update echo-loops
let manualEditorHeight = null; // px; null = auto-resize from content

// ── DOM Refs ───────────────────────────────────────────────────
const $ = id => document.getElementById(id);
const latexInput      = $('latexInput');
const mathIframe      = $('mathIframe');
const iframeStatus    = $('iframeStatus');
const toolbarTabs     = $('toolbarTabs');
const toolbarSymbols  = $('toolbarSymbols');
const favoritesPanel  = $('favoritesPanel');
const favoritesList   = $('favoritesList');
const statusStrip     = $('statusStrip');
const statusMsg       = $('statusMsg');
const saveModal       = $('saveModal');
const modalPreview    = $('modalPreview');
const favoriteNameInput = $('favoriteNameInput');

// ── Iframe postMessage helper ──────────────────────────────────
function iframePost(type, data) {
  if (mathIframe && mathIframe.contentWindow) {
    mathIframe.contentWindow.postMessage({ type, data }, '*');
  }
}

// ── Listen for messages from sandbox.html (MathLive) ──────────
window.addEventListener('message', (e) => {
  const msg = e.data;
  if (!msg || typeof msg.type !== 'string') return;

  switch (msg.type) {

    case 'ready':
      // MathLive finished loading — push current theme and equation
      iframeReady = true;
      iframeStatus.textContent  = '✓ ready';
      iframeStatus.className    = 'render-status ok';
      iframePost('setTheme', document.body.classList.contains('light') ? 'light' : 'dark');
      if (currentLatex) iframePost('setValue', currentLatex);
      setTimeout(() => {
        iframeStatus.textContent = '';
        iframeStatus.className   = 'render-status';
      }, 2000);
      break;

    case 'valueChanged':
      // User edited in the WYSIWYG field — sync to our textarea
      isSyncFromIframe = true;
      currentLatex = msg.latex || '';
      latexInput.value = currentLatex;
      isSyncFromIframe = false;
      break;

    case 'resize':
      // math-field content changed height — only auto-resize when user hasn't manually set a height
      if (msg.height && manualEditorHeight === null) {
        const clamped = Math.min(300, Math.max(120, msg.height));
        mathIframe.style.height = (clamped + 8) + 'px';
      }
      break;

    case 'keyboardToggle':
      // MathLive virtual keyboard opened/closed — resize iframe to fit
      if (msg.visible) {
        const kbH   = Math.max(msg.height || 280, 280);
        const edH   = mathIframe.offsetHeight;
        const newH  = edH + kbH;
        manualEditorHeight = newH;
        mathIframe.style.height = newH + 'px';
      } else {
        manualEditorHeight = null;
        mathIframe.style.height = '180px';
      }
      break;
  }
});

// ── Init ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initFavorites();
  initTemplateToolbar();
  initToolbar();
  initEventListeners();
  initEditorResize();
  initLatexToggle();
  initPopupResize();
});

// ── Visual Editor Resize ──────────────────────────────────────
function initEditorResize() {
  const handle = $('editorResizeHandle');
  let startY, startH;

  handle.addEventListener('mousedown', (e) => {
    e.preventDefault();
    startY = e.clientY;
    startH = mathIframe.offsetHeight;
    handle.classList.add('dragging');

    function onMove(e) {
      const newH = Math.max(70, Math.min(600, startH + (e.clientY - startY)));
      manualEditorHeight = newH;
      mathIframe.style.height = newH + 'px';
    }
    function onUp() {
      handle.classList.remove('dragging');
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
    }
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  });

  // Double-click resets to auto-resize
  handle.addEventListener('dblclick', () => {
    manualEditorHeight = null;
    mathIframe.style.height = '180px';
  });
}

// ── Popup Window Resize ───────────────────────────────────────
// Lets the user drag the bottom-right corner to resize the whole popup.
// Chrome popup windows auto-resize to their content dimensions.
function initPopupResize() {
  const handle = $('popupResizeHandle');

  // Restore saved width
  chrome.storage.local.get('popupWidth', ({ popupWidth }) => {
    if (popupWidth) document.body.style.width = popupWidth + 'px';
  });

  let startX, startW;
  handle.addEventListener('mousedown', (e) => {
    e.preventDefault();
    startX = e.clientX;
    startW = document.body.offsetWidth;
    handle.classList.add('dragging');

    function onMove(e) {
      const newW = Math.max(480, Math.min(960, startW + (e.clientX - startX)));
      document.body.style.width = newW + 'px';
    }
    function onUp() {
      handle.classList.remove('dragging');
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
      chrome.storage.local.set({ popupWidth: document.body.offsetWidth });
    }
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  });

  handle.addEventListener('dblclick', () => {
    document.body.style.width = '640px';
    chrome.storage.local.set({ popupWidth: 640 });
  });
}

// ── LaTeX Field Toggle ────────────────────────────────────────
function initLatexToggle() {
  const btn       = $('latexToggleBtn');
  const container = $('inputContainer');

  function applyState(collapsed) {
    container.classList.toggle('collapsed', collapsed);
    btn.textContent = collapsed ? '▼ Show' : '▲ Hide';
  }

  chrome.storage.local.get('latexOpen', ({ latexOpen }) => {
    applyState(latexOpen === false);
  });

  btn.addEventListener('click', () => {
    const collapsed = !container.classList.contains('collapsed');
    applyState(collapsed);
    chrome.storage.local.set({ latexOpen: !collapsed });
  });
}

// ── KaTeX helper — renders latex with local KaTeX, returns HTML string ──
function getKatexHtml(latex) {
  if (!latex || !latex.trim()) return '';
  try {
    return katex.renderToString(latex, {
      displayMode: true,
      throwOnError: false,
      errorColor: '#cc3333',
    });
  } catch (e) {
    return '';
  }
}

// ── Theme ─────────────────────────────────────────────────────
function initTheme() {
  chrome.storage.local.get('theme', ({ theme }) => {
    setTheme(theme || 'dark');
  });
}

function setTheme(theme) {
  document.body.className = theme;
  $('themeIcon').textContent = theme === 'dark' ? '☀' : '🌙';
  chrome.storage.local.set({ theme });
  iframePost('setTheme', theme);
}

$('themeToggle').addEventListener('click', () => {
  const next = document.body.classList.contains('dark') ? 'light' : 'dark';
  setTheme(next);
});

// ── Favorites ─────────────────────────────────────────────────
function initFavorites() {
  chrome.storage.local.get('favorites', ({ favorites: saved }) => {
    favorites = saved || [];
    renderFavorites();
  });
}

function renderFavorites() {
  if (!favorites.length) {
    favoritesList.innerHTML = `
      <div class="empty-state">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" opacity="0.3"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        <p>No favorites saved yet.<br>Click <strong>★ Save</strong> to add an equation.</p>
      </div>`;
    return;
  }
  favoritesList.innerHTML = '';
  favorites.forEach((fav, idx) => {
    const card = document.createElement('div');
    card.className = 'fav-card';
    card.title = `Load: ${fav.latex}`;
    card.innerHTML = `
      <div class="fav-name">${escapeHtml(fav.name)}</div>
      <div class="fav-latex">${escapeHtml(fav.latex.substring(0, 30))}${fav.latex.length > 30 ? '…' : ''}</div>
      <button class="fav-delete" data-idx="${idx}" title="Delete">✕</button>`;
    card.addEventListener('click', (e) => {
      if (e.target.classList.contains('fav-delete')) return;
      loadFavorite(fav.latex);
    });
    card.querySelector('.fav-delete').addEventListener('click', (e) => {
      e.stopPropagation();
      deleteFavorite(idx);
    });
    favoritesList.appendChild(card);
  });
}

function loadFavorite(latex) {
  pushUndo();
  setEquation(latex);
  showStatus('Equation loaded from favorites', 'success');
  favoritesPanel.classList.remove('open');
}

function deleteFavorite(idx) {
  favorites.splice(idx, 1);
  chrome.storage.local.set({ favorites });
  renderFavorites();
}

function saveFavorite(name, latex) {
  favorites.push({ id: Date.now(), name: name.trim() || 'Equation', latex });
  chrome.storage.local.set({ favorites });
  renderFavorites();
  showStatus('Saved to favorites!', 'success');
}

// ── Favorites Panel Toggle ────────────────────────────────────
$('favoritesToggle').addEventListener('click', () => {
  favoritesPanel.classList.toggle('open');
});
$('closeFavorites').addEventListener('click', () => {
  favoritesPanel.classList.remove('open');
});

// ── setEquation — single place to change the equation programmatically ──
// Updates currentLatex, textarea, and MathLive iframe together.
function setEquation(latex) {
  currentLatex = latex || '';
  isSyncFromIframe = true;
  latexInput.value = currentLatex;
  isSyncFromIframe = false;
  iframePost('setValue', currentLatex);
}

// ── Toolbar ───────────────────────────────────────────────────
function initToolbar() {
  TOOLBAR_GROUPS.forEach(group => {
    const btn = document.createElement('button');
    btn.className = 'tab-btn' + (group.id === currentTab ? ' active' : '');
    btn.textContent = group.label;
    btn.dataset.tab = group.id;
    btn.addEventListener('click', () => switchTab(group.id));
    toolbarTabs.appendChild(btn);
  });
  renderTabSymbols(currentTab);
}

function switchTab(tabId) {
  currentTab = tabId;
  document.querySelectorAll('.tab-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === tabId);
  });
  renderTabSymbols(tabId);
}

function renderTabSymbols(tabId) {
  const group = TOOLBAR_GROUPS.find(g => g.id === tabId);
  if (!group) return;
  toolbarSymbols.innerHTML = '';
  group.symbols.forEach(sym => {
    const btn = document.createElement('button');
    btn.className = 'sym-btn' + (sym.cls ? ' ' + sym.cls : '');
    btn.title     = sym.tooltip;

    // Build a preview latex: replace empty {} with {\square} so structure is visible
    let preview = sym.latex
      .replace(/\{\}/g, '{\\square}')
      .replace(/\[n\]/g, '[n]');
    // Standalone ^ or _ need a base character
    if (/^[\^_]/.test(preview)) preview = 'x' + preview;

    try {
      btn.innerHTML = katex.renderToString(preview, {
        displayMode:  false,
        throwOnError: true,
        output:       'html',
      });
    } catch (_) {
      btn.textContent = sym.display;
    }

    btn.addEventListener('click', () => insertSymbol(sym.latex));
    toolbarSymbols.appendChild(btn);
  });
}

// insertSymbol — sends latex to MathLive iframe for structured insertion
// The MathLive math-field inserts at the current cursor position.
// After MathLive fires 'valueChanged', the textarea syncs automatically.
function insertSymbol(latex) {
  pushUndo();
  iframePost('insert', latex);
  iframePost('focus');
}

// ── LaTeX Input Events ────────────────────────────────────────
function initEventListeners() {
  // User types directly in the LaTeX textarea → push to iframe
  latexInput.addEventListener('input', () => {
    if (isSyncFromIframe) return;
    currentLatex = latexInput.value;
    iframePost('setValue', currentLatex);
  });

  latexInput.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'z') {
      e.preventDefault();
      undo();
    }
  });

  // Capture paste state for undo
  latexInput.addEventListener('paste', () => {
    pushUndo();
  });

  $('clearBtn').addEventListener('click', () => {
    pushUndo();
    setEquation('');
  });

  $('undoBtn').addEventListener('click', undo);

  // Action buttons
  $('pasteToPageBtn').addEventListener('click', pasteEquation);
  $('copyLatexBtn').addEventListener('click', copyLatex);
  $('copyImageBtn').addEventListener('click', copyAsImage);
  $('copyHtmlBtn').addEventListener('click', copyHtml);
  $('saveFavBtn').addEventListener('click', openSaveModal);

  // Modal
  $('confirmSaveBtn').addEventListener('click', confirmSave);
  $('cancelSaveBtn').addEventListener('click', closeSaveModal);
  $('saveModal').addEventListener('click', (e) => {
    if (e.target === saveModal) closeSaveModal();
  });
  favoriteNameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter')  confirmSave();
    if (e.key === 'Escape') closeSaveModal();
  });
}

// ── Undo ──────────────────────────────────────────────────────
function pushUndo() {
  undoStack.push(currentLatex);
  if (undoStack.length > 50) undoStack.shift();
}

function undo() {
  if (!undoStack.length) return;
  setEquation(undoStack.pop());
}

// ── Copy Functions ────────────────────────────────────────────
function copyLatex() {
  if (!currentLatex.trim()) { showStatus('Nothing to copy — enter an equation first', 'error'); return; }
  copyToClipboard(currentLatex, 'LaTeX copied to clipboard!');
}

function copyHtml() {
  if (!currentLatex.trim()) { showStatus('Nothing to copy — enter an equation first', 'error'); return; }
  const html = getKatexHtml(currentLatex);
  if (!html) { showStatus('Render error — check your LaTeX', 'error'); return; }
  copyToClipboard(html, 'Rendered HTML copied to clipboard!');
}

function copyToClipboard(text, successMsg) {
  navigator.clipboard.writeText(text).then(() => {
    showStatus(successMsg, 'success');
  }).catch(() => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showStatus(successMsg, 'success');
  });
}

// ── Copy as Image ─────────────────────────────────────────────
// Renders the equation with KaTeX into a hidden div, then walks the
// DOM tree drawing each text node and CSS border directly onto an
// HTMLCanvasElement. No SVG foreignObject → no canvas taint.
async function copyAsImage() {
  if (!currentLatex.trim()) {
    showStatus('Nothing to copy — enter an equation first', 'error');
    return;
  }

  try {
    // 1. Render KaTeX into a hidden fixed-position div
    const host = document.createElement('div');
    host.style.cssText = [
      'position:fixed',
      'left:-99999px',
      'top:0',
      'background:white',
      'color:#000',
      'padding:18px 24px',
      'font-size:16px',
      'line-height:1',
      'white-space:nowrap',
    ].join(';');
    document.body.appendChild(host);

    katex.render(currentLatex, host, {
      displayMode:  true,
      throwOnError: false,
      errorColor:   '#cc3333',
    });

    // 2. Wait for KaTeX web fonts to finish loading
    await document.fonts.ready;

    const hostRect = host.getBoundingClientRect();
    const W  = Math.ceil(hostRect.width)  || 300;
    const H  = Math.ceil(hostRect.height) || 80;
    const ox = hostRect.left;  // origin offset — converts page coords to canvas coords
    const oy = hostRect.top;

    // 3. Create an HTMLCanvasElement at 2× (retina) resolution
    //    Using a regular canvas (not OffscreenCanvas) avoids any taint issues.
    const SCALE  = 2;
    const canvas = document.createElement('canvas');
    canvas.width  = W * SCALE;
    canvas.height = H * SCALE;
    const ctx = canvas.getContext('2d');
    ctx.scale(SCALE, SCALE);

    // White background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);

    // 4. Walk the DOM tree and draw each element's borders and text nodes.
    //    KaTeX uses border-top/border-bottom for fraction bars and radical lines.
    //    All text characters are in text nodes; positions come from Range.getClientRects().
    function drawElement(el) {
      // Skip KaTeX's hidden MathML accessibility tree — it shares the same text
      // content as the visual HTML rendering and would cause duplicate draws.
      if (el.classList.contains('katex-mathml')) return;

      const er = el.getBoundingClientRect();
      if (er.width === 0 && er.height === 0) return;

      const ex = er.left - ox;
      const ey = er.top  - oy;
      const ew = er.width;
      const eh = er.height;

      const cs = getComputedStyle(el);

      // Draw CSS top border (radical overlines, vinculum)
      const bt = parseFloat(cs.borderTopWidth);
      if (bt > 0 && ew > 0) {
        ctx.fillStyle = cs.borderTopColor;
        ctx.fillRect(ex, ey, ew, bt);
      }

      // Draw CSS bottom border (fraction bars)
      const bb = parseFloat(cs.borderBottomWidth);
      if (bb > 0 && ew > 0) {
        ctx.fillStyle = cs.borderBottomColor;
        ctx.fillRect(ex, ey + eh - bb, ew, bb);
      }

      // Draw direct text-node children
      ctx.font        = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      ctx.fillStyle   = cs.color;
      ctx.textBaseline = 'top';

      for (const child of el.childNodes) {
        if (child.nodeType !== Node.TEXT_NODE) continue;
        const text = child.textContent;
        if (!text) continue;

        const range = document.createRange();
        range.selectNodeContents(child);
        const rects = range.getClientRects();
        for (const r of rects) {
          ctx.fillText(text, r.left - ox, r.top - oy);
        }
      }

      // Recurse into child elements
      for (const child of el.children) {
        drawElement(child);
      }
    }

    drawElement(host);
    document.body.removeChild(host);

    // 5. Export canvas to PNG blob and write to clipboard
    const blob = await new Promise((resolve, reject) => {
      canvas.toBlob(b => b ? resolve(b) : reject(new Error('Canvas export failed')), 'image/png');
    });
    await navigator.clipboard.write([
      new ClipboardItem({ 'image/png': blob }),
    ]);

    showStatus('Copied as image — paste directly into D2L, Word, PowerPoint…', 'success');

  } catch (err) {
    showStatus('Image copy failed: ' + (err.message || err), 'error');
  }
}

// ── Paste Rendered Equation to Page ──────────────────────────
function pasteEquation() {
  if (!currentLatex.trim()) {
    showStatus('Nothing to paste — enter an equation first', 'error');
    return;
  }

  const html        = getKatexHtml(currentLatex);
  const katexCssUrl = chrome.runtime.getURL('libs/katex.min.css');

  if (!html) { showStatus('Render error — check your LaTeX', 'error'); return; }

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (!tabs || !tabs[0]) {
      copyFormattedToClipboard(currentLatex, html);
      return;
    }
    const tabId = tabs[0].id;

    const doSend = () => {
      chrome.tabs.sendMessage(tabId, {
        type: 'pasteEquation',
        html,
        latex: currentLatex,
        katexCssUrl,
      }, (response) => {
        if (chrome.runtime.lastError || !response || !response.success) {
          copyFormattedToClipboard(currentLatex, html);
        } else {
          showStatus('Equation pasted!', 'success');
        }
      });
    };

    chrome.scripting.executeScript(
      { target: { tabId }, files: ['content.js'] },
      () => { doSend(); }
    );
  });
}

function copyFormattedToClipboard(latex, html) {
  if (html && typeof ClipboardItem !== 'undefined') {
    const htmlBlob = new Blob([html],  { type: 'text/html' });
    const textBlob = new Blob([latex], { type: 'text/plain' });
    navigator.clipboard.write([new ClipboardItem({ 'text/html': htmlBlob, 'text/plain': textBlob })])
      .then(() => showStatus('Copied! Click your text box and paste (Ctrl+V)', 'success'))
      .catch(() => copyToClipboard(latex, 'LaTeX copied — paste into your document'));
  } else {
    copyToClipboard(latex, 'LaTeX copied — paste into your document');
  }
}

// ── Save Favorite Modal ───────────────────────────────────────
function openSaveModal() {
  if (!currentLatex.trim()) { showStatus('Enter an equation first', 'error'); return; }
  const html = getKatexHtml(currentLatex);
  if (html) {
    modalPreview.innerHTML = html;
  } else {
    modalPreview.innerHTML = `<span style="font-family:monospace;font-size:12px;color:var(--text-2)">${escapeHtml(currentLatex.substring(0, 60))}</span>`;
  }
  favoriteNameInput.value = '';
  saveModal.classList.remove('hidden');
  setTimeout(() => favoriteNameInput.focus(), 50);
}

function closeSaveModal() {
  saveModal.classList.add('hidden');
}

function confirmSave() {
  if (!currentLatex.trim()) { closeSaveModal(); return; }
  const name = favoriteNameInput.value.trim() || 'My Equation';
  saveFavorite(name, currentLatex);
  closeSaveModal();
}

// ── Status Notifications ──────────────────────────────────────
let statusTimer = null;
function showStatus(msg, type = '') {
  statusStrip.className = 'status-strip' + (type ? ' ' + type : '');
  statusMsg.textContent = msg;
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => {
    statusStrip.classList.add('hidden');
  }, 3200);
}

// ── Template Toolbar ──────────────────────────────────────────
let currentTplTab = TEMPLATE_GROUPS[0].id;

function initTemplateToolbar() {
  chrome.storage.local.get('templateOpen', ({ templateOpen }) => {
    if (templateOpen !== false) {
      $('templateToolbar').classList.add('open');
      $('templateToggle').classList.add('active');
    }
  });

  TEMPLATE_GROUPS.forEach((group, i) => {
    const btn = document.createElement('button');
    btn.className = 'tpl-tab-btn' + (i === 0 ? ' active' : '');
    btn.textContent = group.label;
    btn.dataset.tplTab = group.id;
    btn.addEventListener('click', () => switchTplTab(group.id));
    $('tplTabs').appendChild(btn);
  });

  renderTplGroup(currentTplTab);
}

function switchTplTab(tabId) {
  currentTplTab = tabId;
  document.querySelectorAll('.tpl-tab-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.tplTab === tabId);
  });
  renderTplGroup(tabId);
}

function renderTplGroup(tabId) {
  const group = TEMPLATE_GROUPS.find(g => g.id === tabId);
  if (!group) return;
  const grid = $('tplGrid');
  grid.innerHTML = '';
  group.templates.forEach(tpl => {
    const btn = document.createElement('button');
    btn.className = 'tpl-btn';
    btn.title = tpl.lbl + '\n\nInserts:  ' + tpl.latex;
    btn.innerHTML = `<span class="tpl-vis">${tpl.vis}</span><span class="tpl-lbl">${tpl.lbl}</span>`;
    btn.addEventListener('click', () => insertTemplate(tpl.latex));
    grid.appendChild(btn);
  });
}

// insertTemplate — same as insertSymbol: send to MathLive, let it handle cursor.
// cursorOffset parameter is ignored in WYSIWYG mode (MathLive positions automatically).
function insertTemplate(latex) {
  pushUndo();
  iframePost('insert', latex);
  iframePost('focus');
}

$('templateToggle').addEventListener('click', () => {
  const toolbar = $('templateToolbar');
  const isOpen  = toolbar.classList.toggle('open');
  $('templateToggle').classList.toggle('active', isOpen);
  chrome.storage.local.set({ templateOpen: isOpen });
});

// ── Helpers ───────────────────────────────────────────────────
function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
