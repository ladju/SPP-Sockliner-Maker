/* ==========================================================================
   SPP SOCKLINER MAKER — ZERO-DEPENDENCY TECHPACK PICTURE & COLORO AUTO-CROPPER
   Automatically extracts & crops BOTH:
   1) The Sockliner Picture (heel contour + logo artwork) from the techpack
   2) The Coloro Swatch bar (Color name + COLORO code + color fill) from the techpack
   Supports vector PDF techpacks, embedded PDF images, and techpack page screenshots.
   ========================================================================== */

(function () {
  'use strict';

  async function inflateZlibStream(uint8) {
    if (typeof DecompressionStream === 'undefined') return null;
    for (const fmt of ['deflate', 'deflate-raw']) {
      try {
        const ds = new DecompressionStream(fmt);
        const writer = ds.writable.getWriter();
        writer.write(uint8);
        writer.close();
        const reader = ds.readable.getReader();
        const chunks = [];
        let total = 0;
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          chunks.push(value);
          total += value.length;
        }
        const out = new Uint8Array(total);
        let offset = 0;
        for (const ch of chunks) {
          out.set(ch, offset);
          offset += ch.length;
        }
        return out;
      } catch (e) {
        // try next framing
      }
    }
    return null;
  }

  function decodePdfLiteralString(raw) {
    let out = '';
    for (let i = 0; i < raw.length; i++) {
      const ch = raw[i];
      if (ch === '\\' && i + 1 < raw.length) {
        const nxt = raw[++i];
        if (nxt === 'n') out += '\n';
        else if (nxt === 'r') out += '\r';
        else if (nxt === 't') out += '\t';
        else if (nxt === 'b') out += '\b';
        else if (nxt === 'f') out += '\f';
        else if (nxt === '(' || nxt === ')' || nxt === '\\') out += nxt;
        else if (/[0-7]/.test(nxt)) {
          let oct = nxt;
          if (i + 1 < raw.length && /[0-7]/.test(raw[i + 1])) oct += raw[++i];
          if (i + 1 < raw.length && /[0-7]/.test(raw[i + 1])) oct += raw[++i];
          const code = parseInt(oct, 8);
          out += (code === 31 || code === 173) ? '-' : String.fromCharCode(code);
        } else {
          out += nxt;
        }
      } else {
        const code = ch.charCodeAt(0);
        if (code === 31 || code === 173) out += '-';
        else if (code === 146 || code === 145) out += "'";
        else if (code === 147 || code === 148) out += '"';
        else out += ch;
      }
    }
    return out;
  }

  function decodePdfHexString(hex) {
    const clean = hex.replace(/\s+/g, '');
    if (!clean) return '';
    if (/^feff/i.test(clean) && clean.length >= 8) {
      let s = '';
      for (let i = 4; i + 3 < clean.length; i += 4) {
        s += String.fromCharCode(parseInt(clean.slice(i, i + 4), 16));
      }
      return s;
    }
    let s = '';
    const padded = clean.length % 2 === 1 ? clean + '0' : clean;
    for (let i = 0; i < padded.length; i += 2) {
      const code = parseInt(padded.slice(i, i + 2), 16);
      if (code === 31 || code === 173) s += '-';
      else if (code >= 32 && code <= 126) s += String.fromCharCode(code);
    }
    return s;
  }

  function cmykToHex(c, m, y, k) {
    const r = Math.round(255 * (1 - Math.min(1, c * 0.92 + k * 0.85)) * (1 - k * 0.15));
    const g = Math.round(255 * (1 - Math.min(1, m * 0.95 + k * 0.85)) * (1 - k * 0.15));
    const b = Math.round(255 * (1 - Math.min(1, y * 0.92 + k * 0.85)) * (1 - k * 0.15));
    return '#' + [r, g, b].map(v => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')).join('');
  }

  function rgbToHex(r, g, b) {
    return '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v * 255))).toString(16).padStart(2, '0')).join('');
  }

  function parsePositionedTextFromStream(decText, objNum) {
    const runs = [];
    const btRe = /BT([\s\S]*?)ET/g;
    let btm;
    while ((btm = btRe.exec(decText)) !== null) {
      const block = btm[1];
      let curX = 0;
      let curY = 0;
      const lines = block.split(/\r?\n/);
      for (const line of lines) {
        const tm = line.match(/([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+Tm\b/);
        if (tm) {
          curX = parseFloat(tm[5]) || 0;
          curY = parseFloat(tm[6]) || 0;
        }
        const td = line.match(/([-\d.]+)\s+([-\d.]+)\s+T[dD]\b/);
        if (td) {
          curX += parseFloat(td[1]) || 0;
          curY += parseFloat(td[2]) || 0;
        }

        const tjArr = line.match(/\[([\s\S]*?)\]\s*TJ\b/);
        if (tjArr) {
          const strParts = tjArr[1].match(/\((?:\\.|[^\\()])*\)|<[0-9a-fA-F\s]+>/g) || [];
          let combined = '';
          for (const sp of strParts) {
            if (sp.startsWith('(')) combined += decodePdfLiteralString(sp.slice(1, -1));
            else if (sp.startsWith('<')) combined += decodePdfHexString(sp.slice(1, -1));
          }
          if (combined.trim()) {
            runs.push({ objNum, x: curX, y: curY, text: combined });
          }
          continue;
        }

        const tjSingle = line.match(/\(((?:\\.|[^\\()])*)\)\s*Tj\b/);
        if (tjSingle) {
          const txt = decodePdfLiteralString(tjSingle[1]);
          if (txt.trim()) {
            runs.push({ objNum, x: curX, y: curY, text: txt });
          }
          continue;
        }

        const tjHex = line.match(/<([0-9a-fA-F\s]+)>\s*Tj\b/);
        if (tjHex) {
          const txt = decodePdfHexString(tjHex[1]);
          if (txt.trim()) {
            runs.push({ objNum, x: curX, y: curY, text: txt });
          }
        }
      }
    }
    return runs;
  }

  function extractSwatchRectFills(decText) {
    const rects = [];
    let curFillHex = null;
    const lines = decText.split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      const ln = lines[i].trim();
      const cmyk = ln.match(/^([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+k$/);
      if (cmyk) {
        const c = parseFloat(cmyk[1]);
        const m = parseFloat(cmyk[2]);
        const y = parseFloat(cmyk[3]);
        const k = parseFloat(cmyk[4]);
        if (!(c === 0 && m === 0 && y === 0 && (k === 0 || k === 1))) {
          curFillHex = cmykToHex(c, m, y, k);
        } else {
          curFillHex = null;
        }
        continue;
      }
      const rgb = ln.match(/^([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+rg$/);
      if (rgb) {
        const r = parseFloat(rgb[1]);
        const g = parseFloat(rgb[2]);
        const b = parseFloat(rgb[3]);
        if (!(r > 0.96 && g > 0.96 && b > 0.96)) {
          curFillHex = rgbToHex(r, g, b);
        } else {
          curFillHex = null;
        }
        continue;
      }
      const reMatch = ln.match(/^([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+re$/);
      if (reMatch && curFillHex) {
        const x = parseFloat(reMatch[1]);
        const y = parseFloat(reMatch[2]);
        const w = parseFloat(reMatch[3]);
        const h = parseFloat(reMatch[4]);
        const xMin = Math.min(x, x + w);
        const xMax = Math.max(x, x + w);
        const yMin = Math.min(y, y + h);
        const yMax = Math.max(y, y + h);
        if ((xMax - xMin) >= 20 && (xMax - xMin) <= 220 && (yMax - yMin) >= 5 && (yMax - yMin) <= 45) {
          rects.push({ xMin, xMax, yMin, yMax, hex: curFillHex });
        }
      }
    }
    return rects;
  }

  // Render & crop vector sockliner picture (excluding "INSERT" header & bottom swatch bar)
  function cropVectorSocklinerPictureFromStream(decText, insertRun) {
    if (!decText || !insertRun) return null;
    const xMinBox = insertRun.x - 40;
    const xMaxBox = insertRun.x + 85;
    // Exclude top title ("INSERT") and bottom Coloro swatch bar below heel
    const yMinBox = insertRun.y - 105;
    const yMaxBox = insertRun.y - 12;

    const ops = [];
    let curFill = '#ffffff';
    let curStroke = '#1e293b';
    let curLineW = 1;
    let tx = 0;
    let ty = 0;
    let inSubGroup = false;
    let curPath = [];

    const lines = decText.split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      const ln = lines[i].trim();
      if (!ln) continue;

      if (ln === 'q') {
        inSubGroup = true;
        continue;
      }
      if (ln === 'Q') {
        inSubGroup = false;
        tx = 0;
        ty = 0;
        curPath = [];
        continue;
      }

      const cmykFill = ln.match(/^([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+k$/);
      if (cmykFill) {
        const c = parseFloat(cmykFill[1]);
        const m = parseFloat(cmykFill[2]);
        const y = parseFloat(cmykFill[3]);
        const k = parseFloat(cmykFill[4]);
        curFill = (c === 0 && m === 0 && y === 0 && k === 0) ? '#ffffff' : cmykToHex(c, m, y, k);
        continue;
      }
      const cmykStroke = ln.match(/^([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+K$/);
      if (cmykStroke) {
        curStroke = cmykToHex(
          parseFloat(cmykStroke[1]),
          parseFloat(cmykStroke[2]),
          parseFloat(cmykStroke[3]),
          parseFloat(cmykStroke[4])
        );
        continue;
      }
      const wMatch = ln.match(/^([-\d.]+)\s+w$/);
      if (wMatch) {
        curLineW = Math.max(0.4, parseFloat(wMatch[1]) || 1);
        continue;
      }

      const cmMatch = ln.match(/^1\s+0\s+0\s+1\s+([-\d.]+)\s+([-\d.]+)\s+cm$/);
      if (cmMatch && inSubGroup) {
        tx = parseFloat(cmMatch[1]);
        ty = parseFloat(cmMatch[2]);
        curPath = [];
        continue;
      }

      const insideZone = (tx >= xMinBox && tx <= xMaxBox && ty >= yMinBox && ty <= yMaxBox);
      if (!insideZone) continue;

      const mOp = ln.match(/^([-\d.]+)\s+([-\d.]+)\s+m$/);
      if (mOp) {
        curPath.push({ op: 'M', x: tx + parseFloat(mOp[1]), y: ty + parseFloat(mOp[2]) });
        continue;
      }
      const lOp = ln.match(/^([-\d.]+)\s+([-\d.]+)\s+l$/);
      if (lOp) {
        curPath.push({ op: 'L', x: tx + parseFloat(lOp[1]), y: ty + parseFloat(lOp[2]) });
        continue;
      }
      const cOp = ln.match(/^([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+c$/);
      if (cOp) {
        curPath.push({
          op: 'C',
          x1: tx + parseFloat(cOp[1]), y1: ty + parseFloat(cOp[2]),
          x2: tx + parseFloat(cOp[3]), y2: ty + parseFloat(cOp[4]),
          x: tx + parseFloat(cOp[5]), y: ty + parseFloat(cOp[6])
        });
        continue;
      }
      const vOp = ln.match(/^([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+v$/);
      if (vOp) {
        const last = curPath[curPath.length - 1] || { x: tx, y: ty };
        curPath.push({
          op: 'C',
          x1: last.x, y1: last.y,
          x2: tx + parseFloat(vOp[1]), y2: ty + parseFloat(vOp[2]),
          x: tx + parseFloat(vOp[3]), y: ty + parseFloat(vOp[4])
        });
        continue;
      }
      const yOp = ln.match(/^([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+y$/);
      if (yOp) {
        const x2 = tx + parseFloat(yOp[1]);
        const y2 = ty + parseFloat(yOp[2]);
        const x3 = tx + parseFloat(yOp[3]);
        const y3 = ty + parseFloat(yOp[4]);
        curPath.push({ op: 'C', x1: x2, y1: y2, x2: x3, y2: y3, x: x3, y: y3 });
        continue;
      }
      if (ln === 'h') {
        curPath.push({ op: 'Z' });
        continue;
      }
      if (/^(f|f\*|F|S|s|B|b)$/.test(ln) && curPath.length > 1) {
        ops.push({
          path: curPath.slice(),
          paint: ln,
          fill: curFill,
          stroke: curStroke,
          lineW: curLineW
        });
        curPath = [];
      }
    }

    if (ops.length < 2) return null;

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const item of ops) {
      for (const seg of item.path) {
        if (seg.x !== undefined) {
          if (seg.x < minX) minX = seg.x;
          if (seg.x > maxX) maxX = seg.x;
        }
        if (seg.y !== undefined) {
          if (seg.y < minY) minY = seg.y;
          if (seg.y > maxY) maxY = seg.y;
        }
      }
    }
    if (!Number.isFinite(minX) || (maxX - minX) < 12 || (maxY - minY) < 20) return null;

    const pad = 12;
    const scale = 3.5;
    const cw = Math.round((maxX - minX) * scale + pad * 2);
    const ch = Math.round((maxY - minY) * scale + pad * 2);
    const canvas = document.createElement('canvas');
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, cw, ch);

    const mapX = (px) => pad + (px - minX) * scale;
    const mapY = (py) => pad + (maxY - py) * scale;

    for (const item of ops) {
      ctx.beginPath();
      for (const seg of item.path) {
        if (seg.op === 'M') ctx.moveTo(mapX(seg.x), mapY(seg.y));
        else if (seg.op === 'L') ctx.lineTo(mapX(seg.x), mapY(seg.y));
        else if (seg.op === 'C') {
          ctx.bezierCurveTo(
            mapX(seg.x1), mapY(seg.y1),
            mapX(seg.x2), mapY(seg.y2),
            mapX(seg.x), mapY(seg.y)
          );
        } else if (seg.op === 'Z') {
          ctx.closePath();
        }
      }
      if (/f|F|B|b/.test(item.paint)) {
        ctx.fillStyle = item.fill;
        ctx.fill();
      }
      if (/S|s|B|b/.test(item.paint)) {
        ctx.strokeStyle = item.stroke;
        ctx.lineWidth = Math.max(1.2, item.lineW * scale * 0.75);
        ctx.stroke();
      }
    }

    return canvas.toDataURL('image/png');
  }

  // Return null for synthetic vector text overlay so app.js renders a crisp, non-overlapping
  // Coloro swatch banner from the detected Coloro name, code & hex (or uses a real raster swatch crop).
  function cropVectorColoroSwatchFromStream() {
    return null;
  }

  // Automatically crop ONLY the Sockliner heel contour + logo from a techpack screenshot/image
  // (removing top "INSERT" text, bottom "HEAT TRANSFER:" text, and bottom Coloro bar) and sample swatchHex.
  function cropTechpackImageRegions(dataUrl) {
    return new Promise((resolve) => {
      if (!dataUrl) {
        resolve({ coloroCropDataUrl: null, socklinerCropDataUrl: null, swatchHex: null });
        return;
      }
      const img = new Image();
      img.onload = () => {
        try {
          const w = img.naturalWidth || img.width;
          const h = img.naturalHeight || img.height;
          if (!w || !h) {
            resolve({ coloroCropDataUrl: null, socklinerCropDataUrl: null, swatchHex: null });
            return;
          }

          const cv = document.createElement('canvas');
          cv.width = w;
          cv.height = h;
          const ctx = cv.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          const data = ctx.getImageData(0, 0, w, h).data;

          // Scan each horizontal row y for:
          // (a) any non-white ink pixel (lum < 0.88)
          // (b) colored swatch bar pixels (saturated or medium-dark chromatic pixels)
          const rowInkCount = new Int32Array(h);
          const rowColoredCount = new Int32Array(h);
          for (let y = 0; y < h; y++) {
            let ink = 0;
            let colored = 0;
            for (let x = 0; x < w; x++) {
              const idx = (y * w + x) * 4;
              if (data[idx + 3] < 80) continue;
              const r = data[idx], g = data[idx + 1], b = data[idx + 2];
              const max = Math.max(r, g, b), min = Math.min(r, g, b);
              const sat = max === 0 ? 0 : (max - min) / max;
              const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
              if (lum < 0.88) ink++;
              if ((sat >= 0.20 && lum > 0.14 && lum < 0.92) || (lum < 0.70 && max - min > 18)) {
                colored++;
              }
            }
            rowInkCount[y] = ink;
            rowColoredCount[y] = colored;
          }

          // Split image into vertical ink bands separated by blank white rows
          const inkBands = [];
          let bStart = -1;
          for (let y = 0; y < h; y++) {
            if (rowInkCount[y] >= 2) {
              if (bStart === -1) bStart = y;
            } else if (bStart !== -1) {
              if (y - bStart >= 3) inkBands.push({ y0: bStart, y1: y - 1, height: y - bStart });
              bStart = -1;
            }
          }
          if (bStart !== -1 && h - bStart >= 3) {
            inkBands.push({ y0: bStart, y1: h - 1, height: h - bStart });
          }

          // Find a compact horizontal Coloro swatch bar band near the bottom
          let bestSwatchBand = null;
          let curStart = -1;
          const minBarWidth = Math.max(18, Math.round(w * 0.22));
          for (let y = 0; y < h; y++) {
            if (rowColoredCount[y] >= minBarWidth) {
              if (curStart === -1) curStart = y;
            } else if (curStart !== -1) {
              const bandH = y - curStart;
              if (bandH >= 10 && bandH <= Math.round(h * 0.24) && curStart > h * 0.50) {
                bestSwatchBand = { y0: curStart, y1: y - 1 };
              }
              curStart = -1;
            }
          }
          if (curStart !== -1) {
            const bandH = h - curStart;
            if (bandH >= 10 && bandH <= Math.round(h * 0.24) && curStart > h * 0.50) {
              bestSwatchBand = { y0: curStart, y1: h - 1 };
            }
          }

          // Crop tightly to exact band bounds and add clean white padding around it
          // so adjacent text bands ("INSERT", "HEAT TRANSFER:") can NEVER bleed into the crop!
          const cropCanvasBox = (x0, y0, x1, y1, pad = 6) => {
            const sx = Math.max(0, Math.floor(x0));
            const sy = Math.max(0, Math.floor(y0));
            const sw = Math.min(w, Math.ceil(x1 + 1)) - sx;
            const sh = Math.min(h, Math.ceil(y1 + 1)) - sy;
            if (sw < 16 || sh < 16) return null;
            const out = document.createElement('canvas');
            out.width = sw + pad * 2;
            out.height = sh + pad * 2;
            const octx = out.getContext('2d');
            octx.fillStyle = '#ffffff';
            octx.fillRect(0, 0, out.width, out.height);
            octx.drawImage(cv, sx, sy, sw, sh, pad, pad, sw, sh);
            return out.toDataURL('image/png');
          };

          let coloroCropDataUrl = null;
          let swatchHex = null;
          if (bestSwatchBand) {
            let sx0 = w, sx1 = 0;
            const buckets = new Map();
            for (let y = bestSwatchBand.y0; y <= bestSwatchBand.y1; y++) {
              for (let x = 0; x < w; x++) {
                const idx = (y * w + x) * 4;
                const r = data[idx], g = data[idx + 1], b = data[idx + 2];
                const max = Math.max(r, g, b), min = Math.min(r, g, b);
                const sat = max === 0 ? 0 : (max - min) / max;
                const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
                if ((sat >= 0.20 && lum > 0.14 && lum < 0.88) || (lum < 0.70 && max - min > 18)) {
                  if (x < sx0) sx0 = x;
                  if (x > sx1) sx1 = x;
                  const key = ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3);
                  let bkt = buckets.get(key);
                  if (!bkt) {
                    bkt = { count: 0, rSum: 0, gSum: 0, bSum: 0 };
                    buckets.set(key, bkt);
                  }
                  bkt.count++;
                  bkt.rSum += r;
                  bkt.gSum += g;
                  bkt.bSum += b;
                }
              }
            }
            if (sx1 > sx0) {
              coloroCropDataUrl = cropCanvasBox(sx0, bestSwatchBand.y0, sx1, bestSwatchBand.y1, 2);
            }
            let bestBkt = null;
            for (const bkt of buckets.values()) {
              if (!bestBkt || bkt.count > bestBkt.count) bestBkt = bkt;
            }
            if (bestBkt && bestBkt.count > 0) {
              const rr = Math.round(bestBkt.rSum / bestBkt.count);
              const gg = Math.round(bestBkt.gSum / bestBkt.count);
              const bb = Math.round(bestBkt.bSum / bestBkt.count);
              swatchHex = '#' + [rr, gg, bb].map(v => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')).join('');
            }
          }

          // The sockliner heel contour is always the TALLEST vertical ink band (typically 40%–85% of height).
          // Separating it from short text bands above ("INSERT") and below ("HEAT TRANSFER:" + Coloro bar)
          // produces a crisp heel-only crop!
          let socklinerCropDataUrl = null;
          if (inkBands.length >= 2) {
            const tallest = inkBands.reduce((a, b) => (b.height > a.height ? b : a), inkBands[0]);
            if (tallest.height >= h * 0.30) {
              let lx0 = w, lx1 = 0;
              for (let y = tallest.y0; y <= tallest.y1; y++) {
                for (let x = 0; x < w; x++) {
                  const idx = (y * w + x) * 4;
                  if (data[idx + 3] < 80) continue;
                  const r = data[idx], g = data[idx + 1], b = data[idx + 2];
                  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
                  if (lum < 0.88) {
                    if (x < lx0) lx0 = x;
                    if (x > lx1) lx1 = x;
                  }
                }
              }
              if (lx1 > lx0) {
                socklinerCropDataUrl = cropCanvasBox(lx0, tallest.y0, lx1, tallest.y1, 6);
              }
            }
          }

          resolve({ coloroCropDataUrl, socklinerCropDataUrl, swatchHex });
        } catch (err) {
          resolve({ coloroCropDataUrl: null, socklinerCropDataUrl: null, swatchHex: null });
        }
      };
      img.onerror = () => resolve({ coloroCropDataUrl: null, socklinerCropDataUrl: null, swatchHex: null });
      img.src = dataUrl;
    });
  }

  function bytesToDataUrl(bytes, mime) {
    let bin = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return `data:${mime};base64,${btoa(bin)}`;
  }

  async function extractPdfContent(arrayBuffer) {
    const bytes = new Uint8Array(arrayBuffer);
    const latin1 = new TextDecoder('latin1').decode(bytes);
    const utf8Decoder = new TextDecoder('utf-8', { fatal: false });

    const objRe = /(\d+)\s+\d+\s+obj\b/g;
    const objStarts = [];
    let om;
    while ((om = objRe.exec(latin1)) !== null) {
      objStarts.push({ objNum: Number(om[1]), endHdr: om.index + om[0].length, start: om.index });
    }

    const allRuns = [];
    const embeddedImages = [];
    let primaryContentStream = '';
    let swatchRects = [];

    for (let i = 0; i < objStarts.length; i++) {
      const cur = objStarts[i];
      const nextStart = i + 1 < objStarts.length ? objStarts[i + 1].start : latin1.length;
      const objSliceStr = latin1.slice(cur.endHdr, nextStart);
      const sm = objSliceStr.match(/<<([\s\S]*?)>>\s*stream\r?\n/);
      if (!sm) continue;

      const dict = sm[1];
      const streamStart = cur.endHdr + sm.index + sm[0].length;
      const endIdx = latin1.indexOf('endstream', streamStart);
      if (endIdx === -1 || endIdx > nextStart) continue;

      let streamEnd = endIdx;
      if (bytes[streamEnd - 1] === 0x0a) streamEnd--;
      if (bytes[streamEnd - 1] === 0x0d) streamEnd--;
      if (streamEnd <= streamStart) continue;

      const rawBytes = bytes.subarray(streamStart, streamEnd);
      const isImage = /\/Subtype\s*\/Image\b/.test(dict);
      const isDCT = /\/Filter\s*(?:\[\s*)?\/DCTDecode\b/.test(dict);
      const isFlate = /\/Filter\s*(?:\[\s*)?\/FlateDecode\b/.test(dict) && !/\/ASCII85Decode\b/.test(dict);

      if (isImage) {
        const wMatch = dict.match(/\/Width\s+(\d+)/);
        const hMatch = dict.match(/\/Height\s+(\d+)/);
        const w = wMatch ? Number(wMatch[1]) : 0;
        const h = hMatch ? Number(hMatch[1]) : 0;
        if (isDCT && w >= 45 && h >= 45 && w <= 2200 && h <= 2200 && rawBytes.length > 400) {
          embeddedImages.push({
            width: w,
            height: h,
            area: w * h,
            dataUrl: bytesToDataUrl(rawBytes, 'image/jpeg')
          });
        }
        continue;
      }

      let decText = '';
      if (isFlate) {
        const inflated = await inflateZlibStream(rawBytes);
        if (inflated) {
          decText = utf8Decoder.decode(inflated);
        }
      } else if (!/\/Filter\b/.test(dict)) {
        decText = utf8Decoder.decode(rawBytes);
      }

      if (decText && decText.includes('BT') && (decText.includes('Tj') || decText.includes('TJ'))) {
        const runs = parsePositionedTextFromStream(decText, cur.objNum);
        if (runs.length) {
          allRuns.push(...runs);
          if (decText.length > primaryContentStream.length) {
            primaryContentStream = decText;
          }
        }
      }
    }

    if (primaryContentStream) {
      swatchRects = extractSwatchRectFills(primaryContentStream);
    }

    return { runs: allRuns, images: embeddedImages, primaryContentStream, swatchRects };
  }

  const NB_COLORO_HEX_MAP = {
    '147-64-24': '#de88b9', // RASPBERRY
    '147-82-14': '#eba8c8', // LIGHT RASPBERRY
    '152-64-30': '#f45d96', // SIGNAL PINK
    '134-52-27': '#8b5fbf', // VIOLET CRUSH
    '145-17-00': '#18181b', // BLACK
    '000-73-00': '#b8bdc4', // BRIGHTON GREY
    '010-35-35': '#9e2332', // TEAM RED
    '127-48-17': '#4b5b73', // RAINSHADOW
    '055-87-30': '#4eb86b'  // MICRO GREEN
  };

  async function parseNewBalanceTechpackData(extracted, fileName = '') {
    const { runs, images, primaryContentStream, swatchRects } = extracted;
    const allTexts = runs.map(r => r.text.trim()).filter(Boolean);
    const upperJoined = allTexts.join(' | ').toUpperCase();

    // 1. Detect PRODUCT / MODEL
    let modelName = '';
    for (const t of allTexts) {
      const up = t.trim().toUpperCase();
      const mKidsFirst = up.match(/^KIDS\s+(\d{3,4}L?)$/);
      if (mKidsFirst) {
        modelName = `KIDS ${mKidsFirst[1]}`;
        break;
      }
      const mKidsAfter = up.match(/^(\d{3,4}L?)\s+KIDS$/);
      if (mKidsAfter) {
        modelName = `KIDS ${mKidsAfter[1]}`;
        break;
      }
    }
    if (!modelName) {
      const mFromText = upperJoined.match(/\b(\d{3,4}L?)\s+KIDS\b/) || upperJoined.match(/\bKIDS\s+(\d{3,4}L?)\b/);
      if (mFromText) modelName = `KIDS ${mFromText[1]}`;
      else {
        const fnNum = fileName.toUpperCase().match(/\b(574|603|9060|204L|327|530|550|1906)\b/);
        if (fnNum) modelName = /KIDS|G\d{3}|P\d{3}|I\d{3}/.test(upperJoined) ? `KIDS ${fnNum[1]}` : fnNum[1];
      }
    }

    // 2. Detect INTRO / SEASON
    let season = '';
    for (const t of allTexts) {
      const up = t.trim().toUpperCase();
      if (/^[SF][12]?\d{2}$/.test(up) || /^[SF][12]-\d{2}$/.test(up)) {
        season = up;
        break;
      }
    }
    if (!season) {
      const seasonMatch = upperJoined.match(/\b([SF][12]?\d{2}|[SF][12]-\d{2})\b/);
      if (seasonMatch) season = seasonMatch[1];
    }

    // 3. Detect PROTO ROUND / STAGE
    let stage = '';
    for (const t of allTexts) {
      const up = t.trim().toUpperCase();
      if (up === '1ST' || up === 'GTM 1') { stage = 'GTM 1'; break; }
      if (up === '2ND' || up === 'GTM 2') { stage = 'GTM 2'; break; }
      if (up === 'LINE CFM') { stage = 'LINE CFM'; break; }
      if (up === 'PROD CFM') { stage = 'PROD CFM'; break; }
    }
    if (!stage) {
      if (/\bLINE\s*CFM\b/.test(upperJoined)) stage = 'LINE CFM';
      else if (/\bPROD\s*CFM\b/.test(upperJoined)) stage = 'PROD CFM';
      else if (/\bGTM\s*2\b|\b2ND\b/.test(upperJoined)) stage = 'GTM 2';
      else if (/\bGTM\s*1\b|\b1ST\b/.test(upperJoined)) stage = 'GTM 1';
    }

    // 4. Detect ART# / ITEM# codes
    const rawArtCandidates = new Set();
    const artRe = /\b([GPIMWU]\d{3,4}[A-Z0-9]{0,5}(?:\/[A-Z0-9]{2,5})?)\b/g;
    let am;
    while ((am = artRe.exec(upperJoined)) !== null) {
      const code = am[1];
      if (/^(FTW|SYN|TXT|LEA|THP|SBS|OS|KNT|LW|SJW|YK)/.test(code)) continue;
      rawArtCandidates.add(code);
    }
    const allArtList = Array.from(rawArtCandidates);
    const fullArticles = allArtList.filter(a => a.length > 5);
    const articles = fullArticles.length ? fullArticles : allArtList;

    // 5. Spatially pair Coloro codes + names + swatch fills
    const colorEntries = [];
    const codeRuns = runs.filter(r => /^\d{3}-\d{2}-\d{2}$/.test(r.text.trim()));
    for (const cr of codeRuns) {
      const code = cr.text.trim();
      const nearbyName = runs.find(r =>
        r !== cr &&
        r.objNum === cr.objNum &&
        Math.abs(r.x - cr.x) < 40 &&
        (r.y - cr.y) >= -3 && (r.y - cr.y) <= 18 &&
        /^[A-Z][A-Z\s]{1,26}$/.test(r.text.trim().toUpperCase()) &&
        !/^(COLORO|INSERT|OUTSOLE|MIDSOLE|VAMP|COLLAR|TONGUE|LACE|NO DYE)$/.test(r.text.trim().toUpperCase())
      );
      const colorName = nearbyName ? nearbyName.text.trim().toUpperCase() : '';
      const rect = swatchRects.find(rc =>
        cr.x >= rc.xMin - 8 && cr.x <= rc.xMax + 8 &&
        cr.y >= rc.yMin - 6 && cr.y <= rc.yMax + 14
      );
      colorEntries.push({
        x: cr.x,
        y: cr.y,
        code,
        name: colorName,
        key: colorName ? `${colorName}/${code}` : code,
        fillHex: rect?.hex || (window.coloroCodeToHex ? window.coloroCodeToHex(code) : null) || NB_COLORO_HEX_MAP[code] || null
      });
    }

    let socklinerColorway = '';
    let suggestedHex = null;
    let detectedProcess = '';
    let croppedLogoDataUrl = null;
    let croppedColoroDataUrl = null;

    const insertDiagRuns = runs.filter(r => /^INSERT$/i.test(r.text.trim()) && r.y > 200);
    const mainInsertRun = insertDiagRuns[0] || runs.find(r => /^INSERT$/i.test(r.text.trim()));

    if (mainInsertRun) {
      const procRun = runs.find(r =>
        r.objNum === mainInsertRun.objNum &&
        Math.abs(r.x - mainInsertRun.x) < 90 &&
        Math.abs(r.y - mainInsertRun.y) < 160 &&
        /(HEAT\s*TRANSFER|SUBLIMATION|DIGITAL\s*PRINT|SCREEN\s*PRINT)/i.test(r.text)
      );
      if (procRun) {
        const up = procRun.text.toUpperCase();
        if (/SUBLIMATION/.test(up)) detectedProcess = 'Sublimation';
        else if (/DIGITAL\s*PRINT/.test(up)) detectedProcess = 'Digital Print';
        else if (/HEAT\s*TRANSFER/.test(up)) detectedProcess = 'Heat Transfer';
        else if (/SCREEN\s*PRINT/.test(up)) detectedProcess = 'Screen Print';
      }

      const insertColors = colorEntries
        .filter(ce => Math.abs(ce.x - mainInsertRun.x) < 95 && ce.y <= mainInsertRun.y && (mainInsertRun.y - ce.y) < 185)
        .sort((a, b) => (mainInsertRun.y - a.y) - (mainInsertRun.y - b.y));

      const leadColor = insertColors[0] || null;
      if (leadColor) {
        socklinerColorway = leadColor.key;
        suggestedHex = leadColor.fillHex;
      }

      if (primaryContentStream) {
        croppedLogoDataUrl = cropVectorSocklinerPictureFromStream(primaryContentStream, mainInsertRun);
        croppedColoroDataUrl = cropVectorColoroSwatchFromStream(
          primaryContentStream,
          runs,
          swatchRects,
          leadColor,
          mainInsertRun
        );
      }
    }

    const freq = new Map();
    for (const ce of colorEntries) {
      if (!ce.name) continue;
      freq.set(ce.key, (freq.get(ce.key) || 0) + 1);
    }
    const rankedColors = Array.from(freq.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([k]) => k);

    if (!socklinerColorway && rankedColors.length) {
      socklinerColorway = rankedColors[0];
      const matchEntry = colorEntries.find(ce => ce.key === socklinerColorway);
      suggestedHex = matchEntry?.fillHex || null;
    }

    // 6. Detect Sockliner Cover material & supplier
    let detectedCoverDesc = '';
    let detectedCoverSupplier = '';
    const coverDescRun = runs.find(r => /LJ-[A-Z0-9\-]+.*NO\s*DYE/i.test(r.text))
      || runs.find(r => /LJ-[A-Z0-9\-]+/i.test(r.text));
    if (coverDescRun) {
      detectedCoverDesc = coverDescRun.text.trim();
    }
    if (/LONG\s*JOHN/i.test(upperJoined)) {
      detectedCoverSupplier = 'LONG JOHN (IDN)';
    } else if (/DONG\s*JIN/i.test(upperJoined)) {
      detectedCoverSupplier = 'DONG JIN';
    }

    // 7. If embedded techpack image exists, crop sockliner & Coloro swatch directly from it
    if ((!croppedLogoDataUrl || !croppedColoroDataUrl) && images.length) {
      const candidates = images
        .filter(im => im.width >= 60 && im.width <= 2000 && im.height >= 60 && im.height <= 2000)
        .sort((a, b) => b.area - a.area);
      const rawImg = (candidates[0] || images[0])?.dataUrl || null;
      if (rawImg) {
        const regions = await cropTechpackImageRegions(rawImg);
        if (regions.socklinerCropDataUrl) {
          croppedLogoDataUrl = regions.socklinerCropDataUrl;
        } else if (!croppedLogoDataUrl) {
          croppedLogoDataUrl = rawImg;
        }
        if (!croppedColoroDataUrl && regions.coloroCropDataUrl) {
          croppedColoroDataUrl = regions.coloroCropDataUrl;
        }
      }
    }

    return {
      modelName,
      season,
      stage,
      articles,
      socklinerColorway,
      allColorways: rankedColors,
      suggestedHex,
      detectedProcess,
      detectedCoverDesc,
      detectedCoverSupplier,
      logoDataUrl: croppedLogoDataUrl,
      coloroSwatchDataUrl: croppedColoroDataUrl,
      extractedImageCount: images.length + (croppedLogoDataUrl ? 1 : 0),
      tokenCount: allTexts.length
    };
  }

  async function parseNewBalanceTechpackPdf(file) {
    const buf = await file.arrayBuffer();
    const extracted = await extractPdfContent(buf);
    return parseNewBalanceTechpackData(extracted, file.name || '');
  }

  window.parseNewBalanceTechpackPdf = parseNewBalanceTechpackPdf;
  window.cropTechpackImageRegions = cropTechpackImageRegions;
})();
