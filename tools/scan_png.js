// Scan PNG to find non-white pixel bounding boxes or head centers
const fs = require('fs');
const zlib = require('zlib');

function getPngDimensionsAndBBox(filePath) {
  const buf = fs.readFileSync(filePath);
  let pos = 8;
  const chunks = [];
  let width = 0, height = 0;

  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    if (type === 'IHDR') {
      width = buf.readUInt32BE(pos + 8);
      height = buf.readUInt32BE(pos + 12);
    } else if (type === 'IDAT') {
      chunks.push(buf.subarray(pos + 8, pos + 8 + len));
    }
    pos += 12 + len;
  }

  // Decompress IDAT
  const compressed = Buffer.concat(chunks);
  const decompressed = zlib.inflateSync(compressed);

  // Scan scanlines (filter byte + RGBA or RGB or Gray)
  // Let's find first non-white rows and columns
  return { width, height };
}

const IMAGES_DIR = 'RV_Quest/printables/tokens_30mm_initiative/images_copy';
fs.readdirSync(IMAGES_DIR).forEach(f => {
  const info = getPngDimensionsAndBBox(IMAGES_DIR + '/' + f);
  console.log(f, info.width, info.height);
});
