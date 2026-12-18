/* ==========================================================================
   SPP SOCKLINER MAKER — ZERO-DEPENDENCY OPENXML (.XLSX) EXPORTER & IMPORTER
   Generates exact PT Parkland World Indonesia (PWI) SPP Sockliner workbooks
   with embedded PWI Logo, Column R Pictures, merged 3-row Cover/Insert blocks,
   and A4 Landscape PageSetup — 100% client-side with zero external CDNs.
   ========================================================================== */

(function () {
  'use strict';

  // Authentic optimized PWI Logo extracted from user's Excel template (109x89 JPEG)
  const PWI_LOGO_DATA_URL =
    'data:image/jpeg;base64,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';

  window.PWI_LOGO_DATA_URL = PWI_LOGO_DATA_URL;

  // --------------------------------------------------------------------------
  // 1. CRC32 & ZIP ARCHIVE WRITER (DEFLATE-RAW WITH STORE FALLBACK)
  // --------------------------------------------------------------------------
  const CRC_TABLE = (function () {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) {
        c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      }
      table[n] = c >>> 0;
    }
    return table;
  })();

  function crc32(bytes) {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  async function deflateRaw(uint8) {
    if (typeof CompressionStream === 'undefined') {
      return { method: 0, data: uint8 };
    }
    try {
      const cs = new CompressionStream('deflate-raw');
      const writer = cs.writable.getWriter();
      writer.write(uint8);
      writer.close();
      const chunks = [];
      const reader = cs.readable.getReader();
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
      if (out.length < uint8.length) {
        return { method: 8, data: out };
      }
      return { method: 0, data: uint8 };
    } catch (e) {
      return { method: 0, data: uint8 };
    }
  }

  async function buildZipArchive(files) {
    const encoder = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let localOffset = 0;

    for (const f of files) {
      const nameBytes = encoder.encode(f.path);
      const rawBytes = typeof f.data === 'string' ? encoder.encode(f.data) : f.data;
      const crc = crc32(rawBytes);
      const shouldCompress = !/\.(png|jpe?g|gif|webp)$/i.test(f.path);
      const compressed = shouldCompress
        ? await deflateRaw(rawBytes)
        : { method: 0, data: rawBytes };

      const localHeader = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(localHeader.buffer);
      lv.setUint32(0, 0x04034b50, true); // Local file header signature
      lv.setUint16(4, 20, true);         // Version needed (2.0)
      lv.setUint16(6, 0x0800, true);     // UTF-8 filename flag
      lv.setUint16(8, compressed.method, true);
      lv.setUint16(10, 0, true);         // Mod time
      lv.setUint16(12, 0x598e, true);    // Mod date
      lv.setUint32(14, crc, true);
      lv.setUint32(18, compressed.data.length, true);
      lv.setUint32(22, rawBytes.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      localHeader.set(nameBytes, 30);

      const centralHeader = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(centralHeader.buffer);
      cv.setUint32(0, 0x02014b50, true); // Central directory signature
      cv.setUint16(4, 20, true);         // Version made by
      cv.setUint16(6, 20, true);         // Version needed
      cv.setUint16(8, 0x0800, true);     // UTF-8 filename flag
      cv.setUint16(10, compressed.method, true);
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0x598e, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, compressed.data.length, true);
      cv.setUint32(24, rawBytes.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, localOffset, true);
      centralHeader.set(nameBytes, 46);

      localParts.push(localHeader, compressed.data);
      centralParts.push(centralHeader);
      localOffset += localHeader.length + compressed.data.length;
    }

    let centralSize = 0;
    for (const cp of centralParts) centralSize += cp.length;

    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, localOffset, true);
    ev.setUint16(20, 0, true);

    return new Blob([...localParts, ...centralParts, eocd], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });
  }

  // --------------------------------------------------------------------------
  // 2. XML, CELL COORDINATE & DATE HELPERS
  // --------------------------------------------------------------------------
  function xmlEsc(str) {
    return String(str ?? '')
      .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function colLetter(colNum1Based) {
    let s = '';
    let n = colNum1Based;
    while (n > 0) {
      const rem = (n - 1) % 26;
      s = String.fromCharCode(65 + rem) + s;
      n = Math.floor((n - 1) / 26);
    }
    return s;
  }

  function isoDateToExcelSerial(isoStr) {
    if (!isoStr) return null;
    const m = String(isoStr).match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return null;
    const utcMs = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    const epoch1899 = Date.UTC(1899, 11, 30);
    return Math.round((utcMs - epoch1899) / 86400000);
  }

  function excelSerialToIsoDate(serial) {
    const num = Number(serial);
    if (!Number.isFinite(num) || num < 20000 || num > 80000) return '';
    const epoch1899 = Date.UTC(1899, 11, 30);
    const d = new Date(epoch1899 + Math.round(num) * 86400000);
    const yyyy = d.getUTCFullYear();
    const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
    const dd = String(d.getUTCDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  function dataUrlToBytes(dataUrl) {
    if (!dataUrl || typeof dataUrl !== 'string') return null;
    const m = dataUrl.match(/^data:image\/(png|jpe?g|gif|webp);base64,([A-Za-z0-9+/=\s]+)$/i);
    if (!m) return null;
    const rawExt = m[1].toLowerCase();
    const ext = rawExt === 'jpg' ? 'jpeg' : rawExt;
    const bin = atob(m[2].replace(/\s+/g, ''));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return { ext, mime: `image/${ext}`, bytes };
  }

  // Read pixel width/height from PNG / JPEG / GIF / WebP bytes (null if unknown)
  function readImagePixelSize(bytes) {
    if (!bytes || bytes.length < 30) return null;
    const u16be = (i) => (bytes[i] << 8) | bytes[i + 1];
    const u16le = (i) => bytes[i] | (bytes[i + 1] << 8);
    const u32be = (i) => ((bytes[i] << 24) >>> 0) + (bytes[i + 1] << 16) + (bytes[i + 2] << 8) + bytes[i + 3];
    const ok = (w, h) => (w > 0 && h > 0 ? { w, h } : null);
    // PNG
    if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) {
      return ok(u32be(16), u32be(20));
    }
    // GIF
    if (bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46) {
      return ok(u16le(6), u16le(8));
    }
    // JPEG: walk markers until a Start-Of-Frame
    if (bytes[0] === 0xff && bytes[1] === 0xd8) {
      let i = 2;
      while (i + 9 < bytes.length) {
        if (bytes[i] !== 0xff) { i++; continue; }
        const marker = bytes[i + 1];
        if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7) || marker === 0xff) { i += marker === 0xff ? 1 : 2; continue; }
        const len = u16be(i + 2);
        if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
          return ok(u16be(i + 7), u16be(i + 5));
        }
        i += 2 + len;
      }
      return null;
    }
    // WebP
    if (bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[8] === 0x57 && bytes[9] === 0x45) {
      const fourcc = String.fromCharCode(bytes[12], bytes[13], bytes[14], bytes[15]);
      if (fourcc === 'VP8X') return ok(1 + (bytes[24] | (bytes[25] << 8) | (bytes[26] << 16)), 1 + (bytes[27] | (bytes[28] << 8) | (bytes[29] << 16)));
      if (fourcc === 'VP8L') {
        const b0 = bytes[21], b1 = bytes[22], b2 = bytes[23], b3 = bytes[24];
        return ok(1 + (((b1 & 0x3f) << 8) | b0), 1 + (((b3 & 0x0f) << 10) | (b2 << 2) | ((b1 & 0xc0) >> 6)));
      }
      if (fourcc === 'VP8 ') return ok(u16le(26) & 0x3fff, u16le(28) & 0x3fff);
    }
    return null;
  }

  // --------------------------------------------------------------------------
  // 3. EXACT PWI SPP STYLESHEET (xl/styles.xml)
  // --------------------------------------------------------------------------
  // Style IDs (0..22):
  //  0: Default (Calibri 11)
  //  1: Company Title (Arial 10 Bold, left, v-center)
  //  2: Company Address (Arial 8 Bold, left, v-center)
  //  3: Meta Label/Value (Calibri 11 Bold, left, v-center)
  //  4: Meta Date Value (Calibri 11 Bold, left, v-center, d-mmm-yyyy)
  //  5: Dept Header (Calibri 12 Bold, left, v-center)
  //  6: XFD Red Label (Arial 16 Bold, Red #FF0000, center, v-center)
  //  7: XFD Red Date (Calibri 16 Bold, Red #FF0000, center, v-center, d-mmm-yyyy)
  //  8: Table Header Std (Calibri 10 Bold, Gray #C0C0C0, thin border, center, wrap)
  //  9: Table Header Compact 8pt ("THICKNESS")
  // 10: Table Header Compact 9pt ("GENDER")
  // 11: Cell NO / Cover+Insert Small Center (Calibri 10, thin border, center, wrap)
  // 12: Cell Cover Desc (Calibri 14, thin border, left, v-center, wrap)
  // 13: Cell Insert Desc (Calibri 10, thin border, left, v-center, wrap)
  // 14: Cell ART# / GENDER / SIZE (Calibri 16, thin border, center, v-center, wrap)
  // 15: Cell Cover Color (Calibri 11, thin border, center, v-center, wrap)
  // 16: Cell Thickness (Calibri 14 Bold, thin border, center, v-center, wrap)
  // 17: Cell QTY (Calibri 16 Bold, thin border, center, v-center)
  // 18: Cell UNIT (Calibri 11 Bold, thin border, center, v-center)
  // 19: Cell STAGE (Calibri 12, thin border, center, v-center, wrap)
  // 20: Cell Mid Strip Process Tag (Calibri 9 Bold Italic, thin border, center, v-center)
  // 21: Cell Blank Bordered (Calibri 10, thin border)
  function buildStylesXml() {
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <numFmts count="1">
    <numFmt numFmtId="165" formatCode="[$-409]d\\-mmm\\-yyyy;@"/>
  </numFmts>
  <fonts count="14">
    <font><sz val="11"/><color rgb="FF000000"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FF000000"/><name val="Arial"/></font>
    <font><b/><sz val="8"/><color rgb="FF000000"/><name val="Arial"/></font>
    <font><b/><sz val="11"/><color rgb="FF000000"/><name val="Calibri"/></font>
    <font><b/><sz val="12"/><color rgb="FF000000"/><name val="Calibri"/></font>
    <font><b/><sz val="16"/><color rgb="FFFF0000"/><name val="Arial"/></font>
    <font><b/><sz val="16"/><color rgb="FFFF0000"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FF000000"/><name val="Calibri"/></font>
    <font><b/><sz val="8"/><color rgb="FF000000"/><name val="Calibri"/></font>
    <font><b/><sz val="9"/><color rgb="FF000000"/><name val="Calibri"/></font>
    <font><sz val="10"/><color rgb="FF000000"/><name val="Calibri"/></font>
    <font><sz val="14"/><color rgb="FF000000"/><name val="Calibri"/></font>
    <font><sz val="16"/><color rgb="FF000000"/><name val="Calibri"/></font>
    <font><b/><sz val="14"/><color rgb="FF000000"/><name val="Calibri"/></font>
    <font><b/><sz val="16"/><color rgb="FF000000"/><name val="Calibri"/></font>
    <font><sz val="12"/><color rgb="FF000000"/><name val="Calibri"/></font>
    <font><b/><i/><sz val="9"/><color rgb="FF334155"/><name val="Calibri"/></font>
  </fonts>
  <fills count="3">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFC0C0C0"/><bgColor indexed="64"/></patternFill></fill>
  </fills>
  <borders count="2">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>
      <left style="thin"><color rgb="FF000000"/></left>
      <right style="thin"><color rgb="FF000000"/></right>
      <top style="thin"><color rgb="FF000000"/></top>
      <bottom style="thin"><color rgb="FF000000"/></bottom>
      <diagonal/>
    </border>
  </borders>
  <cellStyleXfs count="1">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0"/>
  </cellStyleXfs>
  <cellXfs count="22">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="165" fontId="3" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="0" fontId="4" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="0" fontId="5" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="165" fontId="6" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="7" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="8" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="9" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="10" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="11" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="10" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="12" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="13" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="14" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="3" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="15" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="16" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="10" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1"/>
  </cellXfs>
  <cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`.replace('<fonts count="14">', '<fonts count="17">');
  }

  // --------------------------------------------------------------------------
  // 4. WORKSHEET & DRAWING BUILDER PER SPP SHEET
  // --------------------------------------------------------------------------
  function computePictureSpans(items) {
    // Each item occupies 3 rows; if item[i].mergePicWithAbove === true (for i > 0),
    // extend the previous span instead of starting a new one.
    const spans = [];
    for (let i = 0; i < items.length; i++) {
      if (i > 0 && items[i].mergePicWithAbove && spans.length > 0) {
        spans[spans.length - 1].endIdx = i;
      } else {
        spans.push({ startIdx: i, endIdx: i, picture: items[i].picture || null });
      }
    }
    return spans;
  }

  window.computePictureSpans = computePictureSpans;

  function buildSheetXmlAndDrawing(sheet, sharedStringsMap, sharedStringsList, mediaPool) {
    function getSstIdx(val) {
      const str = String(val ?? '');
      if (sharedStringsMap.has(str)) return sharedStringsMap.get(str);
      const idx = sharedStringsList.length;
      sharedStringsList.push(str);
      sharedStringsMap.set(str, idx);
      return idx;
    }

    // Sparse grid: rowsMap.get(r).set(c, { s, t, v })
    const rowsMap = new Map();
    const rowHeights = new Map([
      [1, 13.5],
      [2, 18],
      [3, 18],
      [4, 14.25],
      [5, 14.25],
      [6, 15.75],
      [7, 15.75],
      [8, 21],
      [9, 6.75],
      [10, 15.75],
      [11, 15.75]
    ]);

    function ensureRow(r) {
      if (!rowsMap.has(r)) rowsMap.set(r, new Map());
      return rowsMap.get(r);
    }

    function setStr(r, c, styleId, text) {
      const row = ensureRow(r);
      if (text === null || text === undefined || text === '') {
        row.set(c, { s: styleId, empty: true });
      } else {
        row.set(c, { s: styleId, t: 's', v: getSstIdx(text) });
      }
    }

    function setNum(r, c, styleId, numVal) {
      const row = ensureRow(r);
      row.set(c, { s: styleId, v: numVal });
    }

    function fillBorderedRange(r1, c1, r2, c2, styleId) {
      for (let r = r1; r <= r2; r++) {
        const row = ensureRow(r);
        for (let c = c1; c <= c2; c++) {
          if (!row.has(c)) {
            row.set(c, { s: styleId, empty: true });
          }
        }
      }
    }

    const merges = [];
    function addMerge(r1, c1, r2, c2, borderStyleId) {
      if (borderStyleId !== undefined) {
        fillBorderedRange(r1, c1, r2, c2, borderStyleId);
      }
      merges.push(`${colLetter(c1)}${r1}:${colLetter(c2)}${r2}`);
    }

    // Header Block (Rows 2-8)
    const h = sheet.header || {};
    setStr(2, 4, 1, h.companyName || 'PT  PARKLAND WORLD INDONESIA');
    setStr(3, 4, 2, h.companyAddr1 || 'Jalan Lanud Gorda KM. 68 Desa Julang');
    setStr(4, 4, 2, h.companyAddr2 || 'Kecamatan Cikande Kabupaten Serang');
    setStr(5, 4, 2, h.companyTel || 'Telp. (0254) 402-301~303, Fax (0254) 402 304');

    // Row 6: DATE, STAGE, DEVELOPMENT - NEW BALANCE
    setStr(6, 1, 3, 'DATE ');
    setStr(6, 3, 3, ':');
    const dateSerial = isoDateToExcelSerial(h.date);
    if (dateSerial !== null) {
      setNum(6, 4, 4, dateSerial);
    } else {
      setStr(6, 4, 3, h.date || '');
    }
    setStr(6, 7, 3, 'STAGE');
    setStr(6, 9, 3, ':');
    setStr(6, 10, 3, h.stage || 'GTM 2');
    setStr(6, 15, 5, h.department || 'DEVELOPMENT - NEW BALANCE');

    // Row 7: Request By, SEASON
    setStr(7, 1, 3, 'Request By');
    setStr(7, 3, 3, ':');
    setStr(7, 4, 3, h.requestBy || '');
    setStr(7, 7, 3, 'SEASON');
    setStr(7, 9, 3, ':');
    setStr(7, 10, 3, h.season || '');

    // Row 8: MODEL, XFD : (RED 16pt Bold)
    setStr(8, 1, 3, 'MODEL');
    setStr(8, 3, 3, ':');
    setStr(8, 4, 3, h.model || sheet.name || '');
    setStr(8, 15, 6, 'XFD :');
    const xfdSerial = isoDateToExcelSerial(h.xfd);
    if (xfdSerial !== null) {
      setNum(8, 16, 7, xfdSerial);
    } else {
      setStr(8, 16, 6, h.xfd || '');
    }

    ensureRow(9);

    // Table Header (Rows 10-11)
    const thDefs = [
      { c1: 1, c2: 1, label: 'NO', style: 8 },
      { c1: 2, c2: 4, label: 'DESCRIPTION', style: 8 },
      { c1: 5, c2: 5, label: 'ART#', style: 8 },
      { c1: 6, c2: 6, label: 'COLOR', style: 8 },
      { c1: 7, c2: 7, label: 'THICKNESS', style: 9 },
      { c1: 8, c2: 8, label: 'GENDER', style: 10 },
      { c1: 9, c2: 10, label: 'SIZE', style: 8 },
      { c1: 11, c2: 11, label: 'QTY', style: 8 },
      { c1: 12, c2: 12, label: 'UNIT', style: 8 },
      { c1: 13, c2: 13, label: 'SUPPLIER', style: 8 },
      { c1: 14, c2: 14, label: 'Component', style: 8 },
      { c1: 15, c2: 15, label: 'STAGE', style: 8 },
      { c1: 16, c2: 17, label: 'Remark', style: 8 },
      { c1: 18, c2: 18, label: 'Picture', style: 8 }
    ];

    for (const th of thDefs) {
      setStr(10, th.c1, th.style, th.label);
      addMerge(10, th.c1, 11, th.c2, th.style);
    }

    // Item Blocks (3 rows each starting at row 12)
    const items = Array.isArray(sheet.items) ? sheet.items : [];
    const showProcessMidRow = Boolean(sheet.showProcessInMidRow);

    items.forEach((item, idx) => {
      const rTop = 12 + idx * 3;
      const rMid = rTop + 1;
      const rBot = rTop + 2;

      rowHeights.set(rTop, 60);
      rowHeights.set(rMid, 24.75);
      rowHeights.set(rBot, 60);

      // Col A: NO (merged rTop:rBot)
      setNum(rTop, 1, 11, idx + 1);
      addMerge(rTop, 1, rBot, 1, 21);

      // Col B:D: Cover Desc (rTop), Mid Blank (rMid), Insert Desc (rBot)
      setStr(rTop, 2, 12, item.coverDesc || '');
      addMerge(rTop, 2, rTop, 4, 12);

      setStr(rMid, 2, 21, '');
      addMerge(rMid, 2, rMid, 4, 21);

      setStr(rBot, 2, 13, item.insertDesc || '');
      addMerge(rBot, 2, rBot, 4, 13);

      // Col E: ART# (merged rTop:rBot)
      setStr(rTop, 5, 14, item.art || '');
      addMerge(rTop, 5, rBot, 5, 14);

      // Col F: Cover Color (rTop), Mid (rMid), Insert Color (rBot)
      setStr(rTop, 6, 15, item.coverColor || '');
      setStr(rMid, 6, 21, '');
      setStr(rBot, 6, 11, item.insertColor || '');

      // Col G: Thickness (rTop blank, rMid blank, rBot thickness bold 14pt)
      setStr(rTop, 7, item.coverThickness ? 16 : 21, item.coverThickness || '');
      setStr(rMid, 7, 21, '');
      setStr(rBot, 7, 16, item.thickness || '');

      // Col H: GENDER (merged rTop:rBot)
      setStr(rTop, 8, 14, item.gender || '');
      addMerge(rTop, 8, rBot, 8, 14);

      // Col I:J: SIZE (merged rTop:rBot across I:J)
      setStr(rTop, 9, 14, item.size || '');
      addMerge(rTop, 9, rBot, 10, 14);

      // Col K: QTY (merged rTop:rBot)
      const qtyNum = Number(String(item.qty ?? '').trim());
      if (String(item.qty ?? '').trim() !== '' && Number.isFinite(qtyNum)) {
        setNum(rTop, 11, 17, qtyNum);
      } else {
        setStr(rTop, 11, 17, item.qty || '');
      }
      addMerge(rTop, 11, rBot, 11, 17);

      // Col L: UNIT (merged rTop:rBot)
      setStr(rTop, 12, 18, item.unit || 'PRS');
      addMerge(rTop, 12, rBot, 12, 18);

      // Col M: SUPPLIER (rTop coverSupplier, rMid blank, rBot insertSupplier)
      setStr(rTop, 13, 11, item.coverSupplier || '');
      setStr(rMid, 13, 21, '');
      setStr(rBot, 13, 11, item.insertSupplier || '');

      // Col N: Component (rTop SOCKLINER COVER, rMid:rBot merged INSERT!)
      setStr(rTop, 14, 11, item.coverComponent || 'SOCKLINER COVER');
      setStr(rMid, 14, 11, item.insertComponent || 'INSERT');
      addMerge(rMid, 14, rBot, 14, 11);

      // Col O: STAGE (merged rTop:rBot)
      setStr(rTop, 15, 19, item.stage || h.stage || '');
      addMerge(rTop, 15, rBot, 15, 19);

      // Col P:Q: Remark (rTop Cover Remark, rMid optional Process tag / blank, rBot Insert Remark)
      setStr(rTop, 16, 11, item.coverRemark || '');
      addMerge(rTop, 16, rTop, 17, 11);

      const midText = showProcessMidRow && item.process
        ? `PROCESS: ${String(item.process).toUpperCase()}`
        : '';
      setStr(rMid, 16, midText ? 20 : 21, midText);
      addMerge(rMid, 16, rMid, 17, midText ? 20 : 21);

      setStr(rBot, 16, 11, item.insertRemark || '');
      addMerge(rBot, 16, rBot, 17, 11);
    });

    // Col R: Picture Merged Spans & Drawing Anchors
    const picSpans = computePictureSpans(items);
    const drawingRels = [];
    const drawingAnchorsXml = [];

    // 1) Always embed authentic Logo PWI at top-left (A1:C5)
    const logoMediaIdx = mediaPool.registerImage(PWI_LOGO_DATA_URL);
    if (logoMediaIdx !== null) {
      const rId = `rId${drawingRels.length + 1}`;
      drawingRels.push({ rId, target: `../media/${mediaPool.files[logoMediaIdx].name}` });
      drawingAnchorsXml.push(`
  <xdr:oneCellAnchor>
    <xdr:from><xdr:col>0</xdr:col><xdr:colOff>27214</xdr:colOff><xdr:row>0</xdr:row><xdr:rowOff>136072</xdr:rowOff></xdr:from>
    <xdr:ext cx="1025829" cy="857249"/>
    <xdr:pic>
      <xdr:nvPicPr>
        <xdr:cNvPr id="2" name="Logo PWI" descr="PT Parkland World Indonesia"/>
        <xdr:cNvPicPr><a:picLocks noChangeAspect="1"/></xdr:cNvPicPr>
      </xdr:nvPicPr>
      <xdr:blipFill>
        <a:blip r:embed="${rId}"/>
        <a:stretch><a:fillRect/></a:stretch>
      </xdr:blipFill>
      <xdr:spPr>
        <a:xfrm><a:off x="27214" y="136072"/><a:ext cx="1025829" cy="857249"/></a:xfrm>
        <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
      </xdr:spPr>
    </xdr:pic>
    <xdr:clientData/>
  </xdr:oneCellAnchor>`);
    }

    // 2) Merge Column R (col 18) per span & embed artwork image if present
    picSpans.forEach((span, sIdx) => {
      const rStart = 12 + span.startIdx * 3;
      const rEnd = 12 + span.endIdx * 3 + 2;
      setStr(rStart, 18, 21, '');
      addMerge(rStart, 18, rEnd, 18, 21);

      const leadItem = items[span.startIdx];
      const colorDataUrl = leadItem?.pictureColor;
      const logoDataUrl = leadItem?.picture;

      // Box geometry in EMU (1pt = 12700 EMU). Each item = rows of 60 / 24.75 / 60 pt.
      const ROW_EMU = [762000, 314325, 762000];
      const BOX_LEFT = 95250;
      const BOX_WIDTH = 3480000 - 95250;
      const spanItems = span.endIdx - span.startIdx + 1;
      const spanHeight = spanItems * (ROW_EMU[0] + ROW_EMU[1] + ROW_EMU[2]);
      // Convert a vertical EMU offset (from top of rStart) into { row0, off } so offsets never exceed a row
      const locate = (offEmu) => {
        let row0 = rStart - 1;
        let rem = Math.max(0, Math.round(offEmu));
        for (let k = 0; k < spanItems * 3; k++) {
          const hRow = ROW_EMU[k % 3];
          if (rem < hRow || k === spanItems * 3 - 1) return { row0, off: Math.min(rem, hRow) };
          rem -= hRow;
          row0++;
        }
        return { row0, off: rem };
      };

      // Place the image inside the box (top, height) keeping its aspect ratio, centered horizontally
      const addColRAnchor = (dataUrl, boxTop, boxHeight, nameLabel, vAlign = 'center') => {
        if (!dataUrl) return;
        const mediaIdx = mediaPool.registerImage(dataUrl);
        if (mediaIdx === null) return;
        const px = readImagePixelSize(mediaPool.files[mediaIdx].bytes);
        let w = BOX_WIDTH, hgt = boxHeight;
        if (px) {
          const scale = Math.min(BOX_WIDTH / px.w, boxHeight / px.h);
          w = Math.round(px.w * scale);
          hgt = Math.round(px.h * scale);
        }
        const left = BOX_LEFT + Math.round((BOX_WIDTH - w) / 2);
        const top = boxTop + (vAlign === 'top' ? 0 : Math.round((boxHeight - hgt) / 2));
        const from = locate(top);
        const to = locate(top + hgt);
        const rId = `rId${drawingRels.length + 1}`;
        drawingRels.push({ rId, target: `../media/${mediaPool.files[mediaIdx].name}` });
        drawingAnchorsXml.push(`
  <xdr:twoCellAnchor editAs="oneCell">
    <xdr:from><xdr:col>17</xdr:col><xdr:colOff>${left}</xdr:colOff><xdr:row>${from.row0}</xdr:row><xdr:rowOff>${from.off}</xdr:rowOff></xdr:from>
    <xdr:to><xdr:col>17</xdr:col><xdr:colOff>${left + w}</xdr:colOff><xdr:row>${to.row0}</xdr:row><xdr:rowOff>${to.off}</xdr:rowOff></xdr:to>
    <xdr:pic>
      <xdr:nvPicPr>
        <xdr:cNvPr id="${10 + sIdx * 2 + (nameLabel === 'Logo' ? 1 : 0)}" name="Sockliner ${nameLabel} ${sIdx + 1}"/>
        <xdr:cNvPicPr><a:picLocks noChangeAspect="1"/></xdr:cNvPicPr>
      </xdr:nvPicPr>
      <xdr:blipFill>
        <a:blip r:embed="${rId}"/>
        <a:stretch><a:fillRect/></a:stretch>
      </xdr:blipFill>
      <xdr:spPr>
        <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
      </xdr:spPr>
    </xdr:pic>
    <xdr:clientData/>
  </xdr:twoCellAnchor>`);
      };

      const PAD_BOTTOM = 76200;
      // Swatch band: a classic single-color banner uses 510000 EMU; a taller stacked multi-color
      // swatch gets a taller band (up to ~45% of the box) so every color stays readable.
      let bandH = 510000;
      if (colorDataUrl) {
        const cIdx = mediaPool.registerImage(colorDataUrl);
        const cpx = cIdx !== null ? readImagePixelSize(mediaPool.files[cIdx].bytes) : null;
        if (cpx && cpx.w > 0 && cpx.h / cpx.w > 0.3) {
          const maxBand = logoDataUrl ? Math.round(spanHeight * 0.45) : spanHeight - PAD_BOTTOM - 50000;
          bandH = Math.max(510000, Math.min(maxBand, Math.round(2340000 * cpx.h / cpx.w)));
        }
      }
      if (colorDataUrl && logoDataUrl) {
        // 1st Picture (Color Swatch) in the top band of rStart, 2nd Picture (Logo) fills the rest of the span
        addColRAnchor(colorDataUrl, 50000, bandH, 'Color', 'top');
        const logoTop = 50000 + bandH + 30000;
        addColRAnchor(logoDataUrl, logoTop, spanHeight - PAD_BOTTOM - logoTop, 'Logo');
      } else if (colorDataUrl) {
        addColRAnchor(colorDataUrl, 50000, bandH, 'Color', 'top');
      } else if (logoDataUrl) {
        addColRAnchor(logoDataUrl, 95250, spanHeight - PAD_BOTTOM - 95250, 'Logo');
      }
    });

    const lastRow = Math.max(11, 11 + items.length * 3);

    // Exact Column Widths A..R from template
    const colWidths = [
      6.28515625,  // A: NO
      9.0,         // B: DESCRIPTION pt 1
      1.7109375,   // C: ':' & DESCRIPTION pt 2
      26.85546875, // D: DESCRIPTION pt 3
      19.140625,   // E: ART#
      27.140625,   // F: COLOR
      11.85546875, // G: THICKNESS
      8.43,        // H: GENDER
      1.85546875,  // I: ':' & SIZE pt 1
      10.5703125,  // J: SIZE pt 2
      8.43,        // K: QTY
      7.85546875,  // L: UNIT
      15.7109375,  // M: SUPPLIER
      13.28515625, // N: Component
      13.0,        // O: STAGE
      17.85546875, // P: Remark pt 1
      35.28515625, // Q: Remark pt 2
      55.0         // R: Picture
    ];

    const colsXml = colWidths
      .map((w, idx) => `<col min="${idx + 1}" max="${idx + 1}" width="${w}" customWidth="1"/>`)
      .join('');

    // Serialize rows in ascending order
    const sortedRowNums = Array.from(rowsMap.keys()).sort((a, b) => a - b);
    const rowsXmlParts = [];
    for (const r of sortedRowNums) {
      const ht = rowHeights.get(r);
      const htAttr = ht ? ` ht="${ht}" customHeight="1"` : '';
      const cellsMap = rowsMap.get(r);
      const sortedCols = Array.from(cellsMap.keys()).sort((a, b) => a - b);
      const cellsXml = sortedCols.map(c => {
        const ref = `${colLetter(c)}${r}`;
        const cell = cellsMap.get(c);
        const sAttr = cell.s !== undefined ? ` s="${cell.s}"` : '';
        if (cell.empty) {
          return `<c r="${ref}"${sAttr}/>`;
        }
        const tAttr = cell.t ? ` t="${cell.t}"` : '';
        return `<c r="${ref}"${sAttr}${tAttr}><v>${cell.v}</v></c>`;
      }).join('');
      rowsXmlParts.push(`<row r="${r}"${htAttr}>${cellsXml}</row>`);
    }

    const mergesXml = merges.length
      ? `<mergeCells count="${merges.length}">${merges.map(ref => `<mergeCell ref="${ref}"/>`).join('')}</mergeCells>`
      : '';

    // Manual horizontal page breaks every 6 items (18 rows: row 29, 47, 65...) matching template
    // Use the app's pack-aware page starts (same as Print A4) when provided, else every 6 items
    const breakRows = [];
    if (Array.isArray(sheet.pageBreakItemIdx)) {
      sheet.pageBreakItemIdx
        .filter(i => Number.isInteger(i) && i > 0 && i < items.length)
        .forEach(i => breakRows.push(11 + i * 3));
    } else {
      for (let i = 6; i < items.length; i += 6) {
        breakRows.push(11 + i * 3);
      }
    }
    const rowBreaksXml = breakRows.length
      ? `<rowBreaks count="${breakRows.length}" manualBreakCount="${breakRows.length}">${breakRows.map(br => `<brk id="${br}" max="18" man="1"/>`).join('')}</rowBreaks>`
      : '';

    const sheetXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>
  <dimension ref="A1:R${lastRow}"/>
  <sheetViews><sheetView workbookViewId="0"/></sheetViews>
  <sheetFormatPr defaultRowHeight="15"/>
  <cols>${colsXml}</cols>
  <sheetData>${rowsXmlParts.join('')}</sheetData>
  ${mergesXml}
  <pageMargins left="0.7" right="0.7" top="0.75" bottom="0.75" header="0.3" footer="0.3"/>
  <pageSetup paperSize="9" scale="45" fitToWidth="1" fitToHeight="0" orientation="landscape" horizontalDpi="300" verticalDpi="300"/>
  <headerFooter><oddFooter>&amp;L&amp;8&amp;A&amp;R&amp;8Page &amp;P of &amp;N</oddFooter></headerFooter>
  ${rowBreaksXml}
  <drawing r:id="rId1"/>
</worksheet>`;

    const drawingXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">${drawingAnchorsXml.join('')}
</xdr:wsDr>`;

    const drawingRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  ${drawingRels.map(rel => `<Relationship Id="${rel.rId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="${rel.target}"/>`).join('\n  ')}
</Relationships>`;

    return { sheetXml, drawingXml, drawingRelsXml, lastRow };
  }

  // --------------------------------------------------------------------------
  // 5. PUBLIC WORKBOOK EXPORTER (MULTI-SHEET .XLSX)
  // --------------------------------------------------------------------------
  async function exportSppWorkbookToXlsx(sheetsInput) {
    const rawSheets = Array.isArray(sheetsInput) && sheetsInput.length ? sheetsInput : [];
    if (!rawSheets.length) {
      throw new Error('No SPP worksheet tabs to export.');
    }

    const sharedStringsMap = new Map();
    const sharedStringsList = [];

    // Deduplicated binary image pool
    const mediaPool = {
      byUrl: new Map(),
      files: [],
      extensions: new Set(),
      registerImage(dataUrl) {
        if (this.byUrl.has(dataUrl)) return this.byUrl.get(dataUrl);
        const parsed = dataUrlToBytes(dataUrl);
        if (!parsed) return null;
        const idx = this.files.length;
        const name = `image${idx + 1}.${parsed.ext}`;
        this.files.push({ name, ext: parsed.ext, mime: parsed.mime, bytes: parsed.bytes });
        this.extensions.add(parsed.ext);
        this.byUrl.set(dataUrl, idx);
        return idx;
      }
    };

    // Ensure unique valid Excel sheet tab names (max 31 chars)
    const usedTabNames = new Set();
    const cleanSheets = rawSheets.map((sh, i) => {
      let base = String(sh.name || sh.header?.model || `SHEET ${i + 1}`)
        .replace(/[\\/*?:[\]]/g, ' ')
        .trim()
        .slice(0, 31) || `SHEET ${i + 1}`;
      let unique = base;
      let suffix = 2;
      while (usedTabNames.has(unique.toUpperCase())) {
        const tag = ` (${suffix++})`;
        unique = base.slice(0, 31 - tag.length) + tag;
      }
      usedTabNames.add(unique.toUpperCase());
      return { ...sh, cleanTabName: unique };
    });

    const zipEntries = [];
    const sheetMeta = [];

    cleanSheets.forEach((sh, idx) => {
      const n = idx + 1;
      const built = buildSheetXmlAndDrawing(sh, sharedStringsMap, sharedStringsList, mediaPool);
      sheetMeta.push({ n, name: sh.cleanTabName, lastRow: built.lastRow });

      zipEntries.push({ path: `xl/worksheets/sheet${n}.xml`, data: built.sheetXml });
      zipEntries.push({
        path: `xl/worksheets/_rels/sheet${n}.xml.rels`,
        data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing" Target="../drawings/drawing${n}.xml"/>
</Relationships>`
      });
      zipEntries.push({ path: `xl/drawings/drawing${n}.xml`, data: built.drawingXml });
      zipEntries.push({ path: `xl/drawings/_rels/drawing${n}.xml.rels`, data: built.drawingRelsXml });
    });

    for (const mf of mediaPool.files) {
      zipEntries.push({ path: `xl/media/${mf.name}`, data: mf.bytes });
    }

    // Shared Strings XML
    const sstItemsXml = sharedStringsList.map(str => {
      const preserve = /^\s|\s$|\n/.test(str) ? ' xml:space="preserve"' : '';
      return `<si><t${preserve}>${xmlEsc(str)}</t></si>`;
    }).join('');

    zipEntries.push({
      path: 'xl/sharedStrings.xml',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="${sharedStringsList.length}" uniqueCount="${sharedStringsList.length}">${sstItemsXml}</sst>`
    });

    zipEntries.push({ path: 'xl/styles.xml', data: buildStylesXml() });

    // Workbook XML with Print_Area & Print_Titles ($2:$11 repeated header on every printed page!)
    const sheetsXml = sheetMeta
      .map((m, idx) => `<sheet name="${xmlEsc(m.name)}" sheetId="${idx + 1}" r:id="rId${idx + 1}"/>`)
      .join('');

    const definedNamesXml = sheetMeta.map((m, idx) => {
      const qName = `'${xmlEsc(m.name.replace(/'/g, "''"))}'`;
      return [
        `<definedName name="_xlnm.Print_Area" localSheetId="${idx}">${qName}!$A$1:$R$${m.lastRow}</definedName>`,
        `<definedName name="_xlnm.Print_Titles" localSheetId="${idx}">${qName}!$2:$11</definedName>`
      ].join('');
    }).join('');

    zipEntries.push({
      path: 'xl/workbook.xml',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <workbookViews><workbookView xWindow="0" yWindow="0" windowWidth="28800" windowHeight="15600"/></workbookViews>
  <sheets>${sheetsXml}</sheets>
  <definedNames>${definedNamesXml}</definedNames>
</workbook>`
    });

    const wbRels = sheetMeta.map((m, idx) =>
      `<Relationship Id="rId${idx + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${m.n}.xml"/>`
    );
    wbRels.push(`<Relationship Id="rId${sheetMeta.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>`);
    wbRels.push(`<Relationship Id="rId${sheetMeta.length + 2}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings" Target="sharedStrings.xml"/>`);

    zipEntries.push({
      path: 'xl/_rels/workbook.xml.rels',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  ${wbRels.join('\n  ')}
</Relationships>`
    });

    zipEntries.push({
      path: '_rels/.rels',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`
    });

    // [Content_Types].xml
    const extDefaults = [
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>',
      '<Default Extension="xml" ContentType="application/xml"/>'
    ];
    if (mediaPool.extensions.has('jpeg')) {
      extDefaults.push('<Default Extension="jpeg" ContentType="image/jpeg"/>');
    }
    if (mediaPool.extensions.has('png')) {
      extDefaults.push('<Default Extension="png" ContentType="image/png"/>');
    }
    if (mediaPool.extensions.has('gif')) {
      extDefaults.push('<Default Extension="gif" ContentType="image/gif"/>');
    }
    if (mediaPool.extensions.has('webp')) {
      extDefaults.push('<Default Extension="webp" ContentType="image/webp"/>');
    }

    const overrides = [
      '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>',
      '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>',
      '<Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/>'
    ];
    for (const m of sheetMeta) {
      overrides.push(`<Override PartName="/xl/worksheets/sheet${m.n}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`);
      overrides.push(`<Override PartName="/xl/drawings/drawing${m.n}.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/>`);
    }

    zipEntries.push({
      path: '[Content_Types].xml',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  ${extDefaults.join('\n  ')}
  ${overrides.join('\n  ')}
</Types>`
    });

    return buildZipArchive(zipEntries);
  }

  // --------------------------------------------------------------------------
  // 6. ZERO-DEPENDENCY .XLSX IMPORTER (READ EXISTING SPP EXCEL WORKBOOKS!)
  // --------------------------------------------------------------------------
  async function inflateRaw(uint8) {
    const ds = new DecompressionStream('deflate-raw');
    const writer = ds.writable.getWriter();
    writer.write(uint8);
    writer.close();
    const chunks = [];
    const reader = ds.readable.getReader();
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
  }

  async function readZipEntries(arrayBuffer) {
    const bytes = new Uint8Array(arrayBuffer);
    const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const decoder = new TextDecoder('utf-8');

    // Locate End of Central Directory (EOCD)
    let eocdPos = -1;
    for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65558); i--) {
      if (dv.getUint32(i, true) === 0x06054b50) {
        eocdPos = i;
        break;
      }
    }
    if (eocdPos === -1) throw new Error('Invalid .xlsx ZIP archive.');

    const totalEntries = dv.getUint16(eocdPos + 10, true);
    const centralDirOffset = dv.getUint32(eocdPos + 16, true);
    const map = new Map();

    let ptr = centralDirOffset;
    for (let e = 0; e < totalEntries; e++) {
      if (dv.getUint32(ptr, true) !== 0x02014b50) break;
      const method = dv.getUint16(ptr + 10, true);
      const compSize = dv.getUint32(ptr + 20, true);
      const nameLen = dv.getUint16(ptr + 28, true);
      const extraLen = dv.getUint16(ptr + 30, true);
      const commentLen = dv.getUint16(ptr + 32, true);
      const localHdrOffset = dv.getUint32(ptr + 42, true);

      const fileName = decoder.decode(bytes.subarray(ptr + 46, ptr + 46 + nameLen));
      ptr += 46 + nameLen + extraLen + commentLen;

      const localNameLen = dv.getUint16(localHdrOffset + 26, true);
      const localExtraLen = dv.getUint16(localHdrOffset + 28, true);
      const dataStart = localHdrOffset + 30 + localNameLen + localExtraLen;
      const compBytes = bytes.subarray(dataStart, dataStart + compSize);

      let rawData = compBytes;
      if (method === 8) {
        rawData = await inflateRaw(compBytes);
      }
      map.set(fileName, rawData);
    }
    return map;
  }

  function bytesToBase64DataUrl(bytes, ext) {
    let bin = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    const cleanExt = ext === 'jpg' ? 'jpeg' : ext;
    return `data:image/${cleanExt};base64,${btoa(bin)}`;
  }

  async function importSppXlsxBuffer(arrayBuffer) {
    const entries = await readZipEntries(arrayBuffer);
    const decoder = new TextDecoder('utf-8');
    const parser = new DOMParser();

    // Resolve a relationship Target (relative like "../media/x.png" or absolute like "/xl/media/x.png")
    function resolvePart(baseDir, target) {
      const t = String(target || '');
      if (t.startsWith('/')) return t.replace(/^\/+/, '');
      const parts = (baseDir + t).split('/');
      const out = [];
      parts.forEach(seg => {
        if (seg === '..') out.pop();
        else if (seg && seg !== '.') out.push(seg);
      });
      return out.join('/');
    }

    function parseXml(path) {
      const raw = entries.get(path);
      if (!raw) return null;
      return parser.parseFromString(decoder.decode(raw), 'application/xml');
    }

    // Shared Strings
    const sst = [];
    const sstDoc = parseXml('xl/sharedStrings.xml');
    if (sstDoc) {
      const siNodes = Array.from(sstDoc.getElementsByTagNameNS('*', 'si'));
      for (const si of siNodes) {
        const tNodes = Array.from(si.getElementsByTagNameNS('*', 't'));
        sst.push(tNodes.map(t => t.textContent || '').join(''));
      }
    }

    const wbDoc = parseXml('xl/workbook.xml');
    const wbRelsDoc = parseXml('xl/_rels/workbook.xml.rels');
    if (!wbDoc || !wbRelsDoc) throw new Error('Workbook metadata missing in .xlsx');

    const relTargetById = new Map();
    for (const rel of Array.from(wbRelsDoc.getElementsByTagNameNS('*', 'Relationship'))) {
      relTargetById.set(rel.getAttribute('Id'), rel.getAttribute('Target'));
    }

    const importedSheets = [];
    const sheetNodes = Array.from(wbDoc.getElementsByTagNameNS('*', 'sheet'));

    for (const shNode of sheetNodes) {
      const name = shNode.getAttribute('name') || 'SPP SHEET';
      const rId = shNode.getAttribute('r:id') || shNode.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id');
      const rawTarget = relTargetById.get(rId) || '';
      const target = rawTarget.startsWith('xl/') ? rawTarget : resolvePart('xl/', rawTarget);
      const wsDoc = parseXml(target);
      if (!wsDoc) continue;

      // Map cells by row & column letter
      const rowMap = new Map();
      for (const rEl of Array.from(wsDoc.getElementsByTagNameNS('*', 'row'))) {
        const rNum = Number(rEl.getAttribute('r'));
        const cMap = new Map();
        for (const cEl of Array.from(rEl.getElementsByTagNameNS('*', 'c'))) {
          const ref = cEl.getAttribute('r') || '';
          const col = ref.replace(/\d+/g, '');
          const t = cEl.getAttribute('t');
          const vEl = cEl.getElementsByTagNameNS('*', 'v')[0];
          let val = vEl ? (vEl.textContent || '') : '';
          if (t === 'inlineStr') {
            const isEl = cEl.getElementsByTagNameNS('*', 'is')[0];
            val = isEl ? Array.from(isEl.getElementsByTagNameNS('*', 't')).map(x => x.textContent || '').join('') : '';
          } else if (t === 's' && val !== '') {
            val = sst[Number(val)] ?? '';
          }
          cMap.set(col, val);
        }
        rowMap.set(rNum, cMap);
      }

      const cell = (r, col) => (rowMap.get(r)?.get(col) ?? '');

      // Parse Column R merged ranges (e.g. R12:R17, R12:R20)
      const rMergeContinuationRows = new Set();
      for (const mc of Array.from(wsDoc.getElementsByTagNameNS('*', 'mergeCell'))) {
        const ref = mc.getAttribute('ref') || '';
        const m = ref.match(/^R(\d+):R(\d+)$/i);
        if (m) {
          const r1 = Number(m[1]);
          const r2 = Number(m[2]);
          if (r1 >= 12 && r2 > r1 + 2) {
            for (let subR = r1 + 3; subR <= r2; subR += 3) {
              rMergeContinuationRows.add(subR);
            }
          }
        }
      }

      // Extract embedded single-image pictures anchored in Column R (col 17)
      const picByStartRow = new Map();
      const sheetBaseName = target.split('/').pop();
      const wsRelsDoc = parseXml(`xl/worksheets/_rels/${sheetBaseName}.rels`);
      if (wsRelsDoc) {
        for (const rel of Array.from(wsRelsDoc.getElementsByTagNameNS('*', 'Relationship'))) {
          if ((rel.getAttribute('Type') || '').includes('/drawing')) {
            const drwTarget = resolvePart('xl/worksheets/', rel.getAttribute('Target'));
            const drwBase = drwTarget.split('/').pop();
            const drwDoc = parseXml(drwTarget);
            const drwRelsDoc = parseXml(`xl/drawings/_rels/${drwBase}.rels`);
            if (drwDoc && drwRelsDoc) {
              const imgMap = new Map();
              for (const drel of Array.from(drwRelsDoc.getElementsByTagNameNS('*', 'Relationship'))) {
                imgMap.set(drel.getAttribute('Id'), resolvePart('xl/drawings/', drel.getAttribute('Target')));
              }
              const anchors = [
                ...Array.from(drwDoc.getElementsByTagNameNS('*', 'twoCellAnchor')),
                ...Array.from(drwDoc.getElementsByTagNameNS('*', 'oneCellAnchor'))
              ];
              for (const anchor of anchors) {
                const fromEl = anchor.getElementsByTagNameNS('*', 'from')[0];
                if (!fromEl) continue;
                const colIdx = Number(fromEl.getElementsByTagNameNS('*', 'col')[0]?.textContent ?? -1);
                const rowIdx0 = Number(fromEl.getElementsByTagNameNS('*', 'row')[0]?.textContent ?? -1);
                const rowOff = Number(fromEl.getElementsByTagNameNS('*', 'rowOff')[0]?.textContent ?? 0);
                if (colIdx === 17 && rowIdx0 >= 11) {
                  const blip = anchor.getElementsByTagNameNS('*', 'blip')[0];
                  const embedId = blip?.getAttribute('r:embed') || blip?.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'embed');
                  const mediaPath = imgMap.get(embedId);
                  const imgBytes = mediaPath ? entries.get(mediaPath) : null;
                  if (imgBytes && /\.(png|jpe?g|gif|webp)$/i.test(mediaPath)) {
                    const ext = mediaPath.split('.').pop().toLowerCase();
                    const snapItemRow = 12 + Math.floor((rowIdx0 + 1 - 12) / 3) * 3;
                    if (!picByStartRow.has(snapItemRow)) picByStartRow.set(snapItemRow, []);
                    picByStartRow.get(snapItemRow).push({
                      pos: rowIdx0 * 1e7 + rowOff,
                      dataUrl: bytesToBase64DataUrl(imgBytes, ext)
                    });
                  }
                }
              }
            }
          }
        }
      }

      const rawDate = cell(6, 'D');
      const rawXfd = cell(8, 'P');
      const header = {
        companyName: cell(2, 'D') || 'PT  PARKLAND WORLD INDONESIA',
        companyAddr1: cell(3, 'D') || 'Jalan Lanud Gorda KM. 68 Desa Julang',
        companyAddr2: cell(4, 'D') || 'Kecamatan Cikande Kabupaten Serang',
        companyTel: cell(5, 'D') || 'Telp. (0254) 402-301~303, Fax (0254) 402 304',
        date: excelSerialToIsoDate(rawDate) || '',
        requestBy: String(cell(7, 'D') || '').trim(),
        model: String(cell(8, 'D') || name).trim(),
        stage: String(cell(6, 'J') || 'GTM 2').trim(),
        season: String(cell(7, 'J') || '').trim(),
        department: String(cell(6, 'O') || 'DEVELOPMENT - NEW BALANCE').trim(),
        xfd: excelSerialToIsoDate(rawXfd) || ''
      };

      const maxRow = Math.max(11, ...Array.from(rowMap.keys()));
      const items = [];
      for (let r = 12; r <= maxRow; r += 3) {
        const art = String(cell(r, 'E') || '').trim();
        const coverDesc = String(cell(r, 'B') || '').trim();
        if (!art && !coverDesc) continue;
        const coverRemark = String(cell(r, 'P') || '').trim();
        let detectedProc = 'Screen Print';
        if (/SUBLIMATION/i.test(coverRemark)) detectedProc = 'Sublimation';
        else if (/DIGITAL\s*PRINT/i.test(coverRemark)) detectedProc = 'Digital Print';

        items.push({
          id: `imp_${Date.now()}_${items.length}`,
          art,
          coverDesc,
          insertDesc: String(cell(r + 2, 'B') || '').trim(),
          coverColor: String(cell(r, 'F') || '').trim(),
          insertColor: String(cell(r + 2, 'F') || '').trim(),
          thickness: String(cell(r + 2, 'G') || '').trim(),
          gender: String(cell(r, 'H') || '').trim(),
          size: String(cell(r, 'I') || '').trim(),
          sizeIsCustom: false,
          qty: String(cell(r, 'K') || '12').trim(),
          unit: String(cell(r, 'L') || 'PRS').trim(),
          coverSupplier: String(cell(r, 'M') || '').trim(),
          insertSupplier: String(cell(r + 2, 'M') || '').trim(),
          coverComponent: String(cell(r, 'N') || 'SOCKLINER COVER').trim(),
          insertComponent: String(cell(r + 1, 'N') || 'INSERT').trim(),
          stage: String(cell(r, 'O') || header.stage).trim(),
          process: detectedProc,
          coverRemark,
          insertRemark: String(cell(r + 2, 'P') || '').trim(),
          mergePicWithAbove: rMergeContinuationRows.has(r),
          // Two pictures in one cell = 1st Color Swatch (top) + 2nd Logo / Sockliner (below)
          ...(() => {
            const pics = (picByStartRow.get(r) || []).sort((a, b) => a.pos - b.pos);
            if (pics.length >= 2) return { pictureColor: pics[0].dataUrl, picture: pics[1].dataUrl };
            return { picture: pics[0]?.dataUrl || null };
          })()
        });
      }

      if (items.length > 0 || sheetNodes.length === 1) {
        importedSheets.push({
          id: 'sheet_imp_' + Date.now() + '_' + importedSheets.length,
          name,
          header,
          items
        });
      }
    }

    if (!importedSheets.length) {
      throw new Error('No valid SPP Sockliner items found in the uploaded .xlsx file.');
    }
    return importedSheets;
  }

  window.exportSppWorkbookToXlsx = exportSppWorkbookToXlsx;
  window.importSppXlsxBuffer = importSppXlsxBuffer;
})();
