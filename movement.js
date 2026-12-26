'use strict';
// Original illustrated study of a mechanical watch movement with meshing gear ratios,
// ruby pivot chatons, balance wheel with hairspring, and inertia-damped winding physics.
(() => {
  const works = document.getElementById('works');
  const wind = document.getElementById('wind');
  const meter = document.getElementById('energy');
  const status = document.getElementById('energyText');
  if (!works || !wind || !meter || !status) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const around = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('');
  const point = (r, a) => [r * Math.cos(a), r * Math.sin(a)].map(n => n.toFixed(2)).join(',');
  const ring = (r, style = '') => '<circle r="' + r + '" ' + style + '/>';
  const turn = (angle, body) => '<g transform="rotate(' + angle + ')">' + body + '</g>';
  const move = (x, y, body) => '<g transform="translate(' + x + ' ' + y + ')">' + body + '</g>';

  // Jewel pivot with gold chaton bezel, synthetic ruby bearing and pinpoint specular highlight
  const pivot =
    ring(13.5, 'fill="#2c1512" stroke-opacity=".85"') +
    ring(10, 'fill="url(#brass)" stroke-width=".75"') +
    around(3, i => turn(i * 120 + 20, '<circle cx="0" cy="-11.6" r=".85" fill="#f7d3a2" stroke="none"/>')) +
    ring(5.3, 'fill="url(#ruby)" stroke="#f6caa0" stroke-width=".85"') +
    '<circle cx="-1.6" cy="-1.6" r="1.25" fill="#ffd9df" fill-opacity=".85" stroke="none"/>';

  // Polished bevelled horological bridge screw
  const screw =
    ring(9, 'fill="#351b17" stroke-opacity=".9"') +
    ring(6.3, 'fill="url(#screwHead)" stroke-width=".75"') +
    '<path d="M-4.8 2.8 4.8-2.8" stroke="#1e0c0a" stroke-width="1.35"/>' +
    '<path d="M-4.3 3.4 4.3-2.2" stroke="#f7d9b4" stroke-opacity=".45" stroke-width=".6"/>';

  const rotors = [];

  function wheel(x, y, teeth, spokes, speed, phase, isBarrel = false) {
    const step = (Math.PI * 2) / teeth;
    const radius = teeth * 2;
    const edge = around(teeth, i =>
      [[-0.5, -2.4], [-0.30, -2.4], [-0.15, 2.1], [0.15, 2.1], [0.30, -2.4]]
        .map(([fraction, height]) => point(radius + height, (i + fraction) * step))
        .join(' ') + ' '
    );
    const id = 'train' + rotors.length;
    rotors.push({ id, speed, phase });

    const arms = around(spokes, i =>
      turn(
        (i * 360) / spokes,
        '<path d="M-4.8 -11 L-2.6 -' + (radius - 8) + ' H2.6 L4.8 -11Z" fill="url(#brass)" stroke-width=".65"/>' +
        '<path d="M0 -13 V-' + (radius - 10) + '" stroke="#fff0d8" stroke-opacity=".35" stroke-width=".6"/>'
      )
    );

    // Subtle concentric ratchet detail on the mainspring barrel wheel
    const barrelDetail = isBarrel
      ? ring(radius - 16, 'stroke-opacity=".28" stroke-dasharray="3 4"') +
        ring(radius - 26, 'stroke-opacity=".22"') +
        around(12, i => turn(i * 30, '<path d="M0 -' + (radius - 14) + 'v-5" stroke-opacity=".38" stroke-width=".7"/>'))
      : '';

    const outer =
      '<polygon points="' + edge + '" fill="url(#brass)" stroke-width=".7"/>' +
      ring(radius - 6.8, 'fill="#261210" stroke-opacity=".9"') +
      ring(radius - 10.5, 'stroke-opacity=".48" stroke-width=".75"') +
      barrelDetail;

    return move(x, y, '<g id="' + id + '">' + outer + arms + '</g>' + pivot);
  }

  // Interconnected gear train with accurate tooth-ratio speeds and alternating directions
  const large = wheel(169, 161, 40, 6, 1, 0, true);
  const centre = wheel(262.3, 248.6, 24, 5, -40 / 24, 3);
  const top = wheel(342.6, 176.5, 30, 6, 40 / 30, 2);
  const small = wheel(349.6, 268.2, 16, 4, -40 / 16, 2);
  const lower = wheel(319, 359.2, 32, 5, 40 / 32, 3);

  // Subtle engine-turned perlage rings recessed into the mainplate cavity
  const perlage =
    '<g clip-path="url(#plateClip)" opacity=".16" stroke-width=".7">' +
    around(7, i => ring(34 + i * 24, 'cx="242" cy="243"')) +
    around(5, i => ring(24 + i * 22, 'cx="169" cy="161" stroke-dasharray="2 6"')) +
    around(4, i => ring(22 + i * 20, 'cx="322" cy="282" stroke-dasharray="2 6"')) +
    '</g>';

  // Ratchet click spring hugging the upper edge of the mainspring barrel
  const ratchetClick =
    '<path d="M116 96 Q137 78 164 81 L171 88 Q144 87 125 103 Z" fill="url(#steelBridge)" stroke-width=".9"/>' +
    move(122, 99, ring(4.2, 'fill="url(#screwHead)" stroke-width=".7"'));

  // Balance wheel with poise weights, hairspring spiral, and engraved balance cock
  const spring = around(460, i => point(4.5 + i * 0.104, i * 0.098) + ' ');
  const poiseWeights = around(8, i =>
    turn(i * 45 + 22.5, '<rect x="-1.6" y="-64.5" width="3.2" height="5.5" rx=".8" fill="url(#brass)" stroke-width=".55"/>')
  );
  const balanceBridge =
    '<path d="M72 342 Q96 310 137 315 L157 314 Q165 321 157 328 L134 329 Q102 332 82 356 Z" fill="url(#steelBridge)" fill-opacity=".86" stroke-width="1"/>' +
    '<path d="M88 338 L106 325" stroke-opacity=".45" stroke-width=".75"/>' +
    '<text x="95" y="317" font-size="7.5" fill="#e5c39c" fill-opacity=".62" stroke="none" font-family="Manrope,sans-serif">+</text>' +
    '<text x="80" y="330" font-size="7.5" fill="#e5c39c" fill-opacity=".62" stroke="none" font-family="Manrope,sans-serif">−</text>';

  const balance = move(
    148,
    321,
    ring(72, 'stroke-opacity=".85"') +
    ring(68, 'stroke-width="2.6" stroke-opacity=".9"') +
    '<g id="balance">' +
      ring(61, 'stroke-width="3" stroke="url(#brass)"') +
      ring(56.5, 'stroke-width=".6" stroke-opacity=".45"') +
      poiseWeights +
      around(4, i => turn(i * 90, '<path d="M0 0V-61" stroke-width="3.6" stroke="url(#brass)"/>' + move(0, -61, screw))) +
      '<polyline stroke-width="1.15" stroke="#e9c499" stroke-opacity=".9" points="' + spring + '"/>' +
    '</g>'
  ) + balanceBridge + move(148, 321, pivot);

  // Outer movement chapter ring with 120 precision graduations and 6 bridge screws
  const rim = move(
    242,
    243,
    ring(224, 'fill="url(#plateGlow)" stroke-width="2"') +
    ring(219, 'stroke-opacity=".8"') +
    ring(200, 'stroke-opacity=".7"') +
    ring(194, 'stroke-width="1.5"') +
    around(120, i =>
      turn(
        i * 3,
        '<path d="M0 -215v' + (i % 5 === 0 ? 11 : 5) + '" stroke-opacity="' + (i % 5 === 0 ? '.94' : '.52') + '"/>'
      )
    ) +
    around(6, i => turn(30 + i * 60, move(0, -181, screw)))
  );

  // Fluted winding crown and sliding winding stem (also directly interactive)
  const crown =
    '<g id="crownHit" style="cursor:pointer">' +
      '<path d="M446 232H456V254H446Z" fill="url(#brass)" stroke-width=".75"/>' +
      '<path d="M454 226H486V260H454M486 213H515Q526 213 526 224V262Q526 273 515 273H486ZM480 219H486V267H480Z" fill="#2b1411"/>' +
      '<g id="flutes">' + around(9, i => '<path d="M488 ' + (216 + i * 6) + 'h35" stroke-width="2.3"/>') + '</g>' +
    '</g>';

  // Mainplate bridge bevel lines and subtle horological engravings positioned cleanly between rim screws
  const plate =
    '<path d="M63 270Q72 230 111 246T196 273L242 256Q270 238 279 266L292 297M185 399Q205 409 219 384L240 322L272 301M234 73Q257 127 291 107L343 91M400 314Q440 261 413 215" stroke-opacity=".72"/>' +
    '<g fill="#e5c39c" fill-opacity=".46" stroke="none" font-family="Manrope,sans-serif" font-size="7.8" letter-spacing="2.4">' +
      '<text text-anchor="middle"><textPath href="#mvTopArc" startOffset="50%">CALIBRE · C38</textPath></text>' +
      '<text text-anchor="middle" font-size="7.2" letter-spacing="2.2"><textPath href="#mvBotArc" startOffset="50%">21 JEWELS</textPath></text>' +
    '</g>';

  works.innerHTML =
    '<defs>' +
      '<path id="mvTopArc" d="M180 78 A176 176 0 0 1 304 78" fill="none"/>' +
      '<path id="mvBotArc" d="M180 412 A179 179 0 0 0 304 412" fill="none"/>' +
      '<linearGradient id="brass" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="#f8d8ac"/>' +
        '<stop offset=".35" stop-color="#c99560"/>' +
        '<stop offset=".62" stop-color="#7c4a28"/>' +
        '<stop offset="1" stop-color="#e8b886"/>' +
      '</linearGradient>' +
      '<linearGradient id="steelBridge" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="#472621"/>' +
        '<stop offset=".5" stop-color="#2a1310"/>' +
        '<stop offset="1" stop-color="#3c1e1a"/>' +
      '</linearGradient>' +
      '<linearGradient id="screwHead" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="#d8be9e"/>' +
        '<stop offset=".5" stop-color="#6b5142"/>' +
        '<stop offset="1" stop-color="#a88b70"/>' +
      '</linearGradient>' +
      '<radialGradient id="ruby" cx="35%" cy="35%" r="65%">' +
        '<stop offset="0" stop-color="#df4754"/>' +
        '<stop offset=".55" stop-color="#871923"/>' +
        '<stop offset="1" stop-color="#38080c"/>' +
      '</radialGradient>' +
      '<radialGradient id="plateGlow" cx="42%" cy="38%" r="60%">' +
        '<stop offset="0" stop-color="#2d1512"/>' +
        '<stop offset="1" stop-color="#190a09"/>' +
      '</radialGradient>' +
      '<clipPath id="plateClip"><circle cx="242" cy="243" r="192"/></clipPath>' +
    '</defs>' +
    '<g fill="none" stroke="currentColor" stroke-width="1.12">' +
      crown + rim + perlage + plate + ratchetClick +
      large + centre + top + small + lower + balance +
      move(253, 156, screw) + move(233, 354, screw) + move(398, 312, screw) +
    '</g>';

  rotors.forEach(r => { r.node = document.getElementById(r.id); });
  const balanceWheel = document.getElementById('balance');
  const flutes = document.getElementById('flutes');
  const crownHit = document.getElementById('crownHit');

  let held = false;
  let charge = 0;
  let angle = 0;
  let velocity = 0;
  let balancePhase = 0;
  let balanceAmp = 0;
  let crownOffset = 0;
  let last = 0;
  let frame = 0;

  // Shared live mechanical power state read by exploded.js so winding powers BOTH views!
  const powerState = (window.calibrePower = { held: false, charge: 0, velocity: 0 });

  function syncSharedState() {
    powerState.held = held;
    powerState.charge = charge;
    powerState.velocity = velocity;
  }

  function draw() {
    rotors.forEach(r =>
      r.node.setAttribute('transform', 'rotate(' + (angle * r.speed + r.phase).toFixed(2) + ')')
    );
    const maxSwing = reduced.matches ? 32 : 68;
    const swing = Math.sin(balancePhase) * maxSwing * balanceAmp;
    balanceWheel.setAttribute('transform', 'rotate(' + swing.toFixed(2) + ')');
    flutes.setAttribute('transform', 'translate(0 ' + crownOffset.toFixed(2) + ')');
  }

  function tick(now) {
    const dt = Math.min((now - last) / 1000, 0.08);
    last = now;

    // Mainspring tension increases when held, unwinds steadily on release
    charge = Math.min(100, Math.max(0, charge + dt * (held ? 30 : -4)));

    // Mechanically damped velocity: faster torque while winding, steady regulated cadence while running.
    // Direct user-triggered winding always animates visually (slightly gentler under reduced-motion).
    const pace = reduced.matches ? 0.65 : 1;
    const targetVelocity = held
      ? 56 * pace
      : charge > 0
        ? 19 * pace * Math.min(1, charge / 6)
        : 0;
    velocity += (targetVelocity - velocity) * Math.min(1, dt * 9);
    angle += dt * velocity;

    // Balance wheel beats rhythmically with amplitude proportional to available reserve
    const targetAmp = held || charge > 0 ? Math.min(1, Math.max(0.22, charge / 14)) : 0;
    balanceAmp += (targetAmp - balanceAmp) * Math.min(1, dt * 6);
    if (balanceAmp > 0.005) {
      balancePhase += dt * (held ? 10.5 : 8.6) * pace;
    }

    // Crown flutes advance smoothly only while winding
    if (held) {
      crownOffset = (crownOffset + dt * 44 * pace) % 6;
    } else if (crownOffset > 0.05) {
      crownOffset *= Math.max(0, 1 - dt * 10);
    } else {
      crownOffset = 0;
    }

    meter.value = charge;
    status.textContent = charge > 0 ? Math.ceil(charge) + '% wound' : 'At rest';
    syncSharedState();

    draw();

    const active = charge > 0 || held || velocity > 0.15 || balanceAmp > 0.01;
    frame = active ? requestAnimationFrame(tick) : 0;
    if (!active) {
      velocity = 0;
      balanceAmp = 0;
      crownOffset = 0;
      syncSharedState();
      draw();
    }
  }

  function start() {
    if (held) return;
    held = true;
    wind.classList.add('held');
    charge = Math.min(100, charge + 9);
    angle += 4;
    meter.value = charge;
    status.textContent = Math.ceil(charge) + '% wound';
    syncSharedState();
    draw();
    if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  function stop() {
    if (!held) return;
    held = false;
    wind.classList.remove('held');
    syncSharedState();
  }

  function bindWindControl(el) {
    if (!el) return;
    el.addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (el.setPointerCapture) {
        try { el.setPointerCapture(e.pointerId); } catch {}
      }
      start();
    });
    for (const ev of ['lostpointercapture', 'pointerup', 'pointercancel', 'blur']) {
      el.addEventListener(ev, stop);
    }
  }

  bindWindControl(wind);
  bindWindControl(crownHit);

  wind.onkeydown = e => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      start();
    }
  };
  wind.onkeyup = e => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      stop();
    }
  };
  wind.onclick = e => {
    // Support screen-reader synthetic activation without physical keydown/pointerdown
    if (e.detail === 0 && !held) {
      start();
      stop();
    }
  };
  window.addEventListener('blur', stop);
  draw();
})();
