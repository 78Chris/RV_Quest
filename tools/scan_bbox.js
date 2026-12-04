const fs = require('fs');
const zlib = require('zlib');

function scanImage(filePath) {
  const buf = fs.readFileSync(filePath);
  let pos = 8;
  const chunks = [];
  let width = 0, height = 0, bitDepth = 0, colorType = 0;

  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    if (type === 'IHDR') {
      width = buf.readUInt32BE(pos + 8);
      height = buf.readUInt32BE(pos + 12);
      bitDepth = buf.readUInt8(pos + 16);
      colorType = buf.readUInt8(pos + 17);
    } else if (type === 'IDAT') {
      chunks.push(buf.subarray(pos + 8, pos + 8 + len));
    }
    pos += 12 + len;
  }

  const raw = zlib.inflateSync(Buffer.concat(chunks));
  // Bytes per pixel: colorType 6 = RGBA (4 bpp), 2 = RGB (3 bpp), 0 = Grayscale (1 bpp)
  const bpp = colorType === 6 ? 4 : (colorType === 2 ? 3 : 1);
  const stride = 1 + width * bpp;

  // Let's find top-most, bottom-most, left-most, right-most non-white pixels (where r < 240 or g < 240 or b < 240)
  let minY = height, maxY = 0, minX = width, maxX = 0;

  for (let y = 0; y < height; y++) {
    const lineOffset = y * stride + 1; // skip filter byte
    for (let x = 0; x < width; x++) {
      const pxOffset = lineOffset + x * bpp;
      const r = raw[pxOffset];
      const g = bpp >= 3 ? raw[pxOffset + 1] : r;
      const b = bpp >= 3 ? raw[pxOffset + 2] : r;
      const a = colorType === 6 ? raw[pxOffset + 3] : 255;

      // Check if pixel is dark/non-white and visible
      if (a > 30 && (r < 230 || g < 230 || b < 230)) {
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
      }
    }
  }

  return { width, height, minX, maxX, minY, maxY };
}

const IMAGES_DIR = 'RV_Quest/printables/tokens_30mm_initiative/images_copy';
const results = {};
fs.readdirSync(IMAGES_DIR).forEach(f => {
  if (f.endsWith('.png')) {
    results[f] = scanImage(IMAGES_DIR + '/' + f);
    console.log(f, JSON.stringify(results[f]));
  }
});
fs.writeFileSync('RV_Quest/tools/bbox_results.json', JSON.stringify(results, null, 2));
