const fs = require('fs');
const zlib = require('zlib');

function checkThresholds(filePath) {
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

  // Let's print row dark count for every 50 lines up to line 600
  const rowInk = [];
  for (let y = 0; y < 600; y += 40) {
    let dark = 0;
    const lineOffset = y * stride + 1;
    for (let x = 0; x < width; x++) {
      const pxOffset = lineOffset + x * bpp;
      const r = raw[pxOffset];
      if (r < 180) dark++;
    }
    rowInk.push({ y, dark: Math.round(dark * 100 / width) + '%' });
  }
  return rowInk;
}

const IMAGES_DIR = 'RV_Quest/printables/tokens_30mm_initiative/images_copy';
console.log('Berserker:', checkThresholds(IMAGES_DIR + '/hero_berserker.png'));
console.log('Lich King:', checkThresholds(IMAGES_DIR + '/monster_lich_king.png'));
console.log('Worg:', checkThresholds(IMAGES_DIR + '/monster_wasteland_worg.png'));
console.log('Spider:', checkThresholds(IMAGES_DIR + '/monster_giant_spider.png'));
