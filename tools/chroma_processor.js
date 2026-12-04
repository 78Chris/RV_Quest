const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

// CRC32 table for PNG generation
const crcTable = [];
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = ((c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1));
  }
  crcTable[n] = c >>> 0;
}
function crc32(buf) {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < buf.length; i++) {
    c = crcTable[(c ^ buf[i]) & 0xFF] ^ (c >>> 8);
  }
  return (c ^ 0xFFFFFFFF) >>> 0;
}

function processChromaPng(inFile, outFile) {
  if (fs.existsSync(outFile)) return outFile;
  const buf = fs.readFileSync(inFile);
  let offset = 8;
  let width, height;
  const idatChunks = [];
  while (offset < buf.length) {
    const len = buf.readUInt32BE(offset);
    const type = buf.toString('latin1', offset + 4, offset + 8);
    if (type === 'IHDR') {
      width = buf.readUInt32BE(offset + 8);
      height = buf.readUInt32BE(offset + 12);
    } else if (type === 'IDAT') {
      idatChunks.push(buf.subarray(offset + 8, offset + 8 + len));
    }
    offset += 12 + len;
  }
  const decompressed = zlib.inflateSync(Buffer.concat(idatChunks));
  const rowLen = 1 + width * 3;
  
  const rgb = Buffer.alloc(width * height * 3);
  const prevRow = Buffer.alloc(width * 3);
  const curRow = Buffer.alloc(width * 3);
  
  for (let y = 0; y < height; y++) {
    const filter = decompressed[y * rowLen];
    const srcStart = y * rowLen + 1;
    for (let x = 0; x < width * 3; x++) {
      const raw = decompressed[srcStart + x];
      const a = (x >= 3) ? curRow[x - 3] : 0;
      const b = prevRow[x];
      const c = (x >= 3) ? prevRow[x - 3] : 0;
      let val = 0;
      if (filter === 0) val = raw;
      else if (filter === 1) val = (raw + a) & 0xFF;
      else if (filter === 2) val = (raw + b) & 0xFF;
      else if (filter === 3) val = (raw + Math.floor((a + b) / 2)) & 0xFF;
      else if (filter === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a);
        const pb = Math.abs(p - b);
        const pc = Math.abs(p - c);
        let pr = (pa <= pb && pa <= pc) ? a : (pb <= pc ? b : c);
        val = (raw + pr) & 0xFF;
      }
      curRow[x] = val;
    }
    curRow.copy(rgb, y * width * 3);
    curRow.copy(prevRow);
  }

  const outRowLen = 1 + width * 4;
  const outRaw = Buffer.alloc(height * outRowLen);
  for (let y = 0; y < height; y++) {
    outRaw[y * outRowLen] = 0;
    const outOffset = y * outRowLen + 1;
    const inOffset = y * width * 3;
    for (let x = 0; x < width; x++) {
      const r = rgb[inOffset + x * 3];
      const g = rgb[inOffset + x * 3 + 1];
      const b = rgb[inOffset + x * 3 + 2];
      let a = 255;
      if (r > 240 && g > 240 && b > 240) {
        a = 0;
      } else if (r > 215 && g > 215 && b > 215) {
        const avg = (r + g + b) / 3;
        a = Math.max(0, Math.min(255, Math.round((240 - avg) / 25 * 255)));
      }
      outRaw[outOffset + x * 4] = r;
      outRaw[outOffset + x * 4 + 1] = g;
      outRaw[outOffset + x * 4 + 2] = b;
      outRaw[outOffset + x * 4 + 3] = a;
    }
  }

  const deflated = zlib.deflateSync(outRaw);

  function makeChunk(type, data) {
    const tBuf = Buffer.from(type, 'latin1');
    const lenBuf = Buffer.alloc(4);
    lenBuf.writeUInt32BE(data.length, 0);
    const crcBuf = Buffer.alloc(4);
    crcBuf.writeUInt32BE(crc32(Buffer.concat([tBuf, data])), 0);
    return Buffer.concat([lenBuf, tBuf, data, crcBuf]);
  }

  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4);
  ihdrData[8] = 8;
  ihdrData[9] = 6;
  ihdrData[10] = 0;
  ihdrData[11] = 0;
  ihdrData[12] = 0;

  const outBuf = Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    makeChunk('IHDR', ihdrData),
    makeChunk('IDAT', deflated),
    makeChunk('IEND', Buffer.alloc(0))
  ]);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, outBuf);
  return outFile;
}

module.exports = { processChromaPng };
