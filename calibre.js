'use strict';
// Single source of truth for the CALIBRE Men's & Women's mechanical collection,
// real studio photography assets, case genres, pricing, and atelier logic.
// Prices are in INR, without paise.

// Filter tables calibrated to each base photograph's native colourway so every
// model supports all 36 independent Dial × Case × Strap combinations seamlessly.
const DIAL_OXBLOOD = [
  'none',
  'hue-rotate(202deg) saturate(.77) brightness(1.25)',
  'grayscale(1) brightness(1.3)'
];
const DIAL_GRAPHITE = [
  'sepia(.9) hue-rotate(-44deg) saturate(2.85) brightness(.8)',
  'sepia(.75) hue-rotate(174deg) saturate(2.25) brightness(.95)',
  'none'
];
const DIAL_ATLANTIC = [
  'hue-rotate(142deg) saturate(1.55) brightness(.84)',
  'none',
  'grayscale(1) brightness(1.06)'
];

const METAL_STEEL = [
  'grayscale(.85)',
  'sepia(.72) saturate(1.35) brightness(.97)',
  'sepia(.55) saturate(1.5) hue-rotate(-23deg) brightness(.94)'
];
const METAL_CHAMPAGNE = [
  'grayscale(.92) brightness(1.08)',
  'none',
  'hue-rotate(-20deg) saturate(1.18) brightness(.96)'
];

const STRAP_CLARET = [
  'none',
  'hue-rotate(24deg) saturate(1.3) brightness(1.53)',
  'hue-rotate(141deg) saturate(.7)',
  'grayscale(1) brightness(.68)'
];
const STRAP_INK = [
  'sepia(.85) hue-rotate(-38deg) saturate(2.45) brightness(.84)',
  'sepia(.9) hue-rotate(-8deg) saturate(2.1) brightness(1.16)',
  'sepia(.8) hue-rotate(92deg) saturate(1.7) brightness(.88)',
  'none'
];
const STRAP_FOREST = [
  'hue-rotate(-118deg) saturate(1.45) brightness(.86)',
  'hue-rotate(-102deg) saturate(1.75) brightness(1.34)',
  'none',
  'grayscale(1) brightness(.65)'
];
const STRAP_SADDLE = [
  'hue-rotate(-24deg) saturate(.95) brightness(.68)',
  'none',
  'hue-rotate(116deg) saturate(.6) brightness(.68)',
  'grayscale(1) brightness(.46)'
];

const PLAQUE_ROUND = 'M200 442 Q299 491 398 442';
const PLAQUE_RECT = 'M216 362 L382 362';
const PLAQUE_CUSHION = 'M216 426 Q300 460 384 426';

// Upper metallic rotor straight-horizontal engraving zones (no arc; 1–5 centered italic lines).
const ROTOR_BOX_ROUND = {
  cx: 299,
  cy: 374,
  widthAt: y => {
    const dy = y - 287;
    const r = 123;
    return dy < r ? Math.max(88, 2 * Math.sqrt(r * r - dy * dy) - 18) : 88;
  }
};
const ROTOR_BOX_CUSHION = {
  cx: 300,
  cy: 373,
  widthAt: y => {
    const dy = y - 291;
    const r = 117;
    return dy < r ? Math.max(82, 2 * Math.sqrt(r * r - dy * dy) - 18) : 82;
  }
};
const ROTOR_BOX_RECT = {
  cx: 299,
  cy: 274,
  widthAt: () => 152
};

const ENGRAVING_COST = 4999;
const MAX_ROTOR_CHARS = 100;
const MAX_ROTOR_LINES = 5;

const models = [
  // Men's Collection (38 mm – 41 mm)
  {
    name: 'Carmine',
    num: '38',
    code: 'CM38',
    gender: 'men',
    genre: 'Round dress',
    shape: 'round',
    clip: 'round',
    frontImg: 'art/front.webp',
    backImg: 'art/back.webp',
    heroImg: null,
    heroEyebrow: 'The automatic collection',
    heroLede: 'A brushed steel case. An oxblood sunburst dial that changes with the light.',
    heroHands: { type: 'carmine' },
    plaque: PLAQUE_ROUND,
    rotorBox: ROTOR_BOX_ROUND,
    filters: { face: DIAL_OXBLOOD, metal: METAL_STEEL, strap: STRAP_CLARET, backMetal: METAL_STEEL, backStrap: STRAP_CLARET },
    basePrice: 38600,
    diameter: '38 mm',
    thickness: '9.8 mm',
    lug: '45 mm',
    strapWidth: '20 mm',
    movement: 'Automatic, hand-windable',
    shortMove: 'Automatic',
    reserve: '46 hours',
    shortReserve: '46 h',
    summary: 'Pure three-hand dress automatic with oxblood sunburst dial and domed sapphire.',
    defaults: { face: 0, metal: 0, strap: 0 }
  },
  {
    name: 'Nocturne',
    num: '40',
    code: 'NC40',
    gender: 'men',
    genre: 'Round small seconds',
    shape: 'round',
    clip: 'round',
    frontImg: 'art/nocturne-front.webp',
    backImg: 'art/back.webp',
    heroImg: 'art/hero-nocturne.webp',
    heroEyebrow: 'Men’s small seconds',
    heroLede: 'A 40 mm brushed steel case. Deep charcoal sunburst with a live snailed small-seconds register.',
    heroHands: { type: 'smallsec', cx: 621, cy: 594, hLen: 236, mLen: 318, hW: 16, mW: 13, subX: 621, subY: 761, subLen: 96, subTail: 34, tone: 'silver', style: 'dauphine' },
    plaque: PLAQUE_ROUND,
    rotorBox: ROTOR_BOX_ROUND,
    filters: { face: DIAL_GRAPHITE, metal: METAL_STEEL, strap: STRAP_INK, backMetal: METAL_STEEL, backStrap: STRAP_CLARET },
    basePrice: 44800,
    diameter: '40 mm',
    thickness: '10.4 mm',
    lug: '47 mm',
    strapWidth: '20 mm',
    movement: 'Automatic small seconds',
    shortMove: 'Small seconds',
    reserve: '52 hours',
    shortReserve: '52 h',
    summary: 'Recessed snailed small-seconds register at six o’clock on a deep charcoal sunburst dial.',
    defaults: { face: 2, metal: 0, strap: 3 }
  },
  {
    name: 'Meridian',
    num: '41',
    code: 'MR41',
    gender: 'men',
    genre: 'Round dual-time GMT',
    shape: 'round',
    clip: 'round',
    frontImg: 'art/meridian-front.webp',
    backImg: 'art/back.webp',
    heroImg: 'art/hero-meridian.webp',
    heroEyebrow: 'Men’s dual-time GMT',
    heroLede: 'An Atlantic Blue sunburst dial with a live 24-hour champagne-tipped GMT reference hand.',
    heroHands: { type: 'gmt', cx: 620, cy: 594, hLen: 236, mLen: 324, sLen: 338, sTail: 74, gmtLen: 194, hW: 16, mW: 13, tone: 'silver', style: 'dauphine' },
    plaque: PLAQUE_ROUND,
    rotorBox: ROTOR_BOX_ROUND,
    filters: { face: DIAL_ATLANTIC, metal: METAL_STEEL, strap: STRAP_FOREST, backMetal: METAL_STEEL, backStrap: STRAP_CLARET },
    basePrice: 52900,
    diameter: '41 mm',
    thickness: '11.2 mm',
    lug: '48 mm',
    strapWidth: '20 mm',
    movement: 'Automatic dual-time GMT',
    shortMove: 'Dual-time GMT',
    reserve: '60 hours',
    shortReserve: '60 h',
    summary: '24-hour inner chapter ring with an independent champagne-tipped GMT pointer.',
    defaults: { face: 1, metal: 0, strap: 2 }
  },
  // Women's Collection (24 mm – 34 mm)
  {
    name: 'Soline',
    num: '24',
    code: 'SL24',
    gender: 'women',
    genre: 'Petite rectangular',
    shape: 'rect',
    clip: 'rect',
    frontImg: 'art/soline-front.webp',
    backImg: 'art/soline-back.webp',
    heroImg: 'art/hero-soline.webp',
    heroEyebrow: 'Women’s petite rectangular',
    heroLede: 'An architectural 24 × 31 mm rectangular steel case framing an oxblood sunburst dial and Roman cardinals.',
    heroHands: { type: 'twohand', cx: 627, cy: 626, hLen: 122, mLen: 184, hW: 11, mW: 9, tone: 'silver', style: 'dauphine' },
    plaque: PLAQUE_RECT,
    rotorBox: ROTOR_BOX_RECT,
    filters: { face: DIAL_OXBLOOD, metal: METAL_STEEL, strap: STRAP_CLARET, backMetal: METAL_STEEL, backStrap: STRAP_CLARET },
    basePrice: 39400,
    diameter: '24 × 31 mm',
    thickness: '7.2 mm',
    lug: '31 mm',
    strapWidth: '16 mm',
    movement: 'Hand-wound rectangular calibre',
    shortMove: 'Hand-wound',
    reserve: '40 hours',
    shortReserve: '40 h',
    summary: 'Petite architectural brancard case with railroad track, Roman cardinals and cabochon crown.',
    defaults: { face: 0, metal: 0, strap: 0 }
  },
  {
    name: 'Vermeil',
    num: '34',
    code: 'VM34',
    gender: 'women',
    genre: 'Petite round dress',
    shape: 'round',
    clip: 'vermeil',
    frontImg: 'art/vermeil-front.webp',
    backImg: 'art/back.webp',
    heroImg: 'art/hero-vermeil.webp',
    heroEyebrow: 'Women’s petite dress',
    heroLede: 'Slender 34 mm champagne gold proportions with a chemin-de-fer sector track and live central seconds.',
    heroHands: { type: 'threehand', cx: 626, cy: 627, hLen: 188, mLen: 262, sLen: 250, sTail: 68, hW: 13.5, mW: 11, tone: 'gold', style: 'dauphine' },
    plaque: PLAQUE_ROUND,
    rotorBox: ROTOR_BOX_ROUND,
    filters: { face: DIAL_OXBLOOD, metal: METAL_CHAMPAGNE, strap: STRAP_SADDLE, backMetal: METAL_STEEL, backStrap: STRAP_CLARET },
    basePrice: 41200,
    diameter: '34 mm',
    thickness: '8.1 mm',
    lug: '41 mm',
    strapWidth: '18 mm',
    movement: 'Hand-wound mechanical',
    shortMove: 'Hand-wound',
    reserve: '42 hours',
    shortReserve: '42 h',
    summary: 'Slender 34 mm dress proportions with chemin-de-fer sector track and serif Roman cardinals.',
    defaults: { face: 0, metal: 1, strap: 1 }
  },
  {
    name: 'Aurelia',
    num: '29',
    code: 'AU29',
    gender: 'women',
    genre: 'Petite cushion',
    shape: 'cushion',
    clip: 'cushion',
    frontImg: 'art/aurelia-front.webp',
    backImg: 'art/aurelia-back.webp',
    heroImg: 'art/hero-aurelia.webp',
    heroEyebrow: 'Women’s petite cushion',
    heroLede: 'A sculpted 29 × 29 mm cushion case with leaf hands and a live 6 o’clock small-seconds subdial.',
    heroHands: { type: 'smallsec', cx: 625, cy: 626, hLen: 186, mLen: 260, hW: 12.5, mW: 10.5, subX: 625, subY: 764, subLen: 76, subTail: 26, tone: 'silver', style: 'leaf' },
    plaque: PLAQUE_CUSHION,
    rotorBox: ROTOR_BOX_CUSHION,
    filters: { face: DIAL_OXBLOOD, metal: METAL_STEEL, strap: STRAP_CLARET, backMetal: METAL_STEEL, backStrap: STRAP_CLARET },
    basePrice: 45600,
    diameter: '29 × 29 mm',
    thickness: '8.0 mm',
    lug: '35 mm',
    strapWidth: '17 mm',
    movement: 'Automatic micro-rotor',
    shortMove: 'Automatic',
    reserve: '44 hours',
    shortReserve: '44 h',
    summary: 'Softly curved cushion silhouette framing a circular sunburst dial, leaf hands and exhibition back.',
    defaults: { face: 0, metal: 2, strap: 0 }
  }
];

const groups = [
  {
    key: 'face',
    title: 'Dial',
    options: [
      { name: 'Oxblood', code: 'OX', color: 'linear-gradient(135deg,#3c090e,#a52624,#4e1118)' },
      { name: 'Atlantic Blue', code: 'AT', color: 'linear-gradient(135deg,#071625,#305976,#0a1622)' },
      { name: 'Graphite', code: 'GR', color: 'linear-gradient(135deg,#161717,#62605e,#1d1c1a)' }
    ]
  },
  {
    key: 'metal',
    title: 'Case',
    options: [
      { name: 'Brushed Steel', code: 'ST', color: 'linear-gradient(135deg,#827e79,#fbfaf7,#858480)' },
      { name: 'Champagne PVD', code: 'CH', color: 'linear-gradient(135deg,#a37a4b,#f6dba2,#a67d40)', cost: 4800 },
      { name: 'Rose PVD', code: 'RS', color: 'linear-gradient(135deg,#996554,#f5c0a7,#9a6550)', cost: 4800 }
    ]
  },
  {
    key: 'strap',
    title: 'Leather strap',
    options: [
      { name: 'Claret', code: 'CL', color: '#591c1c' },
      { name: 'Saddle Brown', code: 'SB', color: '#985130' },
      { name: 'Forest Green', code: 'FG', color: '#193729' },
      { name: 'Ink Black', code: 'IK', color: '#17171a' }
    ]
  }
];

const $ = (q, root = document) => root.querySelector(q);
const all = (q, root = document) => [...root.querySelectorAll(q)];
const money = n => '₹' + n.toLocaleString('en-IN');
const modelOf = choice => models[choice.model ?? 0] || models[0];
const blank = (modelIndex = 0) => {
  const m = models[modelIndex] || models[0];
  return { model: modelIndex, ...m.defaults, note: '', rotorNote: '', place: 'plaque', qty: 1 };
};
const resolvedInscriptions = choice => {
  const p = choice.place || 'plaque';
  const rawPlaque = choice.note || '';
  const rawRotor = (choice.rotorNote || '').replace(/\r/g, '');
  const plaque = p === 'rotor' ? '' : rawPlaque.trim() ? rawPlaque : '';
  const rotor = p === 'plaque' ? '' : rawRotor.trim() ? rawRotor : '';
  return { plaque, rotor };
};
const hasEngraving = choice => {
  const { plaque, rotor } = resolvedInscriptions(choice);
  return Boolean(plaque || rotor);
};
const engravingCost = choice => (hasEngraving(choice) ? ENGRAVING_COST : 0);
const option = (g, choice) => g.options[choice[g.key]];
const cost = choice =>
  groups.reduce((price, g) => price + (option(g, choice).cost || 0), modelOf(choice).basePrice) +
  engravingCost(choice);
const itemName = choice => groups.map(g => option(g, choice).name).join(' · ');
const modelTitle = choice => {
  const m = modelOf(choice);
  return m.name + ' ' + m.num;
};
// Deterministic reference derived solely from model, dial, case and strap — never includes engraving.
const reference = choice => modelOf(choice).code + '-' + groups.map(g => option(g, choice).code).join('-');

function setModelHeading(el, choice) {
  const m = modelOf(choice);
  el.textContent = m.name + ' ';
  const em = document.createElement('em');
  em.textContent = m.num;
  el.append(em);
}

let design = blank(0);
let editIndex = -1;
let heroModelIndex = 0;

// ---------------------------------------------------------------------------
// Interactive Lighting Scale, Live Real-Time Watch Hands (IP Country Sync)
// & Hero Watch Model Switcher
// ---------------------------------------------------------------------------
const hero = $('.hero');
const heroScene = $('#heroScene');
const carmineCanvas = $('#carmineCanvas');
const studioHandsSvg = $('#studioHands');
const studioHeroImg = $('#studioHeroImg');
const light = $('#light');
const ticks = $('.ticks');
const lightButtons = all('[data-light]');
for (let i = 0; i <= 60; i++) ticks.append(document.createElement('i'));

for (const img of [$('#dayView'), $('#nightView')]) {
  if (img && img.decode) img.decode().catch(() => {});
}

// Keep Carmine 38's 1672×941 photographs and live SVG hands 100% pixel-locked at every viewport width.
function syncHeroCanvas() {
  if (!heroScene || !carmineCanvas) return;
  const W = heroScene.clientWidth;
  const H = heroScene.clientHeight;
  if (!W || !H) return;
  const natW = 1672;
  const natH = 941;
  const scale = Math.max(W / natW, H / natH);
  const cw = natW * scale;
  const ch = natH * scale;

  let left, top;
  if (window.innerWidth <= 760) {
    // Center the watch pinion (1193.5, 423.5) comfortably in the upper mobile stage
    const rawLeft = W * 0.51 - 1193.5 * scale;
    left = Math.min(0, Math.max(W - cw, rawLeft));
    top = (H - ch) * 0.44;
  } else {
    const aspect = W / H;
    const posX = aspect >= 2.1 ? 0.61 : aspect <= 1.2 ? 0.62 : 0.63;
    const posY = aspect >= 2.1 ? 0.45 : aspect <= 1.2 ? 0.50 : 0.46;
    left = (W - cw) * posX;
    top = (H - ch) * posY;
  }
  carmineCanvas.style.width = cw.toFixed(2) + 'px';
  carmineCanvas.style.height = ch.toFixed(2) + 'px';
  carmineCanvas.style.transform = `translate3d(${left.toFixed(2)}px, ${top.toFixed(2)}px, 0)`;
}

syncHeroCanvas();
if ('ResizeObserver' in window) {
  new ResizeObserver(syncHeroCanvas).observe(heroScene);
} else {
  window.addEventListener('resize', syncHeroCanvas);
}

function mixHex(a, b, t) {
  const pa = [parseInt(a.slice(1, 3), 16), parseInt(a.slice(3, 5), 16), parseInt(a.slice(5, 7), 16)];
  const pb = [parseInt(b.slice(1, 3), 16), parseInt(b.slice(3, 5), 16), parseInt(b.slice(5, 7), 16)];
  return (
    '#' +
    pa
      .map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, '0'))
      .join('')
  );
}

function lightingLabel(value) {
  if (value <= 12) return 'Daylight';
  if (value >= 88) return 'Midnight';
  if (value >= 38 && value <= 62) return 'Golden hour';
  return value < 50 ? 'Daylight to Golden hour' : 'Golden hour to Midnight';
}

function exposure(value) {
  const v = Math.min(100, Math.max(0, Number(value)));
  const dayOp = Math.max(0, (50 - v) / 50);
  const nightOp = Math.max(0, (v - 50) / 50);
  $('#dayView').style.opacity = dayOp;
  $('#nightView').style.opacity = nightOp;
  $('#studioDayBack').style.opacity = dayOp;
  $('#studioNightBack').style.opacity = nightOp;
  $('.lightControl').style.setProperty('--pos', v + '%');

  const accent = v < 25 ? '#e4e0da' : v > 75 ? '#bdd5f0' : '#ffdcad';
  hero.style.setProperty('--glow', accent);

  // Dynamically match live watch hands & studio lighting grade to Daylight ↔ Golden Hour ↔ Midnight
  const tDay = Math.min(1, v / 50);
  const tNight = Math.max(0, (v - 50) / 50);
  const handHi = v <= 50 ? mixHex('#f5f6f8', '#ffeed6', tDay) : mixHex('#ffeed6', '#a8c2dc', tNight);
  const handLo = v <= 50 ? mixHex('#86898d', '#9e836b', tDay) : mixHex('#9e836b', '#44576d', tNight);
  const handSec = v <= 50 ? mixHex('#eef0f2', '#f7dec0', tDay) : mixHex('#f7dec0', '#9ab8d6', tNight);
  const pOuter = v <= 50 ? mixHex('#9c9fa4', '#b99b7f', tDay) : mixHex('#b99b7f', '#5a6e84', tNight);
  const pMid = v <= 50 ? mixHex('#eef0f3', '#fce7cb', tDay) : mixHex('#fce7cb', '#a9c3dd', tNight);
  const lume = Math.max(0, (v - 62) / 38);

  hero.style.setProperty('--hand-hi', handHi);
  hero.style.setProperty('--hand-lo', handLo);
  hero.style.setProperty('--hand-sec', handSec);
  hero.style.setProperty('--pinion-outer', pOuter);
  hero.style.setProperty('--pinion-mid', pMid);
  hero.style.setProperty('--lume-alpha', lume.toFixed(3));

  const bright = (1.03 * dayOp + 0.98 * (1 - dayOp - nightOp) + 0.78 * nightOp).toFixed(3);
  const sat = (0.94 * dayOp + 1.1 * (1 - dayOp - nightOp) + 0.88 * nightOp).toFixed(3);
  const sep = (0.02 * dayOp + 0.16 * (1 - dayOp - nightOp) + 0.04 * nightOp).toFixed(3);
  const hue = (0 * dayOp + 0 * (1 - dayOp - nightOp) + -10 * nightOp).toFixed(1);
  hero.style.setProperty(
    '--studio-watch-filter',
    `sepia(${sep}) hue-rotate(${hue}deg) saturate(${sat}) brightness(${bright}) contrast(1.05)`
  );

  const snapped = Math.round(v / 50) * 50;
  lightButtons.forEach(btn => {
    const active = Number(btn.dataset.light) === snapped;
    btn.setAttribute('aria-pressed', String(active));
  });
  light.setAttribute('aria-valuetext', lightingLabel(v) + ' (' + Math.round(v) + '%)');
}

light.onpointerdown = () => hero.classList.add('scrubbing');
for (const type of ['pointerup', 'pointercancel', 'blur']) {
  light.addEventListener(type, () => hero.classList.remove('scrubbing'));
}
light.addEventListener('keydown', e => {
  if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown'].includes(e.key)) {
    hero.classList.add('scrubbing');
  }
});
light.addEventListener('keyup', () => hero.classList.remove('scrubbing'));
light.oninput = () => exposure(light.value);

lightButtons.forEach(btn => {
  btn.onclick = () => {
    hero.classList.remove('scrubbing');
    light.value = btn.dataset.light;
    exposure(light.value);
  };
});
exposure(light.value);

// Build precision live SVG hand rig for any non-Carmine studio hero model (Nocturne, Meridian, Soline, Vermeil, Aurelia)
let studioHandRefs = null;
function buildStudioHands(spec) {
  const ns = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs = {}) => {
    const node = document.createElementNS(ns, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
    return node;
  };
  studioHandsSvg.replaceChildren();
  studioHandsSvg.dataset.handTone = spec.tone || 'silver';

  const defs = el('defs');
  const sh = el('filter', { id: 'studioHandShadow', x: '-40%', y: '-40%', width: '180%', height: '180%' });
  sh.append(el('feDropShadow', { dx: '4', dy: '8', stdDeviation: '5', 'flood-color': '#060202', 'flood-opacity': '.62' }));
  const lg = el('filter', { id: 'studioLumeGlow', x: '-60%', y: '-60%', width: '220%', height: '220%' });
  lg.append(el('feGaussianBlur', { stdDeviation: '3.5', result: 'b' }));
  const mrg = el('feMerge');
  mrg.append(el('feMergeNode', { in: 'b' }), el('feMergeNode', { in: 'SourceGraphic' }));
  lg.append(mrg);
  defs.append(sh, lg);
  studioHandsSvg.append(defs);

  const refs = { hour: null, min: null, sec: null, sub: null, gmt: null };

  // Optional 6 o'clock Small Seconds Subdial (Nocturne 40, Aurelia 29)
  if (spec.type === 'smallsec') {
    const subWrap = el('g', { transform: `translate(${spec.subX} ${spec.subY})`, filter: 'url(#studioHandShadow)' });
    const subG = el('g');
    subG.append(el('polygon', { class: 'handSec', points: `-3,${spec.subTail} 3,${spec.subTail} 1.4,-${spec.subLen} -1.4,-${spec.subLen}` }));
    subWrap.append(
      subG,
      el('circle', { class: 'subPinionOuter', cx: '0', cy: '0', r: '11' }),
      el('circle', { class: 'subPinionMid', cx: '0', cy: '0', r: '7' }),
      el('circle', { class: 'subPinionBore', cx: '0', cy: '0', r: '2.6' })
    );
    studioHandsSvg.append(subWrap);
    refs.sub = subG;
  }

  const mainWrap = el('g', { transform: `translate(${spec.cx} ${spec.cy})`, filter: 'url(#studioHandShadow)' });

  // Optional 24-hour Dual-Time GMT hand (Meridian 41)
  if (spec.type === 'gmt') {
    const gmtG = el('g');
    const tipBase = spec.gmtLen - 34;
    gmtG.append(
      el('rect', { class: 'handGmtStem', x: '-2.6', y: String(-tipBase), width: '5.2', height: String(tipBase + 16) }),
      el('polygon', { class: 'handGmtTip', points: `-14,-${tipBase} 14,-${tipBase} 0,-${spec.gmtLen}` }),
      el('polygon', { class: 'handLume', filter: 'url(#studioLumeGlow)', points: `-8,-${tipBase + 4} 8,-${tipBase + 4} 0,-${spec.gmtLen - 7}` })
    );
    mainWrap.append(gmtG);
    refs.gmt = gmtG;
  }

  const addBlade = (group, len, hw, tail, leaf) => {
    if (leaf) {
      const mid = Math.round(len * 0.42);
      group.append(
        el('path', { class: 'handHi', d: `M 0 ${tail} C -${hw * 0.9} 4 -${hw} -${mid} 0 -${len} Z` }),
        el('path', { class: 'handLo', d: `M 0 ${tail} C ${hw * 0.9} 4 ${hw} -${mid} 0 -${len} Z` })
      );
    } else {
      group.append(
        el('polygon', { class: 'handHi', points: `0,${tail} -${hw},0 0,-${len}` }),
        el('polygon', { class: 'handLo', points: `0,${tail} ${hw},0 0,-${len}` })
      );
    }
    const lStart = Math.round(len * 0.22);
    const lEnd = Math.round(len * 0.82);
    const lw = (hw * 0.34).toFixed(1);
    group.append(
      el('polygon', {
        class: 'handLume',
        filter: 'url(#studioLumeGlow)',
        points: `0,-${lStart - 10} -${lw},-${lStart} 0,-${lEnd} ${lw},-${lStart}`
      })
    );
  };

  const isLeaf = spec.style === 'leaf';
  const hourG = el('g');
  addBlade(hourG, spec.hLen, spec.hW, 28, isLeaf);
  const minG = el('g');
  addBlade(minG, spec.mLen, spec.mW, 30, isLeaf);
  mainWrap.append(hourG, minG);
  refs.hour = hourG;
  refs.min = minG;

  if (spec.type === 'threehand' || spec.type === 'gmt') {
    const secG = el('g');
    secG.append(
      el('polygon', { class: 'handSec', points: `-3.2,${spec.sTail} 3.2,${spec.sTail} 1.6,-${spec.sLen} -1.6,-${spec.sLen}` }),
      el('circle', { class: 'handSecCap', cx: '0', cy: '0', r: '7.5' })
    );
    mainWrap.append(secG);
    refs.sec = secG;
  }

  mainWrap.append(
    el('circle', { class: 'pinionOuter', cx: '0', cy: '0', r: '18' }),
    el('circle', { class: 'pinionMid', cx: '0', cy: '0', r: '12' }),
    el('circle', { class: 'pinionBore', cx: '0', cy: '0', r: '4.2' })
  );
  studioHandsSvg.append(mainWrap);
  studioHandRefs = refs;
}

// Hero Watch Model Switcher
const heroModelBtnsWrap = $('#heroModelBtns');
models.forEach((m, idx) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.dataset.heroPick = String(idx);
  b.textContent = m.name + ' ' + m.num;
  b.setAttribute('aria-pressed', String(idx === 0));
  b.onclick = () => setHeroModel(idx);
  heroModelBtnsWrap.append(b);
});

function setHeroModel(idx) {
  const m = models[idx] || models[0];
  heroModelIndex = idx;
  hero.dataset.heroModel = String(idx);
  $('#heroEyebrow').textContent = m.heroEyebrow;
  setModelHeading($('#title'), blank(idx));
  $('#heroLede').textContent = m.heroLede;
  all('[data-hero-pick]', heroModelBtnsWrap).forEach(b =>
    b.setAttribute('aria-pressed', String(Number(b.dataset.heroPick) === idx))
  );
  $('#carmineStage').setAttribute('aria-hidden', String(idx !== 0));
  $('#studioStage').setAttribute('aria-hidden', String(idx === 0));
  if (idx !== 0 && m.heroImg) {
    setSrcIfChanged(studioHeroImg, m.heroImg);
    buildStudioHands(m.heroHands);
  }
  renderLiveWatchHands();
}

$('#heroPersonalise').addEventListener('click', () => {
  selectModel(heroModelIndex, true);
});

let activeTimeZone = 'UTC';
try {
  activeTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
} catch { /* fallback UTC */ }

let timePartsFormatter = null;
function rebuildTimeFormatter(tz) {
  try {
    timePartsFormatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: tz,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
    activeTimeZone = tz;
  } catch {
    timePartsFormatter = null;
  }
}
rebuildTimeFormatter(activeTimeZone);

// Upgrade timezone silently via IP geolocation when served over HTTP/HTTPS (never runs on offline file://)
if ((location.protocol === 'http:' || location.protocol === 'https:') && navigator.onLine !== false) {
  const ctrl = 'AbortController' in window ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), 3500) : null;
  fetch('https://get.geojs.io/v1/ip/geo.json', ctrl ? { signal: ctrl.signal } : {})
    .then(r => (r.ok ? r.json() : null))
    .then(data => {
      if (!data || !data.timezone) return;
      new Intl.DateTimeFormat('en-GB', { timeZone: data.timezone }).format(new Date());
      rebuildTimeFormatter(data.timezone);
      renderLiveWatchHands();
    })
    .catch(() => { /* silently stay on local timezone */ })
    .finally(() => { if (timer) clearTimeout(timer); });
}

function getZoneClock(date) {
  if (timePartsFormatter) {
    try {
      const parts = timePartsFormatter.formatToParts(date);
      const get = t => Number((parts.find(p => p.type === t) || { value: 0 }).value);
      return {
        h: get('hour') % 24,
        m: get('minute'),
        s: get('second'),
        ms: date.getMilliseconds()
      };
    } catch { /* fallback to local Date */ }
  }
  return { h: date.getHours(), m: date.getMinutes(), s: date.getSeconds(), ms: date.getMilliseconds() };
}

const carmineHourEl = $('#carmineHour');
const carmineMinEl = $('#carmineMin');
const carmineSecEl = $('#carmineSec');

function renderLiveWatchHands() {
  const now = new Date();
  const { h, m, s, ms } = getZoneClock(now);
  // Mechanical 28,800 vph (8 beats per second) smooth sweeping seconds
  const sweepSec = Math.floor((s + ms / 1000) * 8) / 8;
  const secDeg = sweepSec * 6;
  const minDeg = (m + sweepSec / 60) * 6;
  const hourDeg = ((h % 12) + m / 60 + sweepSec / 3600) * 30;
  const gmtDeg = (now.getUTCHours() + now.getUTCMinutes() / 60) * 15;

  if (heroModelIndex === 0) {
    if (carmineHourEl) carmineHourEl.setAttribute('transform', `rotate(${hourDeg.toFixed(2)})`);
    if (carmineMinEl) carmineMinEl.setAttribute('transform', `rotate(${minDeg.toFixed(2)})`);
    if (carmineSecEl) carmineSecEl.setAttribute('transform', `rotate(${secDeg.toFixed(2)})`);
  } else if (studioHandRefs) {
    if (studioHandRefs.hour) studioHandRefs.hour.setAttribute('transform', `rotate(${hourDeg.toFixed(2)})`);
    if (studioHandRefs.min) studioHandRefs.min.setAttribute('transform', `rotate(${minDeg.toFixed(2)})`);
    if (studioHandRefs.sec) studioHandRefs.sec.setAttribute('transform', `rotate(${secDeg.toFixed(2)})`);
    if (studioHandRefs.sub) studioHandRefs.sub.setAttribute('transform', `rotate(${secDeg.toFixed(2)})`);
    if (studioHandRefs.gmt) studioHandRefs.gmt.setAttribute('transform', `rotate(${gmtDeg.toFixed(2)})`);
  }

  hero.dataset.liveTime =
    String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  hero.dataset.liveTz = activeTimeZone;
}

renderLiveWatchHands();
// Continuous real-time 8 Hz mechanical sweep (runs cleanly whenever tab is visible)
let lastBeat = -1;
function tickLiveWatch() {
  const beat = Math.floor(Date.now() / 125);
  if (beat !== lastBeat) {
    lastBeat = beat;
    renderLiveWatchHands();
  }
  requestAnimationFrame(tickLiveWatch);
}
requestAnimationFrame(tickLiveWatch);

// ---------------------------------------------------------------------------
// Navigation, Active Section Tracking & Restrained Editorial Reveals
// ---------------------------------------------------------------------------
const menu = $('#menu');
const menuToggle = $('#menuToggle');
function toggleMenu(open) {
  menu.classList.toggle('shown', open);
  menuToggle.setAttribute('aria-expanded', String(open));
}
menuToggle.onclick = () => toggleMenu(!menu.classList.contains('shown'));
document.addEventListener('click', e => {
  if (!e.target.closest('#menuToggle') && !e.target.closest('#menu')) toggleMenu(false);
});
all('nav a').forEach(link => link.addEventListener('click', () => toggleMenu(false)));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('shown')) {
    toggleMenu(false);
    menuToggle.focus();
  }
});

if ('IntersectionObserver' in window) {
  const navLinks = all('nav a');
  const sectionObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const target = '#' + entry.target.id;
        navLinks.forEach(a => {
          if (a.getAttribute('href') === target) a.setAttribute('aria-current', 'location');
          else a.removeAttribute('aria-current');
        });
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );
  all('main > section[id]').forEach(sec => sectionObserver.observe(sec));

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = all('.reveal');
  if (!reducedMotion && reveals.length) {
    document.documentElement.classList.add('has-reveal');
    const revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    reveals.forEach(el => revealObserver.observe(el));
  }
}

// ---------------------------------------------------------------------------
// Native Dialog Management with Reliable Focus Restoration
// ---------------------------------------------------------------------------
const dialogTriggers = new WeakMap();

function openModal(dialog, trigger) {
  if (trigger instanceof HTMLElement) dialogTriggers.set(dialog, trigger);
  else if (document.activeElement instanceof HTMLElement) dialogTriggers.set(dialog, document.activeElement);
  dialog.showModal();
  dialog.scrollTop = 0;
  const heading = $('h2[tabindex]', dialog);
  if (heading) heading.focus({ preventScroll: true });
}

all('dialog').forEach(dialog => {
  const closeBtn = $('.close', dialog);
  if (closeBtn) closeBtn.onclick = () => dialog.close();
  dialog.onclick = e => {
    const r = dialog.getBoundingClientRect();
    if (e.target === dialog && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) {
      dialog.close();
    }
  };
  dialog.addEventListener('close', () => {
    const trigger = dialogTriggers.get(dialog);
    if (trigger && trigger.isConnected) {
      trigger.focus({ preventScroll: true });
    }
  });
});

all('.specsLink').forEach(b => {
  b.onclick = () => {
    const selected = b.closest('#atelier') ? design : blank(heroModelIndex);
    const m = modelOf(selected);
    setModelHeading($('#specTitle'), selected);
    $('#refSpec').textContent = reference(selected);
    $('#diaSpec').textContent = m.diameter;
    $('#thickSpec').textContent = m.thickness;
    $('#lugSpec').textContent = m.lug;
    $('#caseSpec').textContent = option(groups[1], selected).name;
    $('#dialSpec').textContent = option(groups[0], selected).name + ' sunburst';
    $('#moveSpec').textContent = m.movement;
    $('#resSpec').textContent = m.reserve;
    $('#strapSpec').textContent = option(groups[2], selected).name + ' leather, ' + m.strapWidth;
    openModal($('#specs'), b);
  };
});
$('#specs a').onclick = () => $('#specs').close();

// ---------------------------------------------------------------------------
// Shared Photographic Watch Layering (Clipped Real Macro Photos + Engraving)
// ---------------------------------------------------------------------------
function setSrcIfChanged(img, src) {
  if (img.getAttribute('src') !== src) img.setAttribute('src', src);
}

function finish(node, choice) {
  const m = modelOf(choice);
  node.dataset.clip = m.clip;
  node.dataset.shape = m.shape;

  const frontView = $('.front', node);
  if (frontView) {
    all('img', frontView).forEach(img => setSrcIfChanged(img, m.frontImg));
    frontView.style.setProperty('--face', m.filters.face[choice.face]);
    frontView.style.setProperty('--metal', m.filters.metal[choice.metal]);
    frontView.style.setProperty('--strap', m.filters.strap[choice.strap]);
  }

  const backView = $('.back', node);
  if (backView) {
    all('img', backView).forEach(img => setSrcIfChanged(img, m.backImg));
    backView.style.setProperty('--metal', m.filters.backMetal[choice.metal]);
    backView.style.setProperty('--strap', m.filters.backStrap[choice.strap]);
    const plaquePath = $('.engravingLayer defs path', backView);
    if (plaquePath) plaquePath.setAttribute('d', m.plaque);
  }

  // Mobile magnified engraving proof container
  if (node.classList.contains('proof')) {
    const img = $('img', node);
    if (img) setSrcIfChanged(img, m.backImg);
    node.style.setProperty('--metal', m.filters.backMetal[choice.metal]);
    const proofPath = $('.engravingLayer defs path', node);
    if (proofPath) proofPath.setAttribute('d', m.plaque);
  }
}

// Preserves every character and intentional space verbatim (never pads around / or -).
function formatEngravingDisplay(raw) {
  return raw;
}

function applyInscription(pathEl, text, shape = 'round') {
  if (!pathEl) return;
  const display = formatEngravingDisplay(text);
  pathEl.textContent = display;
  const len = display.length;
  const hasDate = /\d[\/\-.\u2013]\d/.test(display);
  const textNode = pathEl.parentNode;
  if (shape === 'rect') {
    textNode.style.fontSize = len > 15 ? '12px' : len > 11 ? '14px' : '16.5px';
    textNode.style.letterSpacing = hasDate ? '0.9px' : len > 15 ? '1.3px' : '2px';
  } else if (hasDate) {
    textNode.style.fontSize = len > 14 ? '13.5px' : len > 10 ? '15.5px' : '16.5px';
    textNode.style.letterSpacing = '0.85px';
  } else if (len > 15) {
    textNode.style.fontSize = '12.5px';
    textNode.style.letterSpacing = '1.3px';
  } else if (len > 11) {
    textNode.style.fontSize = '14.5px';
    textNode.style.letterSpacing = '1.8px';
  } else {
    textNode.style.fontSize = '';
    textNode.style.letterSpacing = '';
  }
}

// Parses up to 5 straight horizontal lines while preserving leading/trailing spaces
// (so pressing Space smoothly nudges a line right or left) and internal multi-spaces.
function parseRotorLines(rawText) {
  const normalized = rawText.replace(/\r/g, '');
  if (!normalized.trim()) return [];
  const rawLines = normalized.split('\n');
  while (rawLines.length && !rawLines[0].trim()) rawLines.shift();
  while (rawLines.length && !rawLines[rawLines.length - 1].trim()) rawLines.pop();

  const out = [];
  const softLimit = 22;
  for (const rawLine of rawLines) {
    if (!rawLine.trim()) {
      out.push({ core: '', lead: 0, trail: 0 });
      continue;
    }
    const lead = (rawLine.match(/^[ \t]+/) || [''])[0].replace(/\t/g, '  ').length;
    const trail = (rawLine.match(/[ \t]+$/) || [''])[0].replace(/\t/g, '  ').length;
    const core = rawLine.trim();
    if (core.length <= softLimit || !core.includes(' ')) {
      out.push({ core, lead, trail });
      continue;
    }
    let current = '';
    let first = true;
    for (const word of core.split(' ')) {
      if (!word && current) {
        current += ' ';
        continue;
      }
      const candidate = current ? current + ' ' + word : word;
      if (candidate.length > softLimit && current && out.length < MAX_ROTOR_LINES - 1) {
        out.push({ core: current, lead: first ? lead : 0, trail: 0 });
        current = word;
        first = false;
      } else {
        current = candidate;
      }
    }
    if (current) out.push({ core: current, lead: first ? lead : 0, trail });
  }
  return out.slice(0, MAX_ROTOR_LINES);
}

function splitRotorLines(rawText) {
  return parseRotorLines(rawText)
    .map(l => l.core)
    .filter(Boolean);
}

function applyRotorInscription(textEl, rawText, box = ROTOR_BOX_ROUND) {
  if (!textEl) return;
  const lines = parseRotorLines(rawText);
  textEl.setAttribute('x', String(box.cx));
  textEl.setAttribute('y', String(box.cy));
  textEl.replaceChildren();
  if (!lines.length) {
    textEl.style.fontSize = '';
    textEl.style.strokeWidth = '';
    return;
  }

  const n = lines.length;
  const baseSizes = [0, 20.5, 17.5, 15.5, 14, 13];
  const baseLeads = [0, 20.5, 18.8, 16.5, 14.6, 13.2];
  let fontSize = baseSizes[n] || 13;
  let lead = baseLeads[n] || 13.2;

  const computeYs = l => {
    const startY = box.cy - ((n - 1) * l) / 2;
    return lines.map((_, i) => startY + i * l);
  };

  let ys = computeYs(lead);
  let ratio = 1;
  lines.forEach((line, i) => {
    if (!line.core) return;
    const estWidth = line.core.length * fontSize * 0.45;
    const avail = box.widthAt(ys[i]);
    if (estWidth > avail) ratio = Math.min(ratio, avail / estWidth);
  });
  if (ratio < 1) {
    fontSize = Math.max(9.5, fontSize * ratio);
    lead = Math.max(10.5, lead * Math.max(0.84, ratio));
    ys = computeYs(lead);
  }

  const ns = 'http://www.w3.org/2000/svg';
  const positionX = (line, lineY, fs, measuredWidth) => {
    const step = fs * 0.34;
    const desired = box.cx + (line.lead - line.trail) * step;
    const halfW = (measuredWidth > 0 ? measuredWidth : line.core.length * fs * 0.45) / 2;
    const maxShift = Math.max(0, box.widthAt(lineY) / 2 - halfW);
    return Math.max(box.cx - maxShift, Math.min(box.cx + maxShift, desired));
  };

  const renderTspans = (fs, l) => {
    const lineYs = computeYs(l);
    textEl.style.fontSize = fs.toFixed(2) + 'px';
    textEl.style.strokeWidth = Math.max(0.45, fs * 0.041).toFixed(2) + 'px';
    textEl.replaceChildren();
    lines.forEach((line, i) => {
      if (!line.core) return;
      const span = document.createElementNS(ns, 'tspan');
      const x = positionX(line, lineYs[i], fs, 0);
      span.setAttribute('x', x.toFixed(2));
      span.setAttribute('y', lineYs[i].toFixed(2));
      span.textContent = line.core;
      textEl.append(span);
    });
    return lineYs;
  };

  let renderedYs = renderTspans(fontSize, lead);
  let activeFs = fontSize;

  // When rendered in DOM, measure real glyph widths to fit & refine exact space-nudged x positions.
  if (textEl.getComputedTextLength) {
    const nonEmpty = lines.map((line, i) => ({ line, i })).filter(item => item.line.core);
    let exactRatio = 1;
    const spans = all('tspan', textEl);
    spans.forEach((span, idx) => {
      try {
        const w = span.getComputedTextLength();
        const avail = box.widthAt(renderedYs[nonEmpty[idx].i]);
        if (w > avail && w > 0) exactRatio = Math.min(exactRatio, avail / w);
      } catch { /* hidden SVG */ }
    });
    if (exactRatio < 0.99) {
      activeFs = Math.max(9, fontSize * exactRatio);
      const refinedLead = Math.max(10, lead * Math.max(0.84, exactRatio));
      renderedYs = renderTspans(activeFs, refinedLead);
    }
    all('tspan', textEl).forEach((span, idx) => {
      try {
        const w = span.getComputedTextLength();
        if (w > 0) {
          const item = nonEmpty[idx];
          const x = positionX(item.line, renderedYs[item.i], activeFs, w);
          span.setAttribute('x', x.toFixed(2));
        }
      } catch { /* hidden SVG */ }
    });
  }
}

// ---------------------------------------------------------------------------
// Unified Men's & Women's Collection Gallery (Horizontal Tabs + Shape Filter)
// ---------------------------------------------------------------------------
const collectionGrid = $('#collectionGrid');
const modelCards = [];
let activeGender = 'all';
let activeShape = 'all';

models.forEach((m, index) => {
  const sample = blank(index);
  const card = document.createElement('article');
  card.className = 'modelCard';
  card.dataset.modelIndex = String(index);
  card.dataset.gender = m.gender;
  card.dataset.genreShape = m.shape;

  const stage = document.createElement('div');
  stage.className = 'product modelThumb';
  const frontClone = $('.front', $('#product')).cloneNode(true);
  frontClone.setAttribute('aria-hidden', 'false');
  stage.append(frontClone);
  finish(stage, sample);

  const badge = document.createElement('span');
  badge.className = 'modelBadge';
  badge.textContent = m.gender === 'men' ? 'Men’s' : 'Women’s';
  stage.append(badge);

  const meta = document.createElement('div');
  meta.className = 'modelMeta';

  const top = document.createElement('div');
  top.className = 'modelTop';
  const title = document.createElement('h3');
  setModelHeading(title, sample);
  const priceTag = document.createElement('span');
  priceTag.className = 'modelPrice';
  priceTag.textContent = money(cost(sample));
  top.append(title, priceTag);

  const spec = document.createElement('div');
  spec.className = 'modelSpec';
  spec.textContent = m.genre + ' · ' + m.diameter + ' · ' + m.shortReserve;

  const desc = document.createElement('p');
  desc.textContent = m.summary;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'textLink';
  btn.textContent = 'Personalise ' + m.name + ' ' + m.num;
  btn.onclick = () => {
    selectModel(index, true);
    $('#atelier').scrollIntoView();
  };

  meta.append(top, spec, desc, btn);
  card.append(stage, meta);
  collectionGrid.append(card);
  modelCards.push(card);
});

function filterCollection() {
  let shown = 0;
  modelCards.forEach(card => {
    const matchGender = activeGender === 'all' || card.dataset.gender === activeGender;
    const matchShape = activeShape === 'all' || card.dataset.genreShape === activeShape;
    const visible = matchGender && matchShape;
    card.hidden = !visible;
    if (visible) shown++;
  });
  let emptyNote = $('.collectionEmpty', collectionGrid);
  if (!shown) {
    if (!emptyNote) {
      emptyNote = document.createElement('p');
      emptyNote.className = 'collectionEmpty';
      collectionGrid.append(emptyNote);
    }
    emptyNote.textContent = 'No timepieces match this shape in the selected collection. Select “All shapes” or “All Timepieces” to view every model.';
  } else if (emptyNote) {
    emptyNote.remove();
  }
}

all('[data-gender]').forEach(btn => {
  btn.onclick = () => {
    activeGender = btn.dataset.gender;
    if (activeShape !== 'all') {
      const hasMatch = models.some(m => (activeGender === 'all' || m.gender === activeGender) && m.shape === activeShape);
      if (!hasMatch) {
        activeShape = 'all';
        all('[data-shape-filter]').forEach(s => s.setAttribute('aria-pressed', String(s.dataset.shapeFilter === 'all')));
      }
    }
    all('[data-gender]').forEach(b => {
      const on = b === btn;
      b.setAttribute('aria-pressed', String(on));
      b.setAttribute('aria-selected', String(on));
    });
    filterCollection();
  };
});

all('[data-shape-filter]').forEach(btn => {
  btn.onclick = () => {
    activeShape = btn.dataset.shapeFilter;
    if (activeShape !== 'all') {
      const hasMatch = models.some(m => (activeGender === 'all' || m.gender === activeGender) && m.shape === activeShape);
      if (!hasMatch) {
        activeGender = 'women';
        all('[data-gender]').forEach(b => {
          const on = b.dataset.gender === 'women';
          b.setAttribute('aria-pressed', String(on));
          b.setAttribute('aria-selected', String(on));
        });
      }
    }
    all('[data-shape-filter]').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    filterCollection();
  };
});

// ---------------------------------------------------------------------------
// The Atelier — Grouped Men's/Women's Model Picker, Materials & Engraving
// ---------------------------------------------------------------------------
const modelPicker = $('#modelPicker');
[
  { key: 'men', label: 'Men’s' },
  { key: 'women', label: 'Women’s' }
].forEach(group => {
  const row = document.createElement('div');
  row.className = 'pickerRow';
  const tag = document.createElement('span');
  tag.className = 'pickerTag';
  tag.textContent = group.label;
  const btns = document.createElement('div');
  btns.className = 'pickerBtns';
  models.forEach((m, index) => {
    if (m.gender !== group.key) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.model = String(index);
    b.textContent = m.name + ' ' + m.num;
    b.title = m.genre + ' (' + m.diameter + ')';
    b.onclick = () => selectModel(index, editIndex < 0);
    btns.append(b);
  });
  row.append(tag, btns);
  modelPicker.append(row);
});

function selectModel(index, applyDefaults = false) {
  const keepNote = design.note;
  const keepRotorNote = design.rotorNote || '';
  const keepPlace = design.place || 'plaque';
  const keepQty = design.qty;
  if (applyDefaults) {
    design = { ...blank(index), note: keepNote, rotorNote: keepRotorNote, place: keepPlace, qty: keepQty };
  } else {
    design.model = index;
  }
  turn('front');
  update();
}

function turn(side) {
  all('#product .view').forEach(v => v.setAttribute('aria-hidden', String(!v.classList.contains(side))));
  all('[data-side]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.side === side)));
}
all('[data-side]').forEach(b => { b.onclick = () => turn(b.dataset.side); });

for (const g of groups) {
  const row = document.createElement('div');
  row.className = 'choices';
  row.id = g.key;
  const labelWrap = document.createElement('div');
  labelWrap.textContent = g.title;
  labelWrap.append(document.createElement('span'));
  const swatchGroup = document.createElement('div');
  swatchGroup.className = 'swatches';
  swatchGroup.setAttribute('role', 'group');
  swatchGroup.setAttribute('aria-label', g.title);
  row.append(labelWrap, swatchGroup);

  g.options.forEach((o, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.title = o.name + (o.cost ? ' (+' + money(o.cost) + ')' : '');
    b.setAttribute('aria-label', b.title);
    b.style.setProperty('--tone', o.color);
    b.onclick = () => {
      design[g.key] = i;
      if (g.key === 'face') turn('front');
      update();
    };
    swatchGroup.append(b);
  });
  $('#options').append(row);
}

function update() {
  const m = modelOf(design);
  setModelHeading($('#atelier-title'), design);
  $('#atelierSpecLine').textContent = m.genre + ' / ' + m.diameter;

  all('[data-model]', modelPicker).forEach(b =>
    b.setAttribute('aria-pressed', String(Number(b.dataset.model) === design.model))
  );
  all('.modelCard').forEach(card =>
    card.classList.toggle('is-active', Number(card.dataset.modelIndex) === design.model)
  );

  finish($('#product'), design);
  for (const g of groups) {
    const row = $('#' + g.key);
    const chosen = option(g, design);
    $('span', row).textContent = chosen.name + (chosen.cost ? ' +' + money(chosen.cost) : '');
    all('button', row).forEach((b, i) => b.setAttribute('aria-pressed', String(i === design[g.key])));
  }
  const place = design.place || 'plaque';
  const upperZoneName = m.shape === 'rect' ? 'Upper plate' : 'Upper rotor';
  $('#rotorPlaceBtn').textContent = 'Upper only';
  $('#rotorPlaceBtn').title = upperZoneName + ' only';
  all('[data-engrave-place]').forEach(b =>
    b.setAttribute('aria-pressed', String(b.dataset.engravePlace === place))
  );
  $('#plaqueField').hidden = place === 'rotor';
  $('#rotorField').hidden = place === 'plaque';
  $('#rotorHint').hidden = place === 'plaque';
  $('#plaqueTag').hidden = place !== 'both';
  $('#rotorTag').hidden = place !== 'both';
  $('#engravingLabel').htmlFor = place === 'rotor' ? 'rotorEngravingInput' : 'engraving';
  $('#engraving').placeholder = 'Lower plaque initials or date (e.g. 27/12/2026)';
  $('#rotorEngravingInput').placeholder = upperZoneName + ' dedication or date\nPress Enter for new lines · Space to nudge position';

  const charged = hasEngraving(design);
  const costLabel = $('#engraveCostLabel');
  costLabel.textContent = charged ? '+' + money(ENGRAVING_COST) + ' added' : 'Optional · +' + money(ENGRAVING_COST);
  costLabel.classList.toggle('is-charged', charged);

  $('#liveRef').textContent = reference(design);
  $('#price').textContent = money(cost(design));
  $('#length').textContent = design.note.length + ' / 16';
  $('#rotorLength').textContent = (design.rotorNote || '').length + ' / ' + MAX_ROTOR_CHARS;
  if (!$('#rotorField').hidden) {
    rotorInput.style.height = 'auto';
    rotorInput.style.height = Math.max(66, Math.min(126, rotorInput.scrollHeight)) + 'px';
  }

  const proofEl = $('.proof');
  finish(proofEl, design);
  proofEl.dataset.proofZone =
    place === 'rotor' || (place === 'both' && (document.activeElement === rotorInput || (!design.note.trim() && Boolean((design.rotorNote || '').trim()))))
      ? 'rotor'
      : 'plaque';

  const livePlaque = place === 'rotor' ? '' : design.note;
  const liveRotor = place === 'plaque' ? '' : (design.rotorNote || '');
  for (const path of all('#inscription, #detail')) {
    applyInscription(path, livePlaque, m.shape);
  }
  for (const el of all('#rotorInscription, #proofRotorDetail')) {
    applyRotorInscription(el, liveRotor, m.rotorBox);
  }
  $('#add').textContent = editIndex < 0 ? 'Add to bag' : 'Save changes';
  $('#cancelEdit').hidden = editIndex < 0;
}

const inscription = $('#engraving');
const rotorInput = $('#rotorEngravingInput');

inscription.onfocus = inscription.onclick = () => {
  turn('back');
  $('.proof').dataset.proofZone = 'plaque';
};
inscription.oninput = () => {
  design.note = inscription.value;
  turn('back');
  update();
};

rotorInput.onfocus = rotorInput.onclick = () => {
  turn('back');
  $('.proof').dataset.proofZone = 'rotor';
};
rotorInput.oninput = () => {
  const lines = rotorInput.value.replace(/\r/g, '').split('\n');
  if (lines.length > MAX_ROTOR_LINES) {
    rotorInput.value = lines.slice(0, MAX_ROTOR_LINES).join('\n');
  }
  design.rotorNote = rotorInput.value;
  turn('back');
  update();
};

all('[data-engrave-place]').forEach(btn => {
  btn.onclick = () => {
    const prev = design.place || 'plaque';
    const next = btn.dataset.engravePlace;
    if (prev === 'plaque' && next === 'rotor' && design.note && !design.rotorNote) {
      design.rotorNote = design.note;
      design.note = '';
      inscription.value = '';
      rotorInput.value = design.rotorNote;
    } else if (
      prev === 'rotor' &&
      next === 'plaque' &&
      design.rotorNote &&
      !design.note &&
      !design.rotorNote.includes('\n') &&
      design.rotorNote.length <= 16
    ) {
      design.note = design.rotorNote;
      design.rotorNote = '';
      inscription.value = design.note;
      rotorInput.value = '';
    }
    design.place = next;
    turn('back');
    update();
  };
});

function setDesign(index) {
  editIndex = index;
  design = index < 0 ? blank(0) : { model: 0, rotorNote: '', place: 'plaque', ...bag[index] };
  if (design.place === 'rotor' && !design.rotorNote && design.note) {
    design.rotorNote = design.note;
    design.note = '';
  }
  inscription.value = design.note;
  rotorInput.value = design.rotorNote || '';
  turn(hasEngraving(design) ? 'back' : 'front');
  update();
}
$('#cancelEdit').onclick = () => setDesign(-1);

// ---------------------------------------------------------------------------
// Personalised Watch Specification Card ("Save my design")
// ---------------------------------------------------------------------------
const certDialog = $('#certificate');
const saveDesignBtn = $('#saveDesign');

function populateCertificate(choice) {
  const m = modelOf(choice);
  const dialOpt = option(groups[0], choice);
  const caseOpt = option(groups[1], choice);
  const strapOpt = option(groups[2], choice);
  const insc = resolvedInscriptions(choice);

  setModelHeading($('#certTitle'), choice);
  $('#certSub').textContent = m.genre + ' / ' + m.diameter;
  $('#certFootModel').textContent = 'CALIBRE · ' + modelTitle(choice);

  finish($('#certFront'), choice);
  finish($('#certBack'), choice);
  applyInscription($('#cert-inscription'), insc.plaque, m.shape);
  applyRotorInscription($('#cert-rotor-inscription'), insc.rotor, m.rotorBox);

  $('#certRef').textContent = reference(choice);
  $('#certDial').textContent = dialOpt.name + ' sunburst';
  $('#certCase').textContent = caseOpt.name + (caseOpt.cost ? ' (+' + money(caseOpt.cost) + ')' : '');
  $('#certStrap').textContent = strapOpt.name + ' leather, ' + m.strapWidth;
  $('#certMovement').textContent = m.movement + ' · ' + m.shortReserve;
  $('#certDims').textContent = m.diameter + ' × ' + m.thickness + ' · Domed sapphire';

  const engravingRow = $('#certEngravingRow');
  if (insc.plaque) {
    $('#certEngravingLabel').textContent = insc.rotor ? 'Plaque engraving' : 'Personal engraving';
    $('#certEngraving').textContent = '“' + formatEngravingDisplay(insc.plaque).toUpperCase() + '”';
    engravingRow.hidden = false;
  } else {
    $('#certEngraving').textContent = '';
    engravingRow.hidden = true;
  }

  const rotorRow = $('#certRotorRow');
  if (insc.rotor) {
    $('#certRotorLabel').textContent = m.shape === 'rect' ? 'Upper plate engraving' : 'Rotor engraving';
    $('#certRotorEngraving').textContent = '“' + splitRotorLines(insc.rotor).join('\n') + '”';
    rotorRow.hidden = false;
  } else {
    $('#certRotorEngraving').textContent = '';
    rotorRow.hidden = true;
  }

  const finishNote = $('#certFinishNote');
  const extras = [];
  if (caseOpt.cost) extras.push(money(caseOpt.cost) + ' ' + caseOpt.name + ' finish');
  if (engravingCost(choice)) extras.push(money(ENGRAVING_COST) + ' custom engraving');
  if (extras.length) {
    finishNote.textContent = 'Includes ' + extras.join(' & ');
    finishNote.hidden = false;
  } else {
    finishNote.textContent = '';
    finishNote.hidden = true;
  }

  $('#certPrice').textContent = money(cost(choice));
}

saveDesignBtn.onclick = () => {
  populateCertificate(design);
  openModal(certDialog, saveDesignBtn);
};

$('#closeCert').onclick = () => certDialog.close();

function clearPrintState() {
  document.body.classList.remove('printing-certificate');
}
window.addEventListener('afterprint', clearPrintState);

$('#printCard').onclick = () => {
  document.body.classList.add('printing-certificate');
  window.print();
  setTimeout(clearPrintState, 400);
};

// ---------------------------------------------------------------------------
// Local Shopping Bag & Simulated Demo Checkout
// Persists in browser localStorage with graceful in-memory fallback.
// ---------------------------------------------------------------------------
const storageKey = 'calibre.carmine38.bag.v1';

function restore() {
  try {
    const records = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(records)) {
      return records
        .map(row => {
          if (!row || typeof row !== 'object') return null;
          const normalized = { model: 0, rotorNote: '', place: 'plaque', ...row };
          if (normalized.place === 'rotor' && !normalized.rotorNote && normalized.note) {
            normalized.rotorNote = normalized.note;
            normalized.note = '';
          }
          return normalized;
        })
        .filter(row =>
          row &&
          Number.isInteger(row.model) && models[row.model] &&
          Number.isInteger(row.qty) && row.qty > 0 && row.qty <= 99 &&
          typeof row.note === 'string' && row.note.length <= 16 &&
          typeof row.rotorNote === 'string' && row.rotorNote.length <= MAX_ROTOR_CHARS &&
          ['plaque', 'rotor', 'both'].includes(row.place) &&
          groups.every(g => Number.isInteger(row[g.key]) && option(g, row))
        );
    }
  } catch { /* storage disabled or unavailable */ }
  return [];
}

let bag = restore();

function persist() {
  try { localStorage.setItem(storageKey, JSON.stringify(bag)); } catch { /* in-memory bag */ }
  $('.count').textContent = bag.reduce((n, row) => n + row.qty, 0);
}

const drawer = $('#bagPanel');
const list = $('#bagItems');
const totals = $('#totals');

function action(parent, label, handler, cls = 'textLink', accessibleLabel = '') {
  const b = document.createElement('button');
  b.className = cls;
  b.type = 'button';
  b.textContent = label;
  if (accessibleLabel) b.setAttribute('aria-label', accessibleLabel);
  b.onclick = handler;
  parent.append(b);
  return b;
}

function shop() {
  drawer.close();
  location.hash = 'atelier';
  $('#atelier').scrollIntoView();
}

function renderBag(stage = 'edit', summaryCount = 0) {
  const review = stage === 'review';
  const done = stage === 'done';
  $('#bagTitle').textContent = done ? 'Demo complete' : review ? 'Review your design' : 'Your bag';
  list.replaceChildren();
  totals.replaceChildren();

  if (!bag.length) {
    const p = document.createElement('p');
    if (done) {
      p.textContent =
        'Your preview' +
        (summaryCount > 1 ? ' of ' + summaryCount + ' timepieces' : '') +
        ' is complete. No order was placed, no payment was collected, and no data was transmitted.';
    } else {
      p.textContent = 'Your bag is empty. Choose a model, dial, case finish and strap in the atelier.';
    }
    list.append(p);
    action(totals, 'Return to atelier', shop, 'button dark');
    return;
  }

  bag.forEach((row, i) => {
    const item = document.createElement('article');
    item.className = 'bagItem';

    const thumb = document.createElement('div');
    thumb.className = 'product';
    const frontClone = $('.front', $('#product')).cloneNode(true);
    frontClone.setAttribute('aria-hidden', 'false');
    all('img', frontClone).forEach(img => img.setAttribute('loading', 'eager'));
    thumb.append(frontClone);
    finish(thumb, row);

    const info = document.createElement('div');
    info.className = 'info';

    const headRow = document.createElement('div');
    headRow.className = 'bagRow';
    const title = document.createElement('h3');
    title.textContent = modelTitle(row);
    const subtotal = document.createElement('span');
    subtotal.className = 'bagPrice';
    subtotal.textContent = money(cost(row) * row.qty);
    headRow.append(title, subtotal);

    const refLine = document.createElement('div');
    refLine.className = 'bagRef';
    refLine.textContent = reference(row);

    const insc = resolvedInscriptions(row);
    const notes = [];
    if (insc.plaque) notes.push((insc.rotor ? 'Lower: ' : '') + '“' + formatEngravingDisplay(insc.plaque) + '”');
    if (insc.rotor) {
      const compactRotor = splitRotorLines(insc.rotor).join(' · ');
      notes.push((modelOf(row).shape === 'rect' ? 'Upper plate: ' : 'Upper rotor: ') + '“' + compactRotor + '”');
    }
    const desc = document.createElement('p');
    desc.textContent =
      itemName(row) +
      (notes.length ? ' · ' + notes.join(' · ') + ' (+' + money(ENGRAVING_COST) + ')' : '') +
      (review ? ' · Qty ' + row.qty : '');

    info.append(headRow, refLine, desc);

    if (!review) {
      const tools = document.createElement('div');
      tools.className = 'bagTools';
      const qty = document.createElement('div');
      qty.className = 'quantity';
      tools.append(qty);

      function adjust(delta) {
        row.qty += delta;
        if (editIndex === i) design.qty = row.qty;
        persist();
        renderBag();
        const buttons = all('.quantity', list)[i].querySelectorAll('button');
        const which = delta === 1 ? 1 : 0;
        buttons[buttons[which].disabled ? 1 - which : which].focus();
        $('#announcement').textContent = 'Quantity ' + row.qty;
      }

      action(qty, '−', () => adjust(-1), '', 'Decrease quantity').disabled = row.qty <= 1;
      const value = document.createElement('span');
      value.textContent = row.qty;
      qty.append(value);
      action(qty, '+', () => adjust(1), '', 'Increase quantity').disabled = row.qty >= 99;

      action(tools, 'Edit', () => {
        setDesign(i);
        shop();
      });
      action(tools, 'Remove', () => {
        bag.splice(i, 1);
        if (editIndex === i) setDesign(-1);
        else if (editIndex > i) editIndex--;
        persist();
        renderBag();
        $('#bagTitle').focus();
      });
      info.append(tools);
    }

    item.append(thumb, info);
    list.append(item);
  });

  const totalRow = document.createElement('div');
  totalRow.className = 'totalRow';
  const totalLabel = document.createElement('span');
  totalLabel.textContent = 'Total';
  const totalAmount = document.createElement('strong');
  totalAmount.textContent = money(bag.reduce((n, row) => n + cost(row) * row.qty, 0));
  totalRow.append(totalLabel, totalAmount);

  const note = document.createElement('small');
  note.textContent = 'Portfolio demo. No payment, delivery or personal details required.';
  totals.append(totalRow, note);

  action(
    totals,
    review ? 'Complete demo' : 'Review demo checkout',
    () => {
      if (review) {
        const count = bag.reduce((n, row) => n + row.qty, 0);
        bag = [];
        setDesign(-1);
        persist();
        renderBag('done', count);
      } else {
        renderBag('review');
      }
      $('#bagTitle').focus();
    },
    'button dark'
  );

  action(
    totals,
    review ? 'Back to bag' : 'Continue designing',
    review
      ? () => {
          renderBag();
          $('#bagTitle').focus();
        }
      : shop
  );
}

function showBag(trigger) {
  renderBag();
  openModal(drawer, trigger);
}

$('.openBag').onclick = e => showBag(e.currentTarget);

$('#custom').onsubmit = e => {
  e.preventDefault();
  const p = design.place || 'plaque';
  const rawNote = design.note || '';
  const rawRotor = (design.rotorNote || '').replace(/\r/g, '');
  const row = {
    ...design,
    place: p,
    note: p === 'rotor' ? '' : rawNote.trim() ? rawNote : '',
    rotorNote: p === 'plaque' ? '' : rawRotor.trim() ? rawRotor : ''
  };
  if (editIndex >= 0) bag[editIndex] = row;
  else bag.push(row);
  persist();
  editIndex = -1;
  design.qty = 1;
  update();
  showBag($('#add'));
};

setDesign(-1);
persist();
