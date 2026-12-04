const fs = require('fs');
const zlib = require('zlib');

function analyzeInk(filePath) {
  const buf = fs.readFileSync(filePath);
  let pos = 8;
  const chunks = [];
  let width = 0, height = 0, colorType = 0;

  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    if (type === 'IHDR') {
      width = buf.readUInt32BE(pos + 8);
      height = buf.readUInt32BE(pos + 12);
      colorType = buf.readUInt8(pos + 17);
    } else if (type === 'IDAT') {
      chunks.push(buf.subarray(pos + 8, pos + 8 + len));
    }
    pos += 12 + len;
  }

  const raw = zlib.inflateSync(Buffer.concat(chunks));
  const bpp = colorType === 6 ? 4 : (colorType === 2 ? 3 : 1);
  const stride = 1 + width * bpp;

  // Let's compute dark pixel count per row and per col (ignoring extreme 5px borders if any)
  const rowInk = new Array(height).fill(0);
  const colInk = new Array(width).fill(0);

  for (let y = 10; y < height - 10; y++) {
    const lineOffset = y * stride + 1;
    for (let x = 10; x < width - 10; x++) {
      const pxOffset = lineOffset + x * bpp;
      const r = raw[pxOffset];
      const g = bpp >= 3 ? raw[pxOffset + 1] : r;
      const b = bpp >= 3 ? raw[pxOffset + 2] : r;
      // dark pixel
      if (r < 180 && g < 180 && b < 180) {
        rowInk[y]++;
        colInk[x]++;
      }
    }
  }

  // Find first significant ink row (start of head/helmet)
  let headY = 0;
  for (let y = 10; y < height * 0.7; y++) {
    if (rowInk[y] > width * 0.05) { // at least 5% dark pixels
      headY = y;
      break;
    }
  }

  // Find center of mass of X in the upper body (headY to headY + 350)
  let sumX = 0, count = 0;
  for (let y = headY; y < Math.min(height, headY + 350); y++) {
    const lineOffset = y * stride + 1;
    for (let x = 10; x < width - 10; x++) {
      const pxOffset = lineOffset + x * bpp;
      const r = raw[pxOffset];
      if (r < 180) {
        sumX += x;
        count++;
      }
    }
  }
  const centerX = count > 0 ? Math.round(sumX / count) : Math.round(width / 2);

  return { width, height, headY, centerX };
}

const IMAGES_DIR = 'RV_Quest/printables/tokens_30mm_initiative/images_copy';
const profiles = {};
fs.readdirSync(IMAGES_DIR).forEach(f => {
  if (f.endsWith('.png')) {
    profiles[f] = analyzeInk(IMAGES_DIR + '/' + f);
    console.log(f, profiles[f]);
  }
});
fs.writeFileSync('RV_Quest/tools/ink_profiles.json', JSON.stringify(profiles, null, 2));
