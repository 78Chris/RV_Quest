const fs = require('fs');
const path = require('path');

const IMAGES_DIR = path.resolve(__dirname, '../printables/tokens_30mm_initiative/images_copy');
const OUTPUT_HTML = path.resolve(__dirname, '../printables/tokens_30mm_initiative/calibration_tool.html');

const files = fs.readdirSync(IMAGES_DIR).filter(f => f.endsWith('.png'));

// Each card in the calibration HTML allows visual inspection of:
// - Circular laser cut line (Red, r=49)
// - Inner score line (Blue, r=43)
// - Clipped image
// - Badge with stat
let cardsHtml = '';

files.forEach(f => {
  const name = f.replace('.png', '');
  cardsHtml += `
  <div class="card" id="card-${name}">
    <h3>${name}</h3>
    <div class="canvas-wrap">
      <svg width="150" height="150" viewBox="0 0 100 100">
        <defs>
          <clipPath id="clip-${name}">
            <circle cx="50" cy="50" r="43" />
          </clipPath>
        </defs>
        <!-- Background circle -->
        <circle cx="50" cy="50" r="49" fill="#ffffff" stroke="#ff0000" stroke-width="0.8" />
        <circle cx="50" cy="50" r="43" fill="none" stroke="#0000ff" stroke-width="0.6" stroke-dasharray="6,3" />
        <g clip-path="url(#clip-${name})">
          <image id="img-${name}" href="images_copy/${f}" x="-25" y="-10" width="150" height="200" preserveAspectRatio="xMidYMin slice" />
        </g>
        <g transform="translate(50, 77)">
          <circle cx="0" cy="0" r="14.5" fill="#ffffff" stroke="#000000" stroke-width="2" />
          <circle cx="0" cy="0" r="12" fill="none" stroke="#0000ff" stroke-width="0.5" />
          <text x="0" y="-5" font-family="'Cinzel', serif" font-size="4.2" font-weight="bold" text-anchor="middle" fill="#555555">INI</text>
          <text x="0" y="7" font-family="'Cinzel', serif" font-size="12" font-weight="900" text-anchor="middle" fill="#000000">3</text>
        </g>
      </svg>
    </div>
  </div>
  `;
});

const html = `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Initiative Token Crop Calibration</title>
  <style>
    body { background: #1c1917; color: #ede5d8; font-family: sans-serif; padding: 20px; }
    h1 { color: #f1d08a; font-family: serif; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 20px; }
    .card { background: #292524; border: 1px solid #44403c; border-radius: 8px; padding: 15px; text-align: center; }
    .card h3 { font-size: 13px; margin: 0 0 10px 0; color: #e7e5e4; word-break: break-all; }
    .canvas-wrap { display: flex; justify-content: center; }
    svg { filter: drop-shadow(0 4px 6px rgba(0,0,0,0.5)); background: #000; border-radius: 50%; }
  </style>
</head>
<body>
  <h1>RV_Quest — 30 mm Initiative Token Framing Test</h1>
  <div class="grid">
    ${cardsHtml}
  </div>
</body>
</html>
`;

fs.writeFileSync(OUTPUT_HTML, html, 'utf8');
console.log('Created calibration tool at:', OUTPUT_HTML);
