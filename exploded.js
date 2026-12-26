'use strict';
// Precision 12-stratum interactive 3D exploded assembly of the CALIBRE Carmine 38.
// Ordered in authentic watchmaking sequence from front sapphire crystal (+Z) to
// exhibition caseback (-Z): crystal, bezel & gasket, hands, dial with feet,
// under-dial motion & keyless works, middle case & crown tube, casing ring & clamps,
// perlage mainplate, mainspring barrel & going train, Swiss lever escapement & balance,
// Côtes de Genève bridges & ball-bearing rotor, and Viton gasket & exhibition caseback.
(() => {
  const stage = document.getElementById('explodeStage');
  const stack = document.getElementById('explodeStack');
  const range = document.getElementById('explodeRange');
  const needle = document.getElementById('explodeNeedle');
  const ticks = document.getElementById('explodeTicks');
  const readout = document.getElementById('explodePercent');
  const layerList = document.getElementById('layerList');
  const detailNum = document.getElementById('layerNum');
  const detailTitle = document.getElementById('layerTitle');
  const detailSpec = document.getElementById('layerSpec');
  const detailDesc = document.getElementById('layerDesc');
  const animateBtn = document.getElementById('explodeAuto');
  const isolateBtn = document.getElementById('explodeIsolate');
  const resetBtn = document.getElementById('explodeReset');
  const prevBtn = document.getElementById('layerPrev');
  const nextBtn = document.getElementById('layerNext');
  const presetBtns = [...document.querySelectorAll('[data-explode]')];
  const angleBtns = [...document.querySelectorAll('[data-angle]')];
  const modeBtns = [...document.querySelectorAll('[data-calibre-mode]')];
  const modePanels = [...document.querySelectorAll('[data-mode-panel]')];
  const toExplodedBtn = document.getElementById('toExplodedBtn');

  if (!stage || !stack || !range || !layerList) return;

  // Seamless view switcher between 12-part 3D Exploded Assembly & Macro Gear Train Study
  function setCalibreMode(mode) {
    modeBtns.forEach(b => {
      const on = b.dataset.calibreMode === mode;
      b.setAttribute('aria-pressed', String(on));
      b.setAttribute('aria-selected', String(on));
    });
    modePanels.forEach(p => {
      p.hidden = p.dataset.modePanel !== mode;
    });
  }
  modeBtns.forEach(b => { b.onclick = () => setCalibreMode(b.dataset.calibreMode); });
  if (toExplodedBtn) toExplodedBtn.onclick = () => setCalibreMode('exploded');

  for (let i = 0; i <= 48; i++) ticks.append(document.createElement('i'));

  const around = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('');

  // Reusable precision gear tooth path generator
  function gearPath(r, teeth, addendum = 2.4, dedendum = 1.9) {
    return around(teeth, i => {
      const a1 = ((i - 0.24) / teeth) * Math.PI * 2;
      const a2 = ((i + 0.24) / teeth) * Math.PI * 2;
      const a3 = ((i + 0.5) / teeth) * Math.PI * 2;
      const a4 = ((i + 0.76) / teeth) * Math.PI * 2;
      return [
        [(r + addendum) * Math.cos(a1), (r + addendum) * Math.sin(a1)],
        [(r + addendum) * Math.cos(a2), (r + addendum) * Math.sin(a2)],
        [(r - dedendum) * Math.cos(a3), (r - dedendum) * Math.sin(a3)],
        [(r - dedendum) * Math.cos(a4), (r - dedendum) * Math.sin(a4)]
      ].map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ') + ' ';
    });
  }

  function wheelSvg(cx, cy, r, teeth, spokes, id, fill = 'url(#exBrass)', hubRuby = true) {
    const arms = around(spokes, i =>
      '<line x1="0" y1="0" x2="0" y2="-' + (r - 5) + '" stroke="#e8c394" stroke-width="2" transform="rotate(' + (i * 360 / spokes) + ')"/>'
    );
    return (
      '<g transform="translate(' + cx + ' ' + cy + ')">' +
        '<g id="' + id + '">' +
          '<polygon points="' + gearPath(r, teeth) + '" fill="' + fill + '" stroke="#4b2c17" stroke-width=".55"/>' +
          '<circle r="' + Math.max(4, r - 5.2) + '" fill="#1e100e" stroke="#e4bc8c" stroke-width=".65"/>' +
          arms +
        '</g>' +
        '<circle r="' + Math.min(6.2, r * 0.24) + '" fill="url(#exBrass)" stroke="#331810" stroke-width=".6"/>' +
        (hubRuby ? '<circle r="2.7" fill="#c42436" stroke="#f7cfa2" stroke-width=".55"/>' : '<circle r="2.1" fill="#463a35"/>') +
      '</g>'
    );
  }

  // Twelve real watchmaking strata ordered front-to-back (+Z to -Z)
  const layers = [
    {
      id: 'crystal',
      num: '01',
      short: 'Sapphire Crystal',
      name: 'Domed Sapphire Crystal',
      spec: 'Synthetic Al₂O₃ (9 Mohs) · 1.4 mm center · Underside AR',
      desc: 'Double-domed synthetic sapphire ground to an optical curve with a bevelled seating edge and interior anti-reflective vapour deposition.',
      svg: () =>
        '<svg viewBox="0 0 360 360" aria-hidden="true">' +
          '<defs>' +
            '<radialGradient id="exGlass" cx="34%" cy="28%" r="68%">' +
              '<stop offset="0%" stop-color="#ffffff" stop-opacity=".46"/>' +
              '<stop offset="35%" stop-color="#d7e6f5" stop-opacity=".16"/>' +
              '<stop offset="78%" stop-color="#9eb6cf" stop-opacity=".08"/>' +
              '<stop offset="100%" stop-color="#fff4e6" stop-opacity=".35"/>' +
            '</radialGradient>' +
            '<linearGradient id="exGlare" x1="0" y1="0" x2="1" y2="1">' +
              '<stop offset="0%" stop-color="#ffffff" stop-opacity=".58"/>' +
              '<stop offset="48%" stop-color="#ffffff" stop-opacity=".06"/>' +
              '<stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>' +
            '</linearGradient>' +
          '</defs>' +
          '<circle cx="180" cy="180" r="118" fill="url(#exGlass)" stroke="#f0e9df" stroke-opacity=".75" stroke-width="1.6"/>' +
          '<circle cx="180" cy="180" r="112.5" fill="none" stroke="#ffffff" stroke-opacity=".3" stroke-width=".75"/>' +
          '<path d="M98 124 A106 106 0 0 1 228 84 Q175 132 108 166 Z" fill="url(#exGlare)"/>' +
          '<path d="M254 242 A104 104 0 0 1 132 276" fill="none" stroke="#fff7ec" stroke-opacity=".42" stroke-width="2" stroke-linecap="round"/>' +
        '</svg>'
    },
    {
      id: 'bezel',
      num: '02',
      short: 'Bezel & Crystal Gasket',
      name: '316L Bezel & Hytrel Gasket',
      spec: 'Press-fit steel bezel · 0.4 mm compression crystal gasket',
      desc: 'A separate machined 316L steel bezel ring housing a dark Hytrel polymer compression gasket that seals the sapphire crystal to 5 ATM.',
      svg: () =>
        '<svg viewBox="0 0 360 360" aria-hidden="true">' +
          '<defs>' +
            '<linearGradient id="exBezelSteel" x1="0" y1="0" x2="1" y2="1">' +
              '<stop offset="0%" stop-color="#ebe7e1"/>' +
              '<stop offset="35%" stop-color="#9e9890"/>' +
              '<stop offset="68%" stop-color="#f5f1eb"/>' +
              '<stop offset="100%" stop-color="#746f69"/>' +
            '</linearGradient>' +
          '</defs>' +
          // Outer brushed steel bezel
          '<circle cx="180" cy="180" r="127" fill="none" stroke="url(#exBezelSteel)" stroke-width="13"/>' +
          '<circle cx="180" cy="180" r="133.5" fill="none" stroke="#fff7ed" stroke-opacity=".5" stroke-width=".9"/>' +
          '<circle cx="180" cy="180" r="120.5" fill="none" stroke="#261714" stroke-opacity=".8" stroke-width="1.2"/>' +
          // Inner black Hytrel crystal compression gasket ring
          '<circle cx="180" cy="180" r="117.5" fill="none" stroke="#181718" stroke-width="3.2"/>' +
          '<circle cx="180" cy="180" r="116" fill="none" stroke="#636163" stroke-opacity=".45" stroke-width=".6" stroke-dasharray="10 6"/>' +
        '</svg>'
    },
    {
      id: 'hands',
      num: '03',
      short: 'Hand Set',
      name: 'Faceted Dauphine Hand Set',
      spec: 'Three coaxial tubes · Diamond-cut rhodium-plated brass',
      desc: 'Hour, minute, and counterbalanced central seconds hands press-fit onto three concentric arbors (hour wheel, cannon pinion, and fourth wheel).',
      svg: () =>
        '<svg viewBox="0 0 360 360" aria-hidden="true">' +
          // Subtle ghost reference circle so the hand scale stays legible in isolation
          '<circle cx="180" cy="180" r="112" fill="none" stroke="#f4e6d8" stroke-opacity=".14" stroke-width=".7" stroke-dasharray="3 5"/>' +
          '<g transform="translate(180 180)">' +
            // Hour hand (10:10) with faceted light/dark halves
            '<g transform="rotate(-54)">' +
              '<polygon points="0,-68 -6.5,11 0,0" fill="#faf6f0"/>' +
              '<polygon points="0,-68 6.5,11 0,0" fill="#9c968e"/>' +
              '<circle r="9.5" fill="#b8b2aa" stroke="#2d1e1a" stroke-width=".7"/>' +
            '</g>' +
            // Minute hand (10:10)
            '<g transform="rotate(62)">' +
              '<polygon points="0,-99 -5.2,13 0,0" fill="#ffffff"/>' +
              '<polygon points="0,-99 5.2,13 0,0" fill="#958f87"/>' +
              '<circle r="6.8" fill="#dad5ce" stroke="#2c1d19" stroke-width=".7"/>' +
            '</g>' +
            // Counterbalanced sweep seconds hand
            '<g transform="rotate(222)">' +
              '<path d="M-1.4 29 L-0.7 -105 L0.7 -105 L1.4 29 Z" fill="#f6f1ea" stroke="#2a1c18" stroke-width=".25"/>' +
              '<circle cx="0" cy="18" r="2.3" fill="#e9e3dc" stroke="#2d1e1a" stroke-width=".4"/>' +
            '</g>' +
            '<circle r="4.2" fill="#efeae3" stroke="#2c1d19" stroke-width=".8"/>' +
            '<circle r="1.6" fill="#3a2d29"/>' +
          '</g>' +
        '</svg>'
    },
    {
      id: 'dial',
      num: '04',
      short: 'Sunburst Dial',
      name: 'Oxblood Sunburst Dial & Feet',
      spec: '0.45 mm brass plate · 12 applied batons · Twin dial feet',
      desc: 'Radially brushed brass dial lacquered in deep oxblood with applied baton indices, center arbor clearance hole, and two underside dial feet.',
      svg: () => {
        const ticks60 = around(60, i => {
          const major = i % 5 === 0;
          return '<line x1="0" y1="' + (major ? -109 : -111) + '" x2="0" y2="-114" stroke="#f7e7d8" stroke-opacity="' + (major ? '.78' : '.4') + '" stroke-width="' + (major ? '1.1' : '.65') + '" transform="rotate(' + (i * 6) + ')"/>';
        });
        const batons = around(12, i => {
          if (i === 0) {
            return '<g><rect x="-4.4" y="-103" width="3" height="22" fill="#f2ede6" stroke="#2c1213" stroke-width=".4"/><rect x="1.4" y="-103" width="3" height="22" fill="#f2ede6" stroke="#2c1213" stroke-width=".4"/></g>';
          }
          return '<polygon points="-2.4,-103 2.4,-103 1.5,-84 -1.5,-84" fill="#ece6df" stroke="#2a1112" stroke-width=".35" transform="rotate(' + (i * 30) + ')"/>';
        });
        return (
          '<svg viewBox="0 0 360 360" aria-hidden="true">' +
            '<defs>' +
              '<radialGradient id="exDial" cx="46%" cy="44%" r="60%">' +
                '<stop offset="0%" stop-color="#8f1e22"/>' +
                '<stop offset="52%" stop-color="#531013"/>' +
                '<stop offset="100%" stop-color="#220608"/>' +
              '</radialGradient>' +
              '<linearGradient id="exSunburst" x1="0" y1="0" x2="1" y2="1">' +
                '<stop offset="0%" stop-color="#ff9080" stop-opacity=".22"/>' +
                '<stop offset="35%" stop-color="#000000" stop-opacity=".18"/>' +
                '<stop offset="65%" stop-color="#ff8f7a" stop-opacity=".18"/>' +
                '<stop offset="100%" stop-color="#000000" stop-opacity=".24"/>' +
              '</linearGradient>' +
            '</defs>' +
            // Twin brass dial-foot pins subtly peeking at 10:30 & 4:30 edge underside
            '<circle cx="110" cy="116" r="3.6" fill="#d9b17c" stroke="#422614" stroke-width=".7"/>' +
            '<circle cx="250" cy="244" r="3.6" fill="#d9b17c" stroke="#422614" stroke-width=".7"/>' +
            '<circle cx="180" cy="180" r="118" fill="url(#exDial)" stroke="#d9c6b4" stroke-opacity=".38" stroke-width="1.2"/>' +
            '<circle cx="180" cy="180" r="117" fill="url(#exSunburst)"/>' +
            '<g transform="translate(180 180)">' +
              ticks60 + batons +
              '<g transform="translate(0 -52)">' +
                '<path d="M0 -8 8 0 0 8 -8 0ZM-4 -4 4 4m0-8L-4 4" fill="none" stroke="#f7eadb" stroke-width="1.15"/>' +
                '<text y="20" text-anchor="middle" fill="#f7eadb" font-family="Cormorant,serif" font-size="11.5" letter-spacing="3.2">CALIBRE</text>' +
              '</g>' +
              '<text y="52" text-anchor="middle" fill="#f1dfd1" fill-opacity=".84" font-family="Manrope,sans-serif" font-size="6.8" letter-spacing="2.2">AUTOMATIC</text>' +
              // Center arbor clearance bore
              '<circle r="4.6" fill="#170708" stroke="#d8c3af" stroke-width=".9"/>' +
            '</g>' +
          '</svg>'
        );
      }
    },
    {
      id: 'motionworks',
      num: '05',
      short: 'Motion & Keyless Works',
      name: 'Motion Works & Winding Stem',
      spec: 'Hour wheel · Cannon pinion · Minute wheel · Keyless works',
      desc: 'The dial-side gearing hidden directly under the dial: 12:1 reduction motion works drive the hour hand, while the winding stem, sliding pinion, clutch wheel, and setting lever switch between winding and time-setting.',
      svg: () =>
        '<svg viewBox="0 0 360 360" aria-hidden="true">' +
          '<defs>' +
            '<linearGradient id="exSteelPart" x1="0" y1="0" x2="1" y2="1">' +
              '<stop offset="0%" stop-color="#e9e5df"/>' +
              '<stop offset="50%" stop-color="#8b857e"/>' +
              '<stop offset="100%" stop-color="#d2ccc5"/>' +
            '</linearGradient>' +
            '<linearGradient id="exBrass" x1="0" y1="0" x2="1" y2="1">' +
              '<stop offset="0%" stop-color="#f8d9ae"/>' +
              '<stop offset="50%" stop-color="#a26c3d"/>' +
              '<stop offset="100%" stop-color="#e9bd8b"/>' +
            '</linearGradient>' +
          '</defs>' +
          '<circle cx="180" cy="180" r="102" fill="none" stroke="#d9c3ac" stroke-opacity=".22" stroke-width=".8" stroke-dasharray="4 4"/>' +
          // Keyless works yoke & setting lever plate on the 3 o'clock side
          '<path d="M214 148 Q242 146 254 166 L264 166 L264 194 L254 194 Q240 214 212 210 L218 192 L242 188 L242 172 L218 168 Z" fill="url(#exSteelPart)" fill-opacity=".86" stroke="#2c1d18" stroke-width=".8"/>' +
          // Yoke return spring
          '<path d="M222 146 Q258 134 268 158" fill="none" stroke="#e4ddd5" stroke-width="1.4" stroke-linecap="round"/>' +
          // Winding stem, sliding pinion, winding pinion & fluted crown at 3 o'clock
          '<g>' +
            '<rect x="228" y="177.2" width="88" height="5.6" fill="url(#exSteelPart)" stroke="#2c1c18" stroke-width=".7"/>' +
            // Sliding pinion (Breguet clutch teeth)
            '<rect x="234" y="169" width="12" height="22" rx="1.5" fill="#d8d2ca" stroke="#2b1b17" stroke-width=".8"/>' +
            '<line x1="238" y1="169" x2="238" y2="191" stroke="#3c2f2a" stroke-width=".9"/>' +
            '<line x1="242" y1="169" x2="242" y2="191" stroke="#3c2f2a" stroke-width=".9"/>' +
            // Winding pinion
            '<rect x="252" y="170.5" width="11" height="19" rx="1" fill="#c7c0b8" stroke="#2b1b17" stroke-width=".8"/>' +
            // Stem O-ring seal
            '<rect x="294" y="174.5" width="4" height="11" rx="2" fill="#181718"/>' +
            // Fluted crown
            '<rect x="313" y="161" width="19" height="38" rx="4" fill="url(#exSteelPart)" stroke="#261714" stroke-width="1"/>' +
            around(6, i => '<line x1="315" y1="' + (166.5 + i * 5.4) + '" x2="330" y2="' + (166.5 + i * 5.4) + '" stroke="#3b3430" stroke-width="1"/>') +
          '</g>' +
          // Setting wheel & intermediate setting wheel
          wheelSvg(222, 162, 15, 16, 4, 'exSetWheel', 'url(#exSteelPart)', false) +
          // Minute wheel (offset at ~1:30 / 11:00)
          wheelSvg(151, 148, 22, 24, 4, 'exMinWheel', 'url(#exBrass)', false) +
          // Central Hour wheel + Cannon pinion (12:1 reduction coaxial center)
          wheelSvg(180, 180, 29, 32, 5, 'exHourWheel', 'url(#exBrass)', false) +
          '<circle cx="180" cy="180" r="10.5" fill="url(#exSteelPart)" stroke="#261714" stroke-width=".9"/>' +
          '<circle cx="180" cy="180" r="4.8" fill="#1f1210" stroke="#e8c9a0" stroke-width=".8"/>' +
          // Setting lever screw
          '<circle cx="250" cy="204" r="4.5" fill="#d9d3cb" stroke="#261714" stroke-width=".7"/>' +
          '<line x1="247" y1="204" x2="253" y2="204" stroke="#261714" stroke-width=".9"/>' +
        '</svg>'
    },
    {
      id: 'case',
      num: '06',
      short: '316L Middle Case',
      name: '316L Steel Middle Case & Tube',
      spec: '38 mm × 9.8 mm · 45 mm lug-to-lug · Threaded crown tube',
      desc: 'CNC-milled 316L stainless steel caseband with radially brushed lugs, 20 mm spring-bar lug bores, and a press-fit threaded crown tube at three o’clock.',
      svg: () =>
        '<svg viewBox="0 0 360 360" aria-hidden="true">' +
          '<defs>' +
            '<linearGradient id="exCaseMetal" x1="0" y1="0" x2="1" y2="1">' +
              '<stop offset="0%" stop-color="#e0dcd6"/>' +
              '<stop offset="30%" stop-color="#8b8680"/>' +
              '<stop offset="62%" stop-color="#f2eee8"/>' +
              '<stop offset="100%" stop-color="#69645f"/>' +
            '</linearGradient>' +
          '</defs>' +
          // Sculpted lugs top & bottom with 20 mm spring-bar lug tips
          '<path d="M126 30 L114 36 L92 104 L268 104 L246 36 L234 30 L234 74 L126 74 Z" fill="url(#exCaseMetal)" stroke="#281a17" stroke-width="1"/>' +
          '<path d="M92 256 L114 324 L126 330 L126 286 L234 286 L234 330 L246 324 L268 256 Z" fill="url(#exCaseMetal)" stroke="#281a17" stroke-width="1"/>' +
          // 20 mm spring bars spanning between lugs
          '<line x1="126" y1="54" x2="234" y2="54" stroke="#cfc9c1" stroke-width="2.6" stroke-linecap="round"/>' +
          '<line x1="126" y1="306" x2="234" y2="306" stroke="#cfc9c1" stroke-width="2.6" stroke-linecap="round"/>' +
          // Threaded crown tube & fluted winding crown at 3 o'clock (visible cleanly when assembled)
          '<rect x="304" y="170" width="10" height="20" fill="url(#exCaseMetal)" stroke="#281a17" stroke-width=".9"/>' +
          '<rect x="313" y="161" width="18" height="38" rx="4" fill="url(#exCaseMetal)" stroke="#281a17" stroke-width="1"/>' +
          around(6, i => '<line x1="315" y1="' + (166.5 + i * 5.4) + '" x2="329" y2="' + (166.5 + i * 5.4) + '" stroke="#3b3430" stroke-width="1"/>') +
          // Solid dark movement well + outer middle caseband ring
          '<circle cx="180" cy="180" r="115" fill="#180b0a"/>' +
          '<circle cx="180" cy="180" r="126" fill="none" stroke="url(#exCaseMetal)" stroke-width="22"/>' +
          '<circle cx="180" cy="180" r="137" fill="none" stroke="#fff7ed" stroke-opacity=".42" stroke-width="1"/>' +
          '<circle cx="180" cy="180" r="115" fill="none" stroke="#2c1c18" stroke-width="1.8"/>' +
        '</svg>'
    },
    {
      id: 'spacer',
      num: '07',
      short: 'Casing Ring & Clamps',
      name: 'Movement Spacer & Case Clamps',
      spec: 'Machined brass spacer · Twin case clamps & 0.9 mm screws',
      desc: 'Centres the 25.6 mm calibre rigidly inside the 38 mm steel middle case, locked in place by two opposing steel case clamps and slotted screws.',
      svg: () =>
        '<svg viewBox="0 0 360 360" aria-hidden="true">' +
          '<defs>' +
            '<linearGradient id="exSpacer" x1="0" y1="0" x2="1" y2="1">' +
              '<stop offset="0%" stop-color="#c9bfb4"/>' +
              '<stop offset="50%" stop-color="#756d65"/>' +
              '<stop offset="100%" stop-color="#b5aba0"/>' +
            '</linearGradient>' +
          '</defs>' +
          // Circular casing spacer ring with stem cutout at 3 o'clock
          '<path d="M 294 172 A 114 114 0 1 0 294 188" fill="none" stroke="url(#exSpacer)" stroke-width="11"/>' +
          '<circle cx="180" cy="180" r="119.5" fill="none" stroke="#efe6dc" stroke-opacity=".32" stroke-width=".8"/>' +
          '<circle cx="180" cy="180" r="108.5" fill="none" stroke="#2b1b18" stroke-width="1"/>' +
          // Twin opposing case clamps & screws at 10:30 and 4:30
          '<g transform="translate(103 103) rotate(-45)">' +
            '<rect x="-12" y="-5" width="24" height="10" rx="2" fill="#d8d2ca" stroke="#261714" stroke-width=".8"/>' +
            '<circle cx="4" cy="0" r="3.6" fill="#9a938b" stroke="#261714" stroke-width=".7"/>' +
            '<line x1="1.5" y1="0" x2="6.5" y2="0" stroke="#261714" stroke-width=".9"/>' +
          '</g>' +
          '<g transform="translate(257 257) rotate(135)">' +
            '<rect x="-12" y="-5" width="24" height="10" rx="2" fill="#d8d2ca" stroke="#261714" stroke-width=".8"/>' +
            '<circle cx="4" cy="0" r="3.6" fill="#9a938b" stroke="#261714" stroke-width=".7"/>' +
            '<line x1="1.5" y1="0" x2="6.5" y2="0" stroke="#261714" stroke-width=".9"/>' +
          '</g>' +
        '</svg>'
    },
    {
      id: 'mainplate',
      num: '08',
      short: 'Perlage Mainplate',
      name: 'Mainplate (Platine) & Jewels',
      spec: 'Rhodium-plated brass · Perlage graining · Synthetic rubies',
      desc: 'The structural chassis of Calibre C38. Milled with stepped recesses for the barrel and gear train, engine-turned in concentric perlage, and fitted with low-friction ruby pivot bearings.',
      svg: () => {
        const perlage = around(20, i => {
          const a = (i / 20) * Math.PI * 2;
          const x = (180 + 82 * Math.cos(a)).toFixed(1);
          const y = (180 + 82 * Math.sin(a)).toFixed(1);
          return '<circle cx="' + x + '" cy="' + y + '" r="14" fill="none" stroke="#e7dfd5" stroke-opacity=".18" stroke-width=".65"/>';
        }) + around(12, i => {
          const a = (i / 12) * Math.PI * 2;
          const x = (180 + 50 * Math.cos(a)).toFixed(1);
          const y = (180 + 50 * Math.sin(a)).toFixed(1);
          return '<circle cx="' + x + '" cy="' + y + '" r="14" fill="none" stroke="#e7dfd5" stroke-opacity=".16" stroke-width=".65"/>';
        });
        const rubies = [[180,180],[138,144],[214,154],[198,216],[134,224],[234,202]].map(([x, y]) =>
          '<g transform="translate(' + x + ' ' + y + ')"><circle r="6" fill="#d8b485" stroke="#361c12" stroke-width=".6"/><circle r="3.4" fill="#c42436" stroke="#f8d4ac" stroke-width=".55"/><circle cx="-1" cy="-1" r=".9" fill="#ffd9df"/></g>'
        ).join('');
        return (
          '<svg viewBox="0 0 360 360" aria-hidden="true">' +
            '<defs>' +
              '<radialGradient id="exMainplate" cx="42%" cy="38%" r="62%">' +
                '<stop offset="0%" stop-color="#6b6661"/>' +
                '<stop offset="65%" stop-color="#3e3936"/>' +
                '<stop offset="100%" stop-color="#2b2623"/>' +
              '</radialGradient>' +
              '<clipPath id="exPlateClip"><circle cx="180" cy="180" r="102"/></clipPath>' +
            '</defs>' +
            '<circle cx="180" cy="180" r="104" fill="url(#exMainplate)" stroke="#d9c0a2" stroke-opacity=".65" stroke-width="1.5"/>' +
            '<g clip-path="url(#exPlateClip)">' + perlage + '</g>' +
            // Milled movement recesses for barrel & balance
            '<circle cx="138" cy="144" r="39" fill="#231c19" fill-opacity=".65" stroke="#a89e94" stroke-opacity=".4" stroke-width=".8"/>' +
            '<circle cx="134" cy="224" r="32" fill="#231c19" fill-opacity=".65" stroke="#a89e94" stroke-opacity=".4" stroke-width=".8"/>' +
            '<circle cx="180" cy="180" r="97" fill="none" stroke="#d9c6b2" stroke-opacity=".3" stroke-width=".8"/>' +
            rubies +
          '</svg>'
        );
      }
    },
    {
      id: 'geartrain',
      num: '09',
      short: 'Barrel & Gear Train',
      name: 'Mainspring Barrel & Going Train',
      spec: 'Alloy mainspring · Centre, 3rd, 4th & 15-tooth escape wheel',
      desc: 'Energy stored in the coiled mainspring barrel drives the centre wheel (1 rev/h), third wheel, fourth wheel (1 rev/min), and club-toothed escape wheel in strict gear ratios.',
      svg: () => {
        const springSpiral = around(140, i => {
          const r = 6 + i * 0.19;
          const a = i * 0.24;
          return (r * Math.cos(a)).toFixed(1) + ',' + (r * Math.sin(a)).toFixed(1) + ' ';
        });
        // Club-toothed Swiss escape wheel (15 teeth)
        const escapeTeeth = around(15, i =>
          '<path d="M-1.2 -14 L1.5 -21 L4.2 -20 L1.8 -13.5 Z" fill="url(#exBrass)" stroke="#4c2c16" stroke-width=".4" transform="rotate(' + (i * 24) + ')"/>'
        );
        return (
          '<svg viewBox="0 0 360 360" aria-hidden="true">' +
            '<defs><linearGradient id="exBrass09" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f8d9ae"/><stop offset="50%" stop-color="#a26c3d"/><stop offset="100%" stop-color="#e9bd8b"/></linearGradient></defs>' +
            '<circle cx="180" cy="180" r="102" fill="none" stroke="#d8b58b" stroke-opacity=".22" stroke-width=".75" stroke-dasharray="3 5"/>' +
            // Mainspring barrel (with cutaway revealing coiled Nivaflex mainspring)
            '<g transform="translate(138 144)">' +
              '<g id="exBarrel">' +
                '<polygon points="' + gearPath(37, 36, 2.2, 1.8) + '" fill="url(#exBrass09)" stroke="#4a2b15" stroke-width=".6"/>' +
                '<circle r="33" fill="#211210" stroke="#e4bc8c" stroke-width=".9"/>' +
                '<polyline points="' + springSpiral + '" fill="none" stroke="#9db2c8" stroke-width="1.35" stroke-opacity=".88"/>' +
              '</g>' +
              '<circle r="7.5" fill="url(#exBrass09)" stroke="#331810" stroke-width=".7"/>' +
              '<circle r="3" fill="#3a241b"/>' +
            '</g>' +
            // Centre wheel (1 rev/h)
            wheelSvg(180, 180, 26, 26, 5, 'exCentre', 'url(#exBrass09)', true) +
            // Third wheel
            wheelSvg(216, 152, 22, 22, 5, 'exThird', 'url(#exBrass09)', true) +
            // Fourth wheel (1 rev/min)
            wheelSvg(214, 206, 24, 24, 5, 'exFourth', 'url(#exBrass09)', true) +
            // 15-tooth club-toothed Swiss escape wheel
            '<g transform="translate(174 232)">' +
              '<g id="exEscape">' +
                escapeTeeth.replaceAll('url(#exBrass)', 'url(#exBrass09)') +
                '<circle r="14" fill="none" stroke="url(#exBrass09)" stroke-width="2.2"/>' +
                around(3, i => '<line x1="0" y1="0" x2="0" y2="-13" stroke="#e9c496" stroke-width="1.4" transform="rotate(' + (i * 120) + ')"/>') +
              '</g>' +
              '<circle r="4.5" fill="url(#exBrass09)" stroke="#331810" stroke-width=".6"/>' +
              '<circle r="2.2" fill="#c42436" stroke="#f7cfa2" stroke-width=".5"/>' +
            '</g>' +
          '</svg>'
        );
      }
    },
    {
      id: 'escapement',
      num: '10',
      short: 'Escapement & Balance',
      name: 'Swiss Lever & Balance Assembly',
      spec: '28,800 vph (4 Hz) · Ruby pallet fork · Spiral hairspring · Shock mount',
      desc: 'The regulating organ: the jewelled Swiss lever pallet fork locks and impulses the balance wheel eight times per second beneath a shock-protected balance cock.',
      svg: () => {
        const hairspring = around(210, i => {
          const r = 4.5 + i * 0.082;
          const a = i * 0.21;
          return (r * Math.cos(a)).toFixed(1) + ',' + (r * Math.sin(a)).toFixed(1) + ' ';
        });
        const poises = around(8, i =>
          '<rect x="-1.4" y="-33.5" width="2.8" height="4.2" rx=".6" fill="url(#exBrass)" stroke="#3d2212" stroke-width=".4" transform="rotate(' + (i * 45 + 22.5) + ')"/>'
        );
        return (
          '<svg viewBox="0 0 360 360" aria-hidden="true">' +
            '<defs><linearGradient id="exBrass10" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f8d9ae"/><stop offset="50%" stop-color="#a26c3d"/><stop offset="100%" stop-color="#e9bd8b"/></linearGradient></defs>' +
            '<circle cx="180" cy="180" r="102" fill="none" stroke="#d8b58b" stroke-opacity=".2" stroke-width=".75" stroke-dasharray="3 5"/>' +
            // Swiss lever pallet fork bridging escape wheel (174,232) to balance (134,224)
            '<g transform="translate(158 228)">' +
              '<g id="exPallet">' +
                '<path d="M-20 -2 L8 -2 L14 -12 L18 -10 L12 0 L18 10 L14 12 L8 2 L-20 2 Z" fill="#d8d3cc" stroke="#2c1d18" stroke-width=".7"/>' +
                // Twin synthetic ruby pallet stones (entry & exit)
                '<rect x="12" y="-12" width="4.5" height="2.4" fill="#d9293e" transform="rotate(-35 14 -11)"/>' +
                '<rect x="12" y="9.5" width="4.5" height="2.4" fill="#d9293e" transform="rotate(35 14 11)"/>' +
              '</g>' +
              '<circle r="3" fill="#c42436" stroke="#f7cfa2" stroke-width=".55"/>' +
            '</g>' +
            // Oscillating balance wheel + concentric hairspring
            '<g transform="translate(134 224)">' +
              '<g id="exBalance">' +
                '<circle r="31" fill="none" stroke="url(#exBrass10)" stroke-width="3.6"/>' +
                poises.replaceAll('url(#exBrass)', 'url(#exBrass10)') +
                '<path d="M-31 0H31M0-31V31" stroke="url(#exBrass10)" stroke-width="2.2"/>' +
                '<polyline points="' + hairspring + '" fill="none" stroke="#9db9d6" stroke-width="1.05" stroke-opacity=".92"/>' +
              '</g>' +
            '</g>' +
            // Sculpted brushed balance cock + regulator index (+ / -) + Incabloc lyre shock spring
            '<path d="M84 238 Q102 212 132 216 L146 218 Q152 224 146 230 L130 232 Q108 234 94 252 Z" fill="#77716b" fill-opacity=".9" stroke="#e4ddd4" stroke-opacity=".6" stroke-width=".9"/>' +
            '<circle cx="96" cy="240" r="4.2" fill="#d6d0c8" stroke="#261714" stroke-width=".7"/>' +
            '<line x1="93.5" y1="240" x2="98.5" y2="240" stroke="#261714" stroke-width=".9"/>' +
            // Incabloc brass lyre shock setting + ruby capstone
            '<g transform="translate(134 224)">' +
              '<circle r="7.5" fill="url(#exBrass10)" stroke="#381d12" stroke-width=".7"/>' +
              '<circle r="4.2" fill="#d6283e" stroke="#fae0b8" stroke-width=".7"/>' +
              '<circle cx="-1.3" cy="-1.3" r="1.1" fill="#ffe1e6"/>' +
            '</g>' +
          '</svg>'
        );
      }
    },
    {
      id: 'bridges',
      num: '11',
      short: 'Bridges & Rotor',
      name: 'Bridges & Automatic Rotor',
      spec: 'Côtes de Genève bridges · Ratchet & click · Ball-bearing rotor',
      desc: 'Genevan-striped train and barrel bridges hold the upper jewel pivots and ratchet/crown wheels, topped by a 7-ball-bearing automatic oscillating weight that winds the mainspring from wrist motion.',
      svg: () => {
        const stripes = around(14, i =>
          '<line x1="' + (95 + i * 13) + '" y1="76" x2="' + (95 + i * 13) + '" y2="284" stroke="#ffffff" stroke-opacity=".12" stroke-width="5"/>'
        );
        const balls = around(7, i => {
          const a = (i / 7) * Math.PI * 2;
          return '<circle cx="' + (7.8 * Math.cos(a)).toFixed(1) + '" cy="' + (7.8 * Math.sin(a)).toFixed(1) + '" r="1.45" fill="#f7f2eb"/>';
        });
        return (
          '<svg viewBox="0 0 360 360" aria-hidden="true">' +
            '<defs>' +
              '<linearGradient id="exBrass11" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f8d9ae"/><stop offset="50%" stop-color="#a26c3d"/><stop offset="100%" stop-color="#e9bd8b"/></linearGradient>' +
              '<linearGradient id="exSteel11" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e9e5df"/><stop offset="50%" stop-color="#8b857e"/><stop offset="100%" stop-color="#d2ccc5"/></linearGradient>' +
              '<linearGradient id="exBridge" x1="0" y1="0" x2="1" y2="1">' +
                '<stop offset="0%" stop-color="#9e9890"/>' +
                '<stop offset="48%" stop-color="#5c5651"/>' +
                '<stop offset="100%" stop-color="#87817a"/>' +
              '</linearGradient>' +
              '<linearGradient id="exRotorGrad" x1="0" y1="0" x2="1" y2="1">' +
                '<stop offset="0%" stop-color="#ded8d0"/>' +
                '<stop offset="45%" stop-color="#8f8982"/>' +
                '<stop offset="100%" stop-color="#c6bfb7"/>' +
              '</linearGradient>' +
              '<clipPath id="exBridgeClip">' +
                '<path d="M98 158 A88 88 0 0 1 258 142 Q268 184 244 234 Q212 222 184 202 Q144 180 98 158 Z"/>' +
              '</clipPath>' +
            '</defs>' +
            // Train & Barrel Bridge with Côtes de Genève striping
            '<path d="M98 158 A88 88 0 0 1 258 142 Q268 184 244 234 Q212 222 184 202 Q144 180 98 158 Z" fill="url(#exBridge)" stroke="#e6dfd7" stroke-opacity=".65" stroke-width="1"/>' +
            '<g clip-path="url(#exBridgeClip)">' + stripes + '</g>' +
            // Barrel ratchet wheel & crown wheel mounted on bridge
            wheelSvg(144, 134, 21, 28, 0, 'exRatchet', 'url(#exSteel11)', false) +
            wheelSvg(194, 114, 14, 20, 0, 'exCrownWheel', 'url(#exSteel11)', false) +
            // Bridge bevel screws
            '<circle cx="114" cy="148" r="4.2" fill="#dcd6ce" stroke="#261714" stroke-width=".7"/>' +
            '<circle cx="242" cy="146" r="4.2" fill="#dcd6ce" stroke="#261714" stroke-width=".7"/>' +
            '<circle cx="236" cy="218" r="4.2" fill="#dcd6ce" stroke="#261714" stroke-width=".7"/>' +
            // Semicircular Automatic Oscillating Weight (Rotor) with 7-ball bearing hub
            '<g transform="translate(180 180)">' +
              '<g id="exRotor">' +
                '<path d="M-92 6 A92 92 0 0 0 92 6 L72 6 A72 72 0 0 1 -72 6 Z" fill="url(#exBrass11)" stroke="#3e2312" stroke-width=".8"/>' +
                '<path d="M-92 6 A92 92 0 0 0 92 6 L20 6 A20 20 0 0 1 -20 6 Z" fill="url(#exRotorGrad)" fill-opacity=".86" stroke="#f0e9e0" stroke-opacity=".6" stroke-width=".9"/>' +
                '<path d="M-64 26 A68 68 0 0 0 64 26" fill="none" stroke="#3c342f" stroke-opacity=".55" stroke-width="1"/>' +
                '<text y="58" text-anchor="middle" fill="#2e241f" font-family="Cormorant,serif" font-size="11.5" letter-spacing="3">CALIBRE · C38</text>' +
              '</g>' +
              // 7-ball bearing hub
              '<circle r="13" fill="#463e39" stroke="#e4bc8c" stroke-width="1"/>' +
              balls +
              '<circle r="4.6" fill="#d9d3cb" stroke="#241612" stroke-width=".7"/>' +
            '</g>' +
          '</svg>'
        );
      }
    },
    {
      id: 'caseback',
      num: '12',
      short: 'Gasket & Caseback',
      name: 'Viton Gasket & Exhibition Caseback',
      spec: 'Viton O-ring seal · 4-screw 316L ring · Sapphire display window',
      desc: 'A recessed black Viton O-ring gasket seals the movement cavity beneath a screw-down 316L steel exhibition caseback with sapphire aperture and personal engraving plaque.',
      svg: () =>
        '<svg viewBox="0 0 360 360" aria-hidden="true">' +
          '<defs>' +
            '<linearGradient id="exBackMetal" x1="0" y1="0" x2="1" y2="1">' +
              '<stop offset="0%" stop-color="#cdc7c0"/>' +
              '<stop offset="45%" stop-color="#7c7670"/>' +
              '<stop offset="80%" stop-color="#e0dad3"/>' +
              '<stop offset="100%" stop-color="#5d5752"/>' +
            '</linearGradient>' +
            '<path id="exBackTop" d="M112 104 A106 106 0 0 1 248 104" fill="none"/>' +
            '<path id="exBackBot" d="M112 258 A106 106 0 0 0 248 258" fill="none"/>' +
          '</defs>' +
          // Screw-down brushed caseback
          '<circle cx="180" cy="180" r="126" fill="url(#exBackMetal)" stroke="#241513" stroke-width="1.2"/>' +
          // Recessed Viton black O-ring caseback gasket channel
          '<circle cx="180" cy="180" r="120" fill="none" stroke="#161516" stroke-width="3"/>' +
          // Exhibition sapphire window
          '<circle cx="180" cy="180" r="88" fill="#190c0b" fill-opacity=".72" stroke="#efe6dc" stroke-opacity=".55" stroke-width="1.4"/>' +
          '<path d="M116 140 A76 76 0 0 1 214 112" fill="none" stroke="#ffffff" stroke-opacity=".24" stroke-width="2.5" stroke-linecap="round"/>' +
          // Four recessed horological caseback screws
          around(4, i => {
            const a = ((45 + i * 90) * Math.PI) / 180;
            const x = (180 + 109 * Math.cos(a)).toFixed(1);
            const y = (180 + 109 * Math.sin(a)).toFixed(1);
            return '<g transform="translate(' + x + ' ' + y + ')"><circle r="6" fill="#59534e" stroke="#231714" stroke-width=".9"/><line x1="-4" y1="0" x2="4" y2="0" stroke="#1e120f" stroke-width="1.1"/></g>';
          }) +
          '<text text-anchor="middle" fill="#322823" font-family="Cormorant,serif" font-size="13" letter-spacing="3.5"><textPath href="#exBackTop" startOffset="50%">CALIBRE</textPath></text>' +
          '<path d="M126 266 A102 102 0 0 0 234 266 L228 282 A118 118 0 0 1 132 282 Z" fill="none" stroke="#352a25" stroke-opacity=".55" stroke-width=".9"/>' +
          '<text text-anchor="middle" fill="#322823" font-family="Cormorant,serif" font-size="9.5" letter-spacing="2.4"><textPath href="#exBackBot" startOffset="50%">CARMINE 38</textPath></text>' +
        '</svg>'
    }
  ];

  // Mark which strata are visible on the exterior of a fully assembled watch
  const exteriorIds = new Set(['crystal', 'bezel', 'hands', 'dial', 'case']);

  // Evenly normalized Z positions from +1.0 (01 Crystal) to -1.0 (12 Caseback)
  const count = layers.length;
  layers.forEach((layer, idx) => {
    layer.zFactor = 1 - (2 * idx) / (count - 1);
    layer.isExterior = exteriorIds.has(layer.id);
  });

  const layerEls = [];
  const listBtns = [];

  layers.forEach((layer, idx) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'explodeLayer' + (layer.isExterior ? ' is-exterior' : ' is-interior');
    el.dataset.layer = layer.id;
    el.style.zIndex = String(count - idx);
    el.setAttribute('aria-label', layer.num + ' ' + layer.name);
    el.innerHTML = layer.svg();
    el.onclick = e => {
      e.stopPropagation();
      focusLayer(idx, true);
    };
    stack.append(el);
    layerEls.push(el);

    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'layerItem';
    item.innerHTML = '<span class="layerIdx">' + layer.num + '</span><span class="layerLabel">' + layer.short + '</span>';
    item.onclick = () => focusLayer(idx, true);
    layerList.append(item);
    listBtns.push(item);
  });

  // Live animated horological elements across layers 05, 09, 10, 11
  const nodes = {
    hourWheel: document.getElementById('exHourWheel'),
    minWheel: document.getElementById('exMinWheel'),
    setWheel: document.getElementById('exSetWheel'),
    barrel: document.getElementById('exBarrel'),
    centre: document.getElementById('exCentre'),
    third: document.getElementById('exThird'),
    fourth: document.getElementById('exFourth'),
    escape: document.getElementById('exEscape'),
    pallet: document.getElementById('exPallet'),
    balance: document.getElementById('exBalance'),
    ratchet: document.getElementById('exRatchet'),
    crownWheel: document.getElementById('exCrownWheel'),
    rotor: document.getElementById('exRotor')
  };

  // Interactive 3D State
  const ANGLES = {
    iso: { tiltX: 60, rotZ: -26 },
    profile: { tiltX: 76, rotZ: -8 },
    top: { tiltX: 24, rotZ: -10 }
  };

  let spread = 78;
  let targetSpread = 78;
  let tiltX = ANGLES.iso.tiltX;
  let rotZ = ANGLES.iso.rotZ;
  let targetTiltX = ANGLES.iso.tiltX;
  let targetRotZ = ANGLES.iso.rotZ;
  let activeIndex = 8; // Start focused on 09 Mainspring Barrel & Going Train
  let isolateMode = false;
  let autoPlay = false;
  let autoDir = 1;
  let pointerDown = false;
  let dragging = false;
  let dragMoved = false;
  let dragStart = { x: 0, y: 0, tiltX: 0, rotZ: 0 };
  let tickPhase = 0;
  let rotorAngle = 0;
  let lastTime = performance.now();

  function focusLayer(index, ensureOpen = false) {
    activeIndex = (index + count) % count;
    const layer = layers[activeIndex];
    detailNum.textContent = 'Component ' + layer.num + ' of ' + String(count).padStart(2, '0');
    detailTitle.textContent = layer.name;
    detailSpec.textContent = layer.spec;
    detailDesc.textContent = layer.desc;

    layerEls.forEach((el, i) => el.classList.toggle('is-selected', i === activeIndex));
    listBtns.forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === activeIndex)));

    if (ensureOpen && targetSpread < 50) {
      setExplosion(82, false);
    }
  }

  function syncControls(value) {
    const rounded = Math.round(value);
    range.value = String(rounded);
    range.setAttribute('aria-valuetext', rounded + '% exploded');
    needle.style.left = rounded + '%';
    readout.textContent = rounded === 0 ? 'Assembled' : rounded === 100 ? 'Full exploded' : rounded + '% separated';
    presetBtns.forEach(btn => {
      const target = Number(btn.dataset.explode);
      btn.setAttribute('aria-pressed', String(Math.abs(rounded - target) <= 6));
    });
  }

  function syncAngles(activeKey = '') {
    angleBtns.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.angle === activeKey)));
  }

  function setExplosion(value, stopAuto = true) {
    if (stopAuto && autoPlay) toggleAuto(false);
    targetSpread = Math.min(100, Math.max(0, Number(value)));
    if (targetSpread < 12 && isolateMode) setIsolate(false);
    syncControls(targetSpread);
  }

  function toggleAuto(force) {
    autoPlay = typeof force === 'boolean' ? force : !autoPlay;
    animateBtn.setAttribute('aria-pressed', String(autoPlay));
    animateBtn.textContent = autoPlay ? 'Pause cycle' : 'Animate';
    if (autoPlay && targetSpread >= 95) autoDir = -1;
    else if (autoPlay && targetSpread <= 5) autoDir = 1;
  }

  function setIsolate(force) {
    isolateMode = typeof force === 'boolean' ? force : !isolateMode;
    stage.classList.toggle('is-isolated', isolateMode);
    if (isolateBtn) {
      isolateBtn.setAttribute('aria-pressed', String(isolateMode));
      isolateBtn.textContent = isolateMode ? 'Show all 12' : 'Isolate part';
    }
  }

  range.oninput = () => {
    setExplosion(Number(range.value), true);
    spread = targetSpread;
  };

  presetBtns.forEach(btn => {
    btn.onclick = () => setExplosion(Number(btn.dataset.explode), true);
  });

  angleBtns.forEach(btn => {
    btn.onclick = () => {
      const preset = ANGLES[btn.dataset.angle];
      if (!preset) return;
      targetTiltX = preset.tiltX;
      targetRotZ = preset.rotZ;
      syncAngles(btn.dataset.angle);
    };
  });

  if (prevBtn) prevBtn.onclick = () => focusLayer(activeIndex - 1, true);
  if (nextBtn) nextBtn.onclick = () => focusLayer(activeIndex + 1, true);
  if (isolateBtn) isolateBtn.onclick = () => setIsolate();
  animateBtn.onclick = () => toggleAuto();

  resetBtn.onclick = () => {
    targetTiltX = ANGLES.iso.tiltX;
    targetRotZ = ANGLES.iso.rotZ;
    syncAngles('iso');
    setIsolate(false);
    setExplosion(78, true);
  };

  // Direct pointer & touch drag-to-orbit with 5px threshold so layer taps stay crisp
  stage.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    pointerDown = true;
    dragging = false;
    dragMoved = false;
    dragStart = { x: e.clientX, y: e.clientY, tiltX: targetTiltX, rotZ: targetRotZ };
  });

  stage.addEventListener('pointermove', e => {
    if (!pointerDown) return;
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    if (!dragging && Math.hypot(dx, dy) > 5) {
      dragging = true;
      dragMoved = true;
      stage.classList.add('is-dragging');
      syncAngles('');
      try { stage.setPointerCapture(e.pointerId); } catch {}
    }
    if (!dragging) return;
    targetRotZ = Math.max(-85, Math.min(55, dragStart.rotZ - dx * 0.36));
    targetTiltX = Math.max(14, Math.min(82, dragStart.tiltX + dy * 0.28));
  });

  function endDrag() {
    pointerDown = false;
    dragging = false;
    stage.classList.remove('is-dragging');
  }
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);
  stage.addEventListener('lostpointercapture', endDrag);
  stage.addEventListener('click', e => {
    if (dragMoved) {
      e.stopPropagation();
      dragMoved = false;
    }
  }, true);
  stage.addEventListener('dblclick', () => {
    targetTiltX = ANGLES.iso.tiltX;
    targetRotZ = ANGLES.iso.rotZ;
    syncAngles('iso');
  });

  // Render loop with accordion focus-clearance physics & real mechanical escapement motion
  function render(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (autoPlay) {
      targetSpread += autoDir * dt * 24;
      if (targetSpread >= 100) { targetSpread = 100; autoDir = -1; }
      else if (targetSpread <= 0) { targetSpread = 0; autoDir = 1; }
      syncControls(targetSpread);
    }

    spread += (targetSpread - spread) * Math.min(1, dt * 9);
    tiltX += (targetTiltX - tiltX) * Math.min(1, dt * 10);
    rotZ += (targetRotZ - rotZ) * Math.min(1, dt * 10);

    const maxHalfGap = window.innerWidth <= 760 ? 156 : 235;
    // Preserve physical thickness ordering even at 0% Assembled (minHalfGap = 11px) to prevent 3D Z-fighting
    const minHalfGap = 11;
    const zSpan = minHalfGap + (spread / 100) * (maxHalfGap - minHalfGap);
    // Focus accordion clearance: gently opens extra space directly around the inspected component
    const focusGap = spread > 18 ? ((spread - 18) / 82) * (window.innerWidth <= 760 ? 22 : 34) : 0;

    stack.style.transform = 'rotateX(' + tiltX.toFixed(2) + 'deg) rotateZ(' + rotZ.toFixed(2) + 'deg)';
    stage.classList.toggle('is-exploded', spread > 16);
    stage.classList.toggle('is-assembled', spread <= 16);

    // Smoothly tuck interior strata inside the opaque case as the watch closes toward 0%
    const interiorAlpha = spread <= 6 ? 0 : spread >= 26 ? 1 : (spread - 6) / 20;

    layerEls.forEach((el, i) => {
      let z = layers[i].zFactor * zSpan;
      if (focusGap > 0) {
        if (i < activeIndex) z += focusGap;
        else if (i > activeIndex) z -= focusGap;
      }
      el.style.transform = 'translateZ(' + z.toFixed(2) + 'px)';
      if (!layers[i].isExterior) {
        el.style.setProperty('--interior-alpha', interiorAlpha.toFixed(3));
        el.style.pointerEvents = interiorAlpha < 0.2 ? 'none' : '';
      }
    });

    // Authentic mechanical animation coupled directly to the shared mainspring winding reserve
    if (spread > 8) {
      const pwr = window.calibrePower || { held: false, charge: 0, velocity: 0 };
      // Subtle resting showcase cadence + strong acceleration when wound via "Hold to wind"
      const driveBoost = pwr.held ? 3.8 : pwr.charge > 0 ? 1.0 + (pwr.charge / 100) * 1.4 : 0.45;
      tickPhase += dt * driveBoost;
      const base = tickPhase * 18;
      if (nodes.barrel) nodes.barrel.setAttribute('transform', 'rotate(' + (base * 0.55).toFixed(1) + ')');
      if (nodes.centre) nodes.centre.setAttribute('transform', 'rotate(' + (-base * 1.1).toFixed(1) + ')');
      if (nodes.third) nodes.third.setAttribute('transform', 'rotate(' + (base * 1.6).toFixed(1) + ')');
      if (nodes.fourth) nodes.fourth.setAttribute('transform', 'rotate(' + (-base * 2.2).toFixed(1) + ')');
      if (nodes.escape) nodes.escape.setAttribute('transform', 'rotate(' + (base * 3.4).toFixed(1) + ')');
      if (nodes.ratchet) nodes.ratchet.setAttribute('transform', 'rotate(' + (base * 0.55).toFixed(1) + ')');
      if (nodes.crownWheel) nodes.crownWheel.setAttribute('transform', 'rotate(' + (-base * 0.9).toFixed(1) + ')');
      if (nodes.hourWheel) nodes.hourWheel.setAttribute('transform', 'rotate(' + (base * 0.18).toFixed(1) + ')');
      if (nodes.minWheel) nodes.minWheel.setAttribute('transform', 'rotate(' + (-base * 0.42).toFixed(1) + ')');
      if (nodes.setWheel) nodes.setWheel.setAttribute('transform', 'rotate(' + (base * 0.65).toFixed(1) + ')');

      const amp = pwr.held || pwr.charge > 0 ? 54 : 28;
      const beat = Math.sin(tickPhase * 8.5);
      if (nodes.balance) nodes.balance.setAttribute('transform', 'rotate(' + (beat * amp).toFixed(1) + ')');
      if (nodes.pallet) nodes.pallet.setAttribute('transform', 'rotate(' + (beat * 9).toFixed(1) + ')');

      // Automatic rotor responds gently to 3D tilt angle + subtle natural pendulum drift
      const rotorTarget = rotZ * 0.85 + Math.sin(tickPhase * 0.9) * 18;
      rotorAngle += (rotorTarget - rotorAngle) * Math.min(1, dt * 3.5);
      if (nodes.rotor) nodes.rotor.setAttribute('transform', 'rotate(' + rotorAngle.toFixed(1) + ')');
    }

    requestAnimationFrame(render);
  }

  focusLayer(activeIndex, false);
  syncControls(spread);
  syncAngles('iso');
  requestAnimationFrame(render);
})();
