const form = document.getElementById('colorForm');
const input = document.getElementById('hexInput');
const errorMsg = document.getElementById('errorMsg');
const swatchesContainer = document.getElementById('swatches');
const copyAllRow = document.getElementById('copyAllRow');
const copyAllBtn = document.getElementById('copyAllBtn');
const copyAllMsg = document.getElementById('copyAllMsg');

// Lightest (50) to darkest (900), matching Tailwind-style token naming.
const SHADE_TOKENS = [
  { name: '50', amount: 0.7 },
  { name: '100', amount: 0.5 },
  { name: '200', amount: 0.3 },
  { name: '300', amount: 0.15 },
  { name: '400', amount: 0 },
  { name: '500', amount: -0.15 },
  { name: '600', amount: -0.3 },
  { name: '700', amount: -0.45 },
  { name: '800', amount: -0.6 },
  { name: '900', amount: -0.8 },
];

let currentShades = [];

form.addEventListener('submit', (e) => {
  e.preventDefault();
  generate(input.value);
});

copyAllBtn.addEventListener('click', () => {
  if (!currentShades.length) return;
  const lines = currentShades.map(({ name, hex }) => `  --color-${name}: ${hex};`).join('\n');
  const cssBlock = `:root {\n${lines}\n}`;
  navigator.clipboard.writeText(cssBlock).then(() => {
    copyAllMsg.textContent = 'Copied!';
    copyAllMsg.classList.add('visible');
    setTimeout(() => copyAllMsg.classList.remove('visible'), 1200);
  });
});

function generate(rawValue) {
  const rgb = parseHex(rawValue);
  if (!rgb) {
    showError('Enter a valid hex color, e.g. #3366CC or 36C.');
    return;
  }
  hideError();
  currentShades = renderSwatches(rgb);
  copyAllRow.hidden = false;
}

function showError(message) {
  errorMsg.textContent = message;
  errorMsg.hidden = false;
  input.classList.add('invalid');
  swatchesContainer.innerHTML = '';
  copyAllRow.hidden = true;
  currentShades = [];
}

function hideError() {
  errorMsg.hidden = true;
  input.classList.remove('invalid');
}

function parseHex(value) {
  if (!value) return null;
  let hex = value.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(hex)) {
    hex = hex.split('').map((c) => c + c).join('');
  }
  if (!/^[0-9a-fA-F]{6}$/.test(hex)) return null;
  return {
    r: parseInt(hex.slice(0, 2), 16),
    g: parseInt(hex.slice(2, 4), 16),
    b: parseInt(hex.slice(4, 6), 16),
  };
}

function rgbToHex({ r, g, b }) {
  return '#' + [r, g, b].map((c) => Math.round(c).toString(16).padStart(2, '0')).join('').toUpperCase();
}

function blend(rgb, amount) {
  const target = amount < 0 ? { r: 0, g: 0, b: 0 } : { r: 255, g: 255, b: 255 };
  const t = Math.abs(amount);
  return {
    r: rgb.r + (target.r - rgb.r) * t,
    g: rgb.g + (target.g - rgb.g) * t,
    b: rgb.b + (target.b - rgb.b) * t,
  };
}

function relativeLuminance({ r, g, b }) {
  const channel = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrastRatio(rgbA, rgbB) {
  const l1 = relativeLuminance(rgbA);
  const l2 = relativeLuminance(rgbB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

const WHITE = { r: 255, g: 255, b: 255 };
const BLACK = { r: 0, g: 0, b: 0 };
const AA_THRESHOLD = 4.5;

function renderSwatches(baseRgb) {
  swatchesContainer.innerHTML = '';
  const shades = [];

  SHADE_TOKENS.forEach(({ name, amount }) => {
    const shadeRgb = blend(baseRgb, amount);
    const hex = rgbToHex(shadeRgb);
    shades.push({ name, hex });

    const whiteRatio = contrastRatio(shadeRgb, WHITE);
    const blackRatio = contrastRatio(shadeRgb, BLACK);
    const whitePass = whiteRatio >= AA_THRESHOLD;
    const blackPass = blackRatio >= AA_THRESHOLD;

    const labelColor = whiteRatio >= blackRatio ? '#fff' : '#000';

    const card = document.createElement('div');
    card.className = 'swatch';
    card.style.backgroundColor = hex;
    card.style.color = labelColor;

    const hexBtn = document.createElement('button');
    hexBtn.type = 'button';
    hexBtn.className = 'hex';
    hexBtn.textContent = hex;
    hexBtn.style.color = labelColor;
    hexBtn.title = 'Click to copy';
    hexBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(hex).then(() => {
        const original = hexBtn.textContent;
        hexBtn.textContent = 'Copied!';
        setTimeout(() => { hexBtn.textContent = original; }, 900);
      });
    });

    const whiteRow = document.createElement('div');
    whiteRow.className = 'contrast-row ' + (whitePass ? 'pass' : 'fail');
    whiteRow.textContent = `White text: ${whitePass ? 'Pass' : 'Fail'} (${whiteRatio.toFixed(2)})`;

    const blackRow = document.createElement('div');
    blackRow.className = 'contrast-row ' + (blackPass ? 'pass' : 'fail');
    blackRow.textContent = `Black text: ${blackPass ? 'Pass' : 'Fail'} (${blackRatio.toFixed(2)})`;

    card.appendChild(hexBtn);
    card.appendChild(whiteRow);
    card.appendChild(blackRow);
    swatchesContainer.appendChild(card);
  });

  return shades;
}
