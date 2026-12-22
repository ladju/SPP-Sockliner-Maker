/* ==========================================================================
   SPP SOCKLINER ORDER MAKER — CORE APPLICATION & MODEL RULES ENGINE
   PT Parkland World Indonesia (Development - New Balance)
   ========================================================================== */

(function () {
  'use strict';

  // Written into the Cover Remark when no logo colorway was given, so a made-up color
  // never reaches the factory unnoticed. Rows containing it are flagged before export/print.
  const COLORWAY_TBD = 'LOGO COLOR TBD';

  const STORAGE_KEYS = {
    MODEL_RULES: 'pwi_spp_sockliner_model_rules_v1',
    SUPPLIERS: 'pwi_spp_sockliner_suppliers_v1',
    COVER_PRESETS: 'pwi_spp_sockliner_covers_v1',
    INSERT_PRESETS: 'pwi_spp_sockliner_inserts_v1',
    STAGES: 'pwi_spp_sockliner_stages_v2',
    REQUESTER: 'pwi_spp_sockliner_requester_v1'
  };

  const DEFAULT_SUPPLIERS = [
    'LONG JOHN (IDN)',
    'DONG JIN',
    'CBMJ',
    'INHOUSE',
    'ORTHOLITE',
    'DAE DONG'
  ];

  const DEFAULT_COVER_PRESETS = [
    {
      id: 'cov_lj_vepm5_nodye',
      description: 'LJ-B1-1-VEPM5 NO DYE, 44.0IN',
      color: 'NO DYE',
      supplier: 'LONG JOHN (IDN)',
      isBuiltIn: true
    },
    {
      id: 'cov_djt_visa_nodye',
      description: 'DJT-119-E-VISA TERRY R100 NO DYE, 44in ',
      color: 'NO DYE',
      supplier: 'DONG JIN',
      isBuiltIn: true
    },
    {
      id: 'cov_lj_vepm5_black',
      description: 'LJ-B1-1-VEPM5 BLACK, 44.0IN',
      color: 'BLACK',
      supplier: 'LONG JOHN (IDN)',
      isBuiltIn: true
    },
    {
      id: 'cov_djt_visa_black',
      description: 'DJT-119-E-VISA TERRY R100 BLACK, 44in',
      color: 'BLACK',
      supplier: 'DONG JIN',
      isBuiltIn: true
    },
    {
      id: 'cov_rec_mesh_nodye',
      description: 'RECYCLED POLYESTER MESH R100 NO DYE, 44.0IN',
      color: 'NO DYE',
      supplier: 'LONG JOHN (IDN)',
      isBuiltIn: true
    }
  ];

  const DEFAULT_INSERT_PRESETS = [
    {
      id: 'ins_reinsert_diecut',
      description: 'ReInsert DCEVA35C(40% recycle), Die Cut',
      color: '17-4402 TCX PANTONE  NEUTRAL GREY',
      supplier: 'CBMJ',
      isBuiltIn: true
    },
    {
      id: 'ins_reinsert_molded',
      description: 'ReInsert DCEVA35C(40% recycle), Molded',
      color: '17-4402 TCX PANTONE  NEUTRAL GREY',
      supplier: 'CBMJ',
      isBuiltIn: true
    },
    {
      id: 'ins_ortholite_molded',
      description: 'Ortholite Recycled Foam, Molded',
      color: '17-4402 TCX PANTONE  NEUTRAL GREY',
      supplier: 'ORTHOLITE',
      isBuiltIn: true
    },
    {
      id: 'ins_pu_molded',
      description: 'PU Molded Sockliner Insert',
      color: 'BLACK',
      supplier: 'DAE DONG',
      isBuiltIn: true
    }
  ];

  const DEFAULT_STAGES = [
    'GTM 1',
    'GTM 2',
    'LINE CFM',
    'RE-LINE CFM',
    'SALESMAN SAMPLE',
    'PROD CFM',
    'SPEED/SMU',
    'XTR',
    'EXT'
  ];

  // Built-in Customized Model Rules derived directly from PWI SPP Sockliner templates
  const DEFAULT_MODEL_RULES = [
    {
      id: 'rule_kids_574',
      name: 'KIDS 574',
      projectType: 'KIDS',
      defaultProcess: 'Screen Print',
      sheetTab: 'KIDS 574',
      coverDesc: 'LJ-B1-1-VEPM5 NO DYE, 44.0IN',
      coverColor: 'NO DYE',
      coverSupplier: 'LONG JOHN (IDN)',
      insertDesc: 'ReInsert DCEVA35C(40% recycle), Die Cut',
      insertColor: '17-4402 TCX PANTONE  NEUTRAL GREY',
      insertSupplier: 'CBMJ',
      picGroupMode: 'gp_sep_i',
      multiplySlashQty: true,
      genderRules: [
        {
          gender: 'G',
          prefixes: ['G574', 'GS574', 'G'],
          defaultSize: '4M',
          process: 'Screen Print',
          thickness: '4mm',
          baseQty: 12,
          coverRemarkTpl: 'W/ HEAT TRANSFER LOGO:  "NB"+"new balance" + "574": {LOGO_COLOR},as design.\n15mm insert logo space from rear edge ',
          insertRemarkTpl: 'WThickness EVA 4mm, W/ Hardness 35+/_3 W/ skived arch'
        },
        {
          gender: 'P',
          prefixes: ['P574', 'PS574', 'P'],
          defaultSize: '13M',
          process: 'Screen Print',
          thickness: '4mm',
          baseQty: 12,
          coverRemarkTpl: 'W/ HEAT TRANSFER LOGO:  "NB"+"new balance" + "574": {LOGO_COLOR},as design.\n15mm insert logo space from rear edge ',
          insertRemarkTpl: 'WThickness EVA 4mm, W/ Hardness 35+/_3 W/ skived arch'
        },
        {
          gender: 'I',
          prefixes: ['I574', 'INF574', 'I'],
          defaultSize: '5W',
          process: 'Screen Print',
          thickness: '4mm',
          baseQty: 12,
          coverRemarkTpl: 'W/ HEAT TRANSFER LOGO: "new-b" + "new balance": {LOGO_COLOR}\n12mm insert logo space from rear edge',
          insertRemarkTpl: 'WThickness EVA 4mm, W/ Hardness 35+/_3, Without skived arch'
        }
      ]
    },
    {
      id: 'rule_kids_603',
      name: 'KIDS 603',
      projectType: 'KIDS',
      defaultProcess: 'Screen Print',
      sheetTab: 'KIDS 603',
      coverDesc: 'DJT-119-E-VISA TERRY R100 NO DYE, 44in ',
      coverColor: 'NO DYE',
      coverSupplier: 'DONG JIN',
      insertDesc: 'ReInsert DCEVA35C(40% recycle), Die Cut',
      insertColor: '17-4402 TCX PANTONE  NEUTRAL GREY',
      insertSupplier: 'CBMJ',
      picGroupMode: 'merge_all',
      multiplySlashQty: true,
      genderRules: [
        {
          gender: 'G',
          prefixes: ['G603', 'GS603', 'G'],
          defaultSize: '4M',
          process: 'Screen Print',
          thickness: '4mm',
          baseQty: 12,
          coverRemarkTpl: 'W/ Heat transfer flying "NB" color: {LOGO_COLOR} coloro. 15mm insert logo space from rear edge ',
          insertRemarkTpl: 'WThickness EVA 4mm, W/ Hardness 35+/_3 W/ skived arch'
        },
        {
          gender: 'P',
          prefixes: ['P603', 'PS603', 'P'],
          defaultSize: '13M',
          process: 'Screen Print',
          thickness: '4mm',
          baseQty: 12,
          coverRemarkTpl: 'W/ Heat transfer flying "NB" color: {LOGO_COLOR} coloro. 15mm insert logo space from rear edge ',
          insertRemarkTpl: 'WThickness EVA 4mm, W/ Hardness 35+/_3 W/ skived arch'
        },
        {
          gender: 'I',
          prefixes: ['I603', 'INF603', 'I'],
          defaultSize: '5M',
          process: 'Screen Print',
          thickness: '3mm',
          baseQty: 12,
          coverRemarkTpl: 'W/ Heat transfer flying "NB" color: {LOGO_COLOR} coloro. 10mm insert logo space from rear edge ',
          insertRemarkTpl: 'WThickness EVA 3mm, W/ Hardness 35+/_3, Without skived arch'
        }
      ]
    },
    {
      id: 'rule_kids_9060',
      name: 'KIDS 9060',
      projectType: 'KIDS',
      defaultProcess: 'Sublimation',
      sheetTab: 'KIDS 9060',
      coverDesc: 'LJ-B1-1-VEPM5 NO DYE, 44.0IN',
      coverColor: 'NO DYE',
      coverSupplier: 'LONG JOHN (IDN)',
      insertDesc: 'ReInsert DCEVA35C(40% recycle), Die Cut',
      insertColor: '17-4402 TCX PANTONE  NEUTRAL GREY',
      insertSupplier: 'CBMJ',
      picGroupMode: 'gp_sep_i',
      multiplySlashQty: true,
      genderRules: [
        {
          gender: 'G',
          prefixes: ['G9060', 'GS9060', 'G'],
          defaultSize: '4M',
          process: 'Sublimation',
          thickness: '4mm',
          baseQty: 12,
          coverRemarkTpl: 'W/ SUBLIMATION PRINT GRAPHIC + LOGO "NB 9060": {LOGO_COLOR} as design.\n15mm insert logo space from rear edge',
          insertRemarkTpl: 'WThickness EVA 4mm, W/ Hardness 35+/_3 W/ skived arch'
        },
        {
          gender: 'P',
          prefixes: ['P9060', 'PS9060', 'P'],
          defaultSize: '13M',
          process: 'Sublimation',
          thickness: '4mm',
          baseQty: 12,
          coverRemarkTpl: 'W/ SUBLIMATION PRINT GRAPHIC + LOGO "NB 9060": {LOGO_COLOR} as design.\n15mm insert logo space from rear edge',
          insertRemarkTpl: 'WThickness EVA 4mm, W/ Hardness 35+/_3 W/ skived arch'
        },
        {
          gender: 'I',
          prefixes: ['I9060', 'INF9060', 'I'],
          defaultSize: '5M',
          process: 'Sublimation',
          thickness: '3mm',
          baseQty: 12,
          coverRemarkTpl: 'W/ SUBLIMATION PRINT LOGO "new-b": {LOGO_COLOR}\n12mm insert logo space from rear edge',
          insertRemarkTpl: 'WThickness EVA 3mm, W/ Hardness 35+/_3, Without skived arch'
        }
      ]
    },
    {
      id: 'rule_adult_9060',
      name: 'ADULT 9060',
      projectType: 'ADULT / LIFESTYLE',
      defaultProcess: 'Screen Print',
      sheetTab: '9060',
      coverDesc: 'LJ-B1-1-VEPM5 NO DYE, 44.0IN',
      coverColor: 'NO DYE',
      coverSupplier: 'LONG JOHN (IDN)',
      insertDesc: 'Ortholite / ReInsert DCEVA35C, Molded',
      insertColor: '17-4402 TCX PANTONE  NEUTRAL GREY',
      insertSupplier: 'CBMJ',
      picGroupMode: 'merge_all',
      multiplySlashQty: true,
      genderRules: [
        {
          gender: 'U',
          prefixes: ['U9060', 'U'],
          defaultSize: '9M',
          process: 'Screen Print',
          thickness: '4mm',
          baseQty: 12,
          coverRemarkTpl: 'W/ SCREEN PRINT LOGO "NB"+"new balance": {LOGO_COLOR} as design.\n15mm insert logo space from rear edge',
          insertRemarkTpl: 'WThickness EVA 4mm, W/ Hardness 35+/_3 W/ skived arch'
        },
        {
          gender: 'M',
          prefixes: ['M9060', 'M'],
          defaultSize: '9M',
          process: 'Screen Print',
          thickness: '4mm',
          baseQty: 12,
          coverRemarkTpl: 'W/ SCREEN PRINT LOGO "NB"+"new balance": {LOGO_COLOR} as design.\n15mm insert logo space from rear edge',
          insertRemarkTpl: 'WThickness EVA 4mm, W/ Hardness 35+/_3 W/ skived arch'
        },
        {
          gender: 'W',
          prefixes: ['W9060', 'W'],
          defaultSize: '7W',
          process: 'Screen Print',
          thickness: '4mm',
          baseQty: 12,
          coverRemarkTpl: 'W/ SCREEN PRINT LOGO "NB"+"new balance": {LOGO_COLOR} as design.\n15mm insert logo space from rear edge',
          insertRemarkTpl: 'WThickness EVA 4mm, W/ Hardness 35+/_3 W/ skived arch'
        }
      ]
    },
    {
      id: 'rule_smu_204l',
      name: '204L SMU',
      projectType: 'SMU / COLLAB',
      defaultProcess: 'Digital Print',
      sheetTab: '204L',
      coverDesc: 'LJ-B1-1-VEPM5 NO DYE, 44.0IN',
      coverColor: 'NO DYE',
      coverSupplier: 'LONG JOHN (IDN)',
      insertDesc: 'ReInsert DCEVA35C(40% recycle), Die Cut',
      insertColor: '17-4402 TCX PANTONE  NEUTRAL GREY',
      insertSupplier: 'CBMJ',
      picGroupMode: 'gp_sep_i',
      multiplySlashQty: true,
      genderRules: [
        {
          gender: 'U',
          prefixes: ['U204L', '204L', 'U'],
          defaultSize: '9M',
          process: 'Digital Print',
          thickness: '4mm',
          baseQty: 12,
          coverRemarkTpl: 'W/ DIGITAL PRINT ARTWORK + "NB" LOGO: {LOGO_COLOR} as SMU design.\n15mm insert logo space from rear edge',
          insertRemarkTpl: 'WThickness EVA 4mm, W/ Hardness 35+/_3 W/ skived arch'
        },
        {
          gender: 'G',
          prefixes: ['G204L', 'G'],
          defaultSize: '4M',
          process: 'Digital Print',
          thickness: '4mm',
          baseQty: 12,
          coverRemarkTpl: 'W/ DIGITAL PRINT ARTWORK + "NB" LOGO: {LOGO_COLOR} as SMU design.\n15mm insert logo space from rear edge',
          insertRemarkTpl: 'WThickness EVA 4mm, W/ Hardness 35+/_3 W/ skived arch'
        },
        {
          gender: 'P',
          prefixes: ['P204L', 'P'],
          defaultSize: '13M',
          process: 'Digital Print',
          thickness: '4mm',
          baseQty: 12,
          coverRemarkTpl: 'W/ DIGITAL PRINT ARTWORK + "NB" LOGO: {LOGO_COLOR} as SMU design.\n15mm insert logo space from rear edge',
          insertRemarkTpl: 'WThickness EVA 4mm, W/ Hardness 35+/_3 W/ skived arch'
        },
        {
          gender: 'I',
          prefixes: ['I204L', 'I'],
          defaultSize: '5M',
          process: 'Digital Print',
          thickness: '3mm',
          baseQty: 12,
          coverRemarkTpl: 'W/ DIGITAL PRINT LOGO "new-b": {LOGO_COLOR}\n12mm insert logo space from rear edge',
          insertRemarkTpl: 'WThickness EVA 3mm, W/ Hardness 35+/_3, Without skived arch'
        }
      ]
    }
  ];

  // --------------------------------------------------------------------------
  // 1. UTILITIES & STORAGE HELPERS
  // --------------------------------------------------------------------------
  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function escHtml(val) {
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDisplayDate(isoStr) {
    if (!isoStr) return '—';
    const m = String(isoStr).match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return isoStr;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const day = Number(m[3]);
    const mon = months[Number(m[2]) - 1] || m[2];
    return `${day}-${mon}-${m[1]}`;
  }

  // opts: { actionLabel, onAction, duration } — adds an action button (e.g. "Undo") to the toast
  function showToast(msg, tone = 'info', opts = {}) {
    const stack = document.getElementById('toastStack');
    if (!stack) return;
    const div = document.createElement('div');
    div.className = `toast-msg toast-${tone}`;
    const text = document.createElement('span');
    text.textContent = msg;
    div.appendChild(text);
    const dismiss = () => {
      div.style.opacity = '0';
      div.style.transform = 'translateY(8px)';
      setTimeout(() => div.remove(), 220);
    };
    if (opts.actionLabel && typeof opts.onAction === 'function') {
      div.classList.add('toast-has-action');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'toast-action-btn';
      btn.textContent = opts.actionLabel;
      btn.addEventListener('click', () => {
        dismiss();
        opts.onAction();
      }, { once: true });
      div.appendChild(btn);
    }
    stack.appendChild(div);
    setTimeout(dismiss, opts.duration || (opts.actionLabel ? 9000 : 3400));
  }

  function safeGetRawStorage(key) {
    try {
      return window.localStorage ? window.localStorage.getItem(key) : null;
    } catch (e) {
      return null;
    }
  }

  function safeSetRawStorage(key, val) {
    try {
      if (window.localStorage) window.localStorage.setItem(key, val);
    } catch (e) {
      /* ignore sandbox or quota errors */
    }
  }

  function loadStoredJson(key, fallback) {
    try {
      const raw = safeGetRawStorage(key);
      if (!raw) return deepClone(fallback);
      const parsed = JSON.parse(raw);
      return parsed || deepClone(fallback);
    } catch (e) {
      return deepClone(fallback);
    }
  }

  function saveStoredJson(key, value) {
    safeSetRawStorage(key, JSON.stringify(value));
    if (key === STORAGE_KEYS.MODEL_RULES) onModelRulesSaved(value);   // team sync (no-op when off)
  }

  function sanitizeModelRules(list) {
    if (!Array.isArray(list) || !list.length) return deepClone(DEFAULT_MODEL_RULES);
    const cleaned = [];
    list.slice(0, 100).forEach((r, idx) => {
      if (!r || typeof r !== 'object') return;
      const gRules = Array.isArray(r.genderRules) ? r.genderRules : [];
      const cleanGenders = gRules.slice(0, 20).map(g => ({
        gender: String(g?.gender || 'G').trim().toUpperCase().slice(0, 10) || 'G',
        prefixes: (Array.isArray(g?.prefixes) ? g.prefixes : String(g?.prefixes || '').split(','))
          .map(p => String(p).trim().toUpperCase())
          .filter(Boolean),
        defaultSize: String(g?.defaultSize || '4M').trim().toUpperCase().slice(0, 20),
        process: String(g?.process || r.defaultProcess || 'Screen Print').trim().slice(0, 40),
        thickness: String(g?.thickness || '4mm').trim().slice(0, 20),
        baseQty: Math.max(1, Number(g?.baseQty) || 12),
        coverRemarkTpl: String(g?.coverRemarkTpl || '').slice(0, 500),
        insertRemarkTpl: String(g?.insertRemarkTpl || '').slice(0, 500)
      }));
      if (!cleanGenders.length) return;
      cleaned.push({
        id: String(r.id || `rule_${Date.now()}_${idx}`),
        name: String(r.name || 'CUSTOM MODEL').trim().toUpperCase().slice(0, 60),
        projectType: String(r.projectType || 'KIDS').trim().toUpperCase().slice(0, 60),
        defaultProcess: String(r.defaultProcess || 'Screen Print').trim().slice(0, 40),
        sheetTab: String(r.sheetTab || r.name || 'SPP').trim().toUpperCase().slice(0, 31),
        coverDesc: String(r.coverDesc || '').slice(0, 240),
        coverColor: String(r.coverColor || 'NO DYE').slice(0, 120),
        coverSupplier: String(r.coverSupplier || 'LONG JOHN (IDN)').trim().toUpperCase().slice(0, 80),
        insertDesc: String(r.insertDesc || '').slice(0, 240),
        insertColor: String(r.insertColor || '').slice(0, 120),
        insertSupplier: String(r.insertSupplier || 'CBMJ').trim().toUpperCase().slice(0, 80),
        picGroupMode: ['gp_sep_i', 'merge_all', 'individual'].includes(r.picGroupMode) ? r.picGroupMode : 'gp_sep_i',
        multiplySlashQty: r.multiplySlashQty !== false,
        genderRules: cleanGenders
      });
    });
    return cleaned.length ? cleaned : deepClone(DEFAULT_MODEL_RULES);
  }

  // --------------------------------------------------------------------------
  // 2. CRISP SOCKLINER TECHNICAL SKETCH GENERATOR (CANVAS -> PNG DATA URL)
  // --------------------------------------------------------------------------
  const NAMED_SWATCH_HEX = [
    ['SIGNAL PINK', '#f45d96'],
    ['OVERTIME PINK', '#d85b88'],
    ['PINK SATIN', '#e66c9c'],
    ['VIOLET CRUSH', '#8b5fbf'],
    ['BLACK', '#18181b'],
    ['BRIGHTON GREY', '#b8bdc4'],
    ['NEUTRAL GREY', '#8e9399'],
    ['WHITE', '#f8fafc'],
    ['TEAM RED', '#9e2332'],
    ['BLAZE ORANGE', '#f9631e'],
    ['ORANGE FROST', '#f8b98b'],
    ['HEIRLOOM PEACH', '#f3a987'],
    ['SKY BLUE', '#3588c8'],
    ['BRIGHT SKY', '#7fc4dc'],
    ['HERITAGE BLUE', '#3c6e97'],
    ['VINTAGE INDIGO', '#2c3d59'],
    ['RAINSHADOW', '#4b5b73'],
    ['MICRO GREEN', '#4eb86b'],
    ['ACADIA', '#69a84f']
  ];

  function resolveColorSwatches(remarkText) {
    const upper = String(remarkText || '').toUpperCase();
    const found = [];
    // Extract patterns like "SIGNAL PINK/152-64-30" or "RAINSHADOW/127-48-17"
    const re = /([A-Z][A-Z\s]{1,22}?)\s*\/\s*(\d{3}-\d{2}-\d{2})/g;
    let m;
    while ((m = re.exec(upper)) !== null) {
      const cname = m[1].trim().replace(/^(?:COLOR|SPLASH|BORDER|LOGO)\s+/i, '');
      const code = m[2];
      let hex = (window.lookupColoroByCode && window.lookupColoroByCode(code))?.hex
        || (window.coloroCodeToHex && window.coloroCodeToHex(code)) || '#475569';
      if (hex === '#475569') {
        for (const [kw, h] of NAMED_SWATCH_HEX) {
          if (cname.includes(kw)) {
            hex = h;
            break;
          }
        }
      }
      if (!found.some(s => s.code === code && s.name === cname)) {
        found.push({ name: cname, code, hex });
      }
      if (found.length >= 4) break;
    }
    if (!found.length) {
      for (const [kw, hex] of NAMED_SWATCH_HEX) {
        if (upper.includes(kw)) {
          found.push({ name: kw, code: 'COLORO', hex });
          if (found.length >= 2) break;
        }
      }
    }
    if (!found.length) {
      found.push({ name: 'PRIMARY LOGO', code: '145-17-00', hex: '#1e293b' });
    }
    return found;
  }

  // Parse "RASPBERRY/147-64-24" (or Remark text) into { name, code, fallbackHex }
  function parseLogoColorwayText(rawInput, fallbackRemark = '') {
    const cleaned = String(rawInput || '').trim();
    if (cleaned) {
      // Take primary colorway if comma/semicolon separated
      const firstSeg = cleaned.split(/[,;\n]+/)[0].trim();
      const slashIdx = firstSeg.indexOf('/');
      let name = '';
      let code = '';
      if (slashIdx >= 0) {
        name = firstSeg.slice(0, slashIdx).trim().toUpperCase();
        code = firstSeg.slice(slashIdx + 1).trim().toUpperCase();
      } else {
        const codeMatch = firstSeg.match(/(\d{3}-\d{2}-\d{2})/);
        if (codeMatch) {
          code = codeMatch[1];
          name = firstSeg.replace(codeMatch[1], '').replace(/[:\-/]+$/, '').trim().toUpperCase() || 'LOGO COLOR';
        } else {
          name = firstSeg.toUpperCase();
          code = '';
        }
      }
      name = name.replace(/^COLORO\s*:?\s*/i, '').trim() || 'LOGO COLOR';
      code = code.replace(/^COLORO\s*(?:REF\s*#?)?:?\s*/i, '').trim();
      const catMatch = (window.lookupColoroByCode && code ? window.lookupColoroByCode(code) : null)
        || (window.lookupColoroByName && name ? window.lookupColoroByName(name) : null);
      if (catMatch) {
        if (!code) code = catMatch.code;
        if (!name || name === 'LOGO COLOR') name = catMatch.name;
      }
      let fallbackHex = catMatch?.hex || (window.coloroCodeToHex && code ? window.coloroCodeToHex(code) : null) || '#334155';
      if (fallbackHex === '#334155') {
        for (const [kw, h] of NAMED_SWATCH_HEX) {
          if (name.includes(kw)) {
            fallbackHex = h;
            break;
          }
        }
      }
      return { name, code, fallbackHex };
    }

    // Fallback: extract first colorway from Remark text
    const sw = resolveColorSwatches(fallbackRemark)[0];
    return {
      name: sw?.name || 'PRIMARY LOGO',
      code: sw?.code && sw.code !== 'COLORO' ? sw.code : '145-17-00',
      fallbackHex: sw?.hex || '#1e293b'
    };
  }

  function normalizeHexColor(hex, fallback = '#334155') {
    const s = String(hex || '').trim();
    if (/^#[0-9a-fA-F]{6}$/.test(s)) return s.toLowerCase();
    if (/^#[0-9a-fA-F]{3}$/.test(s)) {
      return ('#' + s[1] + s[1] + s[2] + s[2] + s[3] + s[3]).toLowerCase();
    }
    return fallback;
  }

  // Renders crisp Coloro Swatch Banner PNG matching NB/PWI format:
  // Top-left: COLOR NAME, Bottom-left: COLORO: 147-64-24, Filled with exact hex color
  function generateColorSwatchBannerDataUrl({ name, code, hex }) {
    const cleanName = String(name || 'LOGO COLOR').trim().toUpperCase();
    const cleanCode = String(code || '').trim().toUpperCase();
    const fillHex = normalizeHexColor(hex, '#d678ad');

    const canvas = document.createElement('canvas');
    canvas.width = 440;
    canvas.height = 96;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = fillHex;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Perceived luminance for crisp white vs dark text contrast
    const r = parseInt(fillHex.slice(1, 3), 16);
    const g = parseInt(fillHex.slice(3, 5), 16);
    const b = parseInt(fillHex.slice(5, 7), 16);
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    const textCol = lum > 0.76 ? '#0f172a' : '#ffffff';

    if (lum > 0.88) {
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2;
      ctx.strokeRect(1, 1, canvas.width - 2, canvas.height - 2);
    }

    ctx.fillStyle = textCol;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';

    // Fit long color names cleanly across banner width
    let nameFontPx = 31;
    ctx.font = `800 ${nameFontPx}px Arial, Helvetica, sans-serif`;
    while (nameFontPx > 17 && ctx.measureText(cleanName).width > canvas.width - 24) {
      nameFontPx -= 2;
      ctx.font = `800 ${nameFontPx}px Arial, Helvetica, sans-serif`;
    }

    if (cleanCode) {
      ctx.fillText(cleanName, 12, 39);
      const prefix = 'COLORO: ';
      ctx.font = '800 21px Arial, Helvetica, sans-serif';
      ctx.fillText(prefix, 12, 83);
      const prefixW = ctx.measureText(prefix).width;

      let codeFontPx = 36;
      ctx.font = `800 ${codeFontPx}px Arial, Helvetica, sans-serif`;
      while (codeFontPx > 20 && prefixW + ctx.measureText(cleanCode).width > canvas.width - 22) {
        codeFontPx -= 2;
        ctx.font = `800 ${codeFontPx}px Arial, Helvetica, sans-serif`;
      }
      ctx.fillText(cleanCode, 12 + prefixW + 2, 84);
    } else {
      ctx.fillText(cleanName, 12, 60);
    }

    return canvas.toDataURL('image/png');
  }

  // ---- Multi-color sockliners ----
  // "LOGO: SIGNAL PINK/152-64-30, SPLASH: VIOLET CRUSH/134-52-27" -> [{ label, name, code, hex, text }]
  // Up to 4 colors. A "PART:" prefix is optional and only kept as a label.
  const MAX_SWATCH_COLORS = 4;
  const COLORWAY_SPLIT_RE = /[,;\n\r]+|\s+\+\s+|\s+AND\s+/i;
  const COLOR_CODE_ONLY_RE = /^\s*(?:COLORO\s*(?:REF\s*#?)?:?\s*)?\d{3}-\d{2}-\d{2}\s*$/i;

  function splitColorwayLabel(seg) {
    const m = String(seg || '').match(/^([A-Za-z][A-Za-z0-9 &'.#()-]{0,30}?)\s*:\s*(.+)$/);
    if (!m) return { label: '', body: String(seg || '').trim() };
    const label = m[1].trim().toUpperCase();
    const body = m[2].trim();
    // "COLORO: 147-64-24" or "TEAM RED: 010-35-35" are a name/code, not a part label
    if (/^COLORO\b|^REF\b|^CODE\b/.test(label) || COLOR_CODE_ONLY_RE.test(body)) {
      return { label: '', body: String(seg).trim() };
    }
    return { label, body };
  }

  function parseColorwayList(rawInput) {
    const raw = String(rawInput || '').trim();
    if (!raw || raw.toUpperCase() === COLORWAY_TBD) return [];
    return raw.split(COLORWAY_SPLIT_RE)
      .map(seg => seg.trim())
      .filter(Boolean)
      .slice(0, MAX_SWATCH_COLORS)
      .map(seg => {
        const { label, body } = splitColorwayLabel(seg);
        const cleanBody = body.replace(/\s*:\s*(\d{3}-\d{2}-\d{2})/, '/$1');
        const p = parseLogoColorwayText(cleanBody);
        return { label, name: p.name, code: p.code, hex: p.fallbackHex, text: body.toUpperCase() };
      });
  }

  function colorwayEntryText(c) {
    const core = c.code ? `${c.name}/${c.code}` : c.name;
    return c.label ? `${c.label}: ${core}` : core;
  }

  function colorsToColorwayText(colors) {
    return (colors || []).map(colorwayEntryText).join(', ');
  }

  // The colors a row's swatch shows (newer rows keep swatchMeta.colors; older rows only name/code/hex)
  function swatchColorsOf(meta) {
    if (Array.isArray(meta?.colors) && meta.colors.length) return meta.colors;
    if (meta && (meta.name || meta.code)) return [{ label: '', name: meta.name || 'LOGO COLOR', code: meta.code || '', hex: meta.hex }];
    return [];
  }

  function swatchColorCount(meta) {
    return Math.max(1, swatchColorsOf(meta).length);
  }

  // One color -> the classic banner; 2-4 colors -> stacked Coloro bars, one per color, top to bottom
  function generateColorSwatchDataUrl(colors) {
    const list = (colors || []).filter(Boolean).slice(0, MAX_SWATCH_COLORS);
    if (list.length <= 1) return generateColorSwatchBannerDataUrl(list[0] || {});

    const W = 440, BAR = 80, GAP = 3;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = list.length * BAR + (list.length - 1) * GAP;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    list.forEach((c, i) => {
      const y0 = i * (BAR + GAP);
      const fillHex = normalizeHexColor(c.hex, '#334155');
      ctx.fillStyle = fillHex;
      ctx.fillRect(0, y0, W, BAR);
      const r = parseInt(fillHex.slice(1, 3), 16);
      const g = parseInt(fillHex.slice(3, 5), 16);
      const b = parseInt(fillHex.slice(5, 7), 16);
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      if (lum > 0.88) {
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2;
        ctx.strokeRect(1, y0 + 1, W - 2, BAR - 2);
      }
      ctx.fillStyle = lum > 0.76 ? '#0f172a' : '#ffffff';
      ctx.textBaseline = 'alphabetic';

      ctx.textAlign = 'left';

      const name = String(c.name || 'LOGO COLOR').trim().toUpperCase();
      let nameFont = 27;
      ctx.font = `800 ${nameFont}px Arial, Helvetica, sans-serif`;
      while (nameFont > 15 && ctx.measureText(name).width > W - 24) {
        nameFont -= 2;
        ctx.font = `800 ${nameFont}px Arial, Helvetica, sans-serif`;
      }
      const code = String(c.code || '').trim().toUpperCase();
      if (code) {
        ctx.fillText(name, 12, y0 + 32);
        ctx.font = '800 19px Arial, Helvetica, sans-serif';
        const prefix = 'COLORO: ';
        ctx.fillText(prefix, 12, y0 + 68);
        const pw = ctx.measureText(prefix).width;
        ctx.font = '800 29px Arial, Helvetica, sans-serif';
        ctx.fillText(code, 12 + pw + 2, y0 + 69);
      } else {
        ctx.fillText(name, 12, y0 + 50);
      }
    });
    return canvas.toDataURL('image/png');
  }

  // Drop "LOGO:" from a colorway when the text right before it already says "LOGO:"
  function dropRepeatedLabel(before, colorText) {
    const m = String(colorText || '').match(/^([A-Z][A-Z0-9 &'.#()-]{0,30}?)\s*:\s*/i);
    if (!m) return colorText;
    const lbl = m[1].trim().toUpperCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(?:^|[^A-Z])${lbl}\\s*:\\s*$`, 'i').test(String(before || '')) ? colorText.slice(m[0].length) : colorText;
  }

  // Automatically extract the dominant graphic/logo hex color from a pasted sockliner/logo image
  // (ignores white background AND black/charcoal sockliner outline strokes unless the logo itself is black!)
  function extractDominantLogoHexFromDataUrl(dataUrl) {
    return new Promise((resolve) => {
      if (!dataUrl) {
        resolve(null);
        return;
      }
      const img = new Image();
      img.onload = () => {
        try {
          const maxSide = 160;
          const scale = Math.min(1, maxSide / Math.max(1, img.width, img.height));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const cv = document.createElement('canvas');
          cv.width = w;
          cv.height = h;
          const ctx = cv.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          const data = ctx.getImageData(0, 0, w, h).data;

          const chromaBuckets = new Map();
          const darkBuckets = new Map();
          let chromaWeightTotal = 0;
          let darkCount = 0;

          for (let i = 0; i < data.length; i += 4) {
            const a = data[i + 3];
            if (a < 110) continue;
            // Composite semi-transparent pixels over white
            const alpha = a / 255;
            const r = Math.round(data[i] * alpha + 255 * (1 - alpha));
            const g = Math.round(data[i + 1] * alpha + 255 * (1 - alpha));
            const b = Math.round(data[i + 2] * alpha + 255 * (1 - alpha));

            const max = Math.max(r, g, b);
            const min = Math.min(r, g, b);
            const delta = max - min;
            const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
            const sat = max === 0 ? 0 : delta / max;

            // Ignore white / near-white paper background
            if (lum > 0.93 && sat < 0.12) continue;

            // Quantize into 16-level RGB bins while accumulating exact RGB averages
            const qr = r >> 4;
            const qg = g >> 4;
            const qb = b >> 4;
            const key = (qr << 8) | (qg << 4) | qb;

            if (sat >= 0.16 && delta >= 20 && lum > 0.07) {
              // Chromatic logo pixel (e.g. Raspberry pink, Team Red, Violet Crush, Sky Blue, pastel tones)
              // Weight slightly higher toward center of image (where NB logo sits inside heel contour)
              const pxIdx = i >> 2;
              const px = pxIdx % w;
              const py = Math.floor(pxIdx / w);
              const inCenter = (px > w * 0.18 && px < w * 0.82 && py > h * 0.18 && py < h * 0.85) ? 1.45 : 1.0;
              const weight = (0.6 + sat) * inCenter;
              let bkt = chromaBuckets.get(key);
              if (!bkt) {
                bkt = { w: 0, count: 0, rSum: 0, gSum: 0, bSum: 0 };
                chromaBuckets.set(key, bkt);
              }
              bkt.w += weight;
              bkt.count += 1;
              bkt.rSum += r;
              bkt.gSum += g;
              bkt.bSum += b;
              chromaWeightTotal += weight;
            } else if (lum < 0.82) {
              // Achromatic grey / black pixel (could be sockliner contour OR a black/grey logo)
              const pxIdx = i >> 2;
              const px = pxIdx % w;
              const py = Math.floor(pxIdx / w);
              const inInnerLogoZone = (px > w * 0.25 && px < w * 0.75 && py > h * 0.25 && py < h * 0.82);
              const wDark = inInnerLogoZone ? 1.5 : 0.6;
              let bkt = darkBuckets.get(key);
              if (!bkt) {
                bkt = { w: 0, count: 0, rSum: 0, gSum: 0, bSum: 0 };
                darkBuckets.set(key, bkt);
              }
              bkt.w += wDark;
              bkt.count += 1;
              bkt.rSum += r;
              bkt.gSum += g;
              bkt.bSum += b;
              darkCount += 1;
            }
          }

          const toHex = (bkt) => {
            const rr = Math.round(bkt.rSum / bkt.count);
            const gg = Math.round(bkt.gSum / bkt.count);
            const bb = Math.round(bkt.bSum / bkt.count);
            return '#' + [rr, gg, bb].map(v => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')).join('');
          };

          // Pick dominant chromatic cluster if meaningful colored logo pixels exist (> 15 pixels)
          let bestChroma = null;
          for (const bkt of chromaBuckets.values()) {
            if (!bestChroma || bkt.w > bestChroma.w) bestChroma = bkt;
          }
          if (bestChroma && (bestChroma.count >= 12 || chromaWeightTotal > 18)) {
            resolve(toHex(bestChroma));
            return;
          }

          // Otherwise logo itself is black / grey -> pick dominant inner dark/grey cluster
          let bestDark = null;
          for (const bkt of darkBuckets.values()) {
            if (!bestDark || bkt.w > bestDark.w) bestDark = bkt;
          }
          if (bestDark && darkCount > 0) {
            resolve(toHex(bestDark));
            return;
          }

          resolve(null);
        } catch (err) {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = dataUrl;
    });
  }

  function generateSocklinerSketchDataUrl(opts) {
    const process = String(opts.process || 'Screen Print').toLowerCase();
    const remark = String(opts.coverRemark || '');
    const model = String(opts.model || '');
    const gender = String(opts.gender || 'G').toUpperCase();
    const swatches = resolveColorSwatches(remark);

    const isInfantNewB = /new-b/i.test(remark) || (gender === 'I' && /574|9060|204/.test(model));
    const isFlyingNb = /flying\s*"?nb"?/i.test(remark) || /603/.test(model);

    const canvas = document.createElement('canvas');
    canvas.width = 420;
    canvas.height = isInfantNewB ? 240 : 390;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Treatment label top-right
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 14px Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`TREATMENT: ${process}`, 165, 24);

    // Leader line from sockliner heel to treatment
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(118, 20);
    ctx.lineTo(160, 20);
    ctx.stroke();

    // Draw Coloro Swatch Bars on right side
    swatches.forEach((sw, i) => {
      const bx = 165;
      const by = 36 + i * 36;
      const bw = 240;
      const bh = 33;
      ctx.fillStyle = sw.hex;
      ctx.fillRect(bx, by, bw, bh);
      ctx.strokeStyle = '#cbd5e1';
      ctx.strokeRect(bx, by, bw, bh);

      const hx = normalizeHexColor(sw.hex, '#475569');
      const lum = (0.299 * parseInt(hx.slice(1, 3), 16) + 0.587 * parseInt(hx.slice(3, 5), 16) + 0.114 * parseInt(hx.slice(5, 7), 16)) / 255;
      ctx.fillStyle = lum > 0.7 ? '#0f172a' : '#ffffff';
      ctx.font = 'bold 10.5px Arial, sans-serif';
      ctx.fillText(sw.name.slice(0, 22), bx + 8, by + 13);
      ctx.font = '10px monospace';
      ctx.fillText(`COLORO REF #: ${sw.code}`, bx + 8, by + 27);
    });

    // Draw Sockliner Heel Contour Shape on Left
    ctx.save();
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.8;
    ctx.fillStyle = '#fcfcfd';

    if (isInfantNewB) {
      // Compact horizontal heel cup view (like Row 18-20 in image.png)
      ctx.beginPath();
      ctx.moveTo(24, 38);
      ctx.quadraticCurveTo(105, 25, 146, 85);
      ctx.quadraticCurveTo(160, 140, 136, 195);
      ctx.quadraticCurveTo(95, 224, 34, 206);
      ctx.quadraticCurveTo(14, 130, 24, 38);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // "new-b" graphic
      ctx.fillStyle = swatches[0].hex === '#f8fafc' ? '#1e293b' : swatches[0].hex;
      ctx.font = '900 28px Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('new-b', 86, 128);
      ctx.font = 'bold 9.5px Arial, sans-serif';
      ctx.fillText('new balance', 86, 145);
    } else {
      // Upright heel contour (like G/P in image.png)
      ctx.beginPath();
      ctx.moveTo(36, 36);
      ctx.lineTo(138, 36);
      ctx.bezierCurveTo(156, 145, 162, 265, 138, 332);
      ctx.bezierCurveTo(116, 376, 56, 376, 34, 332);
      ctx.bezierCurveTo(12, 265, 18, 145, 36, 36);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      const primaryColor = swatches[0].hex === '#f8fafc' ? '#1e293b' : swatches[0].hex;
      const secondaryColor = (swatches[1]?.hex && swatches[1].hex !== '#f8fafc') ? swatches[1].hex : primaryColor;

      ctx.textAlign = 'center';
      ctx.fillStyle = primaryColor;
      ctx.font = 'italic 900 34px Arial, sans-serif';
      ctx.fillText('NB', 88, 222);

      if (!isFlyingNb) {
        ctx.font = 'bold 12px Arial, sans-serif';
        ctx.fillText('new balance', 88, 240);

        // Starburst / Splash badge for 574/model number
        const modelNumMatch = model.match(/\d{3,4}/);
        const badgeText = modelNumMatch ? modelNumMatch[0] : 'NB';
        const cx = 88;
        const cy = 285;
        ctx.beginPath();
        const spikes = 16;
        for (let s = 0; s < spikes * 2; s++) {
          const rad = (s % 2 === 0) ? 40 : 27;
          const ang = (s * Math.PI) / spikes;
          const px = cx + Math.cos(ang) * rad * 1.18;
          const py = cy + Math.sin(ang) * rad * 0.78;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = secondaryColor;
        ctx.fill();
        ctx.strokeStyle = swatches[2]?.hex || '#18181b';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'italic 900 20px Arial, sans-serif';
        ctx.fillText(badgeText, cx, cy + 7);
      } else {
        // 15mm rear edge dimension arrow
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(88, 238);
        ctx.lineTo(88, 360);
        ctx.stroke();
        ctx.fillStyle = '#475569';
        ctx.font = 'bold 10px monospace';
        ctx.fillText('15mm rear space', 88, 310);
      }
    }
    ctx.restore();
    return canvas.toDataURL('image/png');
  }

  // --------------------------------------------------------------------------
  // 3. APPLICATION STATE & SAMPLE WORKBOOK BUILDER
  // --------------------------------------------------------------------------
  function sanitizeMaterialPresets(rawList, defaults) {
    if (!Array.isArray(rawList) || !rawList.length) return deepClone(defaults);
    const out = [];
    rawList.slice(0, 150).forEach((p, idx) => {
      if (!p || typeof p !== 'object') return;
      const desc = String(p.description || '').slice(0, 220);
      if (!desc.trim()) return;
      out.push({
        id: String(p.id || `mat_${Date.now()}_${idx}`),
        description: desc,
        color: String(p.color || 'NO DYE').slice(0, 120),
        supplier: String(p.supplier || 'CBMJ').trim().toUpperCase().slice(0, 80),
        isBuiltIn: Boolean(p.isBuiltIn)
      });
    });
    return out.length ? out : deepClone(defaults);
  }

  const appState = {
    modelRules: sanitizeModelRules(loadStoredJson(STORAGE_KEYS.MODEL_RULES, DEFAULT_MODEL_RULES)),
    suppliers: Array.from(new Set([...DEFAULT_SUPPLIERS, ...loadStoredJson(STORAGE_KEYS.SUPPLIERS, DEFAULT_SUPPLIERS)])),
    coverPresets: sanitizeMaterialPresets(loadStoredJson(STORAGE_KEYS.COVER_PRESETS, DEFAULT_COVER_PRESETS), DEFAULT_COVER_PRESETS),
    insertPresets: sanitizeMaterialPresets(loadStoredJson(STORAGE_KEYS.INSERT_PRESETS, DEFAULT_INSERT_PRESETS), DEFAULT_INSERT_PRESETS),
    stages: Array.from(new Set([...DEFAULT_STAGES, ...loadStoredJson(STORAGE_KEYS.STAGES, DEFAULT_STAGES)])),
    sheets: [],
    activeSheetIdx: 0,
    editingRuleId: null,
    editingGenderRulesDraft: [],
    activeCatalogTab: 'covers',
    pendingCatalogTarget: null
  };

  function ensureSupplierRegistered(supName) {
    const clean = String(supName || '').trim().toUpperCase().slice(0, 80);
    if (clean && !appState.suppliers.includes(clean)) {
      appState.suppliers.push(clean);
      saveStoredJson(STORAGE_KEYS.SUPPLIERS, appState.suppliers);
    }
    return clean;
  }

  function findMatchingPreset(presets, desc, supplier) {
    const dNorm = String(desc || '').trim().toUpperCase();
    const sNorm = String(supplier || '').trim().toUpperCase();
    if (!dNorm) return null;
    return presets.find(p =>
      p.description.trim().toUpperCase() === dNorm &&
      (!sNorm || p.supplier.trim().toUpperCase() === sNorm)
    ) || presets.find(p => p.description.trim().toUpperCase() === dNorm) || null;
  }

  function buildMaterialPresetOptionsHtml(presets, curDesc, curSupplier, addLabel) {
    const matched = findMatchingPreset(presets, curDesc, curSupplier);
    let html = '';
    if (!matched && String(curDesc || '').trim()) {
      const shortDesc = String(curDesc).trim().slice(0, 40);
      html += `<option value="__CURRENT__" selected>Custom: ${escHtml(shortDesc)}${curSupplier ? ` [${escHtml(curSupplier)}]` : ''}</option>`;
    }
    html += presets.map(p => {
      const sel = matched && matched.id === p.id ? 'selected' : '';
      return `<option value="${escHtml(p.id)}" ${sel}>${escHtml(p.description.trim())} — [${escHtml(p.supplier)}]</option>`;
    }).join('');
    html += `<option value="__ADD_NEW__">${escHtml(addLabel)}</option>`;
    return html;
  }

  function getRuleById(ruleId) {
    return appState.modelRules.find(r => r.id === ruleId) || appState.modelRules[0];
  }

  function getActiveSheet() {
    return appState.sheets[appState.activeSheetIdx] || appState.sheets[0];
  }

  function getActiveSheetRule() {
    const sh = getActiveSheet();
    return getRuleById(sh?.modelRuleId);
  }

  // Match ART# against Gender Grouping (Prefix Pattern) — Longest prefix wins!
  function matchGenderRuleByArt(rule, artCode) {
    const cleanArt = String(artCode || '').trim().toUpperCase();
    const gList = rule?.genderRules || [];
    if (!gList.length) return null;
    if (!cleanArt) return gList[0];

    let bestMatch = null;
    let bestLen = -1;
    for (const gr of gList) {
      for (const rawPref of (gr.prefixes || [])) {
        const pref = String(rawPref || '').trim().toUpperCase();
        if (!pref) continue;
        if (cleanArt.startsWith(pref) && pref.length > bestLen) {
          bestMatch = gr;
          bestLen = pref.length;
        }
      }
    }
    return bestMatch || gList[0];
  }

  function computeQtyForArt(rule, genderRule, artCode) {
    const base = Math.max(1, Number(genderRule?.baseQty) || 12);
    if (!rule?.multiplySlashQty) return String(base);
    const segments = String(artCode || '')
      .split('/')
      .map(s => s.trim())
      .filter(Boolean);
    const mult = Math.max(1, segments.length);
    return String(base * mult);
  }

  function splitLogoColorList(logoColor) {
    const raw = String(logoColor || COLORWAY_TBD).trim().toUpperCase();
    if (!raw) return [COLORWAY_TBD];
    const parts = raw
      .split(/[,;\n\r]+|\s+\+\s+|\s+AND\s+/i)
      .map(s => s.trim())
      .filter(Boolean);
    return (parts.length ? parts : [raw]).slice(0, 4);
  }

  function formatCoverRemarkFromRule(genderRule, logoColor, processOverride) {
    const proc = processOverride || genderRule?.process || 'Screen Print';
    let tpl = genderRule?.coverRemarkTpl || 'W/ {PROCESS} LOGO: {LOGO_COLOR} as design.\n15mm insert logo space from rear edge';
    const colorText = String(logoColor || COLORWAY_TBD).trim().toUpperCase();
    const colorList = splitLogoColorList(colorText);
    const all1to4Text = colorList.join(', ');

    // offset/str are the last two args of a replace callback: use them to avoid "LOGO: LOGO: ..."
    const withLabelCheck = (text) => (...args) => {
      const str = args[args.length - 1];
      const offset = args[args.length - 2];
      return dropRepeatedLabel(str.slice(0, offset), text);
    };
    tpl = tpl
      .replace(/\{\s*LOGO_COLOR(?:[\s_-]?1[\s_-]?4)\s*\}/gi, withLabelCheck(all1to4Text))
      .replace(/\{\s*LOGO_COLOR[\s_-]?([1-4])\s*\}/gi, (...args) => {
        const idx = Math.max(0, Math.min(colorList.length - 1, Number(args[1]) - 1));
        return withLabelCheck(colorList[idx] || colorText)(...args);
      })
      .replace(/\{LOGO_COLOR\}/gi, withLabelCheck(colorText))
      .replace(/\{PROCESS\}/gi, proc.toUpperCase());

    // Adapt process header smoothly if process was explicitly switched to Sublimation or Digital Print
    if (/sublimation/i.test(proc) && /^W\/\s*(?:HEAT\s*TRANSFER|SCREEN\s*PRINT|DIGITAL\s*PRINT)/i.test(tpl)) {
      tpl = tpl.replace(/^W\/\s*(?:HEAT\s*TRANSFER|SCREEN\s*PRINT|DIGITAL\s*PRINT)(\s+LOGO)?/i, 'W/ SUBLIMATION PRINT$1');
    } else if (/digital\s*print/i.test(proc) && /^W\/\s*(?:HEAT\s*TRANSFER|SCREEN\s*PRINT|SUBLIMATION\s*PRINT)/i.test(tpl)) {
      tpl = tpl.replace(/^W\/\s*(?:HEAT\s*TRANSFER|SCREEN\s*PRINT|SUBLIMATION\s*PRINT)(\s+LOGO)?/i, 'W/ DIGITAL PRINT$1');
    } else if (/screen\s*print/i.test(proc) && /^W\/\s*(?:SUBLIMATION\s*PRINT|DIGITAL\s*PRINT)/i.test(tpl)) {
      tpl = tpl.replace(/^W\/\s*(?:SUBLIMATION\s*PRINT|DIGITAL\s*PRINT)(\s+LOGO)?/i, 'W/ SCREEN PRINT$1');
    }
    return tpl;
  }

  function createItemFromRule(rule, opts = {}) {
    const art = String(opts.art || '').trim().toUpperCase();
    const gRule = opts.gender
      ? (rule.genderRules.find(g => g.gender === opts.gender.toUpperCase()) || matchGenderRuleByArt(rule, art))
      : matchGenderRuleByArt(rule, art);

    const process = opts.process || gRule?.process || rule.defaultProcess || 'Screen Print';
    const stage = opts.stage || 'GTM 2';
    const coverRemark = opts.coverRemark !== undefined
      ? opts.coverRemark
      : formatCoverRemarkFromRule(gRule, opts.logoColor || COLORWAY_TBD, process);

    const item = {
      id: 'itm_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
      art,
      coverDesc: opts.coverDesc ?? rule.coverDesc,
      insertDesc: opts.insertDesc ?? rule.insertDesc,
      coverColor: opts.coverColor ?? rule.coverColor,
      insertColor: opts.insertColor ?? rule.insertColor,
      coverThickness: opts.coverThickness ?? '',
      thickness: opts.thickness ?? (gRule?.thickness || '4mm'),
      highlights: Array.isArray(opts.highlights) ? deepClone(opts.highlights) : [],
      gender: opts.gender ?? (gRule?.gender || 'G'),
      size: opts.size ?? (gRule?.defaultSize || '4M'),
      sizeIsCustom: Boolean(opts.sizeIsCustom),
      qty: opts.qty ?? computeQtyForArt(rule, gRule, art),
      qtyIsCustom: Boolean(opts.qtyIsCustom),
      unit: opts.unit || 'PRS',
      coverSupplier: opts.coverSupplier ?? rule.coverSupplier,
      insertSupplier: opts.insertSupplier ?? rule.insertSupplier,
      coverComponent: 'SOCKLINER COVER',
      insertComponent: 'INSERT',
      stage,
      stageIsCustom: false,
      process,
      coverRemark,
      insertRemark: opts.insertRemark ?? (gRule?.insertRemarkTpl || 'WThickness EVA 4mm, W/ Hardness 35+/_3 W/ skived arch'),
      mergePicWithAbove: Boolean(opts.mergePicWithAbove),
      packId: opts.packId || null,
      logoColorInput: opts.logoColor || '',
      swatchMeta: opts.swatchMeta ? { ...opts.swatchMeta } : null,
      pictureColor: opts.pictureColor || null,
      picture: opts.picture || null
    };

    if (!item.mergePicWithAbove && opts.autoSketch) {
      item.picture = generateSocklinerSketchDataUrl({
        process: item.process,
        coverRemark: item.coverRemark,
        model: rule.name,
        gender: item.gender
      });
    }
    return item;
  }

  function buildAuthenticSampleSheets() {
    const savedRequester = safeGetRawStorage(STORAGE_KEYS.REQUESTER) || 'BRIAN TRI';
    const r574 = getRuleById('rule_kids_574');
    const r603 = getRuleById('rule_kids_603');

    // Sheet 1: KIDS 574 (First 6 items = 2 complete G/P/I packs on Page 1)
    const s574Items = [
      createItemFromRule(r574, {
        art: 'G5743UX',
        stage: 'GTM 2',
        packId: 'sample_574_pack1',
        coverRemark: 'W/ HEAT TRANSFER LOGO:  "NB"+"new balance" + "574": SIGNAL PINK/152-64-30, SPLASH: VIOLET CRUSH/134-52-27, SPLASH BORDER: BLACK/145-17-00 as design.\n15mm insert logo space from rear edge ',
        mergePicWithAbove: false,
        autoSketch: true
      }),
      createItemFromRule(r574, {
        art: 'P5743S9/711',
        stage: 'GTM 2',
        packId: 'sample_574_pack1',
        coverRemark: 'W/ HEAT TRANSFER LOGO:  "NB"+"new balance" + "574": SIGNAL PINK/152-64-30, SPLASH: VIOLET CRUSH/134-52-27, SPLASH BORDER: BLACK/145-17-00 as design.\n15mm insert logo space from rear edge ',
        mergePicWithAbove: true
      }),
      createItemFromRule(r574, {
        art: 'I5744A8',
        stage: 'GTM 2',
        packId: 'sample_574_pack1',
        coverRemark: 'W/ HEAT TRANSFER LOGO: "new-b" + "new balance": VIOLET CRUSH/134-52-27\n12mm insert logo space from rear edge',
        mergePicWithAbove: false,
        autoSketch: true
      }),
      createItemFromRule(r574, {
        art: 'G5741SX',
        stage: 'GTM 2',
        packId: 'sample_574_pack2',
        coverRemark: 'W/ HEAT TRANSFER LOGO:  "NB"+"new balance" + "574": BLACK/145-17-00, SPLASH: BRIGHTON GREY/000-73-00, SPLASH BORDER: BLACK/145-17-00 as design.\n15mm insert logo space from rear edge ',
        mergePicWithAbove: false,
        autoSketch: true
      }),
      createItemFromRule(r574, {
        art: 'P574300/3N7',
        stage: 'GTM 2',
        packId: 'sample_574_pack2',
        coverRemark: 'W/ HEAT TRANSFER LOGO:  "NB"+"new balance" + "574": BLACK/145-17-00, SPLASH: BRIGHTON GREY/000-73-00, SPLASH BORDER: BLACK/145-17-00 as design.\n15mm insert logo space from rear edge ',
        mergePicWithAbove: true
      }),
      createItemFromRule(r574, {
        art: 'I5745FH',
        stage: 'GTM 2',
        packId: 'sample_574_pack2',
        coverRemark: 'W/ HEAT TRANSFER LOGO: "new-b" + "new balance": BLACK/145-17-00\n12mm insert logo space from rear edge',
        mergePicWithAbove: false,
        autoSketch: true
      })
    ];

    // Sheet 2: KIDS 603 (First 6 items from user's KIDS 603 tab — showing Infant 5M & 3mm rules!)
    const s603Items = [
      createItemFromRule(r603, {
        art: 'G6034EQ',
        stage: 'GTM 2',
        packId: 'sample_603_pack1',
        logoColor: 'RAINSHADOW/127-48-17',
        mergePicWithAbove: false,
        autoSketch: true
      }),
      createItemFromRule(r603, {
        art: 'P6032S3',
        stage: 'GTM 2',
        packId: 'sample_603_pack1',
        logoColor: 'RAINSHADOW/127-48-17',
        mergePicWithAbove: true
      }),
      createItemFromRule(r603, {
        art: 'I60337I',
        stage: 'GTM 2',
        packId: 'sample_603_pack1',
        logoColor: 'RAINSHADOW/127-48-17',
        mergePicWithAbove: true
      }),
      createItemFromRule(r603, {
        art: 'G603857',
        stage: 'GTM 2',
        packId: 'sample_603_pack2',
        logoColor: 'MICRO GREEN/055-87-30',
        mergePicWithAbove: false,
        autoSketch: true
      }),
      createItemFromRule(r603, {
        art: 'P6035GE',
        stage: 'GTM 2',
        packId: 'sample_603_pack2',
        logoColor: 'MICRO GREEN/055-87-30',
        mergePicWithAbove: true
      }),
      createItemFromRule(r603, {
        art: 'I6038AB',
        stage: 'GTM 2',
        packId: 'sample_603_pack2',
        logoColor: 'MICRO GREEN/055-87-30',
        mergePicWithAbove: true
      })
    ];

    return [
      {
        id: 'sheet_574',
        name: 'KIDS 574',
        modelRuleId: r574.id,
        showProcessInMidRow: false,
        header: {
          companyName: 'PT  PARKLAND WORLD INDONESIA',
          companyAddr1: 'Jalan Lanud Gorda KM. 68 Desa Julang',
          companyAddr2: 'Kecamatan Cikande Kabupaten Serang',
          companyTel: 'Telp. (0254) 402-301~303, Fax (0254) 402 304',
          date: '2026-10-06',
          requestBy: savedRequester,
          model: 'KIDS 574',
          stage: 'GTM 2',
          season: 'S1-28',
          department: 'DEVELOPMENT - NEW BALANCE',
          xfd: '2026-10-22'
        },
        items: s574Items
      },
      {
        id: 'sheet_603',
        name: 'KIDS 603',
        modelRuleId: r603.id,
        showProcessInMidRow: false,
        header: {
          companyName: 'PT  PARKLAND WORLD INDONESIA',
          companyAddr1: 'Jalan Lanud Gorda KM. 68 Desa Julang',
          companyAddr2: 'Kecamatan Cikande Kabupaten Serang',
          companyTel: 'Telp. (0254) 402-301~303, Fax (0254) 402 304',
          date: '2026-10-06',
          requestBy: savedRequester,
          model: 'KIDS 603',
          stage: 'GTM 2',
          season: 'S1-28',
          department: 'DEVELOPMENT - NEW BALANCE',
          xfd: '2026-10-22'
        },
        items: s603Items
      }
    ];
  }

  function updateAutoExportFilename() {
    const inp = document.getElementById('exportFileNameInput');
    if (!inp || inp.dataset.userEdited === '1') return;
    const sh = getActiveSheet();
    const modelsPart = appState.sheets
      .map(s => (s.name || s.header?.model || '').trim())
      .filter(Boolean)
      .join('_')
      .replace(/\s+/g, '_');
    const stagePart = (sh?.header?.stage || 'GTM_2').trim().replace(/\s+/g, '_');
    const seasonPart = (sh?.header?.season || 'S1-28').trim().replace(/\s+/g, '_');
    inp.value = `SPP_SOCKLINER_${modelsPart || 'ORDER'}_${stagePart}_${seasonPart}.xlsx`;
  }

  // --------------------------------------------------------------------------
  // 4. RENDERING: TABS, HEADER CONTROLS & LIVE WYSIWYG EXCEL PAPER
  // --------------------------------------------------------------------------
  function processBadgeClass(proc) {
    const p = String(proc || '').toLowerCase();
    if (p.includes('sublimation')) return 'badge-process-sublimation';
    if (p.includes('digital')) return 'badge-process-digital';
    return 'badge-process-screen';
  }

  function renderWorkbookTabsAndControls() {
    const sh = getActiveSheet();
    if (!sh) return;
    const rule = getRuleById(sh.modelRuleId);

    // Top stats pill
    const totalItems = appState.sheets.reduce((acc, s) => acc + (s.items?.length || 0), 0);
    document.getElementById('workbookStatsPill').textContent =
      `${appState.sheets.length} Sheet${appState.sheets.length > 1 ? 's' : ''} · ${totalItems} Item${totalItems !== 1 ? 's' : ''}`;

    // Navbar Model Dropdown Menu
    const navModelSel = document.getElementById('navModelSelect');
    if (navModelSel) {
      navModelSel.innerHTML = appState.modelRules.map(r =>
        `<option value="${escHtml(r.id)}" ${r.id === sh.modelRuleId ? 'selected' : ''}>${escHtml(r.name)}</option>`
      ).join('') + `<option value="__MANAGE_MODELS__">+ Add / Edit Model Rules...</option>`;
    }

    // Sheet Tabs Strip
    const tabsWrap = document.getElementById('sheetTabsContainer');
    tabsWrap.innerHTML = appState.sheets.map((s, idx) => {
      const isAct = idx === appState.activeSheetIdx;
      const closeBtn = appState.sheets.length > 1
        ? `<span class="sheet-tab-close" data-close-tab="${idx}" title="Remove sheet tab">✕</span>`
        : '';
      return `
        <button type="button" class="sheet-tab-btn ${isAct ? 'active' : ''}" data-select-tab="${idx}">
          <span>${escHtml(s.name || `SHEET ${idx + 1}`)}</span>
          <span class="sheet-tab-count">${(s.items || []).length}</span>
          ${closeBtn}
        </button>
      `;
    }).join('');

    // Document Header Model Dropdown Menu
    const modelSel = document.getElementById('sheetModelProfileSelect');
    modelSel.innerHTML = appState.modelRules.map(r =>
      `<option value="${escHtml(r.id)}" ${r.id === sh.modelRuleId ? 'selected' : ''}>${escHtml(r.name)} (${escHtml(r.projectType)})</option>`
    ).join('') + `<option value="__MANAGE_MODELS__">+ Add / Edit Model Rules...</option>`;

    // Document Header Default Process Dropdown Menu
    const hdrProcSel = document.getElementById('headerProcessSelect');
    if (hdrProcSel) {
      const curProc = rule.defaultProcess || 'Screen Print';
      if (!Array.from(hdrProcSel.options).some(o => o.value === curProc)) {
        const opt = document.createElement('option');
        opt.value = curProc;
        opt.textContent = curProc;
        hdrProcSel.appendChild(opt);
      }
      hdrProcSel.value = curProc;
    }

    // Project Type & Default Process Badges
    document.getElementById('activeProjectTypeBadge').textContent = `PROJECT: ${rule.projectType || 'KIDS'}`;
    const procBadge = document.getElementById('activeProcessBadge');
    procBadge.textContent = (rule.defaultProcess || 'SCREEN PRINT').toUpperCase();
    procBadge.className = `badge-tag ${processBadgeClass(rule.defaultProcess)}`;

    // Stage Selector (ensure current sheet stage exists in options)
    if (sh.header.stage && !appState.stages.includes(sh.header.stage)) {
      appState.stages.push(sh.header.stage);
    }
    const stageSel = document.getElementById('headerStageSelect');
    stageSel.innerHTML = appState.stages.map(st =>
      `<option value="${escHtml(st)}" ${st === sh.header.stage ? 'selected' : ''}>${escHtml(st)}</option>`
    ).join('');

    // Header fields
    document.getElementById('headerSeasonInput').value = sh.header.season || '';
    document.getElementById('headerDateInput').value = sh.header.date || '';
    document.getElementById('headerXfdInput').value = sh.header.xfd || '';
    document.getElementById('headerRequestByInput').value = sh.header.requestBy || '';
    document.getElementById('headerTabNameInput').value = sh.name || '';
    document.getElementById('showProcessMidRowToggle').checked = Boolean(sh.showProcessInMidRow);

    // Sheet-level Sockliner Cover & Insert Material Dropdown Menus
    const itemsList = sh.items || [];
    const allSameCover = itemsList.length <= 1 || itemsList.every(it =>
      it.coverDesc.trim() === itemsList[0].coverDesc.trim() &&
      it.coverSupplier.trim() === itemsList[0].coverSupplier.trim()
    );
    const allSameInsert = itemsList.length <= 1 || itemsList.every(it =>
      it.insertDesc.trim() === itemsList[0].insertDesc.trim() &&
      it.insertSupplier.trim() === itemsList[0].insertSupplier.trim()
    );

    const leadItem = itemsList[0];
    const sheetCoverSel = document.getElementById('sheetCoverSelect');
    if (sheetCoverSel) {
      sheetCoverSel.innerHTML = allSameCover
        ? buildMaterialPresetOptionsHtml(
            appState.coverPresets,
            leadItem ? leadItem.coverDesc : rule.coverDesc,
            leadItem ? leadItem.coverSupplier : rule.coverSupplier,
            '+ Add New Sockliner Cover & Supplier...'
          )
        : `<option value="__MIXED__" selected>Mixed Covers Across Rows (Select to Apply to All)</option>` +
          buildMaterialPresetOptionsHtml(appState.coverPresets, '__NONE__', '', '+ Add New Sockliner Cover & Supplier...')
            .replace('<option value="__CURRENT__" selected>Custom: __NONE__</option>', '');
    }

    const sheetInsertSel = document.getElementById('sheetInsertSelect');
    if (sheetInsertSel) {
      sheetInsertSel.innerHTML = allSameInsert
        ? buildMaterialPresetOptionsHtml(
            appState.insertPresets,
            leadItem ? leadItem.insertDesc : rule.insertDesc,
            leadItem ? leadItem.insertSupplier : rule.insertSupplier,
            '+ Add New Insert & Supplier...'
          )
        : `<option value="__MIXED__" selected>Mixed Inserts Across Rows (Select to Apply to All)</option>` +
          buildMaterialPresetOptionsHtml(appState.insertPresets, '__NONE__', '', '+ Add New Insert & Supplier...')
            .replace('<option value="__CURRENT__" selected>Custom: __NONE__</option>', '');
    }

    // Gender Rule Summary Chips
    const chipsBox = document.getElementById('activeRuleChipsContainer');
    chipsBox.innerHTML = `<span style="font-weight:700;color:#475569;font-size:11px;">Gender &amp; Default Size Rules:</span>` +
      (rule.genderRules || []).map(gr => `
        <span class="gender-chip" title="Prefixes: ${(gr.prefixes || []).join(', ')}">
          <strong>${escHtml(gr.gender)}</strong>
          <span>[${escHtml((gr.prefixes || []).slice(0, 2).join(', '))}]</span>
          <span>→ Size <strong>${escHtml(gr.defaultSize)}</strong> · ${escHtml(gr.thickness)} · ${escHtml(gr.process)}</span>
        </span>
      `).join('');

    updateAutoExportFilename();
  }

  function getRuleDefaultSizeForGender(rule, genderCode) {
    const g = (rule?.genderRules || []).find(r => r.gender === String(genderCode || '').toUpperCase());
    return g?.defaultSize || '';
  }


  // --------------------------------------------------------------------------
  // 3B. CELL WORD / PHRASE HIGHLIGHTING ENGINE
  // --------------------------------------------------------------------------
  const HL_COLOR_CLASSES = {
    yellow: 'hl-mark-yellow',
    cyan: 'hl-mark-cyan',
    lime: 'hl-mark-lime',
    pink: 'hl-mark-pink',
    amber: 'hl-mark-amber'
  };

  function getItemHighlights(item, fieldName) {
    const list = Array.isArray(item?.highlights) ? item.highlights : [];
    return list.filter(h => h && h.field === fieldName && String(h.phrase || '').trim());
  }

  function renderHighlightedTextHtml(text, fieldHighlights) {
    const raw = String(text ?? '');
    if (!raw || !Array.isArray(fieldHighlights) || !fieldHighlights.length) {
      return escHtml(raw);
    }
    const matches = [];
    const lowerRaw = raw.toLowerCase();
    for (const h of fieldHighlights) {
      const needle = String(h.phrase || '').trim().toLowerCase();
      if (!needle) continue;
      let pos = 0;
      while (pos < lowerRaw.length) {
        const found = lowerRaw.indexOf(needle, pos);
        if (found === -1) break;
        matches.push({
          start: found,
          end: found + needle.length,
          color: h.color || 'yellow'
        });
        pos = found + needle.length;
      }
    }
    if (!matches.length) return escHtml(raw);

    matches.sort((a, b) => (a.start - b.start) || (b.end - a.end));
    const nonOverlapping = [];
    let cursor = 0;
    for (const m of matches) {
      if (m.start >= cursor) {
        nonOverlapping.push(m);
        cursor = m.end;
      }
    }

    let out = '';
    let idx = 0;
    for (const m of nonOverlapping) {
      if (m.start > idx) {
        out += escHtml(raw.slice(idx, m.start));
      }
      const cls = HL_COLOR_CLASSES[m.color] || 'hl-mark-yellow';
      out += `<mark class="hl-mark ${cls}">${escHtml(raw.slice(m.start, m.end))}</mark>`;
      idx = m.end;
    }
    if (idx < raw.length) {
      out += escHtml(raw.slice(idx));
    }
    return out;
  }

  function buildCellHighlightBarHtml(item, idx, fieldName) {
    const hList = getItemHighlights(item, fieldName);
    const chips = hList.map(h => {
      const cls = HL_COLOR_CLASSES[h.color] || 'hl-mark-yellow';
      return `<span class="hl-chip-badge ${cls}" title="Highlighted: ${escHtml(h.phrase)}">${escHtml(h.phrase)}</span>`;
    }).join('');
    const activeClass = hList.length ? 'btn-subtle' : 'btn-light';
    return `
      <div class="hl-cell-bar${hList.length ? '' : ' is-empty'}">
        ${chips}
        <button type="button" class="btn ${activeClass} btn-xs" data-hl-open="${idx}" data-hl-field="${escHtml(fieldName)}" title="Highlight a specific word or phrase in this cell">✦ Highlight</button>
      </div>
    `;
  }

  function renderLiveExcelPaper() {
    const paper = document.getElementById('liveExcelPaper');
    const sh = getActiveSheet();
    if (!paper || !sh) return;
    const rule = getRuleById(sh.modelRuleId);
    const h = sh.header;
    const items = sh.items || [];

    // Compute Picture spans across items so rowspan matches Excel Column R merges!
    const spans = window.computePictureSpans(items);
    const spanByStartIdx = new Map();
    const coveredByAbove = new Set();
    spans.forEach(sp => {
      spanByStartIdx.set(sp.startIdx, sp);
      for (let k = sp.startIdx + 1; k <= sp.endIdx; k++) {
        coveredByAbove.add(k);
      }
    });

    // Colgroup matching exact proportions of A..R (as % of the 1400px template, so the sheet scales to fit)
    const colgroupHtml = `
      <colgroup>
        <col style="width:2.571%;" />  <!-- A: NO -->
        <col style="width:3.429%;" />  <!-- B: DESC 1 -->
        <col style="width:1.000%;" />  <!-- C: DESC 2 -->
        <col style="width:9.429%;" /> <!-- D: DESC 3 -->
        <col style="width:7.000%;" />  <!-- E: ART# -->
        <col style="width:8.857%;" /> <!-- F: COLOR -->
        <col style="width:4.571%;" />  <!-- G: THICKNESS -->
        <col style="width:3.429%;" />  <!-- H: GENDER -->
        <col style="width:1.000%;" />  <!-- I: SIZE 1 -->
        <col style="width:4.143%;" />  <!-- J: SIZE 2 -->
        <col style="width:3.429%;" />  <!-- K: QTY -->
        <col style="width:3.143%;" />  <!-- L: UNIT -->
        <col style="width:6.857%;" />  <!-- M: SUPPLIER -->
        <col style="width:5.857%;" />  <!-- N: Component -->
        <col style="width:4.714%;" />  <!-- O: STAGE -->
        <col style="width:5.571%;" />  <!-- P: Remark 1 -->
        <col style="width:10.286%;" /> <!-- Q: Remark 2 -->
        <col style="width:15.000%;" /> <!-- R: Picture -->
      </colgroup>
    `;

    const letters = ['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R'];
    const lettersRowHtml = `<tr class="excel-col-letters">${letters.map(l => `<th>${l}</th>`).join('')}</tr>`;

    let tbodiesHtml = '';

    if (!items.length) {
      tbodiesHtml = `
        <tbody>
          <tr>
            <td colspan="18" style="padding:36px 20px;text-align:center;font-family:var(--font-sans);color:#475569;background:#f8fafc;">
              <div style="font-size:14px;font-weight:700;color:#0f172a;margin-bottom:4px;">No Sockliner Rows on This Sheet Yet</div>
              <div style="font-size:12px;margin-bottom:12px;">Enter ART# codes in <strong>Quick Add Articles</strong> above, or click below to insert pre-formatted rows using your <strong>${escHtml(rule.name)}</strong> rules.</div>
              <button type="button" class="btn btn-export-excel btn-sm" data-action="empty-add-pack">+ Add Full ${escHtml(rule.name)} Gender Pack</button>
            </td>
          </tr>
        </tbody>
      `;
    } else {
      const pageStartNo = new Map(computePageRanges(items).map((r, i) => [r[0], i + 1]));
      items.forEach((item, idx) => {
        // Insert A4 Landscape Page Break + Repeating PWI Header every 6 items (matching Excel Print_Titles $2:$11)
        if (idx > 0 && pageStartNo.has(idx)) {
          const pageNo = pageStartNo.get(idx);
          tbodiesHtml += `
            <tbody>
              <tr class="page-break-row">
                <td colspan="18">Page ${pageNo} — Repeating Header</td>
              </tr>
              <tr>
                <td colspan="18" style="padding:10px 12px;background:#ffffff;">
                  <div class="spp-doc-header">
                    <img src="${window.PWI_LOGO_DATA_URL}" alt="Logo PWI" class="spp-pwi-logo" />
                    <div class="spp-company-lines">
                      <div class="spp-company-name">${escHtml(h.companyName)}</div>
                      <div class="spp-company-addr">${escHtml(h.companyAddr1)}</div>
                      <div class="spp-company-addr">${escHtml(h.companyAddr2)}</div>
                      <div class="spp-company-addr">${escHtml(h.companyTel)}</div>
                    </div>
                  </div>
                  <div class="spp-meta-grid" style="margin-bottom:0;">
                    <table class="spp-meta-table">
                      <tr><td class="spp-meta-lbl">DATE</td><td class="spp-meta-colon">:</td><td>${escHtml(formatDisplayDate(h.date))}</td></tr>
                      <tr><td class="spp-meta-lbl">Request By</td><td class="spp-meta-colon">:</td><td>${escHtml(h.requestBy || '—')}</td></tr>
                      <tr><td class="spp-meta-lbl">MODEL</td><td class="spp-meta-colon">:</td><td>${escHtml(h.model || sh.name)}</td></tr>
                    </table>
                    <table class="spp-meta-table">
                      <tr><td class="spp-meta-lbl" style="width:70px;">STAGE</td><td class="spp-meta-colon">:</td><td>${escHtml(h.stage)}</td></tr>
                      <tr><td class="spp-meta-lbl" style="width:70px;">SEASON</td><td class="spp-meta-colon">:</td><td>${escHtml(h.season)}</td></tr>
                      <tr><td colspan="3">&nbsp;</td></tr>
                    </table>
                    <div class="spp-dept-box">
                      <div class="spp-dept-title">${escHtml(h.department || 'DEVELOPMENT - NEW BALANCE')}</div>
                      <div class="spp-xfd-line"><span>XFD :</span><span>${escHtml(formatDisplayDate(h.xfd))}</span></div>
                    </div>
                  </div>
                </td>
              </tr>
              <tr class="spp-th-row">
                <th>NO</th><th colspan="3">DESCRIPTION</th><th>ART#</th><th>COLOR</th>
                <th class="th-compact">THICKNESS</th><th class="th-compact">GENDER</th><th colspan="2">SIZE</th>
                <th>QTY</th><th>UNIT</th><th>SUPPLIER</th><th>Component</th><th>STAGE</th><th colspan="2">Remark</th><th>Picture</th>
              </tr>
            </tbody>
          `;
        }

        const defaultRuleSize = getRuleDefaultSizeForGender(rule, item.gender);
        const isSizeCustom = Boolean(item.sizeIsCustom) && defaultRuleSize && item.size !== defaultRuleSize;
        const sizeBadgeHtml = isSizeCustom
          ? `<span class="size-rule-tag size-rule-custom" data-reset-size="${idx}" title="Custom size override. Click to reset to ${escHtml(defaultRuleSize)} (Model Rule)">Custom ↺ (${escHtml(defaultRuleSize)})</span>`
          : `<span class="size-rule-tag size-rule-default" title="Matches Model Rule default size for Gender ${escHtml(item.gender)}">Rule Default</span>`;

        // Column R Picture cell (either lead cell with rowspan = spanItems * 3, or omitted if merged with above!)
        let picCellHtml = '';
        if (!coveredByAbove.has(idx)) {
          const sp = spanByStartIdx.get(idx) || { startIdx: idx, endIdx: idx };
          const spanCount = sp.endIdx - sp.startIdx + 1;
          const rowSpan = spanCount * 3;
          const hasColorImg = Boolean(item.pictureColor);
          const hasLogoImg = Boolean(item.picture);
          const mergeAboveBtn = idx > 0
            ? `<button type="button" class="btn btn-subtle btn-xs" data-toggle-merge-pic="${idx}" title="Merge this Picture cell with the item above">Merge ↑</button>`
            : '';
          const unmergeBelowBtn = spanCount > 1
            ? `<button type="button" class="btn btn-danger-soft btn-xs" data-unmerge-group="${idx}" title="Split merged picture group (${spanCount} items)">Split (${spanCount})</button>`
            : '';

          picCellHtml = `
            <td rowspan="${rowSpan}" class="${spanCount > 1 ? 'picture-Merged-tall' : ''}">
              <div class="picture-box">
                <!-- 1st Picture: Color Swatch (Auto-generated or pasted, click Edit to customize Name / Coloro / Hex) -->
                <div class="pic-slot-zone pic-slot-color" tabindex="0" data-pic-idx="${idx}" data-pic-slot="pictureColor" title="1st: Color Swatch — Click 'Edit' to customize Name/Coloro/Hex, or Ctrl+V / Drop image">
                  ${hasColorImg ? `
                    <img src="${escHtml(item.pictureColor)}" alt="Color Swatch ${idx + 1}"${swatchColorCount(item.swatchMeta) > 1 ? ' class="is-multi"' : ''} />
                    <button type="button" class="pic-slot-edit" data-edit-swatch="${idx}" title="Edit Color Name, Coloro Code &amp; Hex">Edit</button>
                    <button type="button" class="pic-slot-clear" data-clear-pic="${idx}" data-pic-slot="pictureColor" title="Remove Color Swatch">✕</button>
                  ` : `
                    <div class="pic-slot-label" data-edit-swatch="${idx}">1. Color Swatch (Click to Edit / Ctrl+V)</div>
                  `}
                </div>

                <!-- 2nd Picture: Logo / Sockliner Artwork -->
                <div class="pic-slot-zone pic-slot-logo" tabindex="0" data-pic-idx="${idx}" data-pic-slot="picture" title="2nd: Click &amp; Ctrl+V to paste Logo / Sockliner (auto-colors 1st Swatch!), or drop image">
                  ${hasLogoImg ? `
                    <img src="${escHtml(item.picture)}" alt="Sockliner Artwork ${idx + 1}" class="picture-preview-img" />
                    <button type="button" class="pic-slot-clear" data-clear-pic="${idx}" data-pic-slot="picture" title="Remove Logo Artwork">✕</button>
                  ` : `
                    <div class="pic-slot-label">2. Logo / Sockliner (Ctrl+V / Drop)</div>
                  `}
                </div>

                <div class="picture-overlay-tools" style="font-family:var(--font-sans);">
                  <button type="button" class="btn btn-light btn-xs" data-edit-swatch="${idx}" title="Edit or generate 1st Color Swatch (Name, Coloro &amp; Hex)">Color Swatch</button>
                  <button type="button" class="btn btn-light btn-xs" data-upload-pic="${idx}" data-pic-slot="picture">+ Logo</button>
                  <button type="button" class="btn btn-light btn-xs" data-sketch-pic="${idx}" title="Generate schematic from Remark colors">Auto Sketch</button>
                  ${mergeAboveBtn}
                  ${unmergeBelowBtn}
                </div>
              </div>
            </td>
          `;
        }

        const unmergeThisRowToggle = coveredByAbove.has(idx)
          ? `<button type="button" class="btn btn-subtle btn-xs" data-toggle-merge-pic="${idx}" title="Unmerge Picture from row above">Unmerge Pic</button>`
          : '';

        const rowCoverOptionsHtml = buildMaterialPresetOptionsHtml(
          appState.coverPresets,
          item.coverDesc,
          item.coverSupplier,
          '+ Add New Cover & Supplier...'
        );
        const rowInsertOptionsHtml = buildMaterialPresetOptionsHtml(
          appState.insertPresets,
          item.insertDesc,
          item.insertSupplier,
          '+ Add New Insert & Supplier...'
        );

        tbodiesHtml += `
          <tbody class="spp-item-tbody" data-item-idx="${idx}">
            <!-- ROW 1 OF ITEM: SOCKLINER COVER (60pt) -->
            <tr>
              <td rowspan="3">
                <div class="no-cell-wrap">
                  <span class="no-num">${idx + 1}</span>
                  <div class="row-mini-actions" style="font-family:var(--font-sans);">
                    <button type="button" class="mini-icon-btn" data-move-up="${idx}" ${idx === 0 ? 'disabled' : ''} title="Move Up">↑</button>
                    <button type="button" class="mini-icon-btn" data-move-down="${idx}" ${idx === items.length - 1 ? 'disabled' : ''} title="Move Down">↓</button>
                    <button type="button" class="mini-icon-btn" data-dup-row="${idx}" title="Duplicate Item">+</button>
                    <button type="button" class="mini-icon-btn danger" data-del-row="${idx}" title="Delete Item">✕</button>
                  </div>
                </div>
              </td>
              <td colspan="3">
                <div class="desc-cell-stack">
                  <div class="desc-preset-bar">
                    <select class="cell-preset-select" data-row-cover-preset="${idx}" aria-label="Select Sockliner Cover for Row ${idx + 1}">
                      ${rowCoverOptionsHtml}
                    </select>
                  </div>
                  <textarea class="cell-textarea cell-cover-desc" rows="2" data-field="coverDesc" data-idx="${idx}">${escHtml(item.coverDesc)}</textarea>
                  ${buildCellHighlightBarHtml(item, idx, 'coverDesc')}
                </div>
              </td>
              <td rowspan="3">
                <input type="text" class="cell-edit cell-art" value="${escHtml(item.art)}" data-field="art" data-idx="${idx}" title="ART# — Prefix automatically sets Gender & Default Size" />
              </td>
              <td>
                <div style="display:flex;flex-direction:column;height:100%;">
                  <input type="text" class="cell-edit cell-center" style="font-size:12.5px;" value="${escHtml(item.coverColor)}" data-field="coverColor" data-idx="${idx}" />
                  ${buildCellHighlightBarHtml(item, idx, 'coverColor')}
                </div>
              </td>
              <td>
                <input type="text" class="cell-edit cell-thick" value="${escHtml(item.coverThickness || '')}" data-field="coverThickness" data-idx="${idx}" placeholder="—" title="Optional Cover Thickness (rarely used, editable)" />
              </td>
              <td rowspan="3">
                <input type="text" class="cell-edit cell-lg" value="${escHtml(item.gender)}" data-field="gender" data-idx="${idx}" title="Gender Code (e.g. G, P, I, M, W, U)" />
              </td>
              <td colspan="2" rowspan="3">
                <div class="size-cell-wrap">
                  <input type="text" list="footwearSizePresets" class="cell-edit cell-lg" style="padding:2px 4px;" value="${escHtml(item.size)}" data-field="size" data-idx="${idx}" title="Sample Size (defaults per Model Rule; editable anytime)" />
                  ${sizeBadgeHtml}
                </div>
              </td>
              <td rowspan="3">
                <input type="text" class="cell-edit cell-qty" value="${escHtml(item.qty)}" data-field="qty" data-idx="${idx}" />
              </td>
              <td rowspan="3">
                <input type="text" class="cell-edit cell-center" style="font-size:12.5px;font-weight:700;" value="${escHtml(item.unit)}" data-field="unit" data-idx="${idx}" />
              </td>
              <td>
                <div class="sup-cell-wrap">
                  <textarea id="covSup_${idx}" class="cell-edit cell-center cell-sup" rows="2" data-field="coverSupplier" data-idx="${idx}" aria-label="Cover Supplier, row ${idx + 1}">${escHtml(item.coverSupplier)}</textarea>
                  <button type="button" class="sup-pick-btn" data-pick-sup="coverSupplier" data-idx="${idx}" title="Select Cover Supplier">▾</button>
                </div>
              </td>
              <td style="text-align:center;font-size:11px;padding:4px;">SOCKLINER COVER</td>
              <td rowspan="3">
                <input type="text" class="cell-edit cell-center" style="font-size:13px;" value="${escHtml(item.stage)}" data-field="stage" data-idx="${idx}" />
              </td>
              <td colspan="2">
                <div style="display:flex;flex-direction:column;height:100%;">
                  <textarea class="cell-textarea cell-remark" rows="3" data-field="coverRemark" data-idx="${idx}">${escHtml(item.coverRemark)}</textarea>
                  ${buildCellHighlightBarHtml(item, idx, 'coverRemark')}
                </div>
              </td>
              ${picCellHtml}
            </tr>

            <!-- ROW 2 OF ITEM: MIDDLE DIVIDER & PROCESS SELECTOR + INSERT COMPONENT MERGE START (24.75pt) -->
            <tr class="spp-mid-row">
              <td colspan="3"></td>
              <td></td>
              <td></td>
              <td></td>
              <td rowspan="2" style="text-align:center;font-size:11px;padding:4px;">INSERT</td>
              <td colspan="2">
                <div class="spp-mid-strip" style="font-family:var(--font-sans);">
                  <div style="display:inline-flex;align-items:center;gap:5px;">
                    <span style="font-size:10px;font-weight:700;color:#64748b;text-transform:uppercase;">Process:</span>
                    <select class="field-select" style="width:auto;padding:1px 6px;font-size:10.5px;height:21px;" data-field="process" data-idx="${idx}">
                      <option value="Screen Print" ${item.process === 'Screen Print' ? 'selected' : ''}>Screen Print</option>
                      <option value="Sublimation" ${item.process === 'Sublimation' ? 'selected' : ''}>Sublimation</option>
                      <option value="Digital Print" ${item.process === 'Digital Print' ? 'selected' : ''}>Digital Print</option>
                      <option value="Heat Transfer" ${item.process === 'Heat Transfer' ? 'selected' : ''}>Heat Transfer</option>
                    </select>
                  </div>
                  ${unmergeThisRowToggle}
                </div>
              </td>
            </tr>

            <!-- ROW 3 OF ITEM: EVA INSERT ROW (60pt) -->
            <tr>
              <td colspan="3">
                <div class="desc-cell-stack">
                  <div class="desc-preset-bar">
                    <select class="cell-preset-select" data-row-insert-preset="${idx}" aria-label="Select Insert Material for Row ${idx + 1}">
                      ${rowInsertOptionsHtml}
                    </select>
                  </div>
                  <textarea class="cell-textarea cell-insert-desc" rows="2" data-field="insertDesc" data-idx="${idx}">${escHtml(item.insertDesc)}</textarea>
                  ${buildCellHighlightBarHtml(item, idx, 'insertDesc')}
                </div>
              </td>
              <td>
                <div style="display:flex;flex-direction:column;height:100%;">
                  <textarea class="cell-textarea cell-remark" rows="2" style="min-height:48px;" data-field="insertColor" data-idx="${idx}">${escHtml(item.insertColor)}</textarea>
                  ${buildCellHighlightBarHtml(item, idx, 'insertColor')}
                </div>
              </td>
              <td>
                <input type="text" class="cell-edit cell-thick" value="${escHtml(item.thickness)}" data-field="thickness" data-idx="${idx}" />
              </td>
              <td>
                <div class="sup-cell-wrap">
                  <textarea id="insSup_${idx}" class="cell-edit cell-center cell-sup" rows="2" data-field="insertSupplier" data-idx="${idx}" aria-label="Insert Supplier, row ${idx + 1}">${escHtml(item.insertSupplier)}</textarea>
                  <button type="button" class="sup-pick-btn" data-pick-sup="insertSupplier" data-idx="${idx}" title="Select Insert Supplier">▾</button>
                </div>
              </td>
              <td colspan="2">
                <div style="display:flex;flex-direction:column;height:100%;">
                  <textarea class="cell-textarea cell-remark" rows="2" style="min-height:48px;" data-field="insertRemark" data-idx="${idx}">${escHtml(item.insertRemark)}</textarea>
                  ${buildCellHighlightBarHtml(item, idx, 'insertRemark')}
                </div>
              </td>
            </tr>
          </tbody>
        `;
      });
    }

    paper.innerHTML = `
      <!-- Authentic PWI Header (Rows 2-8) -->
      <div class="spp-doc-header">
        <img src="${window.PWI_LOGO_DATA_URL}" alt="Logo PWI" class="spp-pwi-logo" />
        <div class="spp-company-lines">
          <div class="spp-company-name">${escHtml(h.companyName)}</div>
          <div class="spp-company-addr">${escHtml(h.companyAddr1)}</div>
          <div class="spp-company-addr">${escHtml(h.companyAddr2)}</div>
          <div class="spp-company-addr">${escHtml(h.companyTel)}</div>
        </div>
      </div>

      <div class="spp-meta-grid">
        <table class="spp-meta-table">
          <tr>
            <td class="spp-meta-lbl">DATE</td>
            <td class="spp-meta-colon">:</td>
            <td>${escHtml(formatDisplayDate(h.date))}</td>
          </tr>
          <tr>
            <td class="spp-meta-lbl">Request By</td>
            <td class="spp-meta-colon">:</td>
            <td>${escHtml(h.requestBy || '—')}</td>
          </tr>
          <tr>
            <td class="spp-meta-lbl">MODEL</td>
            <td class="spp-meta-colon">:</td>
            <td>
              <select class="paper-inline-select" data-paper-header="model" aria-label="Select Model">
                ${appState.modelRules.map(r => `<option value="${escHtml(r.id)}" ${r.id === sh.modelRuleId ? 'selected' : ''}>${escHtml(r.name)}</option>`).join('')}
                <option value="__MANAGE_MODELS__">+ Add / Edit Model Rules...</option>
              </select>
            </td>
          </tr>
        </table>

        <table class="spp-meta-table">
          <tr>
            <td class="spp-meta-lbl" style="width:70px;">STAGE</td>
            <td class="spp-meta-colon">:</td>
            <td>
              <select class="paper-inline-select" data-paper-header="stage" aria-label="Select Stage">
                ${appState.stages.map(st => `<option value="${escHtml(st)}" ${st === h.stage ? 'selected' : ''}>${escHtml(st)}</option>`).join('')}
              </select>
            </td>
          </tr>
          <tr>
            <td class="spp-meta-lbl" style="width:70px;">SEASON</td>
            <td class="spp-meta-colon">:</td>
            <td>${escHtml(h.season)}</td>
          </tr>
          <tr><td colspan="3">&nbsp;</td></tr>
        </table>

        <div class="spp-dept-box">
          <div class="spp-dept-title">${escHtml(h.department || 'DEVELOPMENT - NEW BALANCE')}</div>
          <div class="spp-xfd-line">
            <span>XFD :</span>
            <span>${escHtml(formatDisplayDate(h.xfd))}</span>
          </div>
        </div>
      </div>

      <!-- Main SPP Table (Columns A..R) -->
      <table class="spp-excel-table">
        ${colgroupHtml}
        <thead>
          ${lettersRowHtml}
          <tr class="spp-th-row">
            <th>NO</th>
            <th colspan="3">DESCRIPTION</th>
            <th>ART#</th>
            <th>COLOR</th>
            <th class="th-compact">THICKNESS</th>
            <th class="th-compact">GENDER</th>
            <th colspan="2">SIZE</th>
            <th>QTY</th>
            <th>UNIT</th>
            <th>SUPPLIER</th>
            <th>Component</th>
            <th>STAGE</th>
            <th colspan="2">Remark</th>
            <th>Picture</th>
          </tr>
        </thead>
        ${tbodiesHtml}
      </table>
    `;
    refreshIssueMarkers();
    autoGrowAllCellTextareas(paper);
    scheduleAutosave();
  }

  // Grow remark / description text boxes to fit their text so the last line is never hidden
  function autoGrowTextarea(el) {
    if (!el || el.offsetParent === null) return;
    el.style.height = 'auto';
    const h = el.scrollHeight;
    if (h > 0) el.style.height = (h + 2) + 'px';
  }
  function autoGrowAllCellTextareas(root) {
    // Measure all boxes in one pass: resizing them one at a time re-lays out the whole sheet for each
    const list = Array.from((root || document).querySelectorAll('textarea.cell-textarea, textarea.auto-grow'))
      .filter(el => el.offsetParent !== null);
    list.forEach(el => { el.style.height = 'auto'; });
    const heights = list.map(el => el.scrollHeight);
    list.forEach((el, i) => { if (heights[i] > 0) el.style.height = (heights[i] + 2) + 'px'; });
  }
  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t && t.tagName === 'TEXTAREA' && (t.classList.contains('cell-textarea') || t.classList.contains('auto-grow'))) {
      autoGrowTextarea(t);
    }
  });
  // Supplier cells wrap visually but stay single-line values (Enter moves on instead of adding a line break)
  document.getElementById('liveExcelPaper').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('cell-sup')) {
      e.preventDefault();
      e.target.blur();
    }
  });
  window.addEventListener('resize', () => {
    clearTimeout(window.__pwiGrowT);
    window.__pwiGrowT = setTimeout(() => autoGrowAllCellTextareas(document.getElementById('liveExcelPaper')), 150);
  });

  function renderAll() {
    renderWorkbookTabsAndControls();
    if (typeof renderBatchArtChips === 'function') renderBatchArtChips(); // gender/size follow the active Model Rule
    renderLiveExcelPaper();
    markUnsavedIfHasItems();
    scheduleAutosave();
  }

  // --------------------------------------------------------------------------
  // 4B. LOCAL AUTO-SAVE (IndexedDB — stays in this browser on this computer only)
  // --------------------------------------------------------------------------
  const DRAFT_DB_NAME = 'pwi_spp_sockliner_draft_db';
  const DRAFT_STORE = 'drafts';
  const DRAFT_KEY = 'current';
  let draftDbPromise = null;
  let autosaveReady = false;      // false until the saved draft (if any) has been restored
  let autosaveTimer = null;
  let autosaveDirty = false;      // a change is waiting to be written
  let autosaveFailed = false;     // storage is blocked / full -> warn before leaving
  let autosaveErrorToastShown = false;
  let lastAutosaveAt = null;

  function openDraftDb() {
    if (draftDbPromise) return draftDbPromise;
    draftDbPromise = new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error('This browser has no IndexedDB storage'));
        return;
      }
      const req = window.indexedDB.open(DRAFT_DB_NAME, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(DRAFT_STORE);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('Could not open browser storage'));
      req.onblocked = () => reject(new Error('Browser storage is blocked by another tab'));
    });
    draftDbPromise.catch(() => { draftDbPromise = null; });
    return draftDbPromise;
  }

  function draftStoreOp(mode, fn) {
    return openDraftDb().then(db => new Promise((resolve, reject) => {
      const tx = db.transaction(DRAFT_STORE, mode);
      const req = fn(tx.objectStore(DRAFT_STORE));
      tx.oncomplete = () => resolve(req ? req.result : undefined);
      tx.onerror = () => reject(tx.error || new Error('Browser storage error'));
      tx.onabort = () => reject(tx.error || new Error('Browser storage write was aborted'));
    }));
  }

  function formatClockTime(ts) {
    const d = new Date(ts);
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }

  function setAutosaveStatus(state, detail) {
    const pill = document.getElementById('autosaveStatusPill');
    if (!pill) return;
    const base = 'Auto-saved in this browser on this computer only (not uploaded anywhere). ' +
      'Clearing browser data deletes it — export .xlsx to keep or send your SPP.';
    pill.classList.remove('is-saving', 'is-error');
    if (state === 'saving') {
      pill.textContent = 'Saving…';
      pill.classList.add('is-saving');
      pill.title = base;
    } else if (state === 'saved') {
      pill.textContent = `Saved locally · ${formatClockTime(lastAutosaveAt || Date.now())}`;
      pill.title = base;
    } else if (state === 'error') {
      pill.textContent = 'Not saved — export to keep';
      pill.classList.add('is-error');
      pill.title = `Auto-save failed: ${detail || 'browser storage unavailable'}. Your work stays on screen, but will be lost on reload unless you export .xlsx.`;
    } else {
      pill.textContent = 'Auto-save on';
      pill.title = base;
    }
  }

  function buildDraftRecord() {
    const fnInp = document.getElementById('exportFileNameInput');
    return {
      v: 1,
      savedAt: Date.now(),
      activeSheetIdx: appState.activeSheetIdx,
      sheets: appState.sheets,
      exportFileName: fnInp ? fnInp.value : '',
      exportFileNameUserEdited: fnInp ? fnInp.dataset.userEdited === '1' : false
    };
  }

  function scheduleAutosave() {
    if (!autosaveReady) return;
    autosaveDirty = true;
    clearTimeout(autosaveTimer);
    autosaveTimer = setTimeout(saveDraftNow, 600);
  }

  async function saveDraftNow() {
    clearTimeout(autosaveTimer);
    if (!autosaveReady || !autosaveDirty) return;
    autosaveDirty = false;
    setAutosaveStatus('saving');
    try {
      await draftStoreOp('readwrite', st => st.put(buildDraftRecord(), DRAFT_KEY));
      lastAutosaveAt = Date.now();
      autosaveFailed = false;
      autosaveErrorToastShown = false;
      setAutosaveStatus(autosaveDirty ? 'saving' : 'saved');
    } catch (err) {
      autosaveFailed = true;
      autosaveDirty = true;
      setAutosaveStatus('error', err && err.message);
      if (!autosaveErrorToastShown) {
        autosaveErrorToastShown = true;
        showToast('Auto-save failed (browser storage blocked or full). Export .xlsx to keep your work.', 'error');
      }
    }
  }

  function isValidDraftRecord(rec) {
    return rec && Array.isArray(rec.sheets) && rec.sheets.length > 0 &&
      rec.sheets.every(s => s && typeof s === 'object' && Array.isArray(s.items) && s.header && typeof s.header === 'object');
  }

  async function restoreDraftOnBoot() {
    let restoredItems = 0;
    let restoredAt = null;
    try {
      const rec = await draftStoreOp('readonly', st => st.get(DRAFT_KEY));
      if (isValidDraftRecord(rec)) {
        appState.sheets = rec.sheets;
        appState.activeSheetIdx = Math.min(Math.max(0, Number(rec.activeSheetIdx) || 0), rec.sheets.length - 1);
        const fnInp = document.getElementById('exportFileNameInput');
        if (fnInp && rec.exportFileNameUserEdited && rec.exportFileName) {
          fnInp.value = rec.exportFileName;
          fnInp.dataset.userEdited = '1';
        }
        restoredItems = rec.sheets.reduce((s, sh) => s + sh.items.length, 0);
        restoredAt = rec.savedAt;
        lastAutosaveAt = rec.savedAt || null;
        renderAll();
      }
      autosaveReady = true;
      setAutosaveStatus(lastAutosaveAt ? 'saved' : 'idle');
    } catch (err) {
      // Storage unavailable (private mode, file:// restrictions, blocked by policy) — keep working, warn on leave
      autosaveReady = false;
      autosaveFailed = true;
      setAutosaveStatus('error', err && err.message);
      return;
    }
    if (restoredItems > 0) {
      const when = restoredAt ? new Date(restoredAt).toLocaleString() : 'last session';
      showToast(`Restored your auto-saved draft (${restoredItems} item${restoredItems !== 1 ? 's' : ''}, saved ${when}).`, 'info', {
        actionLabel: 'Start New',
        onAction: () => startNewWorkbook(true)
      });
    }
  }

  // Any typing / select change in the editor schedules a save (debounced)
  ['input', 'change'].forEach(evt => {
    document.addEventListener(evt, (e) => {
      if (e.target && e.target.closest && e.target.closest('.workspace-main')) {
        scheduleAutosave();
        scheduleIssueRefresh();
      }
    });
  });
  // Flush pending changes when the tab is hidden or closed
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && autosaveDirty) saveDraftNow();
  });
  window.addEventListener('pagehide', () => { if (autosaveDirty) saveDraftNow(); });

  // ---- Leave-page warning: only when the latest changes are NOT safely auto-saved ----
  let hasUnexportedWork = false;
  function markUnsavedIfHasItems() {
    const totalItems = appState.sheets.reduce((s, sh) => s + (sh.items?.length || 0), 0);
    hasUnexportedWork = totalItems > 0;
  }
  window.addEventListener('beforeunload', (e) => {
    if (!hasUnexportedWork) return;
    if (autosaveDirty) saveDraftNow();
    if (!autosaveFailed && !autosaveDirty) return;
    e.preventDefault();
    e.returnValue = '';
    return '';
  });

  // ---- Undo for destructive actions (clear, delete, replace workbook) ----
  function snapshotWorkbook() {
    const fnInp = document.getElementById('exportFileNameInput');
    return {
      sheets: deepClone(appState.sheets),
      activeSheetIdx: appState.activeSheetIdx,
      exportFileName: fnInp ? fnInp.value : '',
      exportFileNameUserEdited: fnInp ? fnInp.dataset.userEdited || '' : ''
    };
  }

  function restoreWorkbookSnapshot(snap) {
    appState.sheets = snap.sheets;
    appState.activeSheetIdx = Math.min(snap.activeSheetIdx, snap.sheets.length - 1);
    const fnInp = document.getElementById('exportFileNameInput');
    if (fnInp) {
      fnInp.value = snap.exportFileName;
      fnInp.dataset.userEdited = snap.exportFileNameUserEdited;
    }
    renderAll();
  }

  function offerUndo(msg, snap, tone = 'info') {
    showToast(msg, tone, {
      actionLabel: 'Undo',
      onAction: () => {
        restoreWorkbookSnapshot(snap);
        showToast('Undone — previous rows restored.', 'success');
      }
    });
  }

  function countAllItems() {
    return appState.sheets.reduce((s, sh) => s + (sh.items?.length || 0), 0);
  }

  // --------------------------------------------------------------------------
  // 4C. ROW CHECKS — flag values the user still has to fill in or confirm
  // --------------------------------------------------------------------------
  function artMatchesAnyPrefix(rule, art) {
    const clean = String(art || '').trim().toUpperCase();
    return (rule?.genderRules || []).some(gr =>
      (gr.prefixes || []).some(p => {
        const pref = String(p || '').trim().toUpperCase();
        return pref && clean.startsWith(pref);
      })
    );
  }

  // Returns an array (per item index) of human-readable issue strings
  function computeSheetIssues(sh) {
    const rule = getRuleById(sh.modelRuleId);
    const items = sh.items || [];
    const firstRowByArt = new Map();
    items.forEach((it, i) => {
      const a = String(it.art || '').trim().toUpperCase();
      if (a && !firstRowByArt.has(a)) firstRowByArt.set(a, i);
    });
    return items.map((it, i) => {
      const issues = [];
      const art = String(it.art || '').trim().toUpperCase();
      if (!art) {
        issues.push('ART# is empty');
      } else {
        if (rule?.genderRules?.length && !artMatchesAnyPrefix(rule, art)) {
          issues.push(`ART# "${art}" matches no Gender Prefix in Model Rule "${rule.name}" — check GENDER / SIZE`);
        }
        const first = firstRowByArt.get(art);
        if (first !== undefined && first !== i) {
          issues.push(`Duplicate ART# — same as row ${first + 1}`);
        }
      }
      if (String(it.coverRemark || '').toUpperCase().includes(COLORWAY_TBD)) {
        issues.push(`Logo colorway not set (Remark says "${COLORWAY_TBD}")`);
      }
      if (!String(it.size || '').trim()) issues.push('SIZE is empty');
      const q = String(it.qty ?? '').trim();
      if (!q || !(Number(q) > 0)) issues.push('QTY is empty or not a number');
      return issues;
    });
  }

  function collectWorkbookIssues(sheetList = appState.sheets) {
    const out = [];
    sheetList.forEach(sh => {
      const sheetIdx = appState.sheets.indexOf(sh);
      computeSheetIssues(sh).forEach((issues, itemIdx) => {
        if (issues.length) out.push({ sheetIdx, sheetName: sh.name, itemIdx, issues });
      });
    });
    return out;
  }

  function scrollToItemRow(itemIdx) {
    const tb = document.querySelector(`#liveExcelPaper tbody[data-item-idx="${itemIdx}"]`);
    if (!tb) return;
    const r = tb.getBoundingClientRect();
    const navH = document.querySelector('.app-navbar')?.offsetHeight || 0;
    const fullyVisible = r.top >= navH && r.bottom <= window.innerHeight;
    if (!fullyVisible) tb.scrollIntoView({ behavior: 'smooth', block: 'center' });
    tb.classList.add('row-flash');
    setTimeout(() => tb.classList.remove('row-flash'), 1600);
  }

  function goToIssue(entry) {
    if (!entry) return;
    if (entry.sheetIdx !== appState.activeSheetIdx) {
      appState.activeSheetIdx = entry.sheetIdx;
      renderAll();
    }
    requestAnimationFrame(() => scrollToItemRow(entry.itemIdx));
  }

  // Updates row badges + the banner in place (no re-render, so typing focus is kept)
  function refreshIssueMarkers() {
    const sh = getActiveSheet();
    const banner = document.getElementById('sheetIssuesBanner');
    if (!sh) return;
    const perItem = computeSheetIssues(sh);
    document.querySelectorAll('#liveExcelPaper tbody[data-item-idx]').forEach(tb => {
      const idx = Number(tb.dataset.itemIdx);
      const issues = perItem[idx] || [];
      tb.classList.toggle('has-issues', issues.length > 0);
      const wrap = tb.querySelector('.no-cell-wrap');
      if (!wrap) return;
      let badge = wrap.querySelector('.row-issue-badge');
      if (!issues.length) {
        if (badge) badge.remove();
        return;
      }
      if (!badge) {
        badge = document.createElement('span');
        badge.className = 'row-issue-badge';
        badge.setAttribute('role', 'img');
        badge.textContent = '!';
        wrap.insertBefore(badge, wrap.firstChild);
      }
      const txt = `Row ${idx + 1} needs a check:\n• ` + issues.join('\n• ');
      badge.title = txt;
      badge.setAttribute('aria-label', txt);
    });

    if (!banner) return;
    const flagged = perItem.map((iss, i) => ({ i, iss })).filter(x => x.iss.length);
    const otherSheets = collectWorkbookIssues(appState.sheets.filter(s => s !== sh));
    if (!flagged.length && !otherSheets.length) {
      banner.classList.add('hidden');
      banner.innerHTML = '';
      return;
    }
    const lines = flagged.slice(0, 4).map(x =>
      `<li><button type="button" class="issue-jump" data-issue-row="${x.i}">Row ${x.i + 1}</button> ${escHtml(x.iss.join(' · '))}</li>`
    ).join('');
    const more = flagged.length > 4 ? `<li class="issue-more">+ ${flagged.length - 4} more row(s) on this sheet</li>` : '';
    const otherTxt = otherSheets.length
      ? `<li class="issue-more"><button type="button" class="issue-jump" data-issue-other="1">${otherSheets.length} row(s) on other sheet tabs</button> also need a check</li>`
      : '';
    banner.innerHTML = `
      <div class="issues-title">⚠ ${flagged.length ? `${flagged.length} row${flagged.length !== 1 ? 's' : ''} on this sheet need${flagged.length === 1 ? 's' : ''} a check before sending` : 'This sheet is OK'}</div>
      <ul>${lines}${more}${otherTxt}</ul>`;
    banner.classList.remove('hidden');
  }

  let issueRefreshTimer = null;
  function scheduleIssueRefresh() {
    clearTimeout(issueRefreshTimer);
    issueRefreshTimer = setTimeout(refreshIssueMarkers, 250);
  }

  document.getElementById('sheetIssuesBanner')?.addEventListener('click', (e) => {
    const rowBtn = e.target.closest('[data-issue-row]');
    if (rowBtn) {
      scrollToItemRow(Number(rowBtn.dataset.issueRow));
      return;
    }
    if (e.target.closest('[data-issue-other]')) {
      const sh = getActiveSheet();
      goToIssue(collectWorkbookIssues(appState.sheets.filter(s => s !== sh))[0]);
    }
  });

  // Ask before export / print when rows still have problems. Returns true to continue.
  function confirmProceedDespiteIssues(entries, actionLabel) {
    if (!entries.length) return true;
    const multiSheet = appState.sheets.length > 1;
    const lines = entries.slice(0, 10).map(en =>
      `• ${multiSheet ? `[${en.sheetName}] ` : ''}Row ${en.itemIdx + 1}: ${en.issues.join('; ')}`
    );
    if (entries.length > 10) lines.push(`• … and ${entries.length - 10} more row(s)`);
    const ok = window.confirm(
      `${entries.length} row${entries.length !== 1 ? 's' : ''} still need${entries.length === 1 ? 's' : ''} a check:\n\n` +
      lines.join('\n') +
      `\n\n${actionLabel} anyway?\n(Cancel to go to the first flagged row.)`
    );
    if (!ok) goToIssue(entries[0]);
    return ok;
  }

  // When a colorway becomes known for a row, fill the "LOGO COLOR TBD" placeholder in its remark
  function fillTbdColorway(item) {
    const cw = String(item?.logoColorInput || '').trim().toUpperCase();
    if (!cw || cw === COLORWAY_TBD || !item.coverRemark) return false;
    if (!String(item.coverRemark).toUpperCase().includes(COLORWAY_TBD)) return false;
    const parts = String(item.coverRemark).split(COLORWAY_TBD);
    item.coverRemark = parts.reduce((acc, part, i) => (i === 0 ? part : acc + dropRepeatedLabel(acc, cw) + part), '');
    return true;
  }

  // --------------------------------------------------------------------------
  // 5. LIVE INLINE CELL EDITING & AUTOMATIC MODEL RULE FORMATTING
  // --------------------------------------------------------------------------
  function applyArtAutoRuleToItem(item, rule, newArtRaw) {
    const newArt = String(newArtRaw || '').trim().toUpperCase();
    item.art = newArt;
    if (!newArt || !rule) return false;

    const gRule = matchGenderRuleByArt(rule, newArt);
    if (!gRule) return false;

    let structuralUiChanged = false;

    if (item.gender !== gRule.gender) {
      item.gender = gRule.gender;
      structuralUiChanged = true;
    }

    // Default Size as per model rules unless manually customized on this row!
    if (!item.sizeIsCustom && item.size !== gRule.defaultSize) {
      item.size = gRule.defaultSize;
      structuralUiChanged = true;
    }

    if (item.thickness !== gRule.thickness) {
      item.thickness = gRule.thickness;
      structuralUiChanged = true;
    }

    if (!item.qtyIsCustom) {
      const autoQty = computeQtyForArt(rule, gRule, newArt);
      if (item.qty !== autoQty) {
        item.qty = autoQty;
        structuralUiChanged = true;
      }
    }

    if (gRule.insertRemarkTpl && item.insertRemark !== gRule.insertRemarkTpl) {
      item.insertRemark = gRule.insertRemarkTpl;
      structuralUiChanged = true;
    }

    return structuralUiChanged;
  }

  // ART# is always capitals: rewrite the box as you type, keeping the cursor in place
  function forceUpperInput(el) {
    const upper = String(el.value || '').toUpperCase();
    if (el.value !== upper) {
      const { selectionStart: a, selectionEnd: b } = el;
      el.value = upper;
      try { el.setSelectionRange(a, b); } catch (err) { /* not focused */ }
    }
    return upper;
  }

  document.getElementById('liveExcelPaper').addEventListener('input', (e) => {
    const el = e.target;
    const field = el.dataset?.field;
    if (!field) return;
    const idx = Number(el.dataset.idx);
    const sh = getActiveSheet();
    const item = sh?.items?.[idx];
    if (!item) return;
    const rule = getRuleById(sh.modelRuleId);

    if (field === 'art') {
      item.art = forceUpperInput(el);
      const gRule = matchGenderRuleByArt(rule, item.art);
      if (gRule) {
        item.gender = gRule.gender;
        if (!item.sizeIsCustom) item.size = gRule.defaultSize;
        if (!item.qtyIsCustom) item.qty = computeQtyForArt(rule, gRule, item.art);
        item.thickness = gRule.thickness;
        if (gRule.insertRemarkTpl) item.insertRemark = gRule.insertRemarkTpl;

        // Sync sibling inputs in the same tbody without losing cursor focus in ART#!
        const tbody = el.closest('tbody');
        if (tbody) {
          const gInp = tbody.querySelector('[data-field="gender"]');
          const sInp = tbody.querySelector('[data-field="size"]');
          const qInp = tbody.querySelector('[data-field="qty"]');
          const tInp = tbody.querySelector('[data-field="thickness"]');
          const irInp = tbody.querySelector('[data-field="insertRemark"]');
          if (gInp) gInp.value = item.gender;
          if (sInp) sInp.value = item.size;
          if (qInp) qInp.value = item.qty;
          if (tInp) tInp.value = item.thickness;
          if (irInp) irInp.value = item.insertRemark;
        }
      }
      return;
    }

    if (field === 'size') {
      const val = el.value.trim().toUpperCase();
      item.size = val;
      const defSize = getRuleDefaultSizeForGender(rule, item.gender);
      item.sizeIsCustom = Boolean(val && defSize && val !== defSize);
      return;
    }

    if (field === 'gender') {
      const val = el.value.trim().toUpperCase();
      item.gender = val;
      const gRule = (rule.genderRules || []).find(g => g.gender === val);
      if (gRule) {
        if (!item.sizeIsCustom) item.size = gRule.defaultSize;
        item.thickness = gRule.thickness;
        if (gRule.insertRemarkTpl) item.insertRemark = gRule.insertRemarkTpl;
        const tbody = el.closest('tbody');
        if (tbody) {
          const sInp = tbody.querySelector('[data-field="size"]');
          const tInp = tbody.querySelector('[data-field="thickness"]');
          const irInp = tbody.querySelector('[data-field="insertRemark"]');
          if (sInp) sInp.value = item.size;
          if (tInp) tInp.value = item.thickness;
          if (irInp) irInp.value = item.insertRemark;
        }
      }
      return;
    }

    if (field === 'qty') {
      item.qty = el.value;
      item.qtyIsCustom = true;
      return;
    }

    if (field === 'stage') {
      item.stage = el.value.toUpperCase();
      item.stageIsCustom = item.stage !== sh.header.stage;
      return;
    }

    if (field === 'process') {
      item.process = el.value;
      // Adapt Cover Remark process header automatically
      item.coverRemark = formatCoverRemarkFromRule(
        { process: item.process, coverRemarkTpl: item.coverRemark },
        '',
        item.process
      );
      if (/sublimation|digital/i.test(item.process) && !item.coverColor) {
        item.coverColor = 'NO DYE';
      }
      renderLiveExcelPaper();
      showToast(`Row #${idx + 1} Process set to ${item.process}`, 'info');
      return;
    }

    item[field] = el.value;
  });

  // Refresh size badge cleanly on blur when size or gender changes
  document.getElementById('liveExcelPaper').addEventListener('change', (e) => {
    const f = e.target?.dataset?.field;
    if (f === 'size' || f === 'gender' || f === 'art') {
      renderLiveExcelPaper();
    }
  });

  // Row Actions, Size Reset, Picture Upload/Auto-Sketch/Merge & Supplier Popover inside Live Paper
  document.getElementById('liveExcelPaper').addEventListener('click', (e) => {
    const sh = getActiveSheet();
    if (!sh) return;
    const rule = getRuleById(sh.modelRuleId);

    const emptyAddBtn = e.target.closest('[data-action="empty-add-pack"]');
    if (emptyAddBtn) {
      addFullGenderPackToActiveSheet();
      return;
    }

    const resetSizeEl = e.target.closest('[data-reset-size]');
    if (resetSizeEl) {
      const idx = Number(resetSizeEl.dataset.resetSize);
      const item = sh.items[idx];
      if (item) {
        item.size = getRuleDefaultSizeForGender(rule, item.gender) || item.size;
        item.sizeIsCustom = false;
        renderLiveExcelPaper();
        showToast(`Reset Row #${idx + 1} size to Model Rule default (${item.size})`, 'success');
      }
      return;
    }

    const moveUp = e.target.closest('[data-move-up]');
    if (moveUp) {
      const idx = Number(moveUp.dataset.moveUp);
      if (idx > 0) {
        const tmp = sh.items[idx - 1];
        sh.items[idx - 1] = sh.items[idx];
        sh.items[idx] = tmp;
        sh.items[0].mergePicWithAbove = false;
        renderLiveExcelPaper();
      }
      return;
    }

    const moveDown = e.target.closest('[data-move-down]');
    if (moveDown) {
      const idx = Number(moveDown.dataset.moveDown);
      if (idx < sh.items.length - 1) {
        const tmp = sh.items[idx + 1];
        sh.items[idx + 1] = sh.items[idx];
        sh.items[idx] = tmp;
        sh.items[0].mergePicWithAbove = false;
        renderLiveExcelPaper();
      }
      return;
    }

    const dupRow = e.target.closest('[data-dup-row]');
    if (dupRow) {
      const idx = Number(dupRow.dataset.dupRow);
      const clone = deepClone(sh.items[idx]);
      clone.id = 'itm_' + Date.now() + '_dup';
      sh.items.splice(idx + 1, 0, clone);
      renderAll();
      showToast(`Duplicated Row #${idx + 1}`, 'info');
      return;
    }

    const delRow = e.target.closest('[data-del-row]');
    if (delRow) {
      const idx = Number(delRow.dataset.delRow);
      const undoSnap = snapshotWorkbook();
      const delArt = sh.items[idx]?.art;
      const wasPicOwner = sh.items[idx]?.picture;
      const wasColorOwner = sh.items[idx]?.pictureColor;
      const wasSwatchMeta = sh.items[idx]?.swatchMeta;
      if ((wasPicOwner || wasColorOwner) && sh.items[idx + 1]?.mergePicWithAbove) {
        if (wasPicOwner) sh.items[idx + 1].picture = wasPicOwner;
        if (wasColorOwner) sh.items[idx + 1].pictureColor = wasColorOwner;
        if (wasSwatchMeta) sh.items[idx + 1].swatchMeta = { ...wasSwatchMeta };
        sh.items[idx + 1].mergePicWithAbove = false;
      }
      sh.items.splice(idx, 1);
      if (sh.items[0]) sh.items[0].mergePicWithAbove = false;
      renderAll();
      offerUndo(`Deleted row #${idx + 1}${delArt ? ` (${delArt})` : ''}`, undoSnap);
      return;
    }

    const editSwatchBtn = e.target.closest('[data-edit-swatch]');
    if (editSwatchBtn) {
      e.stopPropagation();
      const idx = Number(editSwatchBtn.dataset.editSwatch);
      openSwatchEditorPopover(editSwatchBtn, idx);
      return;
    }

    const toggleMergePic = e.target.closest('[data-toggle-merge-pic]');
    if (toggleMergePic) {
      const idx = Number(toggleMergePic.dataset.toggleMergePic);
      if (idx > 0 && sh.items[idx]) {
        sh.items[idx].mergePicWithAbove = !sh.items[idx].mergePicWithAbove;
        renderLiveExcelPaper();
      }
      return;
    }

    const unmergeGroup = e.target.closest('[data-unmerge-group]');
    if (unmergeGroup) {
      const idx = Number(unmergeGroup.dataset.unmergeGroup);
      for (let k = idx + 1; k < sh.items.length; k++) {
        if (sh.items[k].mergePicWithAbove) sh.items[k].mergePicWithAbove = false;
        else break;
      }
      renderLiveExcelPaper();
      return;
    }

    const uploadPic = e.target.closest('[data-upload-pic]');
    if (uploadPic) {
      e.stopPropagation();
      const slot = uploadPic.dataset.picSlot || 'picture';
      triggerPictureFileUpload(Number(uploadPic.dataset.uploadPic), slot);
      return;
    }

    const sketchPic = e.target.closest('[data-sketch-pic]');
    if (sketchPic) {
      e.stopPropagation();
      const idx = Number(sketchPic.dataset.sketchPic);
      const item = sh.items[idx];
      if (item) {
        item.picture = generateSocklinerSketchDataUrl({
          process: item.process,
          coverRemark: item.coverRemark,
          model: sh.header.model || rule.name,
          gender: item.gender
        });
        renderLiveExcelPaper();
        showToast(`Generated sockliner schematic for Row #${idx + 1}`, 'success');
      }
      return;
    }

    const clearPic = e.target.closest('[data-clear-pic]');
    if (clearPic) {
      e.stopPropagation();
      const idx = Number(clearPic.dataset.clearPic);
      const slot = clearPic.dataset.picSlot || 'picture';
      if (sh.items[idx]) {
        sh.items[idx][slot] = null;
        if (slot === 'pictureColor') sh.items[idx].swatchMeta = null;
        renderLiveExcelPaper();
      }
      return;
    }

    const hlOpenBtn = e.target.closest('[data-hl-open]');
    if (hlOpenBtn) {
      e.stopPropagation();
      const idx = Number(hlOpenBtn.dataset.hlOpen);
      const fieldName = hlOpenBtn.dataset.hlField || 'coverRemark';
      openWordHighlightPopover(hlOpenBtn, idx, fieldName);
      return;
    }

    const pickSup = e.target.closest('[data-pick-sup]');
    if (pickSup) {
      e.stopPropagation();
      const field = pickSup.dataset.pickSup;
      const idx = Number(pickSup.dataset.idx);
      const inputEl = document.getElementById(field === 'coverSupplier' ? `covSup_${idx}` : `insSup_${idx}`);
      openSupplierPopover(pickSup, inputEl?.value || '', (chosen) => {
        if (sh.items[idx]) {
          sh.items[idx][field] = chosen;
          if (inputEl) inputEl.value = chosen;
        }
      });
    }
  });

  // Clipboard Paste (Ctrl+V) & Drag-Drop on Column R Picture Boxes
  function loadValidatedImageFile(file, cb) {
    if (!file || !/^image\/(png|jpe?g|webp|gif)$/i.test(file.type || '')) {
      showToast('Please paste or drop a PNG, JPEG, WEBP, or GIF image.', 'warning');
      return;
    }
    if (file.size > 12 * 1024 * 1024) {
      showToast('Image exceeds 12 MB limit.', 'warning');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => cb(reader.result);
    reader.readAsDataURL(file);
  }

  // Apply an image into a sheet row slot; when slot === 'picture' (2nd Logo),
  // automatically sample its dominant logo hex and generate/update the 1st Color Swatch!
  async function applyRowPictureWithAutoSwatch(idx, slot, dataUrl, actionVerb = 'Pasted') {
    const sh = getActiveSheet();
    const item = sh?.items?.[idx];
    if (!item) return;

    item[slot] = dataUrl;
    if (slot === 'picture') item.pictureIsSketch = false;
    if (slot === 'pictureColor') {
      // Custom image directly placed in 1st slot -> mark as manual image so logo paste doesn't overwrite unless cleared/edited
      item.swatchMeta = { customImage: true };
      renderLiveExcelPaper();
      showToast(`${actionVerb} Color Swatch into Row #${idx + 1}!`, 'success');
      return;
    }

    // If the pasted/dropped image is a full techpack diagram (with "INSERT" header / "HEAT TRANSFER:" / Coloro bar),
    // cleanly crop ONLY the sockliner heel contour + logo for the 2nd Picture slot!
    let croppedSwatchHex = null;
    if (window.cropTechpackImageRegions) {
      const cropped = await window.cropTechpackImageRegions(dataUrl);
      if (cropped.socklinerCropDataUrl) {
        item.picture = cropped.socklinerCropDataUrl;
      }
      if (cropped.swatchHex) {
        croppedSwatchHex = cropped.swatchHex;
      }
    }

    const pasteGid = newLogoId('lgg');
    rememberLogoForModel(item.picture, getRuleById(sh.modelRuleId), { gid: pasteGid });
    if (dataUrl !== item.picture) rememberLogoForModel(dataUrl, getRuleById(sh.modelRuleId), { gid: pasteGid });

    // Slot is 'picture' (Logo / Sockliner) -> auto-extract dominant hex & build crisp Coloro Swatch Banner
    // unless user uploaded a raw custom image into pictureColor
    if (!item.swatchMeta?.customImage) {
      const detectedHex = croppedSwatchHex || await extractDominantLogoHexFromDataUrl(item.picture);
      const rawInp = String(item.logoColorInput || '').trim().toUpperCase();
      const hasExplicitColorway = Boolean(rawInp) && rawInp !== 'BLACK/145-17-00' && rawInp !== 'PRIMARY LOGO' && rawInp !== COLORWAY_TBD;
      const nearestColoro = (!hasExplicitColorway && detectedHex && window.lookupNearestColoroByHex)
        ? window.lookupNearestColoroByHex(detectedHex)
        : null;

      let name, code, hex;
      const typedColors = hasExplicitColorway ? parseColorwayList(item.logoColorInput) : [];
      if (typedColors.length > 1) {
        // Multi-color row: keep the typed (or edited) colors; one sampled hex cannot describe them all
        const kept = swatchColorsOf(item.swatchMeta);
        const colors = kept.length === typedColors.length ? kept : typedColors;
        item.swatchMeta = { name: colors[0].name, code: colors[0].code, hex: colors[0].hex, colors: colors.map(c => ({ ...c })), autoGenerated: true };
        item.pictureColor = generateColorSwatchDataUrl(colors);
        fillTbdColorway(item);
        renderLiveExcelPaper();
        showToast(`${actionVerb} Logo on Row #${idx + 1} — kept its ${colors.length}-color swatch`, 'success');
        return;
      } else if (hasExplicitColorway) {
        const parsed = parseLogoColorwayText(item.logoColorInput, item.coverRemark);
        name = item.swatchMeta?.name || parsed.name;
        code = item.swatchMeta?.code !== undefined ? item.swatchMeta.code : parsed.code;
        const knownCode = Boolean(code && window.lookupColoroByCode && window.lookupColoroByCode(code));
        hex = knownCode
          ? normalizeHexColor(window.lookupColoroByCode(code).hex, parsed.fallbackHex)
          : normalizeHexColor(detectedHex || item.swatchMeta?.hex || parsed.fallbackHex, parsed.fallbackHex);
      } else if (nearestColoro) {
        name = nearestColoro.name;
        code = nearestColoro.code;
        hex = normalizeHexColor(detectedHex || nearestColoro.hex, nearestColoro.hex);
        item.logoColorInput = `${name}/${code}`;
      } else {
        const parsed = parseLogoColorwayText(item.logoColorInput, item.coverRemark);
        name = item.swatchMeta?.name || parsed.name;
        code = item.swatchMeta?.code !== undefined ? item.swatchMeta.code : parsed.code;
        hex = normalizeHexColor(detectedHex || item.swatchMeta?.hex || parsed.fallbackHex, parsed.fallbackHex);
      }

      item.swatchMeta = { name, code, hex, colors: [{ label: typedColors[0]?.label || '', name, code, hex }], autoGenerated: true };
      item.pictureColor = generateColorSwatchBannerDataUrl({ name, code, hex });
      fillTbdColorway(item);
      renderLiveExcelPaper();
      showToast(`${actionVerb} Logo & matched "${name}"${code ? ` (${code})` : ''} on Row #${idx + 1}!`, 'success');
      return;
    }

    renderLiveExcelPaper();
    showToast(`${actionVerb} Logo into Row #${idx + 1}!`, 'success');
  }

  function triggerPictureFileUpload(idx, slot = 'picture') {
    const inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = 'image/png,image/jpeg,image/webp,image/gif';
    inp.onchange = () => {
      const f = inp.files?.[0];
      if (!f) return;
      loadValidatedImageFile(f, (dataUrl) => {
        applyRowPictureWithAutoSwatch(idx, slot, dataUrl, 'Uploaded');
      });
    };
    inp.click();
  }

  document.getElementById('liveExcelPaper').addEventListener('paste', (e) => {
    const picBox = e.target.closest('[data-pic-idx]');
    if (!picBox) return;
    const idx = Number(picBox.dataset.picIdx);
    const slot = picBox.dataset.picSlot || 'picture';
    const clipItems = e.clipboardData?.items || [];
    for (const ci of clipItems) {
      if (ci.type && ci.type.startsWith('image/')) {
        e.preventDefault();
        loadValidatedImageFile(ci.getAsFile(), (dataUrl) => {
          applyRowPictureWithAutoSwatch(idx, slot, dataUrl, 'Pasted');
        });
        return;
      }
    }
  });

  document.getElementById('liveExcelPaper').addEventListener('dragover', (e) => {
    const picBox = e.target.closest('[data-pic-idx]');
    if (!picBox) return;
    e.preventDefault();
    picBox.classList.add('drag-active');
  });

  document.getElementById('liveExcelPaper').addEventListener('dragleave', (e) => {
    const picBox = e.target.closest('[data-pic-idx]');
    if (picBox) picBox.classList.remove('drag-active');
  });

  document.getElementById('liveExcelPaper').addEventListener('drop', (e) => {
    const picBox = e.target.closest('[data-pic-idx]');
    if (!picBox) return;
    e.preventDefault();
    e.stopPropagation();
    picBox.classList.remove('drag-active');
    const idx = Number(picBox.dataset.picIdx);
    const slot = picBox.dataset.picSlot || 'picture';
    const file = e.dataTransfer?.files?.[0];
    if (file) {
      loadValidatedImageFile(file, (dataUrl) => {
        applyRowPictureWithAutoSwatch(idx, slot, dataUrl, 'Dropped');
      });
    }
  });

  // --------------------------------------------------------------------------
  // 6. DOCUMENT HEADER CONTROLS, STAGE SELECTION & WORKBOOK TABS
  // --------------------------------------------------------------------------
  document.getElementById('sheetTabsContainer').addEventListener('click', (e) => {
    const closeEl = e.target.closest('[data-close-tab]');
    if (closeEl) {
      e.stopPropagation();
      if (appState.sheets.length <= 1) return;
      const rmIdx = Number(closeEl.dataset.closeTab);
      const removed = appState.sheets[rmIdx];
      const rmCount = removed?.items?.length || 0;
      if (rmCount && !window.confirm(`Close sheet tab "${removed.name}" and its ${rmCount} row${rmCount !== 1 ? 's' : ''}?`)) return;
      const undoSnap = snapshotWorkbook();
      appState.sheets.splice(rmIdx, 1);
      if (appState.activeSheetIdx >= appState.sheets.length) {
        appState.activeSheetIdx = appState.sheets.length - 1;
      }
      renderAll();
      offerUndo(`Closed worksheet tab "${removed.name}"`, undoSnap);
      return;
    }
    const selEl = e.target.closest('[data-select-tab]');
    if (selEl) {
      appState.activeSheetIdx = Number(selEl.dataset.selectTab);
      renderAll();
    }
  });

  document.getElementById('addSheetTabBtn').addEventListener('click', () => {
    const curSheet = getActiveSheet();
    // Pick a different model rule by default if available, otherwise current rule
    const usedRuleIds = new Set(appState.sheets.map(s => s.modelRuleId));
    const nextRule = appState.modelRules.find(r => !usedRuleIds.has(r.id)) || getActiveSheetRule();

    const newSheet = {
      id: 'sheet_' + Date.now(),
      name: nextRule.sheetTab || nextRule.name,
      modelRuleId: nextRule.id,
      showProcessInMidRow: false,
      header: {
        companyName: 'PT  PARKLAND WORLD INDONESIA',
        companyAddr1: 'Jalan Lanud Gorda KM. 68 Desa Julang',
        companyAddr2: 'Kecamatan Cikande Kabupaten Serang',
        companyTel: 'Telp. (0254) 402-301~303, Fax (0254) 402 304',
        date: localISO(0),
        requestBy: curSheet?.header?.requestBy || safeGetRawStorage(STORAGE_KEYS.REQUESTER) || 'BRIAN TRI',
        model: nextRule.name,
        stage: curSheet?.header?.stage || 'GTM 2',
        season: curSheet?.header?.season || 'S1-28',
        department: 'DEVELOPMENT - NEW BALANCE',
        xfd: localISO(7)
      },
      items: []
    };
    appState.sheets.push(newSheet);
    appState.activeSheetIdx = appState.sheets.length - 1;
    addFullGenderPackToActiveSheet(true);
    renderAll();
    showToast(`Added "${newSheet.name}" worksheet tab`, 'success');
  });

  document.getElementById('duplicateSheetTabBtn').addEventListener('click', () => {
    const cur = getActiveSheet();
    if (!cur) return;
    const copy = deepClone(cur);
    copy.id = 'sheet_dup_' + Date.now();
    copy.name = (cur.name + ' COPY').slice(0, 31);
    appState.sheets.push(copy);
    appState.activeSheetIdx = appState.sheets.length - 1;
    renderAll();
    showToast(`Duplicated "${cur.name}" tab`, 'info');
  });

  document.getElementById('exportFileNameInput').addEventListener('input', (e) => {
    e.target.dataset.userEdited = '1';
  });

  // Unified Model Selection Handler (Navbar dropdown, Document Header dropdown & Live Sheet Header dropdown)
  function handleModelDropdownChange(selectedVal) {
    const sh = getActiveSheet();
    if (!sh) return;
    if (selectedVal === '__MANAGE_MODELS__') {
      renderWorkbookTabsAndControls();
      renderLiveExcelPaper();
      openModelRulesModal();
      return;
    }
    const rule = getRuleById(selectedVal);
    sh.modelRuleId = rule.id;
    sh.header.model = rule.name;
    sh.name = rule.sheetTab || rule.name;
    applyModelRuleDefaultsToSheet(sh, rule, false);
    renderAll();
    showToast(`Selected Model "${rule.name}" (${rule.projectType} · ${rule.defaultProcess})`, 'success');
  }

  function handleStageDropdownChange(newStage) {
    const sh = getActiveSheet();
    if (!sh) return;
    const prevStage = sh.header.stage;
    sh.header.stage = newStage;
    (sh.items || []).forEach(item => {
      if (!item.stageIsCustom || item.stage === prevStage) {
        item.stage = newStage;
        item.stageIsCustom = false;
      }
    });
    renderAll();
    showToast(`Stage updated to "${newStage}" across sheet`, 'info');
  }

  document.getElementById('sheetModelProfileSelect').addEventListener('change', (e) => {
    handleModelDropdownChange(e.target.value);
  });

  document.getElementById('navModelSelect').addEventListener('change', (e) => {
    handleModelDropdownChange(e.target.value);
  });

  document.getElementById('quickNewModelBtn').addEventListener('click', () => {
    openModelRulesModal();
    document.getElementById('newModelRuleBtn').click();
  });

  document.getElementById('headerProcessSelect').addEventListener('change', (e) => {
    const sh = getActiveSheet();
    const rule = getActiveSheetRule();
    if (!sh || !rule) return;
    const newProc = e.target.value;
    rule.defaultProcess = newProc;
    (rule.genderRules || []).forEach(gr => { gr.process = newProc; });
    saveStoredJson(STORAGE_KEYS.MODEL_RULES, appState.modelRules);
    (sh.items || []).forEach(item => {
      item.process = newProc;
      item.coverRemark = formatCoverRemarkFromRule(
        { process: newProc, coverRemarkTpl: item.coverRemark },
        '',
        newProc
      );
    });
    renderAll();
    showToast(`Updated Process to "${newProc}" for ${rule.name}`, 'success');
  });

  document.getElementById('liveExcelPaper').addEventListener('change', (e) => {
    const ph = e.target?.dataset?.paperHeader;
    if (ph === 'model') {
      handleModelDropdownChange(e.target.value);
    } else if (ph === 'stage') {
      handleStageDropdownChange(e.target.value);
    }
  });

  function applyModelRuleDefaultsToSheet(sh, rule, forceResetCustomSizes = false) {
    (sh.items || []).forEach(item => {
      const gRule = matchGenderRuleByArt(rule, item.art)
        || (rule.genderRules || []).find(g => g.gender === item.gender)
        || rule.genderRules?.[0];
      item.coverDesc = rule.coverDesc;
      item.coverColor = rule.coverColor;
      item.coverSupplier = rule.coverSupplier;
      item.insertDesc = rule.insertDesc;
      item.insertColor = rule.insertColor;
      item.insertSupplier = rule.insertSupplier;
      if (gRule) {
        if (item.art) item.gender = gRule.gender;
        if (forceResetCustomSizes || !item.sizeIsCustom) {
          item.size = gRule.defaultSize;
          item.sizeIsCustom = false;
        }
        item.thickness = gRule.thickness;
        item.process = gRule.process || rule.defaultProcess;
        if (gRule.insertRemarkTpl) item.insertRemark = gRule.insertRemarkTpl;
      }
    });
  }

  document.getElementById('reapplyModelRulesBtn').addEventListener('click', () => {
    const sh = getActiveSheet();
    const rule = getActiveSheetRule();
    if (!sh || !rule) return;
    applyModelRuleDefaultsToSheet(sh, rule, true);
    renderAll();
    showToast(`Applied "${rule.name}" rule defaults (materials, suppliers & default sizes) to all rows`, 'success');
  });

  // Stage selection -> updates Document Header STAGE + propagates to rows + updates filename!
  document.getElementById('headerStageSelect').addEventListener('change', (e) => {
    handleStageDropdownChange(e.target.value);
  });

  document.getElementById('addCustomStageBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    const pop = document.getElementById('supplierPopover');
    pop.innerHTML = `
      <form id="inlineCustomStageForm" style="padding:8px 10px;display:flex;flex-direction:column;gap:6px;">
        <div style="font-size:11px;font-weight:700;color:#0f172a;">Add Custom Stage</div>
        <input type="text" id="inlineCustomStageInput" class="field-input" maxlength="30" placeholder="e.g. GTM 3, CS 4" value="GTM 3" required />
        <button type="submit" class="btn btn-primary-blue btn-xs">Add &amp; Select Stage</button>
      </form>
    `;
    pop.classList.remove('hidden');
    const rect = e.currentTarget.getBoundingClientRect();
    pop.style.top = `${rect.bottom + 4}px`;
    pop.style.left = `${Math.max(8, rect.left - 80)}px`;
    const inp = document.getElementById('inlineCustomStageInput');
    inp.focus();
    inp.select();
    document.getElementById('inlineCustomStageForm').addEventListener('submit', (ev) => {
      ev.preventDefault();
      const clean = inp.value.trim().toUpperCase().slice(0, 30);
      if (!clean) return;
      if (!appState.stages.includes(clean)) {
        appState.stages.push(clean);
        saveStoredJson(STORAGE_KEYS.STAGES, appState.stages);
      }
      closeSupplierPopover();
      handleStageDropdownChange(clean);
    });
  });

  // Other Header Inputs
  const bindHeaderInput = (id, key, afterFn) => {
    document.getElementById(id).addEventListener('input', (e) => {
      const sh = getActiveSheet();
      if (!sh) return;
      if (key === '__tabName') {
        sh.name = e.target.value.toUpperCase();
      } else {
        sh.header[key] = key === 'date' || key === 'xfd' ? e.target.value : e.target.value.toUpperCase();
      }
      if (afterFn) afterFn(e.target.value);
      renderWorkbookTabsAndControls();
      renderLiveExcelPaper();
    });
  };

  bindHeaderInput('headerSeasonInput', 'season');
  bindHeaderInput('headerDateInput', 'date');
  bindHeaderInput('headerXfdInput', 'xfd');
  bindHeaderInput('headerRequestByInput', 'requestBy', (val) => {
    try { localStorage.setItem(STORAGE_KEYS.REQUESTER, val.trim().toUpperCase()); } catch (e) {}
  });
  bindHeaderInput('headerTabNameInput', '__tabName');

  document.getElementById('showProcessMidRowToggle').addEventListener('change', (e) => {
    const sh = getActiveSheet();
    if (sh) sh.showProcessInMidRow = e.target.checked;
  });

  // --------------------------------------------------------------------------
  // 7. QUICK BATCH GENERATOR, GENDER PACK ADDER & .XLSX IMPORTER
  // --------------------------------------------------------------------------
  function applyPackPictureGrouping(packItems, mode) {
    if (!packItems.length) return;
    packItems[0].mergePicWithAbove = false;
    for (let i = 1; i < packItems.length; i++) {
      if (mode === 'merge_all') {
        packItems[i].mergePicWithAbove = true;
      } else if (mode === 'gp_sep_i') {
        // Merge P with G above it, keep I (Infant) separate!
        const prevG = packItems[i - 1].gender;
        const curG = packItems[i].gender;
        packItems[i].mergePicWithAbove = (curG !== 'I' && prevG !== 'I');
      } else {
        packItems[i].mergePicWithAbove = false;
      }
    }
  }

  // ---- Quick Add Staged Logo + Automatic Coloro Swatch State ----
  const stagedBatchArtwork = {
    logoDataUrl: null,
    detectedHex: null,
    detectedColoro: null,
    manualHex: null
  };

  function getActiveStagedSwatchSpec(defaultColorway = 'RASPBERRY/147-64-24') {
    const rawInput = document.getElementById('batchLogoColorInput')?.value.trim() || '';
    if (!rawInput && stagedBatchArtwork.detectedColoro) {
      const dc = stagedBatchArtwork.detectedColoro;
      const hex = normalizeHexColor(
        stagedBatchArtwork.manualHex || stagedBatchArtwork.detectedHex || dc.hex,
        dc.hex
      );
      return {
        name: dc.name,
        code: dc.code,
        hex,
        colors: [{ label: '', name: dc.name, code: dc.code, hex }],
        hasExplicitInput: false,
        hasStagedLogo: Boolean(stagedBatchArtwork.logoDataUrl)
      };
    }
    const list = parseColorwayList(rawInput);
    const parsed = parseLogoColorwayText(rawInput || defaultColorway);
    const first = list[0] || { label: '', name: parsed.name, code: parsed.code, hex: parsed.fallbackHex };
    // A sampled / picked hex only describes one color, so it only applies to a single-color swatch
    // A typed Coloro code the catalog knows decides the fill; otherwise use the color sampled from the logo
    const knownCode = Boolean(first.code && window.lookupColoroByCode && window.lookupColoroByCode(first.code));
    const hex = (list.length > 1 || knownCode)
      ? normalizeHexColor(first.hex, parsed.fallbackHex)
      : normalizeHexColor(stagedBatchArtwork.manualHex || stagedBatchArtwork.detectedHex || first.hex, first.hex);
    const colors = list.length > 1 ? list : [{ ...first, hex }];
    return {
      name: first.name,
      code: first.code,
      hex,
      colors,
      hasExplicitInput: Boolean(rawInput),
      hasStagedLogo: Boolean(stagedBatchArtwork.logoDataUrl)
    };
  }

  function refreshBatchArtworkPreviewUI() {
    const spec = getActiveStagedSwatchSpec('RASPBERRY/147-64-24');
    const hexLbl = document.getElementById('batchSwatchHexLabel');
    const swImg = document.getElementById('batchSwatchPreviewImg');
    const emptyHint = document.getElementById('batchLogoEmptyHint');
    const prevWrap = document.getElementById('batchLogoPreviewWrap');
    const prevImg = document.getElementById('batchLogoPreviewImg');

    if (hexLbl) hexLbl.textContent = spec.hex.toUpperCase();
    // Only preview a swatch when there is a real colorway (typed, detected from a logo, or picked hex)
    const hasRealColorway = spec.hasExplicitInput || spec.hasStagedLogo || Boolean(stagedBatchArtwork.detectedColoro) ||
      Boolean(stagedBatchArtwork.manualHex) || Boolean(stagedBatchArtwork.coloroCropDataUrl);
    const swEmpty = document.getElementById('batchSwatchEmptyHint');
    if (swImg) {
      if (hasRealColorway) {
        swImg.src = stagedBatchArtwork.coloroCropDataUrl || generateColorSwatchDataUrl(spec.colors);
        swImg.classList.toggle('is-multi', !stagedBatchArtwork.coloroCropDataUrl && spec.colors.length > 1);
        swImg.classList.remove('hidden');
      } else {
        swImg.removeAttribute('src');
        swImg.classList.add('hidden');
      }
    }
    if (swEmpty) swEmpty.classList.toggle('hidden', hasRealColorway);

    if (stagedBatchArtwork.logoDataUrl) {
      emptyHint?.classList.add('hidden');
      prevWrap?.classList.remove('hidden');
      if (prevImg) prevImg.src = stagedBatchArtwork.logoDataUrl;
    } else {
      emptyHint?.classList.remove('hidden');
      prevWrap?.classList.add('hidden');
      if (prevImg) prevImg.removeAttribute('src');
    }
  }

  async function setStagedBatchLogo(dataUrl) {
    if (!dataUrl) {
      stagedBatchArtwork.coloroCropDataUrl = null;
      stagedBatchArtwork.logoDataUrl = null;
      stagedBatchArtwork.pastedDataUrl = null;
      stagedBatchArtwork.detectedHex = null;
      stagedBatchArtwork.detectedColoro = null;
      stagedBatchArtwork.manualHex = null;
      refreshBatchArtworkPreviewUI();
      logoMatchToken++;
      logoModelMatches = [];
      renderLogoModelMatches();
      return;
    }

    stagedBatchArtwork.manualHex = null;
    stagedBatchArtwork.coloroCropDataUrl = null;
    let finalLogoUrl = dataUrl;
    let croppedSwatchHex = null;

    if (window.cropTechpackImageRegions) {
      const cropped = await window.cropTechpackImageRegions(dataUrl);
      if (cropped.socklinerCropDataUrl) {
        finalLogoUrl = cropped.socklinerCropDataUrl;
      }
      if (cropped.swatchHex) {
        croppedSwatchHex = cropped.swatchHex;
      }
    }

    stagedBatchArtwork.logoDataUrl = finalLogoUrl;
    // the image exactly as pasted: the crop above can cut a plain logo differently each time
    stagedBatchArtwork.pastedDataUrl = dataUrl;
    const hex = croppedSwatchHex || await extractDominantLogoHexFromDataUrl(finalLogoUrl);
    stagedBatchArtwork.detectedHex = hex;
    stagedBatchArtwork.detectedColoro = (hex && window.lookupNearestColoroByHex)
      ? window.lookupNearestColoroByHex(hex)
      : null;

    refreshBatchArtworkPreviewUI();
    const spec = getActiveStagedSwatchSpec('RASPBERRY/147-64-24');
    showToast(`Logo staged — matched "${spec.name}"${spec.code ? ` (${spec.code})` : ''}`, 'success');
    detectModelForStagedLogo(finalLogoUrl, dataUrl);
  }

  (function initBatchArtworkStagingEvents() {
    const dz = document.getElementById('batchLogoDropzone');
    const fileInp = document.getElementById('batchLogoFileInput');
    const upBtn = document.getElementById('batchLogoUploadBtn');
    const clrBtn = document.getElementById('batchLogoClearBtn');
    const colorTextInp = document.getElementById('batchLogoColorInput');
    
    if (colorTextInp) {
      // The browser matches suggestions against the whole box, so for a 2nd, 3rd... color
      // put what is already typed in front of every suggestion.
      let suggestPrefix = '';
      colorTextInp.addEventListener('input', () => {
        const cut = Math.max(colorTextInp.value.lastIndexOf(','), colorTextInp.value.lastIndexOf(';'));
        let prefix = cut >= 0 ? colorTextInp.value.slice(0, cut + 1) : '';
        if (prefix) prefix += (colorTextInp.value.slice(cut + 1).match(/^\s*(?:[^:/]*:\s*)?/) || [''])[0];
        const list = document.getElementById('coloroColorwayPresets');
        if (list && prefix !== suggestPrefix) {
          suggestPrefix = prefix;
          list.querySelectorAll('option').forEach(o => {
            if (o.dataset.base === undefined) o.dataset.base = o.value;
            o.value = prefix + o.dataset.base;
          });
        }
        // When typing colorway name without a staged image or manual hex override, let named fallback update
        refreshBatchArtworkPreviewUI();
      });
      colorTextInp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          document.getElementById('generateBatchRowsBtn').click();
        }
      });
    }

    if (upBtn && fileInp) {
      upBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        fileInp.click();
      });
      fileInp.addEventListener('change', () => {
        const f = fileInp.files?.[0];
        fileInp.value = '';
        if (f) loadValidatedImageFile(f, (url) => setStagedBatchLogo(url));
      });
    }

    if (clrBtn) {
      clrBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setStagedBatchLogo(null);
      });
    }

    if (dz) {
      dz.addEventListener('paste', (e) => {
        const clipItems = e.clipboardData?.items || [];
        for (const ci of clipItems) {
          if (ci.type && ci.type.startsWith('image/')) {
            e.preventDefault();
            loadValidatedImageFile(ci.getAsFile(), (url) => setStagedBatchLogo(url));
            return;
          }
        }
      });
      dz.addEventListener('dragover', (e) => {
        e.preventDefault();
        dz.classList.add('drag-active');
      });
      dz.addEventListener('dragleave', () => dz.classList.remove('drag-active'));
      dz.addEventListener('drop', (e) => {
        e.preventDefault();
        e.stopPropagation();
        dz.classList.remove('drag-active');
        const f = e.dataTransfer?.files?.[0];
        if (f) loadValidatedImageFile(f, (url) => setStagedBatchLogo(url));
      });
    }

    // Also allow pasting an image directly while cursor is inside ART# or Logo/Graphic Colorway inputs!
    ['batchArtInput', 'batchLogoColorInput'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('paste', (e) => {
        const clipItems = e.clipboardData?.items || [];
        for (const ci of clipItems) {
          if (ci.type && ci.type.startsWith('image/')) {
            e.preventDefault();
            loadValidatedImageFile(ci.getAsFile(), (url) => setStagedBatchLogo(url));
            return;
          }
        }
      });
    });

    refreshBatchArtworkPreviewUI();
  })();

  // Assign 1st Picture (Auto Color Swatch) & 2nd Picture (Staged Logo or Auto Sketch) to lead pack rows
  function populateGeneratedItemsArtwork(itemsList, fallbackColorway, rule, sh) {
    const spec = getActiveStagedSwatchSpec(fallbackColorway);
    if (stagedBatchArtwork.logoDataUrl && itemsList.length) {
      const rule = getRuleById(sh.modelRuleId);
      const gid = newLogoId('lgg');
      rememberLogoForModel(stagedBatchArtwork.logoDataUrl, rule, { gid });
      if (stagedBatchArtwork.pastedDataUrl && stagedBatchArtwork.pastedDataUrl !== stagedBatchArtwork.logoDataUrl) {
        rememberLogoForModel(stagedBatchArtwork.pastedDataUrl, rule, { gid });
      }
    }
    const shouldAttachAutoSwatch = Boolean(stagedBatchArtwork.coloroCropDataUrl) || spec.hasStagedLogo || spec.hasExplicitInput || Boolean(stagedBatchArtwork.manualHex);
    const swatchDataUrl = shouldAttachAutoSwatch
      ? (stagedBatchArtwork.coloroCropDataUrl || generateColorSwatchDataUrl(spec.colors))
      : null;

    itemsList.forEach(it => {
      if (!it.mergePicWithAbove) {
        if (shouldAttachAutoSwatch) {
          it.swatchMeta = stagedBatchArtwork.coloroCropDataUrl
            ? { name: spec.name, code: spec.code, hex: spec.hex, croppedFromTechpack: true, customImage: true }
            : { name: spec.name, code: spec.code, hex: spec.hex, colors: spec.colors.map(c => ({ ...c })), autoGenerated: true };
          it.pictureColor = swatchDataUrl;
        }
        if (stagedBatchArtwork.logoDataUrl) {
          it.picture = stagedBatchArtwork.logoDataUrl;
          it.pictureIsSketch = false;
        } else {
          it.pictureIsSketch = true;
          it.picture = generateSocklinerSketchDataUrl({
            process: it.process,
            coverRemark: it.coverRemark,
            model: sh.header.model || rule.name,
            gender: it.gender
          });
        }
      }
    });
  }

  // ---- Logo memory: detect the model from a pasted logo ----
  // Each time a logo is used on a row we keep a small fingerprint of it together with the
  // sheet's Model Rule (in this browser, like Model Rules). Pasting a logo into the Quick Add
  // box compares it with that memory; a logo can belong to several models, so the user picks.
  const LOGO_LIBRARY_KEY = 'pwi_spp_sockliner_logo_library_v2'; // v2: design-only fingerprints
  const LOGO_LIBRARY_MAX = 500;
  const LOGO_FP_GRID = 32;             // design picture of 32 x 32 shades
  const LOGO_MATCH_MAX_DIST = 6;       // average shade difference in %: same design ~1-5, other designs ~8+
  const LOGO_SAME_ENTRY_DIST = 2;      // closer than this = the same logo already remembered
  try { localStorage.removeItem('pwi_spp_sockliner_logo_library_v1'); } catch (e) { /* old brightness-based memory */ }
  const newLogoId = (prefix = 'lg') => `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  // Each entry: { id, gid, h, ar, ruleId, model, thumb, t }. gid groups the copies of one logo
  // (as pasted + as cropped by the logo box) so the Logo Library shows them as one card.
  let logoLibrary = (() => {
    const raw = loadStoredJson(LOGO_LIBRARY_KEY, []);
    const list = Array.isArray(raw) ? raw.filter(e => e && typeof e.h === 'string' && e.h.length === LOGO_FP_GRID * LOGO_FP_GRID && e.ruleId) : [];
    list.forEach(e => { if (!e.id) e.id = newLogoId(); if (!e.gid) e.gid = e.id; });
    return list;
  })();
  // Logos deleted in the Logo Library: automatic learning (opening the app, imports) skips them
  const LOGO_FORGOTTEN_KEY = 'pwi_spp_sockliner_logo_forgotten_v2';
  let logoForgotten = (() => {
    const raw = loadStoredJson(LOGO_FORGOTTEN_KEY, []);
    return Array.isArray(raw) ? raw.filter(f => f && typeof f.h === 'string' && f.ruleId) : [];
  })();
  const fingerprintCache = new Map();

  function saveLogoLibrary() {
    logoLibrary.sort((a, b) => (b.t || 0) - (a.t || 0));
    logoLibrary = logoLibrary.slice(0, LOGO_LIBRARY_MAX);
    saveStoredJson(LOGO_LIBRARY_KEY, logoLibrary);
    scheduleCloudPush();
  }

  function forgetLogoEntries(entries) {
    entries.forEach(e => logoForgotten.push({ h: e.h, ruleId: e.ruleId }));
    logoForgotten = logoForgotten.slice(-300);
    saveStoredJson(LOGO_FORGOTTEN_KEY, logoForgotten);
  }

  function loadImageEl(dataUrl) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = dataUrl;
    });
  }

  // 128-bit fingerprint (horizontal + vertical gradient hash) of the logo's inked area,
  // so padding, size and JPEG noise do not matter. Returns { h, ar, w, ht, thumb } or null.
  async function computeLogoFingerprint(dataUrl) {
    if (!dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image')) return null;
    if (fingerprintCache.has(dataUrl)) return fingerprintCache.get(dataUrl);
    const img = await loadImageEl(dataUrl);
    if (!img || !img.naturalWidth || !img.naturalHeight) return null;
    const fp = fingerprintFromImage(img, 0, true, LOGO_FP_SIDE);
    if (fp) fingerprintCache.set(dataUrl, fp);
    return fp;
  }

  // Fingerprints of the logo turned back by every LOGO_ROTATE_STEP degrees, so a rotated or
  // upside-down paste still matches the way the logo was remembered.
  const LOGO_ROTATE_STEP = 3;
  const LOGO_FP_SIDE = 200;           // remembered and pasted logos are measured at the same size
  const rotatedFingerprintCache = new Map();
  // Let the page repaint and react in the middle of long work. (A message, not a timer:
  // timers are slowed to one a second once the user switches to another tab.)
  // Only pauses once the current stretch of work has run long enough to be noticed.
  let lastYieldAt = 0;
  function yieldToPage() {
    if (performance.now() - lastYieldAt < 50) return null;
    return new Promise(done => {
      const resolve = () => { lastYieldAt = performance.now(); done(); };
      const ch = new MessageChannel();
      ch.port1.onmessage = () => { ch.port1.close(); resolve(); };
      ch.port2.postMessage(0);
    });
  }

  async function computeRotatedFingerprints(dataUrl) {
    if (rotatedFingerprintCache.has(dataUrl)) return rotatedFingerprintCache.get(dataUrl);
    const img = await loadImageEl(dataUrl);
    if (!img || !img.naturalWidth || !img.naturalHeight) return [];
    const list = [];
    const bg = detectLogoBackground(img);
    for (let a = 0; a < 360; a += LOGO_ROTATE_STEP) {
      const fp = fingerprintFromImage(img, a, false, LOGO_FP_SIDE, bg);
      if (fp) list.push(fp);
      const pause = yieldToPage();
      if (pause) await pause;
    }
    if (rotatedFingerprintCache.size >= 4) rotatedFingerprintCache.delete(rotatedFingerprintCache.keys().next().value);
    rotatedFingerprintCache.set(dataUrl, list);
    return list;
  }

  // Background color of a logo image: the most common color along its edges (white, black, any color)
  function detectLogoBackground(img) {
    const scale = Math.min(1, 200 / Math.max(img.naturalWidth, img.naturalHeight));
    const W = Math.max(1, Math.round(img.naturalWidth * scale));
    const H = Math.max(1, Math.round(img.naturalHeight * scale));
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);
    ctx.drawImage(img, 0, 0, W, H);
    const d = ctx.getImageData(0, 0, W, H).data;
    const buckets = new Map();
    const add = (x, y) => {
      const i = (y * W + x) * 4;
      const key = (d[i] >> 5) * 64 + (d[i + 1] >> 5) * 8 + (d[i + 2] >> 5);
      const b = buckets.get(key) || { n: 0, r: 0, g: 0, b: 0 };
      b.n++; b.r += d[i]; b.g += d[i + 1]; b.b += d[i + 2];
      buckets.set(key, b);
    };
    for (let x = 0; x < W; x++) { add(x, 0); add(x, H - 1); }
    for (let y = 0; y < H; y++) { add(0, y); add(W - 1, y); }
    let top = null;
    buckets.forEach(b => { if (!top || b.n > top.n) top = b; });
    return top ? [Math.round(top.r / top.n), Math.round(top.g / top.n), Math.round(top.b / top.n)] : [255, 255, 255];
  }

  // The fingerprint reads only the logo's DESIGN, never its colors: every pixel that differs from
  // the background is "logo", and lines where one color meets another are kept as inner detail.
  // So the same artwork in any colorway (or light-on-dark) gives the same fingerprint.
  function fingerprintFromImage(img, angleDeg = 0, withThumb = false, maxSide = 320, bgRgb = null) {
    const bgc = bgRgb || detectLogoBackground(img);
    const bgCss = `rgb(${bgc[0]},${bgc[1]},${bgc[2]})`;
    const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
    const iw = Math.max(1, Math.round(img.naturalWidth * scale));
    const ih = Math.max(1, Math.round(img.naturalHeight * scale));
    const rad = angleDeg * Math.PI / 180;
    const W = angleDeg ? Math.ceil(Math.abs(iw * Math.cos(rad)) + Math.abs(ih * Math.sin(rad))) + 2 : iw;
    const H = angleDeg ? Math.ceil(Math.abs(iw * Math.sin(rad)) + Math.abs(ih * Math.cos(rad))) + 2 : ih;
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.fillStyle = bgCss;
    ctx.fillRect(0, 0, W, H);
    if (angleDeg) {
      // background color under the image so the rotated corners stay "background"
      ctx.save();
      ctx.translate(W / 2, H / 2);
      ctx.rotate(rad);
      ctx.fillRect(-iw / 2, -ih / 2, iw, ih);
      ctx.drawImage(img, -iw / 2, -ih / 2, iw, ih);
      ctx.restore();
    } else {
      ctx.drawImage(img, 0, 0, W, H);
    }
    const px = ctx.getImageData(0, 0, W, H).data;

    // Logo pixels = anything clearly different from the background; bounding box of those
    const ink = new Uint8Array(W * H);
    let x0 = W, y0 = H, x1 = -1, y1 = -1;
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const i = (y * W + x) * 4;
        const dr = px[i] - bgc[0], dg = px[i + 1] - bgc[1], db = px[i + 2] - bgc[2];
        if (dr * dr + dg * dg + db * db > 3600) {
          ink[y * W + x] = 1;
          if (x < x0) x0 = x; if (x > x1) x1 = x;
          if (y < y0) y0 = y; if (y > y1) y1 = y;
        }
      }
    }
    if (x1 - x0 < 6 || y1 - y0 < 6) return null;
    const bw = x1 - x0 + 1, bh = y1 - y0 + 1;

    // Design map without colors: the logo's colored parts are found, then shaded by SIZE
    // (biggest part darkest), so the same artwork in any colorway gives the same picture.
    const bins = new Map();
    let inkCount = 0;
    for (let k = 0; k < W * H; k++) {
      if (!ink[k]) continue;
      inkCount++;
      const i = k * 4;
      const key = (px[i] >> 5) * 64 + (px[i + 1] >> 5) * 8 + (px[i + 2] >> 5);
      const bn = bins.get(key) || { n: 0, r: 0, g: 0, b: 0 };
      bn.n++; bn.r += px[i]; bn.g += px[i + 1]; bn.b += px[i + 2];
      bins.set(key, bn);
    }
    const parts = [];
    Array.from(bins.values()).sort((a, b) => b.n - a.n).forEach(bn => {
      if (bn.n < inkCount * 0.04 || parts.length >= 4) return;
      const col = [bn.r / bn.n, bn.g / bn.n, bn.b / bn.n];
      const same = parts.find(pt => (pt.col[0] - col[0]) ** 2 + (pt.col[1] - col[1]) ** 2 + (pt.col[2] - col[2]) ** 2 < 3600);
      if (!same) parts.push({ col, n: 0 });
    });
    if (!parts.length) parts.push({ col: [0, 0, 0], n: 0 });
    const partOf = new Int8Array(W * H).fill(-1);
    for (let k = 0; k < W * H; k++) {
      if (!ink[k]) continue;
      const i = k * 4;
      let bestP = 0, bestD = Infinity;
      parts.forEach((pt, pi) => {
        const d = (px[i] - pt.col[0]) ** 2 + (px[i + 1] - pt.col[1]) ** 2 + (px[i + 2] - pt.col[2]) ** 2;
        if (d < bestD) { bestD = d; bestP = pi; }
      });
      partOf[k] = bestP;
      parts[bestP].n++;
    }
    const SHADES = [0, 150, 85, 205];
    const shadeOfPart = new Array(parts.length);
    parts.map((pt, pi) => [pt.n, pi]).sort((a, b) => b[0] - a[0]).forEach(([, pi], rank) => { shadeOfPart[pi] = SHADES[rank]; });

    const sc = document.createElement('canvas');
    sc.width = W; sc.height = H;
    const sctx = sc.getContext('2d');
    const map = sctx.createImageData(W, H);
    const md = map.data;
    for (let k = 0; k < W * H; k++) {
      const v = partOf[k] < 0 ? 255 : shadeOfPart[partOf[k]];
      const o = k * 4;
      md[o] = md[o + 1] = md[o + 2] = v;
      md[o + 3] = 255;
    }
    sctx.putImageData(map, 0, 0);

    const grid = (gw, gh) => {
      const g = document.createElement('canvas');
      g.width = gw * 4; g.height = gh * 4;
      const gx = g.getContext('2d', { willReadFrequently: true });
      gx.imageSmoothingEnabled = true;
      gx.imageSmoothingQuality = 'high';
      gx.drawImage(sc, x0, y0, bw, bh, 0, 0, g.width, g.height);
      const d = gx.getImageData(0, 0, g.width, g.height).data;
      const out = new Float32Array(gw * gh);
      for (let y = 0; y < g.height; y++) {
        for (let x = 0; x < g.width; x++) {
          const i = (y * g.width + x) * 4;
          out[Math.floor(y / 4) * gw + Math.floor(x / 4)] += 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
        }
      }
      return out;
    };
    // Small blurred picture of the design (24 x 24 shades 0-15), stored as hex text
    const G = LOGO_FP_GRID;
    const cells = grid(G, G);
    const full = 16 * 255;
    const dark = Array.from(cells, v => 1 - v / full);
    const blurred = dark.map((_, k) => {
      const cx = k % G, cy = Math.floor(k / G);
      let sum = 0, n = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const x = cx + dx, y = cy + dy;
        if (x < 0 || y < 0 || x >= G || y >= G) continue;
        const w = (dx === 0 && dy === 0) ? 4 : (dx === 0 || dy === 0) ? 2 : 1;
        sum += dark[y * G + x] * w; n += w;
      }
      return sum / n;
    });
    const h = blurred.map(v => Math.max(0, Math.min(15, Math.round(v * 15))).toString(16)).join('');

    if (!withThumb) return { h, ar: bw / bh };

    // Small thumbnail for the "used on" chooser
    const tS = Math.min(1, 72 / Math.max(bw, bh));
    const t = document.createElement('canvas');
    t.width = Math.max(1, Math.round(bw * tS)); t.height = Math.max(1, Math.round(bh * tS));
    const tx = t.getContext('2d');
    tx.fillStyle = bgCss;
    tx.fillRect(0, 0, t.width, t.height);
    tx.drawImage(c, x0, y0, bw, bh, 0, 0, t.width, t.height);

    return { h, ar: bw / bh, w: img.naturalWidth, ht: img.naturalHeight, thumb: t.toDataURL('image/jpeg', 0.7) };
  }

  // How different two design pictures are: average shade difference (0 = identical, 100 = opposite).
  // With shift, the pictures may also be moved by one cell to absorb small crop differences.
  function fingerprintDistance(a, b, shift = false) {
    if (a.length !== b.length) return Infinity;
    const G = LOGO_FP_GRID;
    const av = fpValues(a), bv = fpValues(b);
    let best = Infinity;
    const range = shift ? [-1, 0, 1] : [0];
    for (const dy of range) for (const dx of range) {
      let sum = 0, n = 0;
      for (let y = Math.max(0, dy); y < G + Math.min(0, dy); y++) {
        for (let x = Math.max(0, dx); x < G + Math.min(0, dx); x++) {
          sum += Math.abs(av[y * G + x] - bv[(y - dy) * G + (x - dx)]);
          n++;
        }
      }
      const d = (sum / n) * (100 / 15);
      if (d < best) best = d;
    }
    return Math.round(best * 10) / 10;
  }

  const fpValueCache = new Map();
  function fpValues(h) {
    let v = fpValueCache.get(h);
    if (!v) {
      v = new Uint8Array(h.length);
      for (let i = 0; i < h.length; i++) v[i] = parseInt(h[i], 16);
      if (fpValueCache.size > 2000) fpValueCache.clear();
      fpValueCache.set(h, v);
    }
    return v;
  }

  // Auto sketches made by this app are not logos: never remember them
  function looksLikeAppSketch(fp) {
    return fp && fp.w === 420 && (fp.ht === 390 || fp.ht === 240);
  }

  // opts.gid: group id shared by copies of one logo; opts.auto: learned automatically (opening
  // the app, imports) -> skip logos the user deleted. Deliberate use learns a deleted logo again.
  async function rememberLogoForModel(dataUrl, rule, opts = {}) {
    if (!rule?.id) return false;
    const fp = await computeLogoFingerprint(dataUrl);
    if (!fp || looksLikeAppSketch(fp)) return false;
    const isForgotten = (f) => f.ruleId === rule.id && fingerprintDistance(f.h, fp.h) <= LOGO_SAME_ENTRY_DIST;
    if (opts.auto && logoForgotten.some(isForgotten)) return false;
    if (!opts.auto && logoForgotten.some(isForgotten)) {
      logoForgotten = logoForgotten.filter(f => !isForgotten(f));
      saveStoredJson(LOGO_FORGOTTEN_KEY, logoForgotten);
    }
    const existing = logoLibrary.find(e => e.ruleId === rule.id && fingerprintDistance(e.h, fp.h) <= LOGO_SAME_ENTRY_DIST);
    if (existing) {
      existing.t = Date.now();
      existing.model = rule.name;
      if (!existing.thumb && fp.thumb) existing.thumb = fp.thumb; // picture lost: use this one
    } else {
      const id = newLogoId();
      logoLibrary.push({ id, gid: opts.gid || id, h: fp.h, ar: Math.round(fp.ar * 100) / 100, ruleId: rule.id, model: rule.name, thumb: fp.thumb, t: Date.now() });
    }
    saveLogoLibrary();
    if (!document.getElementById('logoLibraryModal')?.classList.contains('hidden')) renderLogoLibrary();
    return true;
  }

  // Remember every row logo of these sheets (skips auto sketches and sheets without a real rule)
  async function rememberWorkbookLogos(sheets, limit = 80) {
    let n = 0;
    for (const sh of sheets || []) {
      const rule = appState.modelRules.find(r => r.id === sh.modelRuleId);
      if (!rule) continue;
      for (const it of sh.items || []) {
        if (n >= limit) return;
        if (!it.picture || it.pictureIsSketch) continue;
        if (await rememberLogoForModel(it.picture, rule, { auto: true })) n++;
      }
    }
  }

  // Models whose remembered logos look like this one, best first: [{ rule, dist, entry }]
  // dataUrls: the image as pasted and, if the logo box cropped it, the cropped version too
  async function findModelsForLogo(dataUrls) {
    const fps = [];
    for (const u of new Set((Array.isArray(dataUrls) ? dataUrls : [dataUrls]).filter(Boolean))) {
      fps.push(...await computeRotatedFingerprints(u));
    }
    if (!fps.length) return [];
    const best = new Map();
    for (const e of logoLibrary.slice()) {
      const pause = yieldToPage();
      if (pause) await pause;
      const rule = appState.modelRules.find(r => r.id === e.ruleId)
        || appState.modelRules.find(r => normRuleName(r.name) === normRuleName(e.model));
      if (!rule) continue;
      // best angles without shifting, then allow one-cell shifts on the closest few
      const scored = [];
      for (const fp of fps) {
        if (e.ar && (fp.ar / e.ar > 1.35 || e.ar / fp.ar > 1.35)) continue;
        scored.push([fingerprintDistance(e.h, fp.h), fp]);
      }
      scored.sort((x, y) => x[0] - y[0]);
      let dist = Infinity;
      for (const [, fp] of scored.slice(0, 4)) {
        const d = fingerprintDistance(e.h, fp.h, true);
        if (d < dist) dist = d;
      }
      if (dist > LOGO_MATCH_MAX_DIST) continue;
      const prev = best.get(rule.id);
      if (!prev || dist < prev.dist || (dist === prev.dist && (e.t || 0) > (prev.entry.t || 0))) best.set(rule.id, { rule, dist, entry: e });
    }
    return Array.from(best.values()).sort((a, b) => a.dist - b.dist || (b.entry.t || 0) - (a.entry.t || 0));
  }

  function buildSheetForRule(rule, curSheet) {
    return {
      id: 'sheet_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      name: rule.sheetTab || rule.name,
      modelRuleId: rule.id,
      showProcessInMidRow: false,
      header: {
        companyName: 'PT  PARKLAND WORLD INDONESIA',
        companyAddr1: 'Jalan Lanud Gorda KM. 68 Desa Julang',
        companyAddr2: 'Kecamatan Cikande Kabupaten Serang',
        companyTel: 'Telp. (0254) 402-301~303, Fax (0254) 402 304',
        date: localISO(0),
        requestBy: curSheet?.header?.requestBy || safeGetRawStorage(STORAGE_KEYS.REQUESTER) || 'BRIAN TRI',
        model: rule.name,
        stage: curSheet?.header?.stage || 'GTM 2',
        season: curSheet?.header?.season || 'S1-28',
        department: 'DEVELOPMENT - NEW BALANCE',
        xfd: localISO(7)
      },
      items: []
    };
  }

  // Use this model for the logo: an empty sheet switches model; a sheet that already has rows
  // of another model is left alone and we go to (or open) a tab for the chosen model.
  function useModelForStagedLogo(ruleId, { auto = false } = {}) {
    const rule = appState.modelRules.find(r => r.id === ruleId);
    const sh = getActiveSheet();
    if (!rule || !sh) return;
    // Colors change from season to season, so only the model is taken from the match, never a colorway
    if (sh.modelRuleId === rule.id) {
      renderLogoModelMatches();
      return;
    }
    const snap = snapshotWorkbook();
    let msg;
    if (!(sh.items || []).length) {
      sh.modelRuleId = rule.id;
      sh.header.model = rule.name;
      sh.name = rule.sheetTab || rule.name;
      msg = `${auto ? 'Logo matched' : 'Using'} model "${rule.name}" on this sheet`;
    } else {
      const tabIdx = appState.sheets.findIndex(s => s.modelRuleId === rule.id);
      if (tabIdx >= 0) {
        appState.activeSheetIdx = tabIdx;
        msg = `${auto ? 'Logo matched' : 'Using'} "${rule.name}" — switched to its tab`;
      } else {
        appState.sheets.push(buildSheetForRule(rule, sh));
        appState.activeSheetIdx = appState.sheets.length - 1;
        msg = `${auto ? 'Logo matched' : 'Using'} "${rule.name}" — opened a new tab for it`;
      }
    }
    renderAll();
    renderLogoModelMatches();
    offerUndo(msg, snap, 'success');
  }

  let logoModelMatches = [];
  let logoMatchToken = 0;

  function renderLogoModelMatches() {
    const box = document.getElementById('logoModelMatchBox');
    if (!box) return;
    if (!logoModelMatches.length || !stagedBatchArtwork.logoDataUrl) {
      box.classList.add('hidden');
      box.innerHTML = '';
      return;
    }
    const activeId = getActiveSheet()?.modelRuleId;
    box.innerHTML = `
      <span class="logo-match-title">${logoModelMatches.length > 1 ? 'Logo used on these models — pick one:' : 'Logo used before on:'}</span>
      ${logoModelMatches.map(m => `
        <button type="button" class="logo-match-chip${m.rule.id === activeId ? ' is-active' : ''}" data-logo-match-rule="${escHtml(m.rule.id)}"
          title="${escHtml(`Use model ${m.rule.name}`)}">
          ${m.entry.thumb ? `<img src="${escHtml(m.entry.thumb)}" alt="" />` : ''}
          <span>${escHtml(m.rule.name)}</span>${m.rule.id === activeId ? '<span class="logo-match-check">✓</span>' : ''}
        </button>`).join('')}
      <button type="button" class="logo-match-manage" data-logo-match-manage title="See, move or delete saved logos">Logo Library</button>
      <button type="button" class="logo-match-dismiss" data-logo-match-dismiss title="Hide">✕</button>`;
    box.classList.remove('hidden');
  }

  let logoDetectPending = null; // model detection still running for the staged logo

  function detectModelForStagedLogo(dataUrl, pastedDataUrl) {
    const run = runLogoDetection(dataUrl, pastedDataUrl).catch(err => console.warn('Logo detection failed:', err));
    logoDetectPending = run;
    run.then(() => { if (logoDetectPending === run) logoDetectPending = null; });
    return run;
  }

  async function runLogoDetection(dataUrl, pastedDataUrl) {
    const token = ++logoMatchToken;
    logoModelMatches = [];
    renderLogoModelMatches();
    if (!dataUrl || !logoLibrary.length) return;
    const matches = await findModelsForLogo([pastedDataUrl, dataUrl]);
    if (token !== logoMatchToken || stagedBatchArtwork.logoDataUrl !== dataUrl) return;
    logoModelMatches = matches;
    renderLogoModelMatches();
    // One model: use it right away (with Undo). Several: the user picks from the chips.
    if (matches.length === 1) useModelForStagedLogo(matches[0].rule.id, { auto: true });
  }

  document.getElementById('logoModelMatchBox')?.addEventListener('click', (e) => {
    if (e.target.closest('[data-logo-match-manage]')) {
      openLogoLibrary();
      return;
    }
    if (e.target.closest('[data-logo-match-dismiss]')) {
      logoModelMatches = [];
      renderLogoModelMatches();
      return;
    }
    const chip = e.target.closest('[data-logo-match-rule]');
    if (chip) useModelForStagedLogo(chip.dataset.logoMatchRule);
  });

  // ---- Logo Library screen: see, move, delete and add remembered logos ----
  function logoLibraryGroups() {
    const byGid = new Map();
    logoLibrary.forEach(e => {
      const g = byGid.get(e.gid) || { gid: e.gid, entries: [], t: 0 };
      g.entries.push(e);
      g.t = Math.max(g.t, e.t || 0);
      byGid.set(e.gid, g);
    });
    return Array.from(byGid.values()).sort((a, b) => b.t - a.t);
  }

  function snapshotLogoMemory() {
    return { lib: deepClone(logoLibrary), forgotten: deepClone(logoForgotten) };
  }

  function offerLogoUndo(msg, snap) {
    showToast(msg, 'success', {
      actionLabel: 'Undo',
      onAction: () => {
        // restored logos get a new time so the team copy (deleted / moved) is put back too
        const nowList = new Map(logoLibrary.map(e => [e.id, JSON.stringify(e)]));
        const t = Date.now();
        snap.lib.forEach(e => { if (nowList.get(e.id) !== JSON.stringify(e)) e.t = t; });
        if (cloudSync) {
          const back = new Set(snap.lib.map(e => e.id));
          cloudSync.state.tombstones = cloudSync.state.tombstones.filter(tb => !back.has(tb.id));
          saveCloudState();
        }
        logoLibrary = snap.lib;
        logoForgotten = snap.forgotten;
        saveLogoLibrary();
        saveStoredJson(LOGO_FORGOTTEN_KEY, logoForgotten);
        renderLogoLibrary();
        showToast('Undone — logos restored.', 'success');
      }
    });
  }

  function deleteLogoGroups(gids) {
    const set = new Set(gids);
    const gone = logoLibrary.filter(e => set.has(e.gid));
    if (!gone.length) return 0;
    forgetLogoEntries(gone);
    if (cloudSync) {
      const t = Date.now();
      gone.forEach(e => {
        const rule = appState.modelRules.find(r => r.id === e.ruleId);
        cloudSync.state.tombstones.push({ id: e.id, gid: e.gid, h: e.h, ar: e.ar, model: rule ? rule.name : e.model, t });
      });
      saveCloudState();
    }
    logoLibrary = logoLibrary.filter(e => !set.has(e.gid));
    saveLogoLibrary();
    return new Set(gone.map(e => e.gid)).size;
  }

  function fmtLogoDate(t) {
    if (!t) return '';
    const d = new Date(t);
    return `${d.getDate()} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()]} ${d.getFullYear()}`;
  }

  function renderLogoLibrary() {
    const body = document.getElementById('logoLibraryBody');
    if (!body) return;
    const groups = logoLibraryGroups();
    const rules = appState.modelRules;
    const modelOptions = (selId) => rules.map(r => `<option value="${escHtml(r.id)}"${r.id === selId ? ' selected' : ''}>${escHtml(r.name)}</option>`).join('');

    const addSel = document.getElementById('logoLibAddModelSel');
    if (addSel) {
      const keep = addSel.value || getActiveSheet()?.modelRuleId;
      addSel.innerHTML = modelOptions(rules.some(r => r.id === keep) ? keep : rules[0]?.id);
    }

    const sections = [];
    rules.forEach(r => {
      const gs = groups.filter(g => g.entries[0].ruleId === r.id);
      if (gs.length) sections.push({ title: r.name, ruleId: r.id, groups: gs, orphan: false });
    });
    const orphanGroups = groups.filter(g => !rules.some(r => r.id === g.entries[0].ruleId));
    if (orphanGroups.length) sections.push({ title: 'Model no longer exists', ruleId: '', groups: orphanGroups, orphan: true });

    const foot = document.getElementById('logoLibraryFootNote');
    if (foot) {
      foot.textContent = cloudSync
        ? `Shared with everyone using this app (team sync${cloudSync.status === 'ok' ? '' : ' — offline right now, changes are sent when it is back'}). A deleted logo is deleted for everyone.`
        : 'Saved in this browser only. A deleted logo is not learned again from your saved work or imports, only when you use it on rows again.';
    }
    const sub = document.getElementById('logoLibrarySub');
    if (sub) {
      sub.textContent = groups.length
        ? `${groups.length} logo${groups.length !== 1 ? 's' : ''} for ${sections.filter(s => !s.orphan).length} model${sections.filter(s => !s.orphan).length !== 1 ? 's' : ''}. Pasting one of them into Quick Add picks its model.`
        : 'Logos the app remembers for each model. Pasting one of them into Quick Add picks its model.';
    }

    if (!groups.length) {
      body.innerHTML = `<div class="logo-lib-empty">
        <strong>No logos saved yet.</strong>
        <span>A logo is saved with its model when you generate rows with a pasted logo, paste a logo into a row's Picture box, or import an SPP Excel file. You can also add one above.</span>
      </div>`;
      return;
    }

    body.innerHTML = sections.map(sec => `
      <section class="logo-lib-section" data-logo-lib-rule="${escHtml(sec.ruleId)}">
        <div class="logo-lib-section-head">
          <h4>${escHtml(sec.title)} <span class="logo-lib-count">${sec.groups.length} logo${sec.groups.length !== 1 ? 's' : ''}</span></h4>
          <button type="button" class="btn btn-danger-soft btn-xs" data-logo-lib-clear="${escHtml(sec.orphan ? '__orphan__' : sec.ruleId)}">Delete all</button>
        </div>
        <div class="logo-lib-grid">
          ${sec.groups.map(g => {
            const e = g.entries[0];
            return `
            <div class="logo-lib-card" data-logo-lib-gid="${escHtml(g.gid)}">
              <div class="logo-lib-thumb">${e.thumb ? `<img src="${escHtml(e.thumb)}" alt="Saved logo" />` : '<span class="logo-lib-nothumb" title="The design is saved; its preview picture comes back the next time this logo is used">No preview</span>'}</div>
              <div class="logo-lib-meta">${sec.orphan ? `Was: ${escHtml(e.model || '?')} · ` : ''}Saved ${escHtml(fmtLogoDate(g.t))}</div>
              <div class="logo-lib-actions">
                <span class="logo-lib-label">Model</span>
                <select class="field-select logo-lib-move" data-logo-lib-move="${escHtml(g.gid)}" aria-label="Move logo to model" title="Move this logo to another model">
                  ${sec.orphan ? '<option value="" selected>Move to…</option>' : ''}${modelOptions(sec.orphan ? '' : e.ruleId)}
                </select>
                <button type="button" class="btn btn-danger-soft btn-xs" data-logo-lib-delete="${escHtml(g.gid)}" title="Delete this logo">Delete</button>
              </div>
            </div>`;
          }).join('')}
        </div>
      </section>`).join('');
  }

  function openLogoLibrary() {
    closeSupplierPopover();
    renderLogoLibrary();
    document.getElementById('logoLibraryModal').classList.remove('hidden');
    document.getElementById('closeLogoLibraryBtn')?.focus();
  }

  function closeLogoLibrary() {
    document.getElementById('logoLibraryModal').classList.add('hidden');
    // the chooser under Quick Add may point at a logo that was moved or deleted
    if (stagedBatchArtwork.logoDataUrl) detectModelForStagedLogo(stagedBatchArtwork.logoDataUrl, stagedBatchArtwork.pastedDataUrl);
  }

  async function addLogoToLibraryByHand(dataUrl) {
    const rule = appState.modelRules.find(r => r.id === document.getElementById('logoLibAddModelSel')?.value);
    if (!rule) return;
    const ok = await rememberLogoForModel(dataUrl, rule, { gid: newLogoId('lgg') });
    renderLogoLibrary();
    if (ok) showToast(`Logo saved for ${rule.name}`, 'success');
    else showToast('Could not read a logo in that image (it is empty, or an auto sketch).', 'warning');
  }

  (function initLogoLibraryEvents() {
    const modal = document.getElementById('logoLibraryModal');
    if (!modal) return;
    document.getElementById('openLogoLibraryBtn')?.addEventListener('click', openLogoLibrary);
    document.getElementById('closeLogoLibraryBtn').addEventListener('click', closeLogoLibrary);
    document.getElementById('doneLogoLibraryBtn').addEventListener('click', closeLogoLibrary);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeLogoLibrary(); });

    const body = document.getElementById('logoLibraryBody');
    body.addEventListener('click', (e) => {
      const del = e.target.closest('[data-logo-lib-delete]');
      if (del) {
        const snap = snapshotLogoMemory();
        deleteLogoGroups([del.dataset.logoLibDelete]);
        renderLogoLibrary();
        offerLogoUndo('Logo deleted', snap);
        return;
      }
      const clr = e.target.closest('[data-logo-lib-clear]');
      if (clr) {
        const key = clr.dataset.logoLibClear;
        const gs = logoLibraryGroups().filter(g => key === '__orphan__'
          ? !appState.modelRules.some(r => r.id === g.entries[0].ruleId)
          : g.entries[0].ruleId === key);
        const name = key === '__orphan__' ? 'deleted models' : (getRuleById(key)?.name || 'this model');
        if (!gs.length || !window.confirm(`Delete all ${gs.length} saved logo(s) of ${name}?`)) return;
        const snap = snapshotLogoMemory();
        deleteLogoGroups(gs.map(g => g.gid));
        renderLogoLibrary();
        offerLogoUndo(`Deleted ${gs.length} logo(s) of ${name}`, snap);
      }
    });
    body.addEventListener('change', (e) => {
      const sel = e.target.closest('[data-logo-lib-move]');
      if (!sel || !sel.value) return;
      const rule = appState.modelRules.find(r => r.id === sel.value);
      const entries = logoLibrary.filter(x => x.gid === sel.dataset.logoLibMove);
      if (!rule || !entries.length) return;
      const snap = snapshotLogoMemory();
      // don't learn it back for the old model from saved rows of that model
      forgetLogoEntries(entries.filter(x => x.ruleId !== rule.id));
      const movedAt = Date.now();
      entries.forEach(x => { x.ruleId = rule.id; x.model = rule.name; x.t = movedAt; });
      saveLogoLibrary();
      renderLogoLibrary();
      offerLogoUndo(`Logo moved to ${rule.name}`, snap);
    });

    const zone = document.getElementById('logoLibAddZone');
    const fileInp = document.getElementById('logoLibAddFileInput');
    document.getElementById('logoLibAddFileBtn').addEventListener('click', (e) => { e.stopPropagation(); fileInp.click(); });
    fileInp.addEventListener('change', () => {
      const f = fileInp.files?.[0];
      fileInp.value = '';
      if (f) loadValidatedImageFile(f, addLogoToLibraryByHand);
    });
    zone.addEventListener('paste', (e) => {
      for (const ci of e.clipboardData?.items || []) {
        if (ci.type && ci.type.startsWith('image/')) {
          e.preventDefault();
          loadValidatedImageFile(ci.getAsFile(), addLogoToLibraryByHand);
          return;
        }
      }
    });
    zone.addEventListener('dragover', (e) => { e.preventDefault(); zone.classList.add('drag-active'); });
    zone.addEventListener('dragleave', () => zone.classList.remove('drag-active'));
    zone.addEventListener('drop', (e) => {
      e.preventDefault();
      zone.classList.remove('drag-active');
      const f = e.dataTransfer?.files?.[0];
      if (f) loadValidatedImageFile(f, addLogoToLibraryByHand);
    });
  })();

  // ---- Team sync: saved logos and Model Rules shared through Firebase Cloud Firestore ----
  // Settings come from cloud-config.js; with no projectId nothing leaves this browser.
  // Logos: one document per logo copy (id = local id). Model Rules: one document per model
  // name (rule ids stay local). Newest change wins; deletes are kept as deleted = true.
  // Only changes made in this app are pushed, so an old offline file that writes its own copy
  // of the rules at startup never overwrites the team's newer rules.
  var cloudSync = null;
  (function initCloudSync() {
    const cfg = window.PWI_CLOUD_CONFIG || {};
    const projectId = String(cfg.projectId || '').trim();
    if (!projectId || typeof fetch !== 'function') return;
    const host = String(cfg.endpoint || 'https://firestore.googleapis.com').replace(/\/+$/, '');
    const docsPath = `projects/${projectId}/databases/(default)/documents`;
    const STATE_KEY = 'pwi_spp_cloud_sync_v1';
    const stored = loadStoredJson(STATE_KEY, {});
    cloudSync = {
      docsPath,
      base: `${host}/v1/${docsPath}`,
      keyQs: cfg.apiKey ? `?key=${encodeURIComponent(String(cfg.apiKey).trim())}` : '',
      STATE_KEY,
      state: {
        lastLogoSt: stored.lastLogoSt || '1970-01-01T00:00:00Z',
        pushedLogos: stored.pushedLogos && typeof stored.pushedLogos === 'object' ? stored.pushedLogos : {},
        tombstones: Array.isArray(stored.tombstones) ? stored.tombstones : [],
        dirtyRules: stored.dirtyRules && typeof stored.dirtyRules === 'object' ? stored.dirtyRules : {}
      },
      lastRulesByKey: null,   // set right below: rules as loaded, so only in-app edits count as changes
      ready: false,        // first pull done: only then are local-only changes pushed
      busy: false,
      again: false,
      applyingRemote: false,
      status: 'starting',
      lastOk: 0,
      timer: null,
      pushTimer: null
    };
    cloudSync.lastRulesByKey = JSON.parse(JSON.stringify(rulesByCloudKey(appState.modelRules)));
  })();

  function saveCloudState() {
    if (!cloudSync) return;
    saveStoredJson(cloudSync.STATE_KEY, cloudSync.state);
  }

  function ruleCloudKey(name) {
    return 'm_' + normRuleName(name).replace(/[^A-Z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 100);
  }

  function ruleCloudData(rule) {
    const copy = { ...rule };
    delete copy.id;
    return JSON.stringify(copy);
  }

  function rulesByCloudKey(list) {
    const map = {};
    (list || []).forEach(r => { if (r && normRuleName(r.name)) map[ruleCloudKey(r.name)] = r; });
    return map;
  }

  // Called by saveStoredJson whenever the app itself saves Model Rules
  function onModelRulesSaved(list) {
    if (!cloudSync || cloudSync.applyingRemote) return;
    const now = rulesByCloudKey(list);
    const before = cloudSync.lastRulesByKey || {};
    const t = Date.now();
    Object.keys(now).forEach(k => {
      if (!before[k] || ruleCloudData(before[k]) !== ruleCloudData(now[k])) cloudSync.state.dirtyRules[k] = { t };
    });
    let renamedLogos = false;
    Object.keys(before).forEach(k => {
      if (now[k]) return;
      cloudSync.state.dirtyRules[k] = { t, deleted: true, name: before[k].name };
      // renamed (same rule, new name): move its logos to the new name for everyone
      const renamed = Object.values(now).find(r => r.id === before[k].id);
      if (renamed) {
        logoLibrary.forEach(e => {
          if (e.ruleId === renamed.id) { e.model = renamed.name; e.t = t; renamedLogos = true; }
        });
      }
    });
    if (renamedLogos) saveLogoLibrary();
    cloudSync.lastRulesByKey = JSON.parse(JSON.stringify(now));
    saveCloudState();
    scheduleCloudPush();
  }

  // Firestore REST value helpers
  const fsStr = (v) => ({ stringValue: String(v ?? '') });
  const fsInt = (v) => ({ integerValue: String(Math.round(Number(v) || 0)) });
  const fsNum = (v) => ({ doubleValue: Number(v) || 0 });
  const fsBool = (v) => ({ booleanValue: Boolean(v) });
  function fsRead(fields, name) {
    const f = fields?.[name];
    if (!f) return undefined;
    if ('stringValue' in f) return f.stringValue;
    if ('integerValue' in f) return Number(f.integerValue);
    if ('doubleValue' in f) return Number(f.doubleValue);
    if ('booleanValue' in f) return f.booleanValue;
    if ('timestampValue' in f) return f.timestampValue;
    return undefined;
  }

  async function cloudFetch(path, body) {
    const res = await fetch(`${cloudSync.base}${path}${cloudSync.keyQs}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    if (!res.ok) {
      let msg = `HTTP ${res.status}`;
      let raw = '';
      try { raw = await res.text(); msg = JSON.parse(raw)?.error?.message || msg; } catch (e) { /* not JSON */ }
      const err = new Error(msg);
      err.status = res.status;
      err.reason = '';
      try { err.reason = (JSON.parse(raw)?.error?.details || []).map(d => d.reason).filter(Boolean).join(' '); } catch (e) { /* not JSON */ }
      throw err;
    }
    return res.json();
  }

  async function cloudCommit(writes) {
    // Small batches; if a batch is refused, retry one by one so one bad document can't block the rest
    const failed = [];
    for (let i = 0; i < writes.length; i += 40) {
      const batch = writes.slice(i, i + 40);
      try {
        await cloudFetch(':commit', { writes: batch.map(w => w.write) });
        batch.forEach(w => w.onOk());
      } catch (err) {
        if (!err.status || err.status >= 500 || err.status === 429) throw err;   // offline / server trouble
        for (const w of batch) {
          try { await cloudFetch(':commit', { writes: [w.write] }); w.onOk(); } catch (e2) {
            if (!e2.status || e2.status >= 500 || e2.status === 429) throw e2;
            failed.push(w);
          }
        }
      }
    }
    if (failed.length) console.warn(`Team sync: ${failed.length} change(s) refused by the database rules.`);
  }

  function cloudWrite(collection, id, fields) {
    return {
      update: { name: `${cloudSync.docsPath}/${collection}/${id}`, fields },
      updateTransforms: [{ fieldPath: 'st', setToServerValue: 'REQUEST_TIME' }]
    };
  }

  async function cloudQueryAll(collection, sinceIso) {
    const out = [];
    let since = sinceIso;
    for (let page = 0; page < 50; page++) {
      const rows = await cloudFetch(':runQuery', {
        structuredQuery: {
          from: [{ collectionId: collection }],
          where: { fieldFilter: { field: { fieldPath: 'st' }, op: 'GREATER_THAN', value: { timestampValue: since } } },
          orderBy: [{ field: { fieldPath: 'st' }, direction: 'ASCENDING' }],
          limit: 300
        }
      });
      const docs = (rows || []).map(r => r.document).filter(Boolean);
      out.push(...docs);
      if (docs.length < 300) break;
      since = fsRead(docs[docs.length - 1].fields, 'st');
    }
    return out;
  }

  function resolveRuleForModelName(name) {
    return appState.modelRules.find(r => normRuleName(r.name) === normRuleName(name)) || null;
  }

  // Logos whose model arrived later (or was renamed) get linked to the local rule by name
  function relinkLogoEntries() {
    let changed = false;
    logoLibrary.forEach(e => {
      if (appState.modelRules.some(r => r.id === e.ruleId)) return;
      const r = resolveRuleForModelName(e.model);
      if (r) { e.ruleId = r.id; changed = true; }
    });
    return changed;
  }

  function applyRemoteRules(docs) {
    if (!document.getElementById('modelRulesModal')?.classList.contains('hidden')) return false; // not while editing rules
    const local = rulesByCloudKey(appState.modelRules);
    let changed = false;
    docs.forEach(doc => {
      const key = doc.name.split('/').pop();
      const t = fsRead(doc.fields, 't') || 0;
      const deleted = fsRead(doc.fields, 'deleted') === true;
      const dirty = cloudSync.state.dirtyRules[key];
      if (dirty) {
        if (t > dirty.t) delete cloudSync.state.dirtyRules[key];   // someone saved later: theirs wins
        else return;                                                // ours is newer: it will be pushed
      }
      if (deleted) {
        if (local[key]) {
          appState.modelRules = appState.modelRules.filter(r => r !== local[key]);
          delete local[key];
          changed = true;
        }
        return;
      }
      const data = fsRead(doc.fields, 'data');
      let parsed;
      try { parsed = JSON.parse(data); } catch (e) { return; }
      if (!parsed || !normRuleName(parsed.name)) return;
      if (local[key] && ruleCloudData(local[key]) === data) return;
      const id = local[key]?.id || `rule_team_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
      const merged = { ...parsed, id };
      if (local[key]) appState.modelRules = appState.modelRules.map(r => (r === local[key] ? merged : r));
      else appState.modelRules.push(merged);
      local[key] = merged;
      changed = true;
    });
    // Local rules the team doesn't have yet (made before sync was set up): share them
    const remoteKeys = new Set(docs.map(d => d.name.split('/').pop()));
    Object.keys(local).forEach(k => {
      if (!remoteKeys.has(k) && !cloudSync.state.dirtyRules[k]) cloudSync.state.dirtyRules[k] = { t: Date.now() };
    });
    if (changed) {
      appState.modelRules = sanitizeModelRules(appState.modelRules);
      appState.sheets.forEach(sh => {
        if (!appState.modelRules.some(r => r.id === sh.modelRuleId)) {
          const byName = resolveRuleForModelName(sh.header?.model || sh.name);
          sh.modelRuleId = (byName || appState.modelRules[0]).id;
        }
      });
      cloudSync.applyingRemote = true;
      try { saveStoredJson(STORAGE_KEYS.MODEL_RULES, appState.modelRules); } finally { cloudSync.applyingRemote = false; }
    }
    return changed;
  }

  function applyRemoteLogos(docs) {
    let changed = false;
    docs.forEach(doc => {
      const id = doc.name.split('/').pop();
      const t = fsRead(doc.fields, 't') || 0;
      const deleted = fsRead(doc.fields, 'deleted') === true;
      const model = fsRead(doc.fields, 'model') || '';
      const idx = logoLibrary.findIndex(e => e.id === id);
      const local = idx >= 0 ? logoLibrary[idx] : null;
      if (local && (local.t || 0) > t) return;                      // our change is newer
      if (!local) {
        // deleted here (waiting to be sent, or after we last saw this version): don't bring it back
        if (cloudSync.state.tombstones.some(tb => tb.id === id && tb.t >= t)) return;
        const seen = cloudSync.state.pushedLogos[id];
        if (!deleted && seen !== undefined && seen >= t) return;
      }
      if (deleted) {
        if (local) { logoLibrary.splice(idx, 1); changed = true; }
        const h = fsRead(doc.fields, 'h');
        const rule = resolveRuleForModelName(model);
        if (h && rule && !logoForgotten.some(f => f.h === h && f.ruleId === rule.id)) {
          logoForgotten.push({ h, ruleId: rule.id });
          logoForgotten = logoForgotten.slice(-300);
          saveStoredJson(LOGO_FORGOTTEN_KEY, logoForgotten);
        }
        cloudSync.state.pushedLogos[id] = t;
        return;
      }
      const h = fsRead(doc.fields, 'h');
      if (typeof h !== 'string' || h.length !== LOGO_FP_GRID * LOGO_FP_GRID) return;
      const rule = resolveRuleForModelName(model);
      const entry = {
        id,
        gid: fsRead(doc.fields, 'gid') || id,
        h,
        ar: fsRead(doc.fields, 'ar') || 1,
        ruleId: rule ? rule.id : `team:${normRuleName(model)}`,
        model,
        thumb: fsRead(doc.fields, 'thumb') || '',
        t
      };
      if (local && local.ruleId !== entry.ruleId) {
        // moved by someone else: like a local move, don't learn it back for the old model
        forgetLogoEntries([{ h: local.h, ruleId: local.ruleId }]);
      }
      // Picture missing in the team copy but still here: keep ours and send it back
      const refillThumb = !entry.thumb && local?.thumb && local.h === entry.h;
      if (refillThumb) entry.thumb = local.thumb;
      // Brought back after a delete: allow it to be learned again for this model
      if (logoForgotten.some(f => f.h === h && f.ruleId === entry.ruleId)) {
        logoForgotten = logoForgotten.filter(f => !(f.h === h && f.ruleId === entry.ruleId));
        saveStoredJson(LOGO_FORGOTTEN_KEY, logoForgotten);
      }
      if (local) logoLibrary[idx] = entry; else logoLibrary.push(entry);
      if (refillThumb) delete cloudSync.state.pushedLogos[id];
      else cloudSync.state.pushedLogos[id] = t;
      changed = true;
    });
    return changed;
  }

  function collectCloudWrites() {
    const writes = [];
    const st = cloudSync.state;
    // Model Rules changed in this app
    const local = rulesByCloudKey(appState.modelRules);
    Object.entries(st.dirtyRules).forEach(([key, d]) => {
      const rule = local[key];
      const deleted = !rule;
      writes.push({
        write: cloudWrite('modelRules', key, {
          name: fsStr(rule ? rule.name : (d.name || key)),
          data: fsStr(rule ? ruleCloudData(rule) : ''),
          t: fsInt(d.t),
          deleted: fsBool(deleted)
        }),
        onOk: () => { if (st.dirtyRules[key] && st.dirtyRules[key].t === d.t) delete st.dirtyRules[key]; }
      });
    });
    // Logos added, moved or re-used here
    logoLibrary.forEach(e => {
      if (st.pushedLogos[e.id] === e.t) return;
      const rule = appState.modelRules.find(r => r.id === e.ruleId);
      const model = rule ? rule.name : e.model;
      if (!model) return;
      const t = e.t || Date.now();
      writes.push({
        write: cloudWrite('logos', e.id, {
          gid: fsStr(e.gid || e.id), h: fsStr(e.h), ar: fsNum(e.ar), model: fsStr(model),
          thumb: fsStr(e.thumb || ''), t: fsInt(t), deleted: fsBool(false)
        }),
        onOk: () => { st.pushedLogos[e.id] = t; }
      });
    });
    // Logos deleted here
    st.tombstones.forEach(tb => {
      writes.push({
        write: cloudWrite('logos', tb.id, {
          gid: fsStr(tb.gid || tb.id), h: fsStr(tb.h), ar: fsNum(tb.ar), model: fsStr(tb.model || ''),
          thumb: fsStr(''), t: fsInt(tb.t), deleted: fsBool(true)
        }),
        onOk: () => {
          st.tombstones = st.tombstones.filter(x => x !== tb);
          st.pushedLogos[tb.id] = tb.t;
        }
      });
    });
    return writes;
  }

  // Plain-language cause of a failed sync, for the "Team sync offline" pill
  function explainCloudError(err) {
    const msg = String(err?.message || err || '');
    const all = `${msg} ${err?.reason || ''}`;
    if (!err?.status) return navigator.onLine === false
      ? 'This computer is not connected to the internet.'
      : 'The team database could not be reached (no internet, or the network blocks Google services).';
    if (/does not exist|NOT_FOUND/i.test(all) || err.status === 404) return 'The Firestore database has not been created yet (Firebase console > Build > Firestore Database > Create database).';
    if (/ACCESS_DENIED|denied on the service/i.test(all)) return 'Firebase doesn\'t know a database for this project. Check that projectId in cloud-config.js is the exact Project ID (Project settings > General; it can end in extra letters/numbers) and that the Firestore database has been created.';
    if (/insufficient permissions/i.test(all)) return 'The database rules are not set yet (Firestore Database > Rules: paste firestore.rules and click Publish).';
    if (/SERVICE_DISABLED|has not been used|is disabled/i.test(all)) return 'The Cloud Firestore API is turned off for this project (create the Firestore database in the Firebase console, then wait a few minutes).';
    if (/API_KEY_INVALID|API key not valid/i.test(all)) return 'The apiKey in cloud-config.js is not valid.';
    if (/REFERRER_BLOCKED|referer/i.test(all)) return 'The API key only allows certain websites (Google Cloud console > Credentials: remove the website restriction).';
    if (/API_KEY_SERVICE_BLOCKED|blocked/i.test(all)) return 'The API key is not allowed to use Cloud Firestore (Google Cloud console > Credentials: add Cloud Firestore API to the key).';
    if (err.status === 429) return 'The free daily limit was reached; it resets tomorrow.';
    return `The team database refused the request (${msg.replace(/\.$/, "")}).`;
  }

  function setCloudStatus(status) {
    if (!cloudSync) return;
    cloudSync.status = status;
    const pill = document.getElementById('cloudStatusPill');
    if (!pill) return;
    pill.classList.remove('hidden', 'is-error', 'is-busy');
    const ago = cloudSync.lastOk ? new Date(cloudSync.lastOk).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
    if (status === 'syncing') {
      pill.textContent = 'Team sync…';
      pill.classList.add('is-busy');
    } else if (status === 'ok') {
      pill.textContent = 'Team sync on';
      pill.title = `Saved logos and Model Rules are shared with everyone using this app. Last synced ${ago}.`;
    } else {
      pill.textContent = 'Team sync offline';
      pill.classList.add('is-error');
      pill.title = `${cloudSync.lastError || 'Can\'t reach the team database.'} Click for details. Your changes are kept and sent when it's back.`;
    }
  }

  // Pull the team's changes, then push ours
  async function runCloudSync() {
    if (!cloudSync) return;
    if (cloudSync.busy) { cloudSync.again = true; return; }
    cloudSync.busy = true;
    setCloudStatus('syncing');
    try {
      if (!cloudSync.lastRulesByKey) cloudSync.lastRulesByKey = JSON.parse(JSON.stringify(rulesByCloudKey(appState.modelRules)));
      const [ruleDocs, logoDocs] = await Promise.all([
        cloudQueryAll('modelRules', '1970-01-01T00:00:00Z'),          // few documents: always read all
        cloudQueryAll('logos', cloudSync.state.lastLogoSt)
      ]);
      const rulesChanged = applyRemoteRules(ruleDocs);
      if (rulesChanged) cloudSync.lastRulesByKey = JSON.parse(JSON.stringify(rulesByCloudKey(appState.modelRules)));
      let logosChanged = applyRemoteLogos(logoDocs);
      if (relinkLogoEntries()) logosChanged = true;
      if (logoDocs.length) {
        // step back a minute so a document saved at nearly the same moment is never skipped
        const newest = fsRead(logoDocs[logoDocs.length - 1].fields, 'st');
        const back = new Date(Date.parse(newest) - 60000).toISOString();
        if (back > cloudSync.state.lastLogoSt) cloudSync.state.lastLogoSt = back;
      }
      if (logosChanged) {
        cloudSync.applyingRemote = true;
        try { saveLogoLibrary(); } finally { cloudSync.applyingRemote = false; }
      }
      cloudSync.ready = true;
      await cloudCommit(collectCloudWrites());
      // forget push records of logos that are gone
      const ids = new Set(logoLibrary.map(e => e.id));
      Object.keys(cloudSync.state.pushedLogos).forEach(id => { if (!ids.has(id) && !cloudSync.state.tombstones.some(tb => tb.id === id)) delete cloudSync.state.pushedLogos[id]; });
      saveCloudState();
      cloudSync.lastOk = Date.now();
      cloudSync.lastError = '';
      setCloudStatus('ok');
      if (rulesChanged) {
        renderAll();
        if (!document.getElementById('learnRuleModal')?.classList.contains('hidden')) { /* keep the open preview as is */ }
      }
      if ((rulesChanged || logosChanged) && !document.getElementById('logoLibraryModal')?.classList.contains('hidden')) renderLogoLibrary();
    } catch (err) {
      cloudSync.lastError = explainCloudError(err);
      console.warn('Team sync failed:', err?.status || '', err?.message || err, err?.reason || '');
      saveCloudState();
      setCloudStatus('error');
    } finally {
      cloudSync.busy = false;
      if (cloudSync.again) {
        cloudSync.again = false;
        setTimeout(runCloudSync, 300);
      }
    }
  }

  function scheduleCloudPush() {
    if (!cloudSync || cloudSync.applyingRemote || !cloudSync.ready) return;
    clearTimeout(cloudSync.pushTimer);
    cloudSync.pushTimer = setTimeout(runCloudSync, 800);
  }

  function startCloudSync() {
    if (!cloudSync) return;
    const pill = document.getElementById('cloudStatusPill');
    if (pill) {
      pill.style.cursor = 'pointer';
      pill.addEventListener('click', () => {
        if (cloudSync.status === 'error') showToast(`Team sync offline: ${cloudSync.lastError} Trying again now…`, 'warning', { duration: 12000 });
        else if (cloudSync.status === 'ok') showToast('Team sync on: saved logos and Model Rules are shared with everyone using this app.', 'info');
        runCloudSync();
      });
    }
    setCloudStatus('syncing');
    runCloudSync();
    cloudSync.timer = setInterval(() => { if (document.visibilityState === 'visible') runCloudSync(); }, 3 * 60 * 1000);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') runCloudSync(); });
    window.addEventListener('online', () => runCloudSync());
  }

  // ---- Inline Sheet Color Swatch Editor Popover ----
  let activeSwatchEditIdx = null;
  // Colors being edited (1-4) and which one the Name / Code / Hex fields show
  let swEditColors = [];
  let swEditSel = 0;

  // Copy the fields into the selected color
  function readSwatchEditorFields() {
    const c = swEditColors[swEditSel];
    if (!c) return;
    // Part names typed in the colorway box are kept (for the remark) but not edited here.
    // The fill color follows the Coloro name / code, so nobody has to deal with hex codes.
    const name = document.getElementById('swEditNameInput').value.trim().toUpperCase() || 'LOGO COLOR';
    const code = document.getElementById('swEditCodeInput').value.trim().toUpperCase();
    if (name !== c.name || code !== (c.code || '')) {
      const hit = (window.lookupColoroByCode && code ? window.lookupColoroByCode(code) : null)
        || (window.lookupColoroByName ? window.lookupColoroByName(name) : null);
      c.hex = hit?.hex || parseLogoColorwayText(code ? `${name}/${code}` : name).fallbackHex;
    }
    c.name = name;
    c.code = code;
  }

  function loadSwatchEditorFields() {
    const c = swEditColors[swEditSel] || { label: '', name: '', code: '', hex: '#334155' };
    document.getElementById('swEditNameInput').value = c.name || '';
    document.getElementById('swEditCodeInput').value = c.code || '';
  }

  function renderSwatchEditorColorList() {
    const listEl = document.getElementById('swEditColorList');
    if (!listEl) return;
    const multi = swEditColors.length > 1;
    listEl.innerHTML = multi ? swEditColors.map((c, i) => `
      <button type="button" class="sw-color-chip${i === swEditSel ? ' is-active' : ''}" data-sw-color-idx="${i}" role="tab" aria-selected="${i === swEditSel}" title="${escHtml(c.code ? `${c.name}/${c.code}` : c.name)}">
        <span class="sw-dot" style="background:${escHtml(normalizeHexColor(c.hex, '#334155'))}"></span>
        <span class="sw-chip-text">${i + 1}. ${escHtml(c.name || 'COLOR')}</span>
      </button>`).join('') : '<span class="field-hint-inline" style="font-size:10.5px;">One color. Add more for a multi-color sockliner.</span>';
    document.getElementById('swEditRemoveColorBtn')?.classList.toggle('hidden', !multi);
    const addBtn = document.getElementById('swEditAddColorBtn');
    if (addBtn) addBtn.disabled = swEditColors.length >= MAX_SWATCH_COLORS;
  }

  function updateSwatchPopoverPreview() {
    readSwatchEditorFields();
    const img = document.getElementById('swEditPreviewImg');
    img.src = generateColorSwatchDataUrl(swEditColors);
    // keep chip dots / names in sync without stealing focus
    document.querySelectorAll('#swEditColorList .sw-color-chip').forEach(chip => {
      const c = swEditColors[Number(chip.dataset.swColorIdx)];
      if (!c) return;
      chip.querySelector('.sw-dot').style.background = normalizeHexColor(c.hex, '#334155');
      chip.querySelector('.sw-chip-text').textContent = `${Number(chip.dataset.swColorIdx) + 1}. ${c.name || 'COLOR'}`;
    });
  }

  function closeSwatchEditorPopover() {
    document.getElementById('swatchEditorPopover')?.classList.add('hidden');
    activeSwatchEditIdx = null;
  }

  function openSwatchEditorPopover(anchorEl, idx) {
    const sh = getActiveSheet();
    const item = sh?.items?.[idx];
    if (!item) return;

    closeSupplierPopover();
    activeSwatchEditIdx = idx;

    const typed = parseColorwayList(item.logoColorInput);
    if (Array.isArray(item.swatchMeta?.colors) && item.swatchMeta.colors.length) {
      swEditColors = item.swatchMeta.colors.map(c => ({ label: c.label || '', name: c.name, code: c.code || '', hex: c.hex }));
    } else if (typed.length > 1) {
      swEditColors = typed.map(c => ({ label: c.label, name: c.name, code: c.code, hex: c.hex }));
    } else {
      const parsed = parseLogoColorwayText(item.logoColorInput, item.coverRemark);
      swEditColors = [{
        label: typed[0]?.label || '',
        name: item.swatchMeta?.name || parsed.name,
        code: item.swatchMeta?.code !== undefined ? item.swatchMeta.code : parsed.code,
        hex: normalizeHexColor(item.swatchMeta?.hex || parsed.fallbackHex, parsed.fallbackHex)
      }];
    }
    swEditSel = 0;
    const nameInp = document.getElementById('swEditNameInput');
    loadSwatchEditorFields();
    renderSwatchEditorColorList();
    updateSwatchPopoverPreview();

    const pop = document.getElementById('swatchEditorPopover');
    pop.classList.remove('hidden');

    const rect = anchorEl.getBoundingClientRect();
    const popW = pop.offsetWidth || 268;
    const popH = pop.offsetHeight || 270;
    const top = (window.innerHeight - rect.bottom < popH + 14)
      ? Math.max(8, rect.top - popH - 6)
      : rect.bottom + 6;
    const left = Math.min(window.innerWidth - popW - 10, Math.max(8, rect.right - popW));
    pop.style.top = `${top}px`;
    pop.style.left = `${left}px`;
    nameInp.focus();
  }

  (function initSwatchEditorPopoverEvents() {
    const pop = document.getElementById('swatchEditorPopover');
    if (!pop) return;
    const nameInp = document.getElementById('swEditNameInput');
    const codeInp = document.getElementById('swEditCodeInput');

    document.getElementById('swEditColorList').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-sw-color-idx]');
      if (!chip) return;
      readSwatchEditorFields();
      swEditSel = Number(chip.dataset.swColorIdx);
      loadSwatchEditorFields();
      renderSwatchEditorColorList();
      updateSwatchPopoverPreview();
      nameInp.focus();
    });

    document.getElementById('swEditAddColorBtn').addEventListener('click', () => {
      if (swEditColors.length >= MAX_SWATCH_COLORS) return;
      readSwatchEditorFields();
      swEditColors.push({ label: '', name: '', code: '', hex: '#94a3b8' });
      swEditSel = swEditColors.length - 1;
      loadSwatchEditorFields();
      renderSwatchEditorColorList();
      updateSwatchPopoverPreview();
      nameInp.focus();
    });

    document.getElementById('swEditRemoveColorBtn').addEventListener('click', () => {
      if (swEditColors.length <= 1) return;
      swEditColors.splice(swEditSel, 1);
      swEditSel = Math.max(0, Math.min(swEditSel, swEditColors.length - 1));
      loadSwatchEditorFields();
      renderSwatchEditorColorList();
      updateSwatchPopoverPreview();
    });

    nameInp.addEventListener('input', () => {
      const hit = window.lookupColoroByName ? window.lookupColoroByName(nameInp.value) : null;
      if (hit) codeInp.value = hit.code;
      updateSwatchPopoverPreview();
    });
    codeInp.addEventListener('input', () => {
      const hit = window.lookupColoroByCode ? window.lookupColoroByCode(codeInp.value) : null;
      if (hit) nameInp.value = hit.name;
      updateSwatchPopoverPreview();
    });
    document.getElementById('swEditUploadImgBtn').addEventListener('click', () => {
      const targetIdx = activeSwatchEditIdx;
      closeSwatchEditorPopover();
      if (targetIdx !== null) triggerPictureFileUpload(targetIdx, 'pictureColor');
    });

    document.getElementById('swEditCancelBtn').addEventListener('click', closeSwatchEditorPopover);

    document.getElementById('swEditApplyBtn').addEventListener('click', () => {
      const sh = getActiveSheet();
      const item = sh?.items?.[activeSwatchEditIdx];
      if (!item) {
        closeSwatchEditorPopover();
        return;
      }
      readSwatchEditorFields();
      const colors = swEditColors.map(c => ({ ...c }));
      const { name, code, hex } = colors[0];
      item.swatchMeta = { name, code, hex, colors, autoGenerated: true };
      item.logoColorInput = colorsToColorwayText(colors);
      item.pictureColor = generateColorSwatchDataUrl(colors);
      fillTbdColorway(item);
      const savedRow = activeSwatchEditIdx + 1;
      closeSwatchEditorPopover();
      renderLiveExcelPaper();
      showToast(colors.length > 1
        ? `Updated ${colors.length}-color swatch on Row #${savedRow}`
        : `Updated Color Swatch on Row #${savedRow} (${name}${code ? ' · ' + code : ''})`, 'success');
    });

    document.addEventListener('click', (e) => {
      if (!pop.classList.contains('hidden') && e.target.isConnected && !pop.contains(e.target) && !e.target.closest('[data-edit-swatch]')) {
        closeSwatchEditorPopover();
      }
    });
  })();


  // ---- Word / Phrase Highlight Popover Logic ----
  let activeHlTarget = null;
  let activeHlColor = 'yellow';

  function closeWordHighlightPopover() {
    document.getElementById('wordHighlightPopover')?.classList.add('hidden');
    activeHlTarget = null;
  }

  function renderHighlightPopoverChips() {
    const box = document.getElementById('hlExistingChips');
    if (!box || !activeHlTarget) return;
    const sh = getActiveSheet();
    const item = sh?.items?.[activeHlTarget.idx];
    const hList = getItemHighlights(item, activeHlTarget.field);
    if (!hList.length) {
      box.innerHTML = `<span style="font-size:10.5px;color:#64748b;">No highlights on this cell yet. Select text in the cell or type a word above.</span>`;
      return;
    }
    box.innerHTML = hList.map((h, i) => {
      const cls = HL_COLOR_CLASSES[h.color] || 'hl-mark-yellow';
      return `
        <span class="hl-chip-badge ${cls}">
          <span>${escHtml(h.phrase)}</span>
          <button type="button" data-rm-hl="${i}" style="border:none;background:none;cursor:pointer;font-weight:800;padding:0 2px;color:#0f172a;" title="Remove highlight">✕</button>
        </span>
      `;
    }).join('');
  }

  function openWordHighlightPopover(anchorEl, idx, fieldName) {
    const sh = getActiveSheet();
    const item = sh?.items?.[idx];
    if (!item) return;

    closeSwatchEditorPopover();
    closeSupplierPopover();
    activeHlTarget = { idx, field: fieldName };

    let selectedSubstr = '';
    const tbody = anchorEl.closest('tbody');
    const cellInput = tbody?.querySelector(`[data-field="${fieldName}"][data-idx="${idx}"]`);
    if (cellInput && typeof cellInput.selectionStart === 'number' && cellInput.selectionEnd > cellInput.selectionStart) {
      selectedSubstr = cellInput.value.slice(cellInput.selectionStart, cellInput.selectionEnd).trim();
    }

    const phraseInp = document.getElementById('hlPhraseInput');
    phraseInp.value = selectedSubstr;
    renderHighlightPopoverChips();

    const pop = document.getElementById('wordHighlightPopover');
    pop.classList.remove('hidden');

    const rect = anchorEl.getBoundingClientRect();
    const popW = pop.offsetWidth || 280;
    const popH = pop.offsetHeight || 220;
    const top = (window.innerHeight - rect.bottom < popH + 14)
      ? Math.max(8, rect.top - popH - 6)
      : rect.bottom + 6;
    const left = Math.min(window.innerWidth - popW - 10, Math.max(8, rect.left - popW + 24));
    pop.style.top = `${top}px`;
    pop.style.left = `${left}px`;
    phraseInp.focus();
    phraseInp.select();
  }

  (function initWordHighlightPopoverEvents() {
    const pop = document.getElementById('wordHighlightPopover');
    if (!pop) return;

    document.getElementById('hlPopCloseBtn').addEventListener('click', closeWordHighlightPopover);

    document.getElementById('hlColorChoices').addEventListener('click', (e) => {
      const dot = e.target.closest('[data-hl-color]');
      if (!dot) return;
      activeHlColor = dot.dataset.hlColor || 'yellow';
      document.querySelectorAll('#hlColorChoices .hl-swatch-dot').forEach(d => {
        d.classList.toggle('selected', d === dot);
      });
    });

    document.getElementById('hlAddBtn').addEventListener('click', () => {
      if (!activeHlTarget) return;
      const phrase = document.getElementById('hlPhraseInput').value.trim();
      if (!phrase) {
        showToast('Enter or select a word/phrase to highlight.', 'warning');
        return;
      }
      const sh = getActiveSheet();
      const item = sh?.items?.[activeHlTarget.idx];
      if (!item) return;
      if (!Array.isArray(item.highlights)) item.highlights = [];
      item.highlights = item.highlights.filter(
        h => !(h.field === activeHlTarget.field && h.phrase.toLowerCase() === phrase.toLowerCase())
      );
      item.highlights.push({
        field: activeHlTarget.field,
        phrase,
        color: activeHlColor
      });
      document.getElementById('hlPhraseInput').value = '';
      renderHighlightPopoverChips();
      renderLiveExcelPaper();
      showToast(`Highlighted "${phrase}"`, 'success');
    });

    document.getElementById('hlPhraseInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        document.getElementById('hlAddBtn').click();
      }
    });

    document.getElementById('hlExistingChips').addEventListener('click', (e) => {
      const rmBtn = e.target.closest('[data-rm-hl]');
      if (!rmBtn || !activeHlTarget) return;
      const rmIdx = Number(rmBtn.dataset.rmHl);
      const sh = getActiveSheet();
      const item = sh?.items?.[activeHlTarget.idx];
      if (!item || !Array.isArray(item.highlights)) return;
      const scoped = getItemHighlights(item, activeHlTarget.field);
      const targetObj = scoped[rmIdx];
      if (targetObj) {
        item.highlights = item.highlights.filter(h => h !== targetObj);
        renderHighlightPopoverChips();
        renderLiveExcelPaper();
      }
    });

    document.getElementById('hlClearAllBtn').addEventListener('click', () => {
      if (!activeHlTarget) return;
      const sh = getActiveSheet();
      const item = sh?.items?.[activeHlTarget.idx];
      if (!item || !Array.isArray(item.highlights)) return;
      item.highlights = item.highlights.filter(h => h.field !== activeHlTarget.field);
      renderHighlightPopoverChips();
      renderLiveExcelPaper();
      showToast('Cleared highlights for this cell', 'info');
    });

    document.addEventListener('click', (e) => {
      if (!pop.classList.contains('hidden') && !pop.contains(e.target) && !e.target.closest('[data-hl-open]')) {
        closeWordHighlightPopover();
      }
    });
  })();

  function addFullGenderPackToActiveSheet(silent = false) {
    const sh = getActiveSheet();
    const rule = getActiveSheetRule();
    if (!sh || !rule) return;

    const logoColor = document.getElementById('batchLogoColorInput').value.trim() || (stagedBatchArtwork.detectedColoro ? `${stagedBatchArtwork.detectedColoro.name}/${stagedBatchArtwork.detectedColoro.code}` : '');
    const procOverride = document.getElementById('batchProcessSelect').value || '';
    const mergeChoice = document.getElementById('batchMergePicSelect').value;
    const mode = mergeChoice === 'rule' ? rule.picGroupMode : mergeChoice;

    const packId = 'pack_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
    // ART# is left blank on purpose (flagged until filled in) — never invent article codes.
    const newPack = (rule.genderRules || []).map(gr => {
      return createItemFromRule(rule, {
        art: '',
        gender: gr.gender,
        stage: sh.header.stage,
        packId,
        logoColor,
        process: procOverride || gr.process || rule.defaultProcess,
        autoSketch: false
      });
    });

    applyPackPictureGrouping(newPack, mode);
    populateGeneratedItemsArtwork(newPack, logoColor, rule, sh);

    const firstNewIdx = sh.items.length;
    sh.items.push(...newPack);
    setStagedBatchLogo(null);
    renderAll();
    scrollToItemRow(firstNewIdx);
    if (!silent) {
      showToast(`Added ${newPack.length}-row Gender Pack (${newPack.map(p => `${p.gender}:${p.size}`).join(', ')}) — fill in the ART# codes`, 'success');
    }
  }

  document.getElementById('addGenderPackBtn').addEventListener('click', () => addFullGenderPackToActiveSheet(false));

  document.getElementById('addSingleRowBtn').addEventListener('click', () => {
    const sh = getActiveSheet();
    const rule = getActiveSheetRule();
    if (!sh || !rule) return;
    const g0 = rule.genderRules?.[0];
    const logoColor = document.getElementById('batchLogoColorInput').value.trim() || (stagedBatchArtwork.detectedColoro ? `${stagedBatchArtwork.detectedColoro.name}/${stagedBatchArtwork.detectedColoro.code}` : '');
    const item = createItemFromRule(rule, {
      art: '',
      gender: g0?.gender || 'G',
      stage: sh.header.stage,
      logoColor,
      process: document.getElementById('batchProcessSelect').value || g0?.process || rule.defaultProcess,
      autoSketch: false
    });
    if (stagedBatchArtwork.logoDataUrl || document.getElementById('batchLogoColorInput').value.trim()) {
      populateGeneratedItemsArtwork([item], logoColor, rule, sh);
      setStagedBatchLogo(null);
    }
    sh.items.push(item);
    renderAll();
    scrollToItemRow(sh.items.length - 1);
    showToast('Added SPP Sockliner row with Model Rule defaults', 'info');
  });

  // ---- ART# chips: Space / comma / semicolon / Enter lock the typed code into a chip ----
  // Slash-joined codes (P5743S9/711) stay one chip. Backspace on an empty box
  // brings the last chip back as text; ✕ removes a chip.
  var batchArtTokens = []; // var: renderAll() may run before this line during start-up
  var ART_SPLIT_RE = /[,;\n\r\t ]+/;

  function splitArtText(text) {
    return String(text || '').split(ART_SPLIT_RE).map(s => s.trim().toUpperCase()).filter(Boolean);
  }

  function renderBatchArtChips(flashCode) {
    const wrap = document.getElementById('batchArtChips');
    const input = document.getElementById('batchArtInput');
    if (!wrap || !input || !Array.isArray(batchArtTokens)) return;
    const rule = getActiveSheetRule();
    wrap.replaceChildren(...batchArtTokens.map((code, i) => {
      const chip = document.createElement('span');
      const hasRules = !!rule?.genderRules?.length;
      const matched = !hasRules || artMatchesAnyPrefix(rule, code);
      chip.className = 'art-chip' + (matched ? '' : ' no-match') + (code === flashCode ? ' flash' : '');
      chip.dataset.code = code;
      const label = document.createElement('span');
      label.textContent = code;
      chip.appendChild(label);
      if (hasRules) {
        const meta = document.createElement('span');
        meta.className = 'art-chip-meta';
        const g = matched ? matchGenderRuleByArt(rule, code) : null;
        meta.textContent = g ? `${g.gender || ''} ${g.defaultSize || ''}`.trim() : '?';
        chip.title = g ? `${code} → Gender ${g.gender || '-'} · Size ${g.defaultSize || '-'}` : `${code} matches no Gender Prefix in Model Rule "${rule.name}"`;
        chip.appendChild(meta);
      }
      const x = document.createElement('button');
      x.type = 'button';
      x.className = 'art-chip-remove';
      x.title = `Remove ${code}`;
      x.textContent = '✕';
      x.addEventListener('click', (e) => {
        e.stopPropagation();
        batchArtTokens.splice(i, 1);
        renderBatchArtChips();
        input.focus();
      });
      chip.appendChild(x);
      return chip;
    }));
    input.placeholder = batchArtTokens.length ? '' : 'e.g. G5743UX P5743S9/711 I5744A8 — space locks each code';
  }

  // Lock text into chips; returns true if anything was locked
  function lockBatchArtText(text) {
    const codes = splitArtText(text);
    let flash = '';
    for (let code of codes) {
      // A code split around its slash (P9903HB/ then 71G, or P9903HB then /71G) is one code
      const last = batchArtTokens[batchArtTokens.length - 1];
      if (last && (last.endsWith('/') || code.startsWith('/'))) {
        batchArtTokens.pop();
        code = (last + code).replace(/\/{2,}/g, '/');
      }
      if (batchArtTokens.includes(code)) flash = code; // already there: just highlight it
      else batchArtTokens.push(code);
    }
    if (codes.length) renderBatchArtChips(flash);
    return codes.length > 0;
  }

  function commitBatchArtInput() {
    const input = document.getElementById('batchArtInput');
    if (input.value.trim()) lockBatchArtText(input.value);
    input.value = '';
  }

  function clearBatchArtChips() {
    batchArtTokens = [];
    document.getElementById('batchArtInput').value = '';
    renderBatchArtChips();
  }

  (function setupBatchArtChips() {
    const box = document.getElementById('batchArtChipBox');
    const input = document.getElementById('batchArtInput');
    if (!box || !input) return;
    box.addEventListener('click', (e) => { if (e.target === box || e.target.id === 'batchArtChips') input.focus(); });
    input.addEventListener('keydown', (e) => {
      if (e.isComposing) return;
      if (e.key === ' ' || e.key === ',' || e.key === ';') {
        e.preventDefault();
        commitBatchArtInput();
      } else if (e.key === 'Backspace' && !input.value && batchArtTokens.length && input.selectionStart === 0) {
        e.preventDefault();
        input.value = batchArtTokens.pop(); // back to text so it can be corrected or deleted
        renderBatchArtChips();
      }
    });
    // Typed on a phone keyboard / pasted text: lock everything before the last separator
    input.addEventListener('input', () => {
      forceUpperInput(input);
      if (!ART_SPLIT_RE.test(input.value)) return;
      const parts = input.value.split(ART_SPLIT_RE);
      const rest = parts.pop();
      lockBatchArtText(parts.join(' '));
      input.value = rest;
    });
    // Pasted list (e.g. a column copied from Excel): a text box would drop the line breaks and glue codes together
    input.addEventListener('paste', (e) => {
      const text = e.clipboardData?.getData('text/plain') || '';
      if (!text || !ART_SPLIT_RE.test(text.trim())) return; // single code: normal paste
      e.preventDefault();
      lockBatchArtText(input.value + ' ' + text);
      input.value = '';
    });
    // Lock leftover text when leaving the box. If a mouse/finger is pressed (e.g. on Generate),
    // wait until it is released so the chip doesn't shift the button away mid-click.
    let pointerDown = false, blurPending = false;
    document.addEventListener('pointerdown', () => { pointerDown = true; }, true);
    document.addEventListener('pointerup', () => setTimeout(() => {
      pointerDown = false;
      if (blurPending) {
        blurPending = false;
        if (document.activeElement !== input) commitBatchArtInput();
      }
    }, 0), true);
    input.addEventListener('blur', () => {
      // Switching to another window or tab (e.g. to copy the next code from the techpack)
      // is not "done typing": keep the text as it is, the cursor comes back to it.
      if (!document.hasFocus() || document.hidden) return;
      if (pointerDown) blurPending = true;
      else commitBatchArtInput();
    });
    renderBatchArtChips();
  })();

  let generateWaiting = false;
  document.getElementById('generateBatchRowsBtn').addEventListener('click', async () => {
    // A logo was just pasted: wait for the model to be detected, so rows use the right Model Rule
    if (logoDetectPending) {
      if (generateWaiting) return;
      generateWaiting = true;
      commitBatchArtInput();
      showToast('Checking the logo…', 'info');
      while (logoDetectPending) await logoDetectPending;
      generateWaiting = false;
    }
    const sh = getActiveSheet();
    const rule = getActiveSheetRule();
    if (!sh || !rule) return;

    commitBatchArtInput();
    // Slash-joined ART# (like P5743S9/711) stays one code
    const artTokens = [...batchArtTokens];

    if (!artTokens.length) {
      showToast('Enter at least one ART# code (e.g. G5743UX, P5743S9/711, I5744A8) or click "+ Add Full Gender Pack".', 'warning');
      document.getElementById('batchArtInput').focus();
      return;
    }

    const logoColor = document.getElementById('batchLogoColorInput').value.trim() || (stagedBatchArtwork.detectedColoro ? `${stagedBatchArtwork.detectedColoro.name}/${stagedBatchArtwork.detectedColoro.code}` : '');
    const procOverride = document.getElementById('batchProcessSelect').value || '';
    const mergeChoice = document.getElementById('batchMergePicSelect').value;
    const mode = mergeChoice === 'rule' ? rule.picGroupMode : mergeChoice;

    const batchPackId = 'pack_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
    const generated = artTokens.map(art => createItemFromRule(rule, {
      art,
      stage: sh.header.stage,
      packId: artTokens.length <= Math.max(4, (rule.genderRules || []).length) ? batchPackId : null,
      logoColor,
      process: procOverride || undefined,
      autoSketch: false
    }));

    applyPackPictureGrouping(generated, mode);
    populateGeneratedItemsArtwork(generated, logoColor, rule, sh);

    const firstNewIdx = sh.items.length;
    sh.items.push(...generated);
    clearBatchArtChips();
    setStagedBatchLogo(null);
    renderAll();
    scrollToItemRow(firstNewIdx);
    showToast(
      logoColor
        ? `Generated ${generated.length} formatted SPP row(s) with Color Swatch!`
        : `Generated ${generated.length} SPP row(s) — logo colorway not set yet (marked "${COLORWAY_TBD}")`,
      logoColor ? 'success' : 'warning'
    );
  });

  document.getElementById('batchArtInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      document.getElementById('generateBatchRowsBtn').click();
    }
  });

  document.getElementById('autoSketchAllBtn').addEventListener('click', () => {
    const sh = getActiveSheet();
    const rule = getActiveSheetRule();
    if (!sh) return;
    let count = 0;
    sh.items.forEach(it => {
      if (!it.mergePicWithAbove && !it.picture) {
        it.picture = generateSocklinerSketchDataUrl({
          process: it.process,
          coverRemark: it.coverRemark,
          model: sh.header.model || rule.name,
          gender: it.gender
        });
        count++;
      }
    });
    renderLiveExcelPaper();
    showToast(count ? `Generated ${count} sockliner schematic preview(s)` : 'All Picture cells already have artwork', 'info');
  });

  
  // --------------------------------------------------------------------------
  // 7B. TECHPACK PDF AUTO-DETECTION & DIRECT SHEET INSERTION
  // --------------------------------------------------------------------------
  async function handleTechpackPdfFile(file) {
    if (!file) return;
    try {
      showToast(`Scanning Techpack PDF "${file.name}"...`, 'info');
      const parsed = await window.parseNewBalanceTechpackPdf(file);

      let sh = getActiveSheet();
      if (parsed.modelName) {
        const normModel = parsed.modelName.toUpperCase();
        const digits = (normModel.match(/\d{3,4}L?/) || [''])[0];
        const matchedRule = appState.modelRules.find(r =>
          r.name.toUpperCase() === normModel ||
          (digits && r.name.toUpperCase().includes(digits) && (/KIDS/.test(normModel) === /KIDS/.test(r.name.toUpperCase())))
        ) || appState.modelRules.find(r => digits && r.name.toUpperCase().includes(digits));

        if (matchedRule && sh && sh.modelRuleId !== matchedRule.id) {
          sh.modelRuleId = matchedRule.id;
          sh.header.model = matchedRule.name;
          sh.name = matchedRule.sheetTab || matchedRule.name;
        } else if (!matchedRule && sh) {
          sh.header.model = normModel;
          sh.name = normModel.slice(0, 31);
        }
      }

      const rule = getActiveSheetRule();

      // Auto-register Cover material from Techpack PDF into Cover Presets if new
      if (parsed.detectedCoverDesc) {
        const covSup = ensureSupplierRegistered(parsed.detectedCoverSupplier || rule.coverSupplier);
        if (!findMatchingPreset(appState.coverPresets, parsed.detectedCoverDesc, covSup)) {
          appState.coverPresets.push({
            id: 'cov_pdf_' + Date.now(),
            description: parsed.detectedCoverDesc,
            color: 'NO DYE',
            supplier: covSup,
            isBuiltIn: false
          });
          saveStoredJson(STORAGE_KEYS.COVER_PRESETS, appState.coverPresets);
        }
      }

      if (parsed.stage && sh) {
        if (!appState.stages.includes(parsed.stage)) {
          appState.stages.push(parsed.stage);
          saveStoredJson(STORAGE_KEYS.STAGES, appState.stages);
        }
        sh.header.stage = parsed.stage;
      }
      if (parsed.season && sh) {
        sh.header.season = parsed.season;
      }

      const colorInp = document.getElementById('batchLogoColorInput');
      if (parsed.socklinerColorway && colorInp) {
        colorInp.value = parsed.socklinerColorway;
      }
      if (parsed.suggestedHex) {
        stagedBatchArtwork.detectedHex = parsed.suggestedHex;
        stagedBatchArtwork.manualHex = parsed.suggestedHex;
      }
      stagedBatchArtwork.coloroCropDataUrl = parsed.coloroSwatchDataUrl || null;
      if (parsed.logoDataUrl) {
        stagedBatchArtwork.logoDataUrl = parsed.logoDataUrl;
        stagedBatchArtwork.pastedDataUrl = null;
        if (!parsed.suggestedHex) {
          const sampled = await extractDominantLogoHexFromDataUrl(parsed.logoDataUrl);
          if (sampled) stagedBatchArtwork.detectedHex = sampled;
        }
      }
      refreshBatchArtworkPreviewUI();

      const logoColor = parsed.socklinerColorway || colorInp?.value.trim() || 'BLACK/145-17-00';
      const procOverride = parsed.detectedProcess || document.getElementById('batchProcessSelect')?.value || '';
      const mergeChoice = document.getElementById('batchMergePicSelect')?.value || 'rule';
      const mode = mergeChoice === 'rule' ? rule.picGroupMode : mergeChoice;

      const batchPackId = 'pdf_pack_' + Date.now();
      let generated = [];

      if (parsed.articles && parsed.articles.length > 0) {
        generated = parsed.articles.map(art => createItemFromRule(rule, {
          art,
          stage: sh.header.stage,
          packId: batchPackId,
          logoColor,
          process: procOverride || undefined,
          coverDesc: parsed.detectedCoverDesc || rule.coverDesc,
          coverSupplier: parsed.detectedCoverSupplier || rule.coverSupplier,
          autoSketch: false
        }));
      } else {
        const modelDigits = (rule.name.match(/\d{3,4}/) || ['574'])[0];
        const packNum = Math.floor((sh.items.length / Math.max(1, rule.genderRules.length)) + 1);
        generated = (rule.genderRules || []).map(gr => {
          const samplePrefix = (gr.prefixes && gr.prefixes[0]) ? gr.prefixes[0] : `${gr.gender}${modelDigits}`;
          return createItemFromRule(rule, {
            art: `${samplePrefix}${String(packNum).padStart(2, '0')}A`,
            gender: gr.gender,
            stage: sh.header.stage,
            packId: batchPackId,
            logoColor,
            process: procOverride || gr.process || rule.defaultProcess,
            coverDesc: parsed.detectedCoverDesc || rule.coverDesc,
            coverSupplier: parsed.detectedCoverSupplier || rule.coverSupplier,
            autoSketch: false
          });
        });
      }

      applyPackPictureGrouping(generated, mode);
      populateGeneratedItemsArtwork(generated, logoColor, rule, sh);

      sh.items.push(...generated);
      setStagedBatchLogo(null);
      renderAll();

      const artSummary = parsed.articles?.length ? parsed.articles.join(', ') : `${generated.length} pack rows`;
      showToast(
        `Techpack PDF imported! Detected ${logoColor} · ${artSummary} → inserted into "${sh.name}"!`,
        'success'
      );
    } catch (err) {
      console.error('Techpack PDF parse error:', err);
      showToast('Could not read Techpack PDF: ' + err.message, 'error');
    }
  }

  // Existing .xlsx Import (File input & Drag-and-Drop)
  async function handleImportedXlsxFile(file) {
    if (!file) return;
    try {
      const buf = await file.arrayBuffer();
      const sheets = await window.importSppXlsxBuffer(buf);
      // Link each imported sheet to best matching Model Rule
      const unmatchedSheets = [];
      sheets.forEach(sh => {
        const exact = appState.modelRules.find(r =>
          r.name.toUpperCase() === (sh.header.model || sh.name).toUpperCase() ||
          sh.name.toUpperCase().includes(r.name.toUpperCase())
        );
        if (!exact && sh.items.length) unmatchedSheets.push(sh);
        sh.modelRuleId = (exact || appState.modelRules[0]).id;
      });
      const hadItems = countAllItems() > 0;
      if (hadItems && !window.confirm(`Importing "${file.name}" replaces the ${countAllItems()} row(s) currently open. Continue?`)) return;
      const undoSnap = hadItems ? snapshotWorkbook() : null;
      appState.sheets = sheets;
      appState.activeSheetIdx = 0;
      const fnInp = document.getElementById('exportFileNameInput');
      fnInp.value = file.name;
      fnInp.dataset.userEdited = '1';
      renderAll();
      rememberWorkbookLogos(sheets.filter(sh => !unmatchedSheets.includes(sh)));
      const total = sheets.reduce((s, sh) => s + sh.items.length, 0);
      const importMsg = `Imported "${file.name}" (${sheets.length} sheet(s), ${total} items)!`;
      if (undoSnap) offerUndo(importMsg, undoSnap, 'success');
      else showToast(importMsg, 'success');
      if (unmatchedSheets.length) {
        const names = unmatchedSheets.map(sh => `"${sh.header.model || sh.name}"`).join(', ');
        showToast(`No Model Rule for ${names} — those rows use "${appState.modelRules[0].name}" rules for now.`, 'warning', {
          actionLabel: 'Make Rule',
          duration: 12000,
          onAction: () => openLearnRuleModal(unmatchedSheets, file.name, unmatchedSheets)
        });
      }
    } catch (err) {
      console.error('XLSX import failed:', err);
      showToast('Could not import .xlsx: ' + err.message, 'error');
    }
  }

  document.getElementById('importXlsxFileInput').addEventListener('change', (e) => {
    const f = e.target.files?.[0];
    if (f) handleImportedXlsxFile(f);
    e.target.value = '';
  });

  const dropStrip = document.getElementById('xlsxDropStrip');
  dropStrip.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropStrip.classList.add('drag-over');
  });
  dropStrip.addEventListener('dragleave', () => dropStrip.classList.remove('drag-over'));
  dropStrip.addEventListener('drop', (e) => {
    e.preventDefault();
    dropStrip.classList.remove('drag-over');
    const f = e.dataTransfer?.files?.[0];
    if (f && /\.xlsx$/i.test(f.name)) {
      handleImportedXlsxFile(f);
    } else {
      showToast('Please drop a valid .xlsx Excel workbook.', 'warning');
    }
  });

  // --------------------------------------------------------------------------
  // 8. CUSTOMIZED MODEL RULES MODAL (PROJECT TYPE, PROCESS, GENDER PREFIXES, SIZE)
  // --------------------------------------------------------------------------
  function openModelRulesModal() {
    const curRule = getActiveSheetRule();
    appState.editingRuleId = curRule.id;
    populateModelRulesModal();
    document.getElementById('modelRulesModal').classList.remove('hidden');
    autoGrowAllCellTextareas(document.getElementById('genderRulesTableBody'));
  }

  function closeModelRulesModal() {
    closeSupplierPopover();
    document.getElementById('modelRulesModal').classList.add('hidden');
  }

  function syncRuleModalMaterialDropdowns() {
    const covSel = document.getElementById('ruleCoverPresetSelect');
    if (covSel) {
      covSel.innerHTML = buildMaterialPresetOptionsHtml(
        appState.coverPresets,
        document.getElementById('ruleCoverDescInput').value,
        document.getElementById('ruleCoverSupplierInput').value,
        '+ Add New Cover & Supplier...'
      );
    }
    const insSel = document.getElementById('ruleInsertPresetSelect');
    if (insSel) {
      insSel.innerHTML = buildMaterialPresetOptionsHtml(
        appState.insertPresets,
        document.getElementById('ruleInsertDescInput').value,
        document.getElementById('ruleInsertSupplierInput').value,
        '+ Add New Insert & Supplier...'
      );
    }
  }

  function populateModelRulesModal() {
    const rule = getRuleById(appState.editingRuleId);
    appState.editingRuleId = rule.id;

    const sel = document.getElementById('modalProfileSelect');
    sel.innerHTML = appState.modelRules.map(r =>
      `<option value="${escHtml(r.id)}" ${r.id === rule.id ? 'selected' : ''}>${escHtml(r.name)} (${escHtml(r.projectType)})</option>`
    ).join('');

    document.getElementById('ruleModelNameInput').value = rule.name || '';
    document.getElementById('ruleProjectTypeInput').value = rule.projectType || 'KIDS';

    const procSel = document.getElementById('ruleDefaultProcessSelect');
    if (!Array.from(procSel.options).some(o => o.value === rule.defaultProcess)) {
      const opt = document.createElement('option');
      opt.value = rule.defaultProcess;
      opt.textContent = rule.defaultProcess;
      procSel.appendChild(opt);
    }
    procSel.value = rule.defaultProcess || 'Screen Print';

    document.getElementById('ruleSheetTabInput').value = rule.sheetTab || rule.name || '';
    document.getElementById('ruleCoverDescInput').value = rule.coverDesc || '';
    document.getElementById('ruleCoverColorInput').value = rule.coverColor || 'NO DYE';
    document.getElementById('ruleCoverSupplierInput').value = rule.coverSupplier || '';
    document.getElementById('ruleInsertDescInput').value = rule.insertDesc || '';
    document.getElementById('ruleInsertColorInput').value = rule.insertColor || '';
    document.getElementById('ruleInsertSupplierInput').value = rule.insertSupplier || '';
    document.getElementById('rulePicGroupModeSelect').value = rule.picGroupMode || 'gp_sep_i';
    document.getElementById('ruleMultiplySlashQtyCheckbox').checked = rule.multiplySlashQty !== false;

    syncRuleModalMaterialDropdowns();

    document.getElementById('delModelRuleBtn').disabled = appState.modelRules.length <= 1;

    appState.editingGenderRulesDraft = deepClone(rule.genderRules || []);
    renderGenderRulesDraftTable();
  }

  function renderGenderRulesDraftTable() {
    const tbody = document.getElementById('genderRulesTableBody');
    tbody.innerHTML = appState.editingGenderRulesDraft.map((gr, idx) => `
      <tr>
        <td>
          <input type="text" class="field-input" style="text-align:center;font-weight:800;" value="${escHtml(gr.gender)}" data-gr-field="gender" data-gr-idx="${idx}" placeholder="G" />
        </td>
        <td>
          <input type="text" class="field-input" style="font-family:var(--font-mono);font-size:11px;" value="${escHtml((gr.prefixes || []).join(', '))}" data-gr-field="prefixes" data-gr-idx="${idx}" placeholder="G574, GS574, G" />
        </td>
        <td>
          <input type="text" list="footwearSizePresets" class="field-input" style="text-align:center;font-weight:700;" value="${escHtml(gr.defaultSize)}" data-gr-field="defaultSize" data-gr-idx="${idx}" placeholder="4M" />
        </td>
        <td>
          <select class="field-select" style="padding:5px 6px;font-size:11.5px;" data-gr-field="process" data-gr-idx="${idx}">
            <option value="Screen Print" ${gr.process === 'Screen Print' ? 'selected' : ''}>Screen Print</option>
            <option value="Sublimation" ${gr.process === 'Sublimation' ? 'selected' : ''}>Sublimation</option>
            <option value="Digital Print" ${gr.process === 'Digital Print' ? 'selected' : ''}>Digital Print</option>
            <option value="Heat Transfer" ${gr.process === 'Heat Transfer' ? 'selected' : ''}>Heat Transfer</option>
          </select>
        </td>
        <td>
          <input type="text" class="field-input" style="text-align:center;" value="${escHtml(gr.thickness)}" data-gr-field="thickness" data-gr-idx="${idx}" placeholder="4mm" />
        </td>
        <td>
          <input type="number" min="1" max="9999" class="field-input" style="text-align:center;" value="${escHtml(gr.baseQty)}" data-gr-field="baseQty" data-gr-idx="${idx}" />
        </td>
        <td>
          <textarea class="field-textarea auto-grow" rows="2" style="font-size:11px;resize:vertical;" data-gr-field="coverRemarkTpl" data-gr-idx="${idx}">${escHtml(gr.coverRemarkTpl)}</textarea>
        </td>
        <td>
          <textarea class="field-textarea auto-grow" rows="2" style="font-size:11px;resize:vertical;" data-gr-field="insertRemarkTpl" data-gr-idx="${idx}">${escHtml(gr.insertRemarkTpl)}</textarea>
        </td>
        <td style="text-align:center;vertical-align:middle;">
          <button type="button" class="mini-icon-btn danger" data-remove-gr="${idx}" ${appState.editingGenderRulesDraft.length <= 1 ? 'disabled' : ''} title="Remove Gender Group">✕</button>
        </td>
      </tr>
    `).join('');
    autoGrowAllCellTextareas(document.getElementById('genderRulesTableBody'));
  }

  document.getElementById('genderRulesTableBody').addEventListener('input', (e) => {
    const f = e.target?.dataset?.grField;
    if (!f) return;
    const idx = Number(e.target.dataset.grIdx);
    const gr = appState.editingGenderRulesDraft[idx];
    if (!gr) return;

    if (f === 'prefixes') {
      gr.prefixes = e.target.value.split(',').map(s => s.trim().toUpperCase()).filter(Boolean);
    } else if (f === 'gender' || f === 'defaultSize') {
      gr[f] = e.target.value.trim().toUpperCase();
    } else if (f === 'baseQty') {
      gr.baseQty = Math.max(1, Number(e.target.value) || 12);
    } else {
      gr[f] = e.target.value;
    }
  });

  document.getElementById('genderRulesTableBody').addEventListener('click', (e) => {
    const rm = e.target.closest('[data-remove-gr]');
    if (!rm) return;
    if (appState.editingGenderRulesDraft.length <= 1) return;
    appState.editingGenderRulesDraft.splice(Number(rm.dataset.removeGr), 1);
    renderGenderRulesDraftTable();
  });

  document.getElementById('addGenderRuleRowBtn').addEventListener('click', () => {
    const defProc = document.getElementById('ruleDefaultProcessSelect').value || 'Screen Print';
    appState.editingGenderRulesDraft.push({
      gender: 'U',
      prefixes: ['U'],
      defaultSize: '9M',
      process: defProc,
      thickness: '4mm',
      baseQty: 12,
      coverRemarkTpl: `W/ ${defProc.toUpperCase()} LOGO: {LOGO_COLOR} as design.\n15mm insert logo space from rear edge`,
      insertRemarkTpl: 'WThickness EVA 4mm, W/ Hardness 35+/_3 W/ skived arch'
    });
    renderGenderRulesDraftTable();
  });

  document.getElementById('modalProfileSelect').addEventListener('change', (e) => {
    appState.editingRuleId = e.target.value;
    populateModelRulesModal();
  });

  document.getElementById('newModelRuleBtn').addEventListener('click', () => {
    const id = 'rule_custom_' + Date.now();
    const fresh = {
      id,
      name: 'NEW MODEL',
      projectType: 'KIDS',
      defaultProcess: 'Screen Print',
      sheetTab: 'NEW MODEL',
      coverDesc: 'LJ-B1-1-VEPM5 NO DYE, 44.0IN',
      coverColor: 'NO DYE',
      coverSupplier: 'LONG JOHN (IDN)',
      insertDesc: 'ReInsert DCEVA35C(40% recycle), Die Cut',
      insertColor: '17-4402 TCX PANTONE  NEUTRAL GREY',
      insertSupplier: 'CBMJ',
      picGroupMode: 'gp_sep_i',
      multiplySlashQty: true,
      genderRules: [
        {
          gender: 'G',
          prefixes: ['G'],
          defaultSize: '4M',
          process: 'Screen Print',
          thickness: '4mm',
          baseQty: 12,
          coverRemarkTpl: 'W/ SCREEN PRINT LOGO: {LOGO_COLOR} as design.\n15mm insert logo space from rear edge',
          insertRemarkTpl: 'WThickness EVA 4mm, W/ Hardness 35+/_3 W/ skived arch'
        },
        {
          gender: 'P',
          prefixes: ['P'],
          defaultSize: '13M',
          process: 'Screen Print',
          thickness: '4mm',
          baseQty: 12,
          coverRemarkTpl: 'W/ SCREEN PRINT LOGO: {LOGO_COLOR} as design.\n15mm insert logo space from rear edge',
          insertRemarkTpl: 'WThickness EVA 4mm, W/ Hardness 35+/_3 W/ skived arch'
        },
        {
          gender: 'I',
          prefixes: ['I'],
          defaultSize: '5W',
          process: 'Screen Print',
          thickness: '4mm',
          baseQty: 12,
          coverRemarkTpl: 'W/ SCREEN PRINT LOGO "new-b": {LOGO_COLOR}\n12mm insert logo space from rear edge',
          insertRemarkTpl: 'WThickness EVA 4mm, W/ Hardness 35+/_3, Without skived arch'
        }
      ]
    };
    appState.modelRules.push(fresh);
    saveStoredJson(STORAGE_KEYS.MODEL_RULES, appState.modelRules);
    appState.editingRuleId = id;
    populateModelRulesModal();
    showToast('Created new Model Rule — customize and click Save & Apply.', 'info');
  });

  document.getElementById('dupModelRuleBtn').addEventListener('click', () => {
    const cur = getRuleById(appState.editingRuleId);
    const copy = deepClone(cur);
    copy.id = 'rule_dup_' + Date.now();
    copy.name = `${cur.name} COPY`;
    copy.sheetTab = copy.name.slice(0, 31);
    appState.modelRules.push(copy);
    saveStoredJson(STORAGE_KEYS.MODEL_RULES, appState.modelRules);
    appState.editingRuleId = copy.id;
    populateModelRulesModal();
    showToast(`Duplicated "${cur.name}"`, 'info');
  });

  document.getElementById('delModelRuleBtn').addEventListener('click', () => {
    if (appState.modelRules.length <= 1) return;
    const idx = appState.modelRules.findIndex(r => r.id === appState.editingRuleId);
    if (idx === -1) return;
    const removed = appState.modelRules[idx];
    appState.modelRules.splice(idx, 1);
    saveStoredJson(STORAGE_KEYS.MODEL_RULES, appState.modelRules);
    appState.sheets.forEach(sh => {
      if (sh.modelRuleId === removed.id) sh.modelRuleId = appState.modelRules[0].id;
    });
    appState.editingRuleId = appState.modelRules[0].id;
    populateModelRulesModal();
    renderAll();
    showToast(`Deleted Model Rule "${removed.name}"`, 'info');
  });

  document.getElementById('saveModelRulesBtn').addEventListener('click', () => {
    const rule = getRuleById(appState.editingRuleId);
    if (!rule) return;

    rule.name = document.getElementById('ruleModelNameInput').value.trim().toUpperCase() || 'CUSTOM MODEL';
    rule.projectType = document.getElementById('ruleProjectTypeInput').value.trim().toUpperCase() || 'KIDS';
    rule.defaultProcess = document.getElementById('ruleDefaultProcessSelect').value || 'Screen Print';
    rule.sheetTab = document.getElementById('ruleSheetTabInput').value.trim().toUpperCase() || rule.name.slice(0, 31);
    rule.coverDesc = document.getElementById('ruleCoverDescInput').value;
    rule.coverColor = document.getElementById('ruleCoverColorInput').value || 'NO DYE';
    rule.coverSupplier = ensureSupplierRegistered(document.getElementById('ruleCoverSupplierInput').value) || 'LONG JOHN (IDN)';
    rule.insertDesc = document.getElementById('ruleInsertDescInput').value;
    rule.insertColor = document.getElementById('ruleInsertColorInput').value;
    rule.insertSupplier = ensureSupplierRegistered(document.getElementById('ruleInsertSupplierInput').value) || 'CBMJ';
    rule.picGroupMode = document.getElementById('rulePicGroupModeSelect').value;
    rule.multiplySlashQty = document.getElementById('ruleMultiplySlashQtyCheckbox').checked;
    rule.genderRules = appState.editingGenderRulesDraft.map(gr => ({
      gender: gr.gender || 'G',
      prefixes: (gr.prefixes && gr.prefixes.length) ? gr.prefixes : [gr.gender || 'G'],
      defaultSize: gr.defaultSize || '4M',
      process: gr.process || rule.defaultProcess,
      thickness: gr.thickness || '4mm',
      baseQty: Math.max(1, Number(gr.baseQty) || 12),
      coverRemarkTpl: gr.coverRemarkTpl || '',
      insertRemarkTpl: gr.insertRemarkTpl || ''
    }));

    // Auto-register into Cover/Insert preset dropdowns if new description was entered in rule
    if (rule.coverDesc.trim() && !findMatchingPreset(appState.coverPresets, rule.coverDesc, rule.coverSupplier)) {
      appState.coverPresets.push({
        id: 'cov_rule_' + Date.now(),
        description: rule.coverDesc,
        color: rule.coverColor,
        supplier: rule.coverSupplier,
        isBuiltIn: false
      });
      saveStoredJson(STORAGE_KEYS.COVER_PRESETS, appState.coverPresets);
    }
    if (rule.insertDesc.trim() && !findMatchingPreset(appState.insertPresets, rule.insertDesc, rule.insertSupplier)) {
      appState.insertPresets.push({
        id: 'ins_rule_' + Date.now(),
        description: rule.insertDesc,
        color: rule.insertColor,
        supplier: rule.insertSupplier,
        isBuiltIn: false
      });
      saveStoredJson(STORAGE_KEYS.INSERT_PRESETS, appState.insertPresets);
    }

    saveStoredJson(STORAGE_KEYS.MODEL_RULES, appState.modelRules);

    const sh = getActiveSheet();
    if (sh) {
      sh.modelRuleId = rule.id;
      sh.header.model = rule.name;
      sh.name = rule.sheetTab;
      applyModelRuleDefaultsToSheet(sh, rule, false);
    }

    closeModelRulesModal();
    renderAll();
    showToast(`Saved & activated Model Rule "${rule.name}" (${rule.projectType} · ${rule.defaultProcess})`, 'success');
  });

  document.getElementById('resetDefaultRulesBtn').addEventListener('click', () => {
    appState.modelRules = deepClone(DEFAULT_MODEL_RULES);
    saveStoredJson(STORAGE_KEYS.MODEL_RULES, appState.modelRules);
    appState.editingRuleId = appState.modelRules[0].id;
    appState.sheets.forEach(sh => {
      if (!appState.modelRules.some(r => r.id === sh.modelRuleId)) {
        sh.modelRuleId = appState.modelRules[0].id;
      }
    });
    populateModelRulesModal();
    renderAll();
    showToast('Restored default Model Rules (KIDS 574, KIDS 603, KIDS 9060, ADULT 9060, 204L SMU)', 'success');
  });

  document.getElementById('exportRulesJsonBtn').addEventListener('click', () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      app: 'PWI_SPP_Sockliner_Maker',
      suppliers: appState.suppliers,
      coverPresets: appState.coverPresets,
      insertPresets: appState.insertPresets,
      stages: appState.stages,
      modelRules: appState.modelRules
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Parkland_SPP_Sockliner_Model_Rules.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported Model Rules, Covers, Inserts & Suppliers (.json)', 'success');
  });

  document.getElementById('importRulesJsonInput').addEventListener('change', (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        const rawList = Array.isArray(parsed) ? parsed : parsed?.modelRules;
        if (!Array.isArray(rawList) || !rawList.length) throw new Error('No modelRules array found');
        appState.modelRules = sanitizeModelRules(rawList);
        saveStoredJson(STORAGE_KEYS.MODEL_RULES, appState.modelRules);
        if (Array.isArray(parsed?.suppliers)) {
          appState.suppliers = Array.from(new Set([...DEFAULT_SUPPLIERS, ...parsed.suppliers.map(s => String(s).trim().toUpperCase()).filter(Boolean)]));
          saveStoredJson(STORAGE_KEYS.SUPPLIERS, appState.suppliers);
        }
        if (Array.isArray(parsed?.coverPresets)) {
          appState.coverPresets = sanitizeMaterialPresets(parsed.coverPresets, DEFAULT_COVER_PRESETS);
          saveStoredJson(STORAGE_KEYS.COVER_PRESETS, appState.coverPresets);
        }
        if (Array.isArray(parsed?.insertPresets)) {
          appState.insertPresets = sanitizeMaterialPresets(parsed.insertPresets, DEFAULT_INSERT_PRESETS);
          saveStoredJson(STORAGE_KEYS.INSERT_PRESETS, appState.insertPresets);
        }
        appState.editingRuleId = appState.modelRules[0].id;
        populateModelRulesModal();
        renderAll();
        showToast(`Imported ${appState.modelRules.length} Model Rule profile(s)!`, 'success');
      } catch (err) {
        showToast('Invalid JSON rules file: ' + err.message, 'error');
      }
    };
    reader.readAsText(f);
    e.target.value = '';
  });

  document.getElementById('openModelRulesBtn').addEventListener('click', openModelRulesModal);
  document.getElementById('editRulesInlineBtn').addEventListener('click', openModelRulesModal);
  document.getElementById('closeModelRulesModalBtn').addEventListener('click', closeModelRulesModal);
  document.getElementById('cancelModelRulesBtn').addEventListener('click', closeModelRulesModal);

  document.getElementById('pickRuleCoverSupBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    const inp = document.getElementById('ruleCoverSupplierInput');
    openSupplierPopover(e.currentTarget, inp.value, (val) => {
      inp.value = val;
      syncRuleModalMaterialDropdowns();
    });
  });
  document.getElementById('pickRuleInsertSupBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    const inp = document.getElementById('ruleInsertSupplierInput');
    openSupplierPopover(e.currentTarget, inp.value, (val) => {
      inp.value = val;
      syncRuleModalMaterialDropdowns();
    });
  });

  document.getElementById('ruleCoverPresetSelect').addEventListener('change', (e) => {
    const val = e.target.value;
    if (val === '__ADD_NEW__') {
      syncRuleModalMaterialDropdowns();
      openCatalogModal('covers', { scope: 'ruleModal', kind: 'cover' });
      return;
    }
    const p = appState.coverPresets.find(c => c.id === val);
    if (p) {
      document.getElementById('ruleCoverDescInput').value = p.description;
      document.getElementById('ruleCoverColorInput').value = p.color;
      document.getElementById('ruleCoverSupplierInput').value = p.supplier;
      syncRuleModalMaterialDropdowns();
    }
  });

  document.getElementById('ruleInsertPresetSelect').addEventListener('change', (e) => {
    const val = e.target.value;
    if (val === '__ADD_NEW__') {
      syncRuleModalMaterialDropdowns();
      openCatalogModal('inserts', { scope: 'ruleModal', kind: 'insert' });
      return;
    }
    const p = appState.insertPresets.find(c => c.id === val);
    if (p) {
      document.getElementById('ruleInsertDescInput').value = p.description;
      document.getElementById('ruleInsertColorInput').value = p.color;
      document.getElementById('ruleInsertSupplierInput').value = p.supplier;
      syncRuleModalMaterialDropdowns();
    }
  });

  document.getElementById('ruleAddCoverPresetBtn').addEventListener('click', () => {
    openCatalogModal('covers', { scope: 'ruleModal', kind: 'cover' });
  });
  document.getElementById('ruleAddInsertPresetBtn').addEventListener('click', () => {
    openCatalogModal('inserts', { scope: 'ruleModal', kind: 'insert' });
  });

  ['ruleCoverDescInput', 'ruleCoverSupplierInput', 'ruleInsertDescInput', 'ruleInsertSupplierInput'].forEach(id => {
    document.getElementById(id).addEventListener('input', syncRuleModalMaterialDropdowns);
  });


  // --------------------------------------------------------------------------
  // 8B. LEARN / UPDATE A MODEL RULE FROM AN EXISTING SPP EXCEL FILE
  // --------------------------------------------------------------------------
  function normRuleName(n) {
    return String(n || '').trim().toUpperCase().replace(/\s+/g, ' ');
  }

  // Most frequent non-empty value (ties -> first seen)
  function modeOf(values) {
    const counts = new Map();
    values.forEach(v => {
      const k = String(v ?? '').trim();
      if (k) counts.set(k, (counts.get(k) || 0) + 1);
    });
    let best = '', bestN = 0;
    counts.forEach((n, k) => { if (n > bestN) { best = k; bestN = n; } });
    return best;
  }
  function distinctCount(values) {
    return new Set(values.map(v => String(v ?? '').trim()).filter(Boolean)).size;
  }

  // "SIGNAL PINK/152-64-30" style Coloro colorways inside a remark
  const LEARN_COLORWAY_RE = /([A-Z][A-Z .'&-]*[A-Z])\s*\/\s*(\d{3}-\d{2}-\d{2})/g;

  // Turn a real remark into a template: 1 colorway -> {LOGO_COLOR}, several -> {LOGO_COLOR_1..4}
  function remarkToTemplate(remark) {
    let text = String(remark || '').split(COLORWAY_TBD).join('{LOGO_COLOR}');
    const found = [...text.matchAll(LEARN_COLORWAY_RE)];
    if (found.length === 1) {
      text = text.replace(LEARN_COLORWAY_RE, '{LOGO_COLOR}');
    } else if (found.length > 1) {
      let n = 0;
      text = text.replace(LEARN_COLORWAY_RE, () => `{LOGO_COLOR_${Math.min(++n, 4)}}`);
    }
    return text;
  }

  // ART# prefixes like G574 / GS574 (+ bare gender letter fallback, like the built-in rules)
  function learnPrefixes(arts, gender, modelDigits) {
    const counts = new Map();
    arts.forEach(raw => {
      const art = String(raw || '').toUpperCase().replace(/\s+/g, '');
      if (!art) return;
      let pref = '';
      if (modelDigits) {
        const i = art.indexOf(modelDigits);
        if (i > 0 && i <= 4 && /^[A-Z]+$/.test(art.slice(0, i))) pref = art.slice(0, i + modelDigits.length);
      }
      if (!pref) {
        const m = art.match(/^([A-Z]{1,4})(\d{3})/);
        if (m) pref = m[1] + m[2];
      }
      if (pref) counts.set(pref, (counts.get(pref) || 0) + 1);
    });
    const list = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(e => e[0]).slice(0, 5);
    if (/^[A-Z]$/.test(gender) && arts.some(a => String(a || '').toUpperCase().startsWith(gender)) && !list.includes(gender)) {
      list.push(gender);
    }
    return list;
  }

  function slashSegments(art) {
    return Math.max(1, String(art || '').split('/').map(s => s.trim()).filter(Boolean).length);
  }

  // Build a Model Rule (same shape as the built-in ones) from one imported SPP sheet
  function learnRuleFromSheet(sheet) {
    const warnings = [];
    const allItems = (sheet.items || []).filter(it => String(it.art || '').trim() || String(it.coverDesc || '').trim());
    const items = allItems.filter(it => String(it.gender || '').trim());
    const noGender = allItems.length - items.length;
    if (noGender) warnings.push(`${noGender} row(s) without GENDER were skipped.`);
    if (!items.length) return { rule: null, rowCount: allItems.length, warnings: warnings.concat('No rows with a GENDER found on this sheet.') };

    const name = normRuleName(sheet.header?.model || sheet.name) || 'NEW MODEL';
    const modelDigits = (name.match(/\d{3,4}/) || [''])[0];
    const firstWord = (name.match(/^[A-Z][A-Z/&-]*/) || [''])[0];

    const pick = (field, label) => {
      const vals = items.map(it => it[field]);
      if (distinctCount(vals) > 1) warnings.push(`Different ${label} values in the file — used the most common one.`);
      return modeOf(vals);
    };

    // Quantity rule: do slash-joined ART#s (P5743S9/711) multiply the base qty?
    const baseByGender = new Map();
    let multiplyVotes = 0, flatVotes = 0;
    const genders = [...new Set(items.map(it => String(it.gender).trim().toUpperCase()))];
    genders.forEach(g => {
      const gi = items.filter(it => String(it.gender).trim().toUpperCase() === g);
      const plain = gi.filter(it => slashSegments(it.art) === 1).map(it => Number(it.qty)).filter(q => q > 0);
      let base = Number(modeOf(plain.map(String))) || 0;
      if (!base) base = Number(modeOf(gi.map(it => String(Math.round((Number(it.qty) || 0) / slashSegments(it.art)))))) || 12;
      baseByGender.set(g, base);
      gi.filter(it => slashSegments(it.art) > 1).forEach(it => {
        const q = Number(it.qty) || 0;
        if (q === base * slashSegments(it.art)) multiplyVotes++;
        else if (q === base) flatVotes++;
      });
    });

    // Picture merging (Column R): which genders share one merged picture box
    const groups = [];
    items.forEach((it, i) => {
      if (i > 0 && it.mergePicWithAbove && groups.length) groups[groups.length - 1].push(it);
      else groups.push([it]);
    });
    const big = groups.filter(g => g.length >= 3).length;
    const pairs = groups.filter(g => g.length === 2).length;
    const picGroupMode = big && big >= pairs ? 'merge_all' : (pairs ? 'gp_sep_i' : 'individual');

    const genderRules = genders.map(g => {
      const gi = items.filter(it => String(it.gender).trim().toUpperCase() === g);
      const tpls = gi.map(it => remarkToTemplate(it.coverRemark));
      if (distinctCount(tpls) > 1) warnings.push(`Gender ${g}: rows have different cover remarks — used the most common one.`);
      return {
        gender: g,
        prefixes: learnPrefixes(gi.map(it => it.art), g, modelDigits),
        defaultSize: modeOf(gi.map(it => String(it.size || '').toUpperCase())) || '4M',
        process: modeOf(gi.map(it => it.process)) || 'Screen Print',
        thickness: modeOf(gi.map(it => it.thickness)) || '4mm',
        baseQty: baseByGender.get(g) || 12,
        coverRemarkTpl: modeOf(tpls),
        insertRemarkTpl: modeOf(gi.map(it => it.insertRemark))
      };
    });

    const rule = {
      name,
      projectType: firstWord && firstWord !== modelDigits ? firstWord : 'CUSTOM',
      defaultProcess: modeOf(items.map(it => it.process)) || 'Screen Print',
      sheetTab: normRuleName(sheet.name || name).slice(0, 31),
      coverDesc: pick('coverDesc', 'Sockliner Cover'),
      coverColor: pick('coverColor', 'Cover Color') || 'NO DYE',
      coverSupplier: pick('coverSupplier', 'Cover Supplier').toUpperCase(),
      insertDesc: pick('insertDesc', 'Insert'),
      insertColor: pick('insertColor', 'Insert Color'),
      insertSupplier: pick('insertSupplier', 'Insert Supplier').toUpperCase(),
      picGroupMode,
      multiplySlashQty: !(flatVotes > multiplyVotes),
      genderRules
    };
    return { rule, rowCount: allItems.length, warnings: [...new Set(warnings)] };
  }

  const LEARN_TOP_FIELDS = [
    ['coverDesc', 'Sockliner Cover'], ['coverColor', 'Cover Color'], ['coverSupplier', 'Cover Supplier'],
    ['insertDesc', 'Insert'], ['insertColor', 'Insert Color'], ['insertSupplier', 'Insert Supplier'],
    ['defaultProcess', 'Default Process'], ['picGroupMode', 'Picture Merging'], ['multiplySlashQty', 'Slash ART# multiplies QTY']
  ];
  const LEARN_GENDER_FIELDS = [
    ['prefixes', 'Prefixes'], ['defaultSize', 'Size'], ['thickness', 'Thickness'], ['baseQty', 'Base QTY'],
    ['process', 'Process'], ['coverRemarkTpl', 'Cover Remark'], ['insertRemarkTpl', 'Insert Remark']
  ];
  const PIC_MODE_LABELS = { gp_sep_i: 'G + P merged, I separate', merge_all: 'All genders merged', individual: 'One picture per row' };

  // Update keeps the rule's id, name, project type and tab name; gender groups missing from the file are kept
  function mergeLearnedIntoExisting(existing, learned) {
    const out = deepClone(existing);
    LEARN_TOP_FIELDS.forEach(([k]) => {
      if (learned[k] !== undefined && learned[k] !== '' && !sameLearnVal(out[k], learned[k])) out[k] = learned[k];
    });
    learned.genderRules.forEach(lg => {
      const eg = out.genderRules.find(g => g.gender === lg.gender);
      if (!eg) { out.genderRules.push(deepClone(lg)); return; }
      eg.prefixes = [...new Set([...(eg.prefixes || []), ...lg.prefixes])];
      ['defaultSize', 'thickness', 'baseQty', 'process', 'coverRemarkTpl', 'insertRemarkTpl'].forEach(k => {
        if (lg[k] !== undefined && lg[k] !== '' && !sameLearnVal(eg[k], lg[k])) eg[k] = lg[k];
      });
    });
    return out;
  }

  // Values equal apart from spacing (e.g. a trailing space) count as unchanged
  function sameLearnVal(a, b) {
    const norm = (v) => Array.isArray(v) ? v.map(x => String(x).trim()).join(',') : String(v ?? '').replace(/\s+/g, ' ').trim();
    return norm(a) === norm(b);
  }

  function fmtLearnVal(k, v) {
    if (k === 'picGroupMode') return PIC_MODE_LABELS[v] || v;
    if (k === 'multiplySlashQty') return v ? 'Yes' : 'No';
    if (Array.isArray(v)) return v.join(', ');
    return String(v ?? '');
  }

  function diffRules(before, after) {
    const rows = [];
    LEARN_TOP_FIELDS.forEach(([k, label]) => {
      if (!sameLearnVal(before[k], after[k])) rows.push({ label, from: fmtLearnVal(k, before[k]), to: fmtLearnVal(k, after[k]) });
    });
    after.genderRules.forEach(ag => {
      const bg = before.genderRules.find(g => g.gender === ag.gender);
      if (!bg) { rows.push({ label: `Gender ${ag.gender}`, from: '—', to: 'new gender group' }); return; }
      LEARN_GENDER_FIELDS.forEach(([k, label]) => {
        if (!sameLearnVal(bg[k], ag[k])) rows.push({ label: `${ag.gender} · ${label}`, from: fmtLearnVal(k, bg[k]), to: fmtLearnVal(k, ag[k]) });
      });
    });
    return rows;
  }

  let learnCandidates = [];

  function renderLearnRuleModal() {
    const body = document.getElementById('learnRuleBody');
    const applyBtn = document.getElementById('applyLearnRuleBtn');
    if (!body) return;
    if (!learnCandidates.length) {
      body.innerHTML = '<p class="learn-empty">No SPP sheets with rows were found in this file.</p>';
      applyBtn.disabled = true;
      return;
    }
    body.innerHTML = learnCandidates.map((c, ci) => {
      if (!c.rule) {
        return `<div class="learn-card learn-card-skip"><div class="learn-card-head"><strong>Sheet "${escHtml(c.sheetName)}"</strong> — skipped</div>
          <ul class="learn-warn">${c.warnings.map(w => `<li>${escHtml(w)}</li>`).join('')}</ul></div>`;
      }
      const name = normRuleName(c.name);
      const existing = appState.modelRules.find(r => normRuleName(r.name) === name);
      const after = existing ? mergeLearnedIntoExisting(existing, c.rule) : c.rule;
      const diff = existing ? diffRules(existing, after) : [];
      const badge = existing
        ? `<span class="learn-badge learn-badge-update">Update existing rule</span>`
        : `<span class="learn-badge learn-badge-new">New rule</span>`;
      const diffHtml = existing
        ? (diff.length
          ? `<div class="learn-sub">What changes in "${escHtml(existing.name)}" (${diff.length})</div>
             <table class="learn-table learn-diff"><thead><tr><th>Field</th><th>Now</th><th>From this file</th></tr></thead><tbody>
             ${diff.map(d => `<tr><td>${escHtml(d.label)}</td><td class="learn-from">${escHtml(d.from) || '<em>empty</em>'}</td><td class="learn-to">${escHtml(d.to) || '<em>empty</em>'}</td></tr>`).join('')}
             </tbody></table>`
          : `<div class="learn-same">✓ "${escHtml(existing.name)}" already matches this file — nothing to change.</div>`)
        : '';
      const r = after;
      return `
        <div class="learn-card${c.include ? '' : ' is-off'}">
          <div class="learn-card-head">
            <label class="learn-include"><input type="checkbox" data-learn-include="${ci}" ${c.include ? 'checked' : ''} /> Use</label>
            <label class="learn-name">Model name
              <input type="text" class="field-input" data-learn-name="${ci}" value="${escHtml(c.name)}" maxlength="60" />
            </label>
            ${badge}
            <span class="learn-src">From sheet "${escHtml(c.sheetName)}" · ${c.rowCount} row${c.rowCount !== 1 ? 's' : ''}</span>
          </div>
          ${diffHtml}
          <div class="learn-sub">${existing ? 'Rule after update' : 'Rule that will be created'}</div>
          <table class="learn-table">
            <tbody>
              <tr><th>Cover</th><td>${escHtml(r.coverDesc)} · <b>${escHtml(r.coverSupplier)}</b> · ${escHtml(r.coverColor)}</td></tr>
              <tr><th>Insert</th><td>${escHtml(r.insertDesc)} · <b>${escHtml(r.insertSupplier)}</b> · ${escHtml(r.insertColor)}</td></tr>
              <tr><th>Process / pictures</th><td>${escHtml(r.defaultProcess)} · ${escHtml(PIC_MODE_LABELS[r.picGroupMode] || r.picGroupMode)} · Slash ART# multiplies QTY: ${r.multiplySlashQty ? 'Yes' : 'No'}</td></tr>
            </tbody>
          </table>
          <table class="learn-table learn-genders">
            <thead><tr><th>Gender</th><th>Prefixes</th><th>Size</th><th>Thick.</th><th>Base QTY</th><th>Process</th><th>Cover remark template</th><th>Insert remark</th></tr></thead>
            <tbody>
              ${r.genderRules.map(g => `<tr>
                <td><b>${escHtml(g.gender)}</b></td><td>${escHtml((g.prefixes || []).join(', '))}</td><td>${escHtml(g.defaultSize)}</td>
                <td>${escHtml(g.thickness)}</td><td>${escHtml(g.baseQty)}</td><td>${escHtml(g.process)}</td>
                <td class="learn-tpl">${escHtml(g.coverRemarkTpl)}</td><td class="learn-tpl">${escHtml(g.insertRemarkTpl)}</td></tr>`).join('')}
            </tbody>
          </table>
          ${c.warnings.length ? `<ul class="learn-warn">${c.warnings.map(w => `<li>${escHtml(w)}</li>`).join('')}</ul>` : ''}
        </div>`;
    }).join('');
    const n = learnCandidates.filter(c => c.rule && c.include && normRuleName(c.name)).length;
    applyBtn.disabled = n === 0;
    applyBtn.textContent = n === 1 ? 'Apply 1 Model Rule' : `Apply ${n} Model Rules`;
  }

  // sheets: imported sheet objects; linkSheets: open workbook sheets to point at the new rules
  function openLearnRuleModal(sheets, fileName, linkSheets = []) {
    learnCandidates = (sheets || []).map(sh => {
      const res = learnRuleFromSheet(sh);
      return {
        sheetName: sh.name,
        sheetRef: linkSheets.includes(sh) ? sh : null,
        sourceItems: sh.items || [],
        name: res.rule ? res.rule.name : '',
        include: Boolean(res.rule),
        rule: res.rule,
        rowCount: res.rowCount,
        warnings: res.warnings
      };
    });
    document.getElementById('learnRuleModalSub').textContent =
      `From "${fileName}". Check what will be created or changed — nothing is saved until you click Apply.`;
    renderLearnRuleModal();
    document.getElementById('learnRuleModal').classList.remove('hidden');
  }

  function closeLearnRuleModal() {
    document.getElementById('learnRuleModal').classList.add('hidden');
    learnCandidates = [];
  }

  async function handleLearnRuleXlsxFile(file) {
    if (!file) return;
    try {
      const sheets = await window.importSppXlsxBuffer(await file.arrayBuffer());
      openLearnRuleModal(sheets, file.name, []);
    } catch (err) {
      console.error('Learn rule from xlsx failed:', err);
      showToast('Could not read that SPP Excel: ' + err.message, 'error');
    }
  }

  function registerLearnedMaterials(rule) {
    const covSup = rule.coverSupplier ? ensureSupplierRegistered(rule.coverSupplier) : '';
    const insSup = rule.insertSupplier ? ensureSupplierRegistered(rule.insertSupplier) : '';
    if (rule.coverDesc && !findMatchingPreset(appState.coverPresets, rule.coverDesc, covSup)) {
      appState.coverPresets.push({ id: 'cov_xl_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6), description: rule.coverDesc, color: rule.coverColor || 'NO DYE', supplier: covSup || 'LONG JOHN (IDN)', isBuiltIn: false });
      saveStoredJson(STORAGE_KEYS.COVER_PRESETS, appState.coverPresets);
    }
    if (rule.insertDesc && !findMatchingPreset(appState.insertPresets, rule.insertDesc, insSup)) {
      appState.insertPresets.push({ id: 'ins_xl_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6), description: rule.insertDesc, color: rule.insertColor || '', supplier: insSup || 'CBMJ', isBuiltIn: false });
      saveStoredJson(STORAGE_KEYS.INSERT_PRESETS, appState.insertPresets);
    }
  }

  function applyLearnedRules() {
    const chosen = learnCandidates.filter(c => c.rule && c.include && normRuleName(c.name));
    if (!chosen.length) return;
    const before = {
      modelRules: deepClone(appState.modelRules),
      coverPresets: deepClone(appState.coverPresets),
      insertPresets: deepClone(appState.insertPresets),
      suppliers: deepClone(appState.suppliers),
      sheetRules: appState.sheets.map(sh => [sh, sh.modelRuleId])
    };
    let created = 0, updated = 0, firstId = null;
    const logoSources = [];
    chosen.forEach((c, i) => {
      const name = normRuleName(c.name);
      const learned = { ...deepClone(c.rule), name };
      const idx = appState.modelRules.findIndex(r => normRuleName(r.name) === name);
      let rule;
      if (idx >= 0) {
        rule = mergeLearnedIntoExisting(appState.modelRules[idx], learned);
        appState.modelRules[idx] = rule;
        updated++;
      } else {
        rule = { ...learned, id: `rule_xl_${Date.now()}_${i}` };
        appState.modelRules.push(rule);
        created++;
      }
      registerLearnedMaterials(rule);
      if (c.sheetRef && appState.sheets.includes(c.sheetRef)) c.sheetRef.modelRuleId = rule.id;
      logoSources.push({ modelRuleId: rule.id, items: c.sourceItems || [] });
      if (!firstId) firstId = rule.id;
    });
    appState.modelRules = sanitizeModelRules(appState.modelRules);
    saveStoredJson(STORAGE_KEYS.MODEL_RULES, appState.modelRules);
    closeLearnRuleModal();
    // The file's logos now belong to these models, so pasting one later can find its model
    rememberWorkbookLogos(logoSources);
    if (!document.getElementById('modelRulesModal').classList.contains('hidden')) {
      appState.editingRuleId = firstId;
      populateModelRulesModal();
    }
    renderAll();
    const parts = [];
    if (created) parts.push(`created ${created}`);
    if (updated) parts.push(`updated ${updated}`);
    showToast(`Model Rules from Excel: ${parts.join(', ')}.`, 'success', {
      actionLabel: 'Undo',
      onAction: () => {
        appState.modelRules = before.modelRules;
        appState.coverPresets = before.coverPresets;
        appState.insertPresets = before.insertPresets;
        appState.suppliers = before.suppliers;
        before.sheetRules.forEach(([sh, id]) => { sh.modelRuleId = id; });
        saveStoredJson(STORAGE_KEYS.MODEL_RULES, appState.modelRules);
        saveStoredJson(STORAGE_KEYS.COVER_PRESETS, appState.coverPresets);
        saveStoredJson(STORAGE_KEYS.INSERT_PRESETS, appState.insertPresets);
        saveStoredJson(STORAGE_KEYS.SUPPLIERS, appState.suppliers);
        if (!document.getElementById('modelRulesModal').classList.contains('hidden')) {
          appState.editingRuleId = appState.modelRules[0].id;
          populateModelRulesModal();
        }
        renderAll();
        showToast('Undone — Model Rules restored.', 'success');
      }
    });
  }

  document.getElementById('learnRuleXlsxInput')?.addEventListener('change', (e) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    handleLearnRuleXlsxFile(f);
  });
  document.getElementById('learnRuleBody')?.addEventListener('change', (e) => {
    const inc = e.target.closest('[data-learn-include]');
    if (inc) {
      learnCandidates[Number(inc.dataset.learnInclude)].include = inc.checked;
      renderLearnRuleModal();
      return;
    }
    const nm = e.target.closest('[data-learn-name]');
    if (nm) {
      learnCandidates[Number(nm.dataset.learnName)].name = normRuleName(nm.value);
      renderLearnRuleModal();
    }
  });
  document.getElementById('applyLearnRuleBtn')?.addEventListener('click', applyLearnedRules);
  document.getElementById('cancelLearnRuleBtn')?.addEventListener('click', closeLearnRuleModal);
  document.getElementById('closeLearnRuleModalBtn')?.addEventListener('click', closeLearnRuleModal);

  // --------------------------------------------------------------------------
  // 9. SOCKLINER COVERS, INSERTS & SUPPLIERS CATALOG + DROPDOWN HANDLERS
  // --------------------------------------------------------------------------
  function applyCoverPresetToSheet(preset) {
    const sh = getActiveSheet();
    const rule = getActiveSheetRule();
    if (!sh || !preset) return;
    if (rule) {
      rule.coverDesc = preset.description;
      rule.coverColor = preset.color;
      rule.coverSupplier = preset.supplier;
      saveStoredJson(STORAGE_KEYS.MODEL_RULES, appState.modelRules);
    }
    (sh.items || []).forEach(it => {
      it.coverDesc = preset.description;
      it.coverColor = preset.color;
      it.coverSupplier = preset.supplier;
    });
    renderAll();
    showToast(`Selected Sockliner Cover "${preset.description.trim()}" (${preset.supplier})`, 'success');
  }

  function applyInsertPresetToSheet(preset) {
    const sh = getActiveSheet();
    const rule = getActiveSheetRule();
    if (!sh || !preset) return;
    if (rule) {
      rule.insertDesc = preset.description;
      rule.insertColor = preset.color;
      rule.insertSupplier = preset.supplier;
      saveStoredJson(STORAGE_KEYS.MODEL_RULES, appState.modelRules);
    }
    (sh.items || []).forEach(it => {
      it.insertDesc = preset.description;
      it.insertColor = preset.color;
      it.insertSupplier = preset.supplier;
    });
    renderAll();
    showToast(`Selected Insert "${preset.description.trim()}" (${preset.supplier})`, 'success');
  }

  // Document Header Sheet-Wide Cover & Insert Dropdown Menus
  document.getElementById('sheetCoverSelect').addEventListener('change', (e) => {
    const val = e.target.value;
    if (val === '__ADD_NEW__') {
      renderWorkbookTabsAndControls();
      openCatalogModal('covers', { scope: 'sheet', kind: 'cover' });
      return;
    }
    const preset = appState.coverPresets.find(p => p.id === val);
    if (preset) applyCoverPresetToSheet(preset);
  });

  document.getElementById('sheetInsertSelect').addEventListener('change', (e) => {
    const val = e.target.value;
    if (val === '__ADD_NEW__') {
      renderWorkbookTabsAndControls();
      openCatalogModal('inserts', { scope: 'sheet', kind: 'insert' });
      return;
    }
    const preset = appState.insertPresets.find(p => p.id === val);
    if (preset) applyInsertPresetToSheet(preset);
  });

  document.getElementById('quickAddCoverBtn').addEventListener('click', () => {
    openCatalogModal('covers', { scope: 'sheet', kind: 'cover' });
  });

  document.getElementById('quickAddInsertBtn').addEventListener('click', () => {
    openCatalogModal('inserts', { scope: 'sheet', kind: 'insert' });
  });

  // Per-Row Cover & Insert Dropdown Menus inside Live Excel Paper
  document.getElementById('liveExcelPaper').addEventListener('change', (e) => {
    const sh = getActiveSheet();
    if (!sh) return;

    if (e.target?.dataset?.rowCoverPreset !== undefined) {
      const idx = Number(e.target.dataset.rowCoverPreset);
      const val = e.target.value;
      if (val === '__ADD_NEW__') {
        renderLiveExcelPaper();
        openCatalogModal('covers', { scope: 'row', rowIdx: idx, kind: 'cover' });
        return;
      }
      const preset = appState.coverPresets.find(p => p.id === val);
      if (preset && sh.items[idx]) {
        sh.items[idx].coverDesc = preset.description;
        sh.items[idx].coverColor = preset.color;
        sh.items[idx].coverSupplier = preset.supplier;
        renderAll();
        showToast(`Row #${idx + 1} Cover set to "${preset.description.trim()}" (${preset.supplier})`, 'success');
      }
      return;
    }

    if (e.target?.dataset?.rowInsertPreset !== undefined) {
      const idx = Number(e.target.dataset.rowInsertPreset);
      const val = e.target.value;
      if (val === '__ADD_NEW__') {
        renderLiveExcelPaper();
        openCatalogModal('inserts', { scope: 'row', rowIdx: idx, kind: 'insert' });
        return;
      }
      const preset = appState.insertPresets.find(p => p.id === val);
      if (preset && sh.items[idx]) {
        sh.items[idx].insertDesc = preset.description;
        sh.items[idx].insertColor = preset.color;
        sh.items[idx].insertSupplier = preset.supplier;
        renderAll();
        showToast(`Row #${idx + 1} Insert set to "${preset.description.trim()}" (${preset.supplier})`, 'success');
      }
    }
  });

  // Supplier Popover
  function openSupplierPopover(anchorEl, currentValue, onPick) {
    const pop = document.getElementById('supplierPopover');
    const curUpper = String(currentValue || '').trim().toUpperCase();
    pop.innerHTML = '';

    const listBox = document.createElement('div');
    listBox.style.maxHeight = '195px';
    listBox.style.overflowY = 'auto';

    appState.suppliers.forEach(sup => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'popover-item';
      btn.innerHTML = `<span>${escHtml(sup)}</span>${sup === curUpper ? '<span style="color:#0172ae;">✓</span>' : ''}`;
      btn.addEventListener('click', () => {
        onPick(sup);
        closeSupplierPopover();
      });
      listBox.appendChild(btn);
    });

    const footer = document.createElement('div');
    footer.style.borderTop = '1px solid #e2e8f0';
    footer.style.marginTop = '4px';
    footer.style.paddingTop = '4px';
    const manageBtn = document.createElement('button');
    manageBtn.type = 'button';
    manageBtn.className = 'popover-item';
    manageBtn.style.color = '#0172ae';
    manageBtn.textContent = '+ Manage Covers, Inserts & Suppliers...';
    manageBtn.addEventListener('click', () => {
      closeSupplierPopover();
      openCatalogModal('suppliers', null);
    });
    footer.appendChild(manageBtn);

    pop.appendChild(listBox);
    pop.appendChild(footer);
    pop.classList.remove('hidden');

    const rect = anchorEl.getBoundingClientRect();
    const popH = pop.offsetHeight || 180;
    const top = (window.innerHeight - rect.bottom < popH + 12)
      ? Math.max(8, rect.top - popH - 4)
      : rect.bottom + 4;
    const left = Math.min(window.innerWidth - 220, Math.max(8, rect.left - 120));
    pop.style.top = `${top}px`;
    pop.style.left = `${left}px`;
  }

  function closeSupplierPopover() {
    document.getElementById('supplierPopover').classList.add('hidden');
  }

  document.addEventListener('click', (e) => {
    const pop = document.getElementById('supplierPopover');
    if (!pop.classList.contains('hidden') && !pop.contains(e.target)) {
      closeSupplierPopover();
    }
  });

  // 3-Tab Catalog Modal (Covers / Inserts / Suppliers)
  function setCatalogModalTab(tabName) {
    appState.activeCatalogTab = tabName;
    document.querySelectorAll('[data-cat-tab]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.catTab === tabName);
    });
    document.getElementById('catPanelCovers').classList.toggle('hidden', tabName !== 'covers');
    document.getElementById('catPanelInserts').classList.toggle('hidden', tabName !== 'inserts');
    document.getElementById('catPanelSuppliers').classList.toggle('hidden', tabName !== 'suppliers');
  }

  function openCatalogModal(tabName = 'covers', pendingTarget = null) {
    appState.pendingCatalogTarget = pendingTarget;
    setCatalogModalTab(tabName);
    renderCatalogModalLists();
    document.getElementById('supplierModal').classList.remove('hidden');
    if (tabName === 'covers') {
      setTimeout(() => document.getElementById('newCoverDescInput')?.focus(), 40);
    } else if (tabName === 'inserts') {
      setTimeout(() => document.getElementById('newInsertDescInput')?.focus(), 40);
    } else {
      setTimeout(() => document.getElementById('newSupplierNameInput')?.focus(), 40);
    }
  }

  function closeSupplierModal() {
    appState.pendingCatalogTarget = null;
    document.getElementById('supplierModal').classList.add('hidden');
  }

  document.querySelectorAll('[data-cat-tab]').forEach(btn => {
    btn.addEventListener('click', () => setCatalogModalTab(btn.dataset.catTab));
  });

  function renderCatalogModalLists() {
    // Datalist for Supplier auto-complete inside Add Cover / Add Insert forms
    const dl = document.getElementById('supplierPresetsDatalist');
    if (dl) {
      dl.innerHTML = appState.suppliers.map(s => `<option value="${escHtml(s)}"></option>`).join('');
    }

    // 1) Sockliner Covers List
    const covBox = document.getElementById('coverPresetsListBox');
    covBox.innerHTML = appState.coverPresets.map((p, i) => `
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:9px 12px;border-bottom:1px solid #f1f5f9;font-size:12px;">
        <div style="min-width:0;flex:1;">
          <div style="font-weight:700;color:#0f172a;">${escHtml(p.description)}</div>
          <div style="font-size:11px;color:#64748b;margin-top:2px;">
            Supplier: <strong style="color:#0172ae;">${escHtml(p.supplier)}</strong> · Default Color: <strong>${escHtml(p.color || 'NO DYE')}</strong>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <button type="button" class="btn btn-light btn-xs" data-use-cover="${i}">Use on Sheet</button>
          ${p.isBuiltIn
            ? '<span style="font-size:10.5px;color:#94a3b8;font-weight:600;padding:0 4px;">Built-in</span>'
            : `<button type="button" class="btn btn-danger-soft btn-xs" data-del-cover="${i}">Remove</button>`}
        </div>
      </div>
    `).join('');

    // 2) Inserts List
    const insBox = document.getElementById('insertPresetsListBox');
    insBox.innerHTML = appState.insertPresets.map((p, i) => `
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:9px 12px;border-bottom:1px solid #f1f5f9;font-size:12px;">
        <div style="min-width:0;flex:1;">
          <div style="font-weight:700;color:#0f172a;">${escHtml(p.description)}</div>
          <div style="font-size:11px;color:#64748b;margin-top:2px;">
            Supplier: <strong style="color:#0172ae;">${escHtml(p.supplier)}</strong> · Default Color: <strong>${escHtml(p.color)}</strong>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <button type="button" class="btn btn-light btn-xs" data-use-insert="${i}">Use on Sheet</button>
          ${p.isBuiltIn
            ? '<span style="font-size:10.5px;color:#94a3b8;font-weight:600;padding:0 4px;">Built-in</span>'
            : `<button type="button" class="btn btn-danger-soft btn-xs" data-del-insert="${i}">Remove</button>`}
        </div>
      </div>
    `).join('');

    // 3) Suppliers List
    const supBox = document.getElementById('supplierListBox');
    supBox.innerHTML = appState.suppliers.map((sup, i) => {
      const isBuiltIn = DEFAULT_SUPPLIERS.includes(sup);
      return `
        <div data-sup-row="${i}" style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border-bottom:1px solid #f1f5f9;font-size:12px;">
          <strong style="flex:1;min-width:0;">${escHtml(sup)}</strong>
          <div style="display:flex;align-items:center;gap:6px;">
            <button type="button" class="btn btn-light btn-xs" data-edit-sup="${i}">Edit</button>
            ${isBuiltIn
              ? '<span style="font-size:10.5px;color:#94a3b8;font-weight:600;">Built-in</span>'
              : `<button type="button" class="btn btn-danger-soft btn-xs" data-del-sup="${i}">Remove</button>`}
          </div>
        </div>
      `;
    }).join('');
  }

  function applyCreatedPresetToTarget(preset, kind) {
    const target = appState.pendingCatalogTarget;
    const sh = getActiveSheet();

    if (target && target.scope === 'row' && sh?.items?.[target.rowIdx]) {
      const it = sh.items[target.rowIdx];
      if (kind === 'cover') {
        it.coverDesc = preset.description;
        it.coverColor = preset.color;
        it.coverSupplier = preset.supplier;
      } else {
        it.insertDesc = preset.description;
        it.insertColor = preset.color;
        it.insertSupplier = preset.supplier;
      }
      renderAll();
      closeSupplierModal();
      showToast(`Added & applied "${preset.description}" (${preset.supplier}) to Row #${target.rowIdx + 1}!`, 'success');
      return;
    }

    if (target && target.scope === 'ruleModal') {
      if (kind === 'cover') {
        document.getElementById('ruleCoverDescInput').value = preset.description;
        document.getElementById('ruleCoverColorInput').value = preset.color;
        document.getElementById('ruleCoverSupplierInput').value = preset.supplier;
      } else {
        document.getElementById('ruleInsertDescInput').value = preset.description;
        document.getElementById('ruleInsertColorInput').value = preset.color;
        document.getElementById('ruleInsertSupplierInput').value = preset.supplier;
      }
      syncRuleModalMaterialDropdowns();
      renderAll();
      closeSupplierModal();
      showToast(`Added "${preset.description}" (${preset.supplier}) to Model Rule!`, 'success');
      return;
    }

    // Default / 'sheet' scope: apply across active sheet & sync dropdowns
    if (kind === 'cover') {
      applyCoverPresetToSheet(preset);
    } else {
      applyInsertPresetToSheet(preset);
    }
    if (target && target.scope === 'sheet') {
      closeSupplierModal();
    } else {
      renderCatalogModalLists();
    }
  }

  document.getElementById('addCoverPresetForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const descInp = document.getElementById('newCoverDescInput');
    const supInp = document.getElementById('newCoverSupplierInput');
    const colInp = document.getElementById('newCoverColorInput');

    const description = descInp.value.trim();
    const supplier = ensureSupplierRegistered(supInp.value);
    const color = colInp.value.trim().toUpperCase() || 'NO DYE';
    if (!description || !supplier) return;

    let preset = findMatchingPreset(appState.coverPresets, description, supplier);
    if (!preset) {
      preset = {
        id: 'cov_custom_' + Date.now(),
        description,
        color,
        supplier,
        isBuiltIn: false
      };
      appState.coverPresets.push(preset);
      saveStoredJson(STORAGE_KEYS.COVER_PRESETS, appState.coverPresets);
    } else {
      preset.color = color;
      saveStoredJson(STORAGE_KEYS.COVER_PRESETS, appState.coverPresets);
    }

    descInp.value = '';
    supInp.value = '';
    colInp.value = 'NO DYE';
    applyCreatedPresetToTarget(preset, 'cover');
  });

  document.getElementById('addInsertPresetForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const descInp = document.getElementById('newInsertDescInput');
    const supInp = document.getElementById('newInsertSupplierInput');
    const colInp = document.getElementById('newInsertColorInput');

    const description = descInp.value.trim();
    const supplier = ensureSupplierRegistered(supInp.value);
    const color = colInp.value.trim() || '17-4402 TCX PANTONE  NEUTRAL GREY';
    if (!description || !supplier) return;

    let preset = findMatchingPreset(appState.insertPresets, description, supplier);
    if (!preset) {
      preset = {
        id: 'ins_custom_' + Date.now(),
        description,
        color,
        supplier,
        isBuiltIn: false
      };
      appState.insertPresets.push(preset);
      saveStoredJson(STORAGE_KEYS.INSERT_PRESETS, appState.insertPresets);
    } else {
      preset.color = color;
      saveStoredJson(STORAGE_KEYS.INSERT_PRESETS, appState.insertPresets);
    }

    descInp.value = '';
    supInp.value = '';
    applyCreatedPresetToTarget(preset, 'insert');
  });

  document.getElementById('coverPresetsListBox').addEventListener('click', (e) => {
    const useBtn = e.target.closest('[data-use-cover]');
    if (useBtn) {
      const p = appState.coverPresets[Number(useBtn.dataset.useCover)];
      if (p) applyCreatedPresetToTarget(p, 'cover');
      return;
    }
    const delBtn = e.target.closest('[data-del-cover]');
    if (delBtn) {
      const idx = Number(delBtn.dataset.delCover);
      const removed = appState.coverPresets[idx];
      if (removed && !removed.isBuiltIn) {
        appState.coverPresets.splice(idx, 1);
        saveStoredJson(STORAGE_KEYS.COVER_PRESETS, appState.coverPresets);
        renderCatalogModalLists();
        renderAll();
        showToast(`Removed Cover preset "${removed.description}"`, 'info');
      }
    }
  });

  document.getElementById('insertPresetsListBox').addEventListener('click', (e) => {
    const useBtn = e.target.closest('[data-use-insert]');
    if (useBtn) {
      const p = appState.insertPresets[Number(useBtn.dataset.useInsert)];
      if (p) applyCreatedPresetToTarget(p, 'insert');
      return;
    }
    const delBtn = e.target.closest('[data-del-insert]');
    if (delBtn) {
      const idx = Number(delBtn.dataset.delInsert);
      const removed = appState.insertPresets[idx];
      if (removed && !removed.isBuiltIn) {
        appState.insertPresets.splice(idx, 1);
        saveStoredJson(STORAGE_KEYS.INSERT_PRESETS, appState.insertPresets);
        renderCatalogModalLists();
        renderAll();
        showToast(`Removed Insert preset "${removed.description}"`, 'info');
      }
    }
  });

  document.getElementById('supplierListBox').addEventListener('click', (e) => {
    const editBtn = e.target.closest('[data-edit-sup]');
    if (editBtn) {
      const idx = Number(editBtn.dataset.editSup);
      const oldName = appState.suppliers[idx];
      const row = editBtn.closest('[data-sup-row]');
      if (!row || oldName === undefined) return;
      row.innerHTML = `
        <input type="text" class="field-input" data-edit-sup-input="${idx}" value="${escHtml(oldName)}" maxlength="80" style="flex:1;min-width:0;padding:4px 8px;font-size:12px;" />
        <button type="button" class="btn btn-primary-blue btn-xs" data-save-sup="${idx}">Save</button>
        <button type="button" class="btn btn-light btn-xs" data-cancel-sup="${idx}">Cancel</button>
      `;
      const inp = row.querySelector('[data-edit-sup-input]');
      inp.focus();
      inp.select();
      return;
    }

    const saveBtn = e.target.closest('[data-save-sup]');
    if (saveBtn) {
      const idx = Number(saveBtn.dataset.saveSup);
      const oldName = appState.suppliers[idx];
      const row = saveBtn.closest('[data-sup-row]');
      const inp = row?.querySelector('[data-edit-sup-input]');
      const newName = (inp?.value || '').trim().toUpperCase().slice(0, 80);
      if (!newName) return;
      if (newName !== oldName) {
        appState.suppliers[idx] = newName;
        appState.suppliers = Array.from(new Set(appState.suppliers));
        saveStoredJson(STORAGE_KEYS.SUPPLIERS, appState.suppliers);

        appState.coverPresets.forEach(p => { if (p.supplier === oldName) p.supplier = newName; });
        appState.insertPresets.forEach(p => { if (p.supplier === oldName) p.supplier = newName; });
        saveStoredJson(STORAGE_KEYS.COVER_PRESETS, appState.coverPresets);
        saveStoredJson(STORAGE_KEYS.INSERT_PRESETS, appState.insertPresets);

        appState.modelRules.forEach(r => {
          if (r.coverSupplier === oldName) r.coverSupplier = newName;
          if (r.insertSupplier === oldName) r.insertSupplier = newName;
        });
        saveStoredJson(STORAGE_KEYS.MODEL_RULES, appState.modelRules);

        appState.sheets.forEach(sh => {
          (sh.items || []).forEach(it => {
            if (it.coverSupplier === oldName) it.coverSupplier = newName;
            if (it.insertSupplier === oldName) it.insertSupplier = newName;
          });
        });
        renderAll();
        showToast(`Renamed supplier "${oldName}" → "${newName}"`, 'success');
      }
      renderCatalogModalLists();
      return;
    }

    if (e.target.closest('[data-cancel-sup]')) {
      renderCatalogModalLists();
      return;
    }

    const btn = e.target.closest('[data-del-sup]');
    if (!btn) return;
    const idx = Number(btn.dataset.delSup);
    const removed = appState.suppliers[idx];
    appState.suppliers.splice(idx, 1);
    saveStoredJson(STORAGE_KEYS.SUPPLIERS, appState.suppliers);
    renderCatalogModalLists();
    showToast(`Removed supplier "${removed}"`, 'info');
  });

  document.getElementById('addSupplierForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = document.getElementById('newSupplierNameInput');
    const val = ensureSupplierRegistered(inp.value);
    if (val) {
      showToast(`Added supplier "${val}"`, 'success');
    }
    inp.value = '';
    renderCatalogModalLists();
  });

  document.getElementById('openSuppliersBtn').addEventListener('click', () => openCatalogModal('covers', null));
  document.getElementById('closeSupplierModalBtn').addEventListener('click', closeSupplierModal);
  document.getElementById('doneSupplierModalBtn').addEventListener('click', closeSupplierModal);

  // --------------------------------------------------------------------------
  // 10. TOP ACTIONS: SAMPLE LOADER, CLEAR, PRINT A4, EXPORT .XLSX & OFFLINE .HTML
  // --------------------------------------------------------------------------
  document.getElementById('loadSampleSppBtn').addEventListener('click', () => {
    const existing = countAllItems();
    if (existing && !window.confirm(`Load the KIDS 574 + 603 sample?\n\nThis replaces your current workbook (${existing} row${existing !== 1 ? 's' : ''}). You can undo right after.`)) return;
    const undoSnap = existing ? snapshotWorkbook() : null;
    appState.sheets = buildAuthenticSampleSheets();
    appState.activeSheetIdx = 0;
    document.getElementById('exportFileNameInput').dataset.userEdited = '';
    renderAll();
    if (undoSnap) offerUndo('Loaded KIDS 574 + KIDS 603 sample workbook', undoSnap, 'success');
    else showToast('Loaded KIDS 574 + KIDS 603 sample workbook!', 'success');
  });

  document.getElementById('clearSheetBtn').addEventListener('click', () => {
    const sh = getActiveSheet();
    if (!sh) return;
    const n = sh.items?.length || 0;
    if (!n) {
      showToast(`"${sh.name}" has no rows to clear.`, 'info');
      return;
    }
    if (!window.confirm(`Clear all ${n} row${n !== 1 ? 's' : ''} on sheet "${sh.name}"?\n\nYou can undo right after.`)) return;
    const undoSnap = snapshotWorkbook();
    sh.items = [];
    renderAll();
    offerUndo(`Cleared ${n} row${n !== 1 ? 's' : ''} on "${sh.name}"`, undoSnap);
  });

  // Export Formatted Excel (.xlsx)
  document.getElementById('exportXlsxBtn').addEventListener('click', async () => {
    const totalItems = appState.sheets.reduce((s, sh) => s + (sh.items?.length || 0), 0);
    if (totalItems === 0) {
      showToast('Add at least 1 sockliner row before exporting to Excel.', 'warning');
      return;
    }
    if (!confirmProceedDespiteIssues(collectWorkbookIssues(), 'Export')) return;
    const btn = document.getElementById('exportXlsxBtn');
    const origHtml = btn.innerHTML;
    btn.disabled = true;
    try {
      const blob = await window.exportSppWorkbookToXlsx(appState.sheets.map(sh => ({
        ...sh,
        pageBreakItemIdx: computePageRanges(sh.items || []).slice(1).map(r => r[0])
      })));
      let fileName = (document.getElementById('exportFileNameInput').value || 'SPP_SOCKLINER.xlsx')
        .replace(/[\\/:*?"<>|\x00-\x1f]/g, '_')
        .trim() || 'SPP_SOCKLINER.xlsx';
      if (!fileName.toLowerCase().endsWith('.xlsx')) fileName += '.xlsx';

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      a.click();
      URL.revokeObjectURL(url);
      showToast(`Exported "${fileName}" (${appState.sheets.length} sheet(s), ${totalItems} items)!`, 'success');
      hasUnexportedWork = false;
    } catch (err) {
      console.error('Excel export failed:', err);
      showToast('Excel export failed: ' + err.message, 'error');
    } finally {
      btn.disabled = false;
      btn.innerHTML = origHtml;
    }
  });

  // ---- Print settings & pack-aware pagination ----
  const PRINT_CFG_KEY = 'pwi_spp_print_cfg_v1';
  const printCfg = (() => {
    try { return Object.assign({ rows: 6, density: 'normal', scope: 'active' }, JSON.parse(localStorage.getItem(PRINT_CFG_KEY) || '{}')); }
    catch (e) { return { rows: 6, density: 'normal', scope: 'active' }; }
  })();
  // Tuned row heights (pt) so 6 rows at Normal fit within 1 A4 Landscape sheet even with Chrome Headers & Footers ON
  const PRINT_DENSITY = { normal: [24, 9, 24], compact: [19, 7, 19], tight: [15, 6, 15] };

  // Group items into unbreakable packs:
  // 1) Any row with mergePicWithAbove === true stays with the row above
  // 2) Contiguous rows sharing the same packId stay together (e.g. G + P + I added together)
  // 3) Infant ('I') row immediately following a merged G+P pair (2-row span ending in 'P') stays with that colorway pack
  function computePackSpans(items) {
    if (!items.length) return [];
    const packs = [];
    let start = 0;
    for (let i = 1; i < items.length; i++) {
      const prev = items[i - 1];
      const cur = items[i];
      const samePackId = Boolean(cur.packId && prev.packId && cur.packId === prev.packId);
      const mergedPic = Boolean(cur.mergePicWithAbove);
      const infantCompletesGP =
        cur.gender === 'I' &&
        prev.gender === 'P' &&
        (i - 1 > start || Boolean(prev.mergePicWithAbove)) &&
        items[start]?.gender === 'G';
      if (mergedPic || samePackId || infantCompletesGP) {
        continue;
      }
      packs.push({ startIdx: start, endIdx: i - 1 });
      start = i;
    }
    packs.push({ startIdx: start, endIdx: items.length - 1 });
    return packs;
  }

  // Returns [[start,end),...] page ranges; a pack is NEVER split across different pages.
  function computePageRanges(items) {
    const max = Math.max(1, Number(printCfg.rows) || 6);
    const packs = computePackSpans(items);
    const ranges = [];
    let start = 0, cur = 0;
    packs.forEach(pk => {
      const len = pk.endIdx - pk.startIdx + 1;
      if (cur > 0 && cur + len > max) {
        ranges.push([start, pk.startIdx]);
        start = pk.startIdx;
        cur = 0;
      }
      cur += len;
    });
    if (items.length > start) ranges.push([start, items.length]);
    return ranges;
  }

  // Direct A4 Landscape Print (pack-aware pagination + auto-fit to 1 exact A4 sheet per page)
  // Sheets that the Print button covers, per the "Print" scope selector
  function getSheetsToPrint() {
    const list = printCfg.scope === 'all' ? appState.sheets : [getActiveSheet()];
    return list.filter(sh => sh && sh.items && sh.items.length);
  }

  function buildPrintPages(sheetList) {
    const container = document.getElementById('print-exact-container');
    container.innerHTML = '';
    (sheetList || []).filter(sh => sh && sh.items && sh.items.length).forEach(appendPrintPagesForSheet);
    autoFitPrintPages(container);
  }

  function appendPrintPagesForSheet(sh) {
    const container = document.getElementById('print-exact-container');
    const h = sh.header;
    const items = sh.items;

    const dens = PRINT_DENSITY[printCfg.density] || PRINT_DENSITY.normal;
    const pageRanges = computePageRanges(items);
    for (const [pageNo, [start, endIdx]] of pageRanges.entries()) {
      const pageItems = items.slice(start, endIdx);
      // Re-compute picture spans clipped to this page
      const localItems = pageItems.map((it, idx) => ({
        ...it,
        mergePicWithAbove: idx === 0 ? false : it.mergePicWithAbove
      }));
      const localPicSpans = window.computePictureSpans(localItems);
      const spanMap = new Map();
      const covered = new Set();
      localPicSpans.forEach(sp => {
        spanMap.set(sp.startIdx, sp);
        for (let k = sp.startIdx + 1; k <= sp.endIdx; k++) covered.add(k);
      });

      // Group each unbreakable picture-span / item into its own <tbody class="print-pack-tbody">
      // so break-inside: avoid is respected by Chrome print engine.
      const tbodiesHtml = localPicSpans.map(sp => {
        let chunkRows = '';
        for (let localIdx = sp.startIdx; localIdx <= sp.endIdx; localIdx++) {
          const it = localItems[localIdx];
          const globalNo = start + localIdx + 1;
          let picTd = '';
          if (!covered.has(localIdx)) {
            const spanLen = sp.endIdx - sp.startIdx + 1;
            const rSpan = spanLen * 3;
            let colorSrc = it.pictureColor;
            let picSrc = it.picture;
            let colorMeta = it.pictureColor ? it.swatchMeta : null;
            if (!picSrc || !colorSrc) {
              for (let scan = start + localIdx; scan >= 0; scan--) {
                if (!colorSrc && items[scan]?.pictureColor) { colorSrc = items[scan].pictureColor; colorMeta = items[scan].swatchMeta; }
                if (!picSrc && items[scan]?.picture) picSrc = items[scan].picture;
                if ((colorSrc && picSrc) || !items[scan]?.mergePicWithAbove) break;
              }
            }
            // Convert pt row heights to px (1pt ≈ 1.333px) so images never push cell taller than its row budget
            const cellBudgetPx = Math.round(spanLen * (dens[0] + dens[1] + dens[2]) * 1.33);
            const nColors = swatchColorCount(colorMeta);
            const swatchMaxPx = nColors > 1
              ? Math.round(Math.min(cellBudgetPx * 0.45, 20 * nColors))
              : Math.min(24, Math.max(16, Math.round(cellBudgetPx * 0.24)));
            const logoMaxPx = colorSrc ? Math.max(28, cellBudgetPx - swatchMaxPx - 6) : Math.max(36, cellBudgetPx - 4);
            const colorHtml = colorSrc
              ? `<img src="${escHtml(colorSrc)}" style="max-width:96%;max-height:${swatchMaxPx}px;object-fit:contain;display:block;margin:0 auto 2px;" />`
              : '';
            const logoHtml = picSrc
              ? `<img src="${escHtml(picSrc)}" style="max-width:96%;max-height:${logoMaxPx}px;object-fit:contain;display:block;margin:0 auto;" />`
              : '';
            picTd = `<td rowspan="${rSpan}" style="text-align:center;padding:1px 2px;">${colorHtml}${logoHtml}</td>`;
          }

          chunkRows += `
            <tr>
              <td rowspan="3" style="text-align:center;">${globalNo}</td>
              <td style="height:${dens[0]}pt;">${renderHighlightedTextHtml(it.coverDesc, getItemHighlights(it, 'coverDesc'))}</td>
              <td rowspan="3" style="text-align:center;font-size:8.5pt;">${escHtml(it.art)}</td>
              <td style="text-align:center;">${renderHighlightedTextHtml(it.coverColor, getItemHighlights(it, 'coverColor'))}</td>
              <td></td>
              <td rowspan="3" style="text-align:center;font-size:8.5pt;">${escHtml(it.gender)}</td>
              <td rowspan="3" style="text-align:center;font-size:8.5pt;">${escHtml(it.size)}</td>
              <td rowspan="3" style="text-align:center;font-weight:700;font-size:8.5pt;">${escHtml(it.qty)}</td>
              <td rowspan="3" style="text-align:center;font-weight:700;">${escHtml(it.unit)}</td>
              <td style="text-align:center;">${escHtml(it.coverSupplier)}</td>
              <td style="text-align:center;">SOCKLINER COVER</td>
              <td rowspan="3" style="text-align:center;">${escHtml(it.stage)}</td>
              <td style="text-align:center;white-space:pre-line;line-height:1.15;">${renderHighlightedTextHtml(it.coverRemark, getItemHighlights(it, 'coverRemark'))}</td>
              ${picTd}
            </tr>
            <tr>
              <td style="height:${dens[1]}pt;"></td>
              <td></td>
              <td></td>
              <td></td>
              <td rowspan="2" style="text-align:center;">INSERT</td>
              <td style="text-align:center;font-size:6.2pt;font-weight:700;">${sh.showProcessInMidRow ? escHtml(`PROCESS: ${it.process}`) : ''}</td>
            </tr>
            <tr>
              <td style="height:${dens[2]}pt;">${renderHighlightedTextHtml(it.insertDesc, getItemHighlights(it, 'insertDesc'))}</td>
              <td style="text-align:center;">${renderHighlightedTextHtml(it.insertColor, getItemHighlights(it, 'insertColor'))}</td>
              <td style="text-align:center;font-weight:700;font-size:8pt;">${escHtml(it.thickness)}</td>
              <td style="text-align:center;">${escHtml(it.insertSupplier)}</td>
              <td style="text-align:center;line-height:1.15;">${renderHighlightedTextHtml(it.insertRemark, getItemHighlights(it, 'insertRemark'))}</td>
            </tr>
          `;
        }
        return `<tbody class="print-pack-tbody">${chunkRows}</tbody>`;
      }).join('');

      const pageEl = document.createElement('div');
      pageEl.className = 'print-a4-page density-' + printCfg.density;
      pageEl.innerHTML = `
        <div class="print-a4-inner">
          <div style="display:flex;align-items:flex-start;gap:10px;margin-bottom:3px;">
            <img src="${window.PWI_LOGO_DATA_URL}" style="width:68px;height:52px;object-fit:contain;" />
            <div style="font-family:Arial,sans-serif;line-height:1.18;">
              <div style="font-size:9pt;font-weight:700;">${escHtml(h.companyName)}</div>
              <div style="font-size:7.2pt;font-weight:700;">${escHtml(h.companyAddr1)}</div>
              <div style="font-size:7.2pt;font-weight:700;">${escHtml(h.companyAddr2)}</div>
              <div style="font-size:7.2pt;font-weight:700;">${escHtml(h.companyTel)}</div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:220px 175px 1fr;gap:8px;align-items:end;margin-bottom:4px;font-size:8pt;font-weight:700;line-height:1.2;">
            <div>
              <div>DATE : ${escHtml(formatDisplayDate(h.date))}</div>
              <div>Request By : ${escHtml(h.requestBy)}</div>
              <div>MODEL : ${escHtml(h.model)}</div>
            </div>
            <div>
              <div>STAGE : ${escHtml(h.stage)}</div>
              <div>SEASON : ${escHtml(h.season)}</div>
              <div>&nbsp;</div>
            </div>
            <div>
              <div style="font-size:9pt;">${escHtml(h.department)}</div>
              <div style="font-size:11pt;color:#ff0000;">XFD : ${escHtml(formatDisplayDate(h.xfd))}</div>
            </div>
          </div>
          <table class="print-spp-table">
            <colgroup>
              <col style="width:2.5%;"/><col style="width:13.2%;"/><col style="width:7.2%;"/><col style="width:9.0%;"/>
              <col style="width:5.4%;"/><col style="width:4.3%;"/><col style="width:3.9%;"/><col style="width:3.2%;"/>
              <col style="width:3.1%;"/><col style="width:6.4%;"/><col style="width:5.8%;"/><col style="width:4.5%;"/>
              <col style="width:16.5%;"/><col style="width:15.0%;"/>
            </colgroup>
            <thead>
              <tr>
                <th>NO</th><th>DESCRIPTION</th><th>ART#</th><th>COLOR</th><th>THICKNESS</th>
                <th>GENDER</th><th>SIZE</th><th>QTY</th><th>UNIT</th><th>SUPPLIER</th>
                <th>Component</th><th>STAGE</th><th>Remark</th><th>Picture</th>
              </tr>
            </thead>
            ${tbodiesHtml}
          </table>
          <div class="print-page-footer">
            <span>${escHtml([...new Set([sh.name, h.model].filter(Boolean))].join(' · '))} · ${escHtml(h.stage)} ${escHtml(h.season)}</span>
            <span>Page ${pageNo + 1} of ${pageRanges.length}</span>
          </div>
        </div>
      `;
      container.appendChild(pageEl);
    }
  }

  function autoFitPrintPages(container) {

    // Measure each logical page at A4 Landscape printable width (283mm ≈ 1070px) and auto-fit height
    // so that even 6–12 rows or long multi-line Remarks NEVER spill onto an unheaded overflow page,
    // while keeping full 100% horizontal page width!
    // Safe printable height for A4 Landscape even when Chrome's "Headers and footers" is checked (~180mm ≈ 680px).
    const SAFE_A4_HEIGHT_PX = 682;
    const SAFE_A4_WIDTH_PX = 1068;
    const prevCss = container.style.cssText;
    container.style.cssText = `display:block !important;position:fixed;left:-9999px;top:0;width:${SAFE_A4_WIDTH_PX}px;visibility:hidden;`;
    Array.from(container.querySelectorAll('.print-a4-inner')).forEach(inner => {
      const naturalH = inner.scrollHeight;
      if (naturalH > SAFE_A4_HEIGHT_PX) {
        const scale = Math.max(0.55, Number((SAFE_A4_HEIGHT_PX / naturalH).toFixed(4)));
        // Expand logical width by 1/scale before scaling uniformly so rendered width remains 100% of A4 page!
        inner.style.width = `${(100 / scale).toFixed(3)}%`;
        inner.style.transformOrigin = 'top left';
        inner.style.transform = `scale(${scale})`;
        // Collapse layout box height to scaled height so it never triggers an extra blank/overflow print page
        inner.parentElement.style.height = `${Math.ceil(naturalH * scale)}px`;
        inner.parentElement.style.overflow = 'hidden';
      }
    });
    container.style.cssText = prevCss;
  }

  const rowsSel = document.getElementById('printRowsSel');
  const densSel = document.getElementById('printDensitySel');
  rowsSel.value = String(printCfg.rows);
  densSel.value = printCfg.density;
  const savePrintCfg = () => {
    printCfg.rows = Number(rowsSel.value); printCfg.density = densSel.value;
    try { localStorage.setItem(PRINT_CFG_KEY, JSON.stringify(printCfg)); } catch (e) {}
    renderAll();
  };
  rowsSel.addEventListener('change', savePrintCfg);
  densSel.addEventListener('change', savePrintCfg);

  // ---- Navbar dropdown menus ("More" and Print settings) ----
  function setNavMenuOpen(btnId, panelId, open) {
    const btn = document.getElementById(btnId);
    const panel = document.getElementById(panelId);
    if (!btn || !panel) return;
    panel.classList.toggle('hidden', !open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  const NAV_MENUS = [['moreMenuBtn', 'moreMenuPanel'], ['printSettingsBtn', 'printMenuPanel']];
  function closeAllNavMenus(exceptPanelId) {
    NAV_MENUS.forEach(([b, pnl]) => { if (pnl !== exceptPanelId) setNavMenuOpen(b, pnl, false); });
  }
  function updatePrintSettingsSummary() {
    const el = document.getElementById('printSettingsSummary');
    if (!el) return;
    const n = appState.sheets.filter(sh => sh.items && sh.items.length).length;
    el.textContent = printCfg.scope === 'all'
      ? `Prints all ${n} sheet tab${n !== 1 ? 's' : ''} with rows.`
      : 'Prints only the open sheet tab.';
  }
  NAV_MENUS.forEach(([btnId, panelId]) => {
    document.getElementById(btnId)?.addEventListener('click', (e) => {
      e.stopPropagation();
      const panel = document.getElementById(panelId);
      const willOpen = panel.classList.contains('hidden');
      closeAllNavMenus(panelId);
      setNavMenuOpen(btnId, panelId, willOpen);
      if (willOpen) {
        if (panelId === 'printMenuPanel') updatePrintSettingsSummary();
        panel.querySelector('button, select')?.focus();
      }
    });
  });
  // Picking an item in "More" closes the menu (the item's own handler still runs)
  document.getElementById('moreMenuPanel')?.addEventListener('click', (e) => {
    if (e.target.closest('.nav-menu-item')) setNavMenuOpen('moreMenuBtn', 'moreMenuPanel', false);
  });
  document.getElementById('printMenuPanel')?.addEventListener('change', updatePrintSettingsSummary);
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-menu')) closeAllNavMenus();
  });

  // ---- Esc closes the topmost menu / popover / modal ----
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const isOpen = (id) => { const el = document.getElementById(id); return el && !el.classList.contains('hidden'); };
    const openMenu = NAV_MENUS.find(([, pnl]) => isOpen(pnl));
    if (openMenu) {
      setNavMenuOpen(openMenu[0], openMenu[1], false);
      document.getElementById(openMenu[0])?.focus();
    } else if (isOpen('learnRuleModal')) closeLearnRuleModal();
    else if (isOpen('logoLibraryModal')) closeLogoLibrary();
    else if (isOpen('swatchEditorPopover')) closeSwatchEditorPopover();
    else if (isOpen('wordHighlightPopover')) closeWordHighlightPopover();
    else if (isOpen('supplierPopover')) closeSupplierPopover();
    else if (isOpen('supplierModal')) closeSupplierModal();
    else if (isOpen('modelRulesModal')) closeModelRulesModal();
    else return;
    e.preventDefault();
  });

  // Ctrl+P / browser menu printing uses the same pages as the Print A4 button
  window.addEventListener('beforeprint', () => buildPrintPages(getSheetsToPrint()));

  const scopeSel = document.getElementById('printScopeSel');
  if (scopeSel) {
    scopeSel.value = printCfg.scope === 'all' ? 'all' : 'active';
    scopeSel.addEventListener('change', () => {
      printCfg.scope = scopeSel.value;
      try { localStorage.setItem(PRINT_CFG_KEY, JSON.stringify(printCfg)); } catch (e) {}
    });
  }

  document.getElementById('printLandscapeBtn').addEventListener('click', () => {
    const sheetsToPrint = getSheetsToPrint();
    if (!sheetsToPrint.length) {
      showToast(printCfg.scope === 'all' ? 'Add at least 1 sockliner row before printing.' : `"${getActiveSheet()?.name}" has no rows to print.`, 'warning');
      return;
    }
    if (!confirmProceedDespiteIssues(collectWorkbookIssues(sheetsToPrint), 'Print')) return;
    buildPrintPages(sheetsToPrint);
    window.print();
  });

  // Self-Contained Air-Gapped Offline Single-File .HTML Exporter
  document.getElementById('downloadOfflineHtmlBtn').addEventListener('click', async () => {
    try {
      const safeJson = (v) => JSON.stringify(v).replace(/</g, '\\u003c').replace(/>/g, '\\u003e');
      const bootstrapState = `<script id="pwi-baked-state">
try {
  localStorage.setItem(${safeJson(STORAGE_KEYS.MODEL_RULES)}, ${safeJson(JSON.stringify(appState.modelRules))});
  localStorage.setItem(${safeJson(STORAGE_KEYS.SUPPLIERS)}, ${safeJson(JSON.stringify(appState.suppliers))});
  localStorage.setItem(${safeJson(STORAGE_KEYS.COVER_PRESETS)}, ${safeJson(JSON.stringify(appState.coverPresets))});
  localStorage.setItem(${safeJson(STORAGE_KEYS.INSERT_PRESETS)}, ${safeJson(JSON.stringify(appState.insertPresets))});
  localStorage.setItem(${safeJson(STORAGE_KEYS.STAGES)}, ${safeJson(JSON.stringify(appState.stages))});
} catch (e) {}
<\/script>`;

      let bundled = '';
      if (!document.querySelector('link[href="./styles.css"]')) {
        // Already running inside a single-file standalone HTML bundle / artifact
        const clone = document.documentElement.cloneNode(true);
        const oldBaked = clone.querySelector('#pwi-baked-state');
        if (oldBaked) oldBaked.remove();
        ['#liveExcelPaper', '#toastStack', '#print-exact-container', '#supplierPopover'].forEach(sel => {
          const el = clone.querySelector(sel);
          if (el) el.innerHTML = '';
        });
        bundled = '<!DOCTYPE html>\n' + clone.outerHTML.replace('<head>', () => `<head>\n${bootstrapState}`);
      } else {
        const [cssResp, xlsxResp, colResp, pdfResp, appResp, htmlResp, cloudResp] = await Promise.all([
          fetch('./styles.css'),
          fetch('./xlsx-exporter.js'),
          fetch('./coloro-catalog.js'),
          fetch('./pdf-techpack-parser.js'),
          fetch('./app.js'),
          fetch('./index.html'),
          fetch('./cloud-config.js').catch(() => null)
        ]);
        const cloudTxt = cloudResp && cloudResp.ok ? await cloudResp.text() : 'window.PWI_CLOUD_CONFIG = {};';
        const [cssTxt, xlsxTxt, colTxt, pdfTxt, appTxt, htmlTxt] = await Promise.all([
          cssResp.text(),
          xlsxResp.text(),
          colResp.text(),
          pdfResp.text(),
          appResp.text(),
          htmlResp.text()
        ]);

        bundled = htmlTxt
          .replace('<link rel="stylesheet" href="./styles.css" />', () => `<style>${cssTxt.replace(/<\/style>/gi, '<\\/style>')}</style>\n${bootstrapState}`)
          .replace('<script src="./xlsx-exporter.js"></script>', () => `<script>${xlsxTxt.replace(/<\/script>/gi, '<\\/script>')}<\/script>`)
          .replace('<script src="./coloro-catalog.js"></script>', () => `<script>${colTxt.replace(/<\/script>/gi, '<\\/script>')}<\/script>`)
          .replace('<script src="./pdf-techpack-parser.js"></script>', () => `<script>${pdfTxt.replace(/<\/script>/gi, '<\\/script>')}<\/script>`)
          .replace('<script src="./cloud-config.js"></script>', () => `<script>${cloudTxt.replace(/<\/script>/gi, '<\\/script>')}<\/script>`)
          .replace('<script src="./app.js"></script>', () => `<script>${appTxt.replace(/<\/script>/gi, '<\\/script>')}<\/script>`);
      }

      const blob = new Blob([bundled], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Parkland_SPP_Sockliner_Maker_OFFLINE.html';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Downloaded standalone Parkland_SPP_Sockliner_Maker_OFFLINE.html (with your Model Rules baked in)!', 'success');
    } catch (err) {
      showToast('Could not bundle offline HTML: ' + err.message, 'error');
    }
  });

  // --------------------------------------------------------------------------
  // 11. BOOTSTRAP ON LOAD (CLEAN EMPTY SHEET)
  // --------------------------------------------------------------------------
  function localISO(offDays = 0) {
    const d = new Date(); d.setDate(d.getDate() + offDays);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function buildBlankWorkbookSheets() {
    const firstRule = appState.modelRules[0];
    return [{
      id: 'sheet_init',
      name: firstRule?.sheetTab || firstRule?.name || 'KIDS 574',
      modelRuleId: firstRule?.id || 'rule_kids_574',
      showProcessInMidRow: false,
      header: {
        companyName: 'PT  PARKLAND WORLD INDONESIA',
        companyAddr1: 'Jalan Lanud Gorda KM. 68 Desa Julang',
        companyAddr2: 'Kecamatan Cikande Kabupaten Serang',
        companyTel: 'Telp. (0254) 402-301~303, Fax (0254) 402 304',
        date: localISO(0),
        requestBy: safeGetRawStorage(STORAGE_KEYS.REQUESTER) || 'BRIAN TRI',
        model: firstRule?.name || 'KIDS 574',
        stage: 'GTM 2',
        season: 'S1-28',
        department: 'DEVELOPMENT - NEW BALANCE',
        xfd: localISO(7)
      },
      items: []
    }];
  }

  // "New Workbook": start over with one clean sheet (undoable)
  function startNewWorkbook(skipConfirm = false) {
    const n = countAllItems();
    if (n && !skipConfirm && !window.confirm(`Start a new empty workbook?\n\nThis removes the ${n} row${n !== 1 ? 's' : ''} currently open (export first if you need them). You can undo right after.`)) return;
    const undoSnap = snapshotWorkbook();
    appState.sheets = buildBlankWorkbookSheets();
    appState.activeSheetIdx = 0;
    const fnInp = document.getElementById('exportFileNameInput');
    if (fnInp) fnInp.dataset.userEdited = '';
    renderAll();
    if (n) offerUndo('Started a new empty workbook', undoSnap);
    else showToast('Started a new empty workbook', 'info');
  }
  document.getElementById('newWorkbookBtn')?.addEventListener('click', () => startNewWorkbook(false));

  appState.sheets = buildBlankWorkbookSheets();
  // Populate Coloro All-Season datalists for instant autocomplete
  if (Array.isArray(window.COLORO_CATALOG)) {
    const cwDl = document.getElementById('coloroColorwayPresets');
    const nmDl = document.getElementById('coloroNamePresets');
    const cdDl = document.getElementById('coloroCodePresets');
    if (cwDl) {
      cwDl.innerHTML = window.COLORO_CATALOG.map(c =>
        `<option value="${escHtml(c.name)}/${escHtml(c.code)}">${escHtml(c.name)} (${escHtml(c.season)})</option>`
      ).join('');
    }
    if (nmDl) {
      nmDl.innerHTML = window.COLORO_CATALOG.map(c =>
        `<option value="${escHtml(c.name)}">${escHtml(c.code)} · ${escHtml(c.season)}</option>`
      ).join('');
    }
    if (cdDl) {
      cdDl.innerHTML = window.COLORO_CATALOG.map(c =>
        `<option value="${escHtml(c.code)}">${escHtml(c.name)} (${escHtml(c.season)})</option>`
      ).join('');
    }
  }

  appState.activeSheetIdx = 0;
  renderAll();
  // Restore the draft, then remember the logos already in it (fills the logo memory for existing work)
  Promise.resolve(restoreDraftOnBoot()).finally(() => {
    startCloudSync();
    setTimeout(() => rememberWorkbookLogos(appState.sheets, 40), 1500);
  });
})();
