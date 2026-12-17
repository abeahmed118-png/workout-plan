/* Animation definitions. Heights are above the floor (y up), floor drawn at svg y=240. */
(function () {
  const A = {};
  const rect = (x, y, w, h, fill, stroke, rx) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx || 3}" fill="${fill || '#0f2f96'}" stroke="${stroke || '#5f86ee'}" stroke-width="2"/>`;
  const bench = (x, w, h) => rect(x, 240 - h, w, h, '#0f2f96', '#5f86ee');
  const post = (x) => rect(x, 30, 12, 211, '#0f2f96', '#5f86ee', 3) + `<circle cx="${x + 12}" cy="90" r="5" fill="#ffe066"/>`;

  /* ---------- WARM-UP ---------- */
  A['foam-roll'] = {
    view: 'side', hl: ['lth'],
    base: { t: 74, hh: 24, la: [60, 11], ra: [58, 12], lf: 180, rf: 180, lk: [0, 1], rk: [0, 1], hd: 14, lel: [0, -1], rel: [0, -1] },
    scene: [`<circle cx="150" cy="230" r="10" fill="#0f2f96" stroke="#ffffff" stroke-width="2.5"/>`],
    keys: [
      { hx: 158, la: [62, 12], ra: [60, 12], lwa: [254, 5], rwa: [250, 5], cap: 'Roller at the top of the thigh, just below the hip bone', d: 2.6, hold: 0.5 },
      { hx: 198, la: [102, 12], ra: [100, 12], lwa: [296, 5], rwa: [292, 5], cap: 'Roll slowly toward the knee, stop above the kneecap', d: 2.6, hold: 0.5 }
    ]
  };

  A['hip-flexor-stretch'] = {
    view: 'side', hl: ['rth', 'torso'],
    base: { hh: 56, la: [236, 4], ra: [124, 8], rf: 180, lk: [1, 0.2], rk: [0, -1], t: 0, lel: [0, -1], rel: [0, -1] },
    scene: [rect(120, 232, 70, 8, '#0f2f96', '#5f86ee')],
    keys: [
      { hx: 176, hh: 57, lw: [4, -62], rw: [2, -62], cap: 'Tall, back knee under hip. Tuck the pelvis', d: 1.4, hold: 0.4 },
      { hx: 198, hh: 55, t: -4, lw: [-6, 64], rw: [-8, 64], cap: 'Squeeze the back glute, glide forward. Reach up', d: 1.4, hold: 1.4 }
    ]
  };

  // 90/90 hip switch, drawn from above (custom)
  (function () {
    const H = [200, 168];
    const pt = (o, len, deg) => [o[0] + len * Math.sin(deg * Math.PI / 180), o[1] - len * Math.cos(deg * Math.PI / 180)];
    const L = (a, b, w, c) => `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
    const e = u => u * u * (3 - 2 * u);
    const ang = (a, b, u) => { const d = ((b - a + 540) % 360) - 180; return a + d * u; };
    const A_ = { rt: 38, rs: -78, lt: -92, ls: 180 };
    const B_ = { lt: -38, ls: 78, rt: 92, rs: 180 };
    A['hip-90-90'] = {
      view: 'top', keys: [{}],
      custom(time) {
        const cyc = 4.4, tt = time % cyc;
        let u, cap;
        if (tt < 1.1) { u = 0; cap = 'Sit tall. Front shin across, back knee out to the side'; }
        else if (tt < 2.1) { u = e(tt - 1.1); cap = 'Rotate both knees over to the other side'; }
        else if (tt < 3.2) { u = 1; cap = 'Other hip now in front. Stay tall'; }
        else { u = 1 - e(tt - 3.2); cap = 'Switch back, no hands'; }
        const rt = ang(A_.rt, B_.rt, u), rs = ang(A_.rs, B_.rs, u), lt = ang(A_.lt, B_.lt, u), ls = ang(A_.ls, B_.ls, u);
        const rk = pt(H, 52, rt), rf = pt(rk, 48, rs), lk = pt(H, 52, lt), lf = pt(lk, 48, ls);
        const hot = u < 0.5 ? '#ff6a0d' : '#ffffff', hot2 = u < 0.5 ? '#ffffff' : '#ff6a0d';
        let s = `<circle cx="200" cy="152" r="100" fill="#0f2f96" opacity=".45"/>`;
        s += `<text x="200" y="26" text-anchor="middle" font-size="13" fill="#ffffff" font-family="Archivo, system-ui" font-weight="600">Seen from above</text>`;
        s += L(H, rk, 11, hot) + L(rk, rf, 10, hot) + L(H, lk, 11, hot2) + L(lk, lf, 10, hot2);
        s += `<ellipse cx="200" cy="162" rx="30" ry="15" fill="#ffffff"/><circle cx="200" cy="160" r="11" fill="#a9c1f8"/>`;
        return { svg: s, cap, idx: u > 0.5 ? 1 : 0 };
      }
    };
  })();

  A['lateral-walk'] = {
    view: 'front', wide: true, hl: ['legs'], scroll: 40, wrap: true,
    base: { hh: 84, la: [170, 4], ra: [230, 4], lk: [-1, 0.2], rk: [1, 0.2], lw: [-14, -30], rw: [14, -30], lel: [-1, -0.5], rel: [1, -0.5] },
    bands: [{ a: 'lk', b: 'rk' }],
    keys: [
      { sx: 0, cap: 'Quarter squat, band tight above the knees', d: 0.45, hold: 0.1 },
      { sx: 0, la: [130, 4], hx: 196, cap: 'Step out wide, push the knee out against the band', d: 0.45, hold: 0.1 },
      { sx: 20, la: [150, 4], ra: [222, 10], cap: 'Trail foot follows, band never goes slack', d: 0.45, hold: 0.05 },
      { sx: 40, cap: 'Reset to hip width. Stay low', hold: 0.1 }
    ]
  };

  A['glute-bridge-march'] = {
    view: 'side', hl: ['torso', 'lth', 'rth'],
    base: { hx: 208, hh: 36, t: -118, hd: -10, la: [262, 4], ra: [256, 4], lk: [0, 1], rk: [0, 1], lwa: [214, 6], rwa: [216, 6], lel: [0, 1], rel: [0, 1] },
    scene: [rect(100, 236, 240, 5, '#5f86ee', '#5f86ee', 2)],
    keys: [
      { cap: 'Bridge up. Ribs down, glutes tight', d: 0.5, hold: 0.5 },
      { ra: [258, 86], rk: [-0.3, 1], cap: 'Lift one knee. Hips stay level', d: 0.7, hold: 0.4 },
      { cap: 'Foot down, stay high', d: 0.5, hold: 0.3 },
      { la: [258, 84], lk: [-0.3, 1], cap: 'Other side. No rocking', d: 0.7, hold: 0.4 }
    ]
  };

  /* ---------- DAY 1 ---------- */
  A['band-rotation'] = {
    view: 'front', wide: true, hl: ['core'],
    base: { hh: 84, la: [156, 4], ra: [246, 4], lk: [-1, 0.2], rk: [1, 0.2], lel: [0, -1], rel: [0, -1] },
    props: [{ type: 'handle', at: 'hands' }],
    bands: [{ a: [60, 150], b: 'hands' }],
    scene: [post(46)],
    keys: [
      { hx: 192, t: -12, lw: [-24, -26], rw: [-16, -30], cap: 'Side-on to the anchor. Load the hip nearest the band', d: 0.24, hold: 0.7, e: 'lin' },
      { hx: 212, hh: 88, t: 10, la: [162, 10], lf: 30, lw: [56, -12], rw: [52, -16], cap: 'Drive off the back foot. Hips turn first, then press across', d: 1.1, hold: 0.55 }
    ]
  };

  A['skater-hop'] = {
    view: 'front', wide: true, hl: ['legs'],
    base: { hx: 165, hh: 88, t: -12, la: [160, 4], ra: [222, 36], lk: [-1, 0.2], rk: [1, 0.2], lw: [-22, -30], rw: [-8, -42], lel: [-1, -0.3], rel: [-1, -0.3] },
    scene: [`<line x1="140" y1="241" x2="260" y2="241" stroke="#ffffff" stroke-width="2" stroke-dasharray="4 6"/>`],
    keys: [
      { cap: 'Load the left hip, push off sideways', d: 0.35, hold: 0.25 },
      { hx: 205, hh: 104, t: 0, la: [190, 34], ra: [224, 28], lw: [26, -28], rw: [18, -34], lel: [1, -0.3], rel: [1, -0.3], cap: 'Fly. Reach and swing the arms', d: 0.3, hold: 0.0 },
      { hx: 245, hh: 76, t: 12, la: [196, 32], ra: [250, 4], lw: [20, -28], rw: [30, -20], lel: [1, -0.3], rel: [1, -0.3], cap: 'Land on the ball of the foot, hip back. Stick it', d: 0.35, hold: 0.55 },
      { hx: 205, hh: 104, t: 0, la: [186, 28], ra: [220, 34], lw: [-26, -28], rw: [-18, -34], lel: [-1, -0.3], rel: [-1, -0.3], cap: 'Back across', d: 0.3, hold: 0.0 },
      { cap: 'Stick the landing for 2 seconds', d: 0.35, hold: 0.55 }
    ]
  };

  A['kb-swing'] = {
    view: 'side', hl: ['legs', 'core'],
    base: { la: [212, 4], ra: [206, 4], lk: [1, 0], rk: [1, 0] },
    props: [{ type: 'kb', r: 11, at: 'hands', off: [0, -2] }],
    keys: [
      { hx: 163, hh: 78, t: 55, hd: -25, lwa: [194, 52], rwa: [198, 54], lel: [0, 1], rel: [0, 1], cap: 'Hinge back, bell between the thighs, flat back', d: 0.3, hold: 0.1 },
      { hx: 198, hh: 100, t: 2, lw: [62, 2], rw: [60, 4], lel: [0, 1], rel: [0, 1], cap: 'Hips snap. Bell floats to chest height', d: 0.3, hold: 0.15 },
      { hx: 163, hh: 78, t: 55, hd: -25, lwa: [194, 52], rwa: [198, 54], lel: [0, 1], rel: [0, 1], cap: 'Let it fall and hinge', d: 0.6, hold: 0.0 }
    ].slice(0, 2)
  };
  A['kb-swing'].keys[1].d = 0.6; A['kb-swing'].keys[1].hold = 0.15;

  A['db-reverse-lunge'] = {
    view: 'side', hl: ['nearleg'],
    base: { la: [212, 4], ra: [196, 4], lk: [1, 0], rk: [0, -1], lw: [8, -62], rw: [6, -62] },
    props: [{ type: 'db', at: 'lw', off: [0, -3] }, { type: 'db', at: 'rw', off: [0, -3] }],
    keys: [
      { hx: 202, hh: 100, cap: 'Tall, feet hip width, weights at your sides', d: 0.8, hold: 0.3 },
      { hx: 206, hh: 62, t: 8, ra: [132, 16], rf: 50, cap: 'Step back, drop the back knee straight down', d: 0.9, hold: 0.5 }
    ]
  };

  A['leg-curl-machine'] = {
    view: 'side', hl: ['legs'],
    base: { hx: 200, hh: 30, t: 84, hd: 6, lk: [-0.3, -1], rk: [-0.3, -1], lf: 180, rf: 180, lwa: [296, 38], rwa: [294, 38], lel: [0, -1], rel: [0, -1] },
    props: [{ type: 'pad', at: 'ankles', off: [0, 8] }],
    scene: [rect(110, 218, 135, 14, '#0f2f96', '#5f86ee'), rect(94, 206, 14, 34, '#0f2f96', '#5f86ee', 3)],
    keys: [
      { la: [106, 30], ra: [104, 32], cap: 'Hips pinned to the pad, legs nearly straight', d: 0.7, hold: 0.3 },
      { la: [172, 76], ra: [170, 78], cap: 'Curl up fast and squeeze', d: 1.8, hold: 0.4 }
    ]
  };

  (function bike(name) {
    const keys = [];
    const hub = [205, 56], rad = 17;
    for (let i = 0; i < 8; i++) {
      const a = i * 45 * Math.PI / 180;
      const l = [hub[0] + rad * Math.cos(a), hub[1] + rad * Math.sin(a)];
      const r = [hub[0] - rad * Math.cos(a), hub[1] - rad * Math.sin(a)];
      keys.push({ la: l, ra: r, d: 0.11, hold: 0, e: 'lin', cap: i === 0 ? 'Seated, bars loaded, drive the pedals hard' : undefined });
    }
    A[name] = {
      view: 'side', hl: ['legs'],
      base: { hx: 150, hh: 110, t: 40, hd: -24, lk: [1, 0.3], rk: [1, 0.3], lf: 10, rf: 10, lwa: [238, 128], rwa: [236, 128], lel: [0, -1], rel: [0, -1] },
      scene: [
        `<line x1="150" y1="134" x2="206" y2="184" stroke="#5f86ee" stroke-width="6" stroke-linecap="round"/>`,
        `<line x1="206" y1="184" x2="243" y2="112" stroke="#5f86ee" stroke-width="6" stroke-linecap="round"/>`,
        `<line x1="206" y1="184" x2="262" y2="204" stroke="#5f86ee" stroke-width="6" stroke-linecap="round"/>`,
        `<circle cx="270" cy="206" r="26" fill="none" stroke="#5f86ee" stroke-width="5"/>`,
        `<line x1="110" y1="238" x2="300" y2="238" stroke="#5f86ee" stroke-width="6" stroke-linecap="round"/>`,
        `<rect x="126" y="130" width="40" height="8" rx="4" fill="#5f86ee"/>`
      ],
      keys
    };
  })('bike');

  /* ---------- DAY 2 ---------- */
  A['med-ball-slam'] = {
    view: 'side', hl: ['core', 'arms'],
    base: { la: [212, 4], ra: [204, 4], lk: [1, 0], rk: [1, 0] },
    props: [{ type: 'ball', r: 13, at: 'hands', off: [0, 0] }],
    keys: [
      { hx: 198, hh: 102, t: -6, la: [214, 12], ra: [206, 12], lf: 35, rf: 35, lw: [-2, 64], rw: [0, 64], pf: { 0: [196, 190] }, lel: [-1, 0], rel: [-1, 0], cap: 'Reach tall on your toes, ball overhead', d: 0.9, hold: 0.25 },
      { hx: 176, hh: 62, t: 75, hd: 10, lwa: [262, 15], rwa: [258, 17], lel: [0, -1], rel: [0, -1], cap: 'Slam it hard, hips back, chest over the ball', d: 0.22, hold: 0.3, e: 'lin' }
    ]
  };

  A['sl-rdl'] = {
    view: 'side', hl: ['lth', 'rth', 'torso'],
    base: { la: [200, 4], ra: [196, 4], lk: [1, 0], rk: [0.5, 0], lw: [4, -62], rw: [4, -62], lel: [-1, 0], rel: [-1, 0] },
    props: [{ type: 'kb', r: 9, at: 'rw', off: [0, -10] }],
    keys: [
      { hx: 200, hh: 100, cap: 'Stand tall on the left leg, bell in the far hand', d: 0.7, hold: 0.3 },
      { hx: 176, hh: 92, t: 72, hd: -30, ra: [86, 64], rk: [0, -1], cap: 'Hinge. Back leg and torso move together, flat back', d: 1.6, hold: 0.5 }
    ]
  };
  A['sl-rdl'].keys[0].ra = [196, 4];
  A['sl-rdl'].keys[0].rk = [1, 0];

  A['cossack-squat'] = {
    view: 'front', wide: true, hl: ['legs'],
    base: { hh: 72, la: [142, 4], ra: [258, 4], lk: [-1, 0.2], rk: [1, 0.2], lw: [8, -24], rw: [-8, -24], lel: [0, -1], rel: [0, -1] },
    props: [{ type: 'kb', r: 10, at: 'hands', off: [0, 0] }],
    keys: [
      { hx: 200, cap: 'Wide stance, toes slightly out, bell at chest', d: 0.8, hold: 0.25 },
      { hx: 169, hh: 45, rf: -35, cap: 'Sit into the left hip, right leg straight, toes up', d: 1.2, hold: 0.7 },
      { hx: 200, cap: 'Drive back to center', d: 1.0, hold: 0.2 },
      { hx: 231, hh: 45, lf: -35, cap: 'Now the other side', d: 1.2, hold: 0.7 },
      { hx: 200, cap: 'Back to center', d: 1.0, hold: 0.1 }
    ]
  };
  A['cossack-squat'].keys[1].ra = [258, 4];

  A['band-bridge-db'] = {
    view: 'side', hl: ['torso', 'lth', 'rth'],
    base: { la: [262, 4], ra: [258, 4], lk: [0, 1], rk: [0, 1], lwa: [214, 6], rwa: [216, 6], hd: -10, lel: [0, 1], rel: [0, 1] },
    props: [{ type: 'db', at: 'hip', off: [4, 9] }],
    scene: [rect(100, 236, 240, 5, '#5f86ee', '#5f86ee', 2)],
    keys: [
      { hx: 210, hh: 12, t: -92, cap: 'Heels under knees, dumbbell on the hips', d: 0.9, hold: 0.3 },
      { hx: 206, hh: 31, t: -112, cap: 'Drive up, push the knees out against the band, squeeze', d: 0.8, hold: 1.0 }
    ]
  };

  A['chest-press-machine'] = {
    view: 'side', hl: ['arms'],
    base: { hx: 182, hh: 58, t: -4, la: [238, 4], ra: [232, 4], lk: [1, 0.3], rk: [1, 0.3], lel: [-0.5, -1], rel: [-0.5, -1] },
    props: [{ type: 'handle', at: 'hands' }],
    scene: [rect(166, 100, 10, 80, '#0f2f96', '#5f86ee', 4), rect(160, 182, 64, 10, '#0f2f96', '#5f86ee', 4), `<line x1="171" y1="180" x2="171" y2="238" stroke="#5f86ee" stroke-width="6"/>`],
    keys: [
      { lw: [18, -6], rw: [16, -6], cap: 'Back flat on the pad, handles at mid-chest', d: 0.8, hold: 0.2 },
      { lw: [63, -2], rw: [61, -2], cap: 'Press out. Shoulder blades stay pinned back', d: 0.8, hold: 0.4 }
    ]
  };

  A['db-row'] = {
    view: 'side', hl: ['lua', 'lfa', 'torso'],
    base: { hx: 150, hh: 78, t: 72, hd: -30, la: [176, 4], ra: [112, 4], lk: [1, 0], rk: [1, 0], rwa: [252, 48], lw: [2, -64], lel: [-1, -0.2], rel: [0, -1] },
    props: [{ type: 'db', at: 'lw', off: [0, -4] }],
    scene: [bench(236, 90, 44)],
    keys: [
      { cap: 'Flat back, free arm hanging, support hand braced', d: 0.7, hold: 0.2 },
      { lw: [-26, -26], lel: [-1, 0.1], cap: 'Row the dumbbell to your hip. Elbow brushes the ribs', d: 0.7, hold: 0.5 }
    ]
  };

  A['copenhagen-plank'] = {
    view: 'front', hl: ['thighs'],
    base: { hx: 170, hh: 46, t: -95, hd: -4, la: [182, 10], ra: [268, 47], lk: [0, -1], rk: [0, 1], lwa: [110, 6], rwa: [108, 6], lel: [-1, -1], rel: [-1, -1] },
    scene: [bench(255, 90, 42)],
    keys: [
      { cap: 'Elbow under shoulder, top leg on the bench, hips lifted', d: 0.8, hold: 0.3 },
      { hh: 50, la: [264, 40], lk: [0, -1], cap: 'Lift the bottom leg up to meet the top leg', d: 0.9, hold: 1.2 }
    ]
  };

  // Pallof press, drawn from above so both the band and the press are visible
  (function () {
    const L = (pts, w, c) => `<polyline points="${pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
    const e = u => u * u * (3 - 2 * u);
    const mixp = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
    A['pallof-press'] = {
      view: 'top', keys: [{}], thumbT: 2.2,
      custom(time) {
        const cyc = 4.4, tt = time % cyc;
        let u, cap;
        if (tt < 0.9) { u = 0; cap = 'Band held at your chest, ribs stacked over hips'; }
        else if (tt < 1.9) { u = e(tt - 0.9); cap = 'Press straight out. The band tries to twist you'; }
        else if (tt < 3.4) { u = 1; cap = 'Hold 2 seconds. Do not let your chest turn'; }
        else { u = 1 - e(tt - 3.4); cap = 'Bring it back slowly'; }
        const c = [226, 168];
        const hand = mixp([226, 140], [226, 76], u);
        const elL = mixp([186, 142], [206, 120], u), elR = mixp([266, 142], [246, 120], u);
        const shL = [c[0] - 34, c[1]], shR = [c[0] + 34, c[1]];
        let s = `<circle cx="200" cy="148" r="104" fill="#0f2f96" opacity=".45"/>`;
        s += `<text x="200" y="26" text-anchor="middle" font-size="13" fill="#ffffff" font-family="Archivo, system-ui" font-weight="600">Seen from above</text>`;
        s += `<rect x="50" y="130" width="18" height="18" rx="4" fill="#0f2f96" stroke="#5f86ee" stroke-width="2"/>`;
        s += L([[66, 139], hand], 7, '#0f2f96') + L([[66, 139], hand], 3.5, '#ffe066');
        s += L([shL, elL, hand], 14, '#0f2f96') + L([shR, elR, hand], 14, '#0f2f96');
        s += L([shL, elL, hand], 9, '#ffffff') + L([shR, elR, hand], 9, '#ffffff');
        s += `<ellipse cx="${c[0]}" cy="${c[1]}" rx="42" ry="19" fill="#0f2f96"/><ellipse cx="${c[0]}" cy="${c[1]}" rx="38" ry="15" fill="#ff6a0d"/>`;
        s += `<circle cx="${c[0]}" cy="${c[1] - 2}" r="15.5" fill="#0f2f96"/><circle cx="${c[0]}" cy="${c[1] - 2}" r="13" fill="#ffffff"/>`;
        s += `<circle cx="${hand[0]}" cy="${hand[1].toFixed(1)}" r="6" fill="#ffe066" stroke="#0f2f96" stroke-width="2"/>`;
        return { svg: s, cap, idx: u > 0.5 ? 1 : 0 };
      }
    };
  })();

  A['rower'] = {
    view: 'side', hl: ['legs'], wrap: false,
    base: { la: [232, 20], ra: [228, 20], lk: [0, 1], rk: [0, 1], lf: 12, rf: 12, lel: [0, -1], rel: [0, -1] },
    props: [{ type: 'seat', at: 'hip', off: [0, -9] }, { type: 'handle', at: 'hands' }],
    scene: [rect(100, 224, 150, 7, '#0f2f96', '#5f86ee', 3), rect(226, 190, 10, 36, '#0f2f96', '#5f86ee', 3), rect(262, 170, 50, 66, '#0f2f96', '#5f86ee', 8),
      `<circle cx="287" cy="200" r="20" fill="none" stroke="#5f86ee" stroke-width="5"/>`],
    bands: [{ a: 'hands', b: [276, 44] }],
    keys: [
      { hx: 188, hh: 24, t: 20, lwa: [250, 40], rwa: [248, 38], cap: 'Catch: shins vertical, arms long, chest forward', d: 0.6, hold: 0.2 },
      { hx: 160, hh: 24, t: 14, lwa: [225, 42], rwa: [223, 40], cap: 'Drive with the legs first', d: 0.45, hold: 0.0 },
      { hx: 136, hh: 24, t: -22, lwa: [152, 62], rwa: [150, 60], lel: [-1, -0.2], rel: [-1, -0.2], cap: 'Lean back slightly, hands to the lower ribs', d: 0.35, hold: 0.25 },
      { hx: 140, hh: 24, t: 6, lwa: [208, 48], rwa: [206, 46], cap: 'Recover: arms, then body, then knees', d: 0.9, hold: 0.0 }
    ]
  };

  /* ---------- DAY 3 ---------- */
  A['broad-jump'] = {
    view: 'side', hl: ['legs'],
    base: { la: [114, 4], ra: [104, 4], lk: [1, 0], rk: [1, 0] },
    scene: [`<line x1="118" y1="241" x2="118" y2="252" stroke="#ffffff" stroke-width="3"/>`, `<text x="118" y="262" text-anchor="middle" font-size="10" fill="#dbe5fd" font-family="system-ui">start</text>`,
      `<line x1="322" y1="241" x2="322" y2="252" stroke="#ff6a0d" stroke-width="3"/>`, `<text x="322" y="262" text-anchor="middle" font-size="10" fill="#dbe5fd" font-family="system-ui">land</text>`],
    keys: [
      { hx: 108, hh: 100, cap: 'Set up tall behind the line', d: 0.6, hold: 0.2 },
      { hx: 88, hh: 60, t: 40, hd: -15, la: [118, 4], ra: [112, 4], lw: [-30, -26], rw: [-28, -28], lel: [-1, 0], rel: [-1, 0], cap: 'Swing the arms back, sit the hips back', d: 0.55, hold: 0.25 },
      { hx: 198, hh: 118, t: 12, la: [240, 54], ra: [232, 48], lw: [40, 26], rw: [38, 28], cap: 'Explode: arms drive, extend hips, knees and ankles', d: 0.3, hold: 0.0, e: 'lin' },
      { hx: 288, hh: 62, t: 38, hd: -15, la: [322, 4], ra: [314, 4], lw: [38, 6], rw: [36, 8], lk: [1, 0.3], rk: [1, 0.3], cap: 'Land soft on both feet, hips back, hold 2 seconds', d: 0.05, hold: 1.0 }
    ]
  };

  A['lateral-shuffle'] = {
    view: 'front', wide: true, hl: ['legs'], scroll: 50, wrap: true,
    base: { hh: 70, la: [155, 4], ra: [245, 4], lk: [-1, 0.2], rk: [1, 0.2], lw: [-22, -26], rw: [22, -26], lel: [-1, -0.6], rel: [1, -0.6] },
    bands: [{ a: 'lk', b: 'rk' }],
    keys: [
      { sx: 0, cap: 'Low athletic stance, band above the knees', d: 0.2, hold: 0.05 },
      { sx: 0, la: [108, 4], hx: 193, cap: 'Push off the trail leg, step out', d: 0.2, hold: 0.0 },
      { sx: 25, la: [130, 4], ra: [232, 10], cap: 'Trail foot comes in, no crossing', d: 0.2, hold: 0.0 },
      { sx: 50, cap: 'Stay low, repeat fast', hold: 0.05 }
    ]
  };

  A['goblet-squat'] = {
    view: 'side', hl: ['legs'],
    base: { la: [208, 4], ra: [204, 4], lk: [1, 0], rk: [1, 0], lw: [18, -24], rw: [16, -26], lel: [-0.4, -1], rel: [-0.4, -1] },
    props: [{ type: 'kb', r: 10, at: 'hands', off: [2, 0] }],
    keys: [
      { hx: 202, hh: 100, t: 4, cap: 'Bell at the chest, elbows in, chest tall', d: 0.8, hold: 0.2 },
      { hx: 172, hh: 56, t: 30, cap: 'Sit between your knees, heels flat, elbows inside', d: 1.5, hold: 0.7 }
    ]
  };
  A['goblet-squat'].keys[1].d = 0.9;

  A['ball-ham-curl'] = {
    view: 'side', hl: ['legs'],
    base: { hx: 190, hh: 44, t: -127, hd: -10, la: [288, 46], ra: [286, 46], lk: [0, 1], rk: [0, 1], lwa: [208, 6], rwa: [210, 6], lel: [0, 1], rel: [0, 1] },
    props: [{ type: 'sball', r: 21, at: 'ankles', off: [0, -26] }],
    scene: [rect(100, 236, 240, 5, '#5f86ee', '#5f86ee', 2)],
    keys: [
      { cap: 'Hips high, heels on top of the ball, legs long', d: 1.3, hold: 0.3 },
      { la: [238, 46], ra: [236, 46], cap: 'Roll the ball in, keep the hips up', d: 1.3, hold: 0.5 }
    ]
  };

  A['half-ball-reach'] = {
    view: 'side', hl: ['nearleg', 'torso'],
    base: { la: [200, 29], lk: [1, 0], rk: [1, 0.2], lw: [6, -62], rw: [4, -62] },
    scene: [`<path d="M172 240 A28 28 0 0 1 228 240 Z" fill="#0f2f96" stroke="#ffffff" stroke-width="2.5"/>`],
    keys: [
      { hx: 200, hh: 124, ra: [216, 72], cap: 'Stand on the dome, knee up. Level hips', d: 0.9, hold: 0.4 },
      { hx: 178, hh: 114, t: 62, hd: -25, ra: [100, 74], rk: [0, -1], lw: [36, -48], rw: [34, -50], cap: 'Hinge and reach, free leg back like a see-saw', d: 1.4, hold: 0.6 }
    ]
  };

  /* ---------- DAILY ---------- */
  A['band-ham-raise'] = {
    view: 'side', hl: ['nearleg'],
    base: { hx: 190, hh: 12, t: -92, ra: [286, 8], rf: -90, rk: [0, 1], lk: [0, 1], lel: [0.2, 1], rel: [0.2, 1] },
    bands: [{ a: 'hands', b: 'la' }],
    scene: [rect(100, 236, 240, 5, '#5f86ee', '#5f86ee', 2)],
    keys: [
      { la: [286, 13], lf: -90, lwa: [170, 46], rwa: [172, 44], cap: 'Band around one foot, both legs long, other leg flat', d: 1.4, hold: 0.5 },
      { la: [206, 108], lf: 180, lwa: [164, 42], rwa: [166, 40], cap: 'Raise it with a straight knee, then let the band take it a little further', d: 1.7, hold: 1.2 }
    ]
  };

  A['band-march'] = {
    view: 'side', hl: ['lth', 'rth'],
    base: { hx: 200, hh: 100, la: [204, 4], ra: [198, 4], lk: [1, 0], rk: [1, 0], lw: [10, -34], rw: [-12, -34], lel: [-1, -0.2], rel: [-1, -0.2] },
    bands: [{ a: 'la', b: 'ra' }],
    keys: [
      { cap: 'Stand tall, band around both feet, ribs down', d: 0.6, hold: 0.3 },
      { la: [240, 58], lf: -18, lw: [-16, -30], rw: [18, -30], cap: 'Drive the knee to hip height against the band. Hold 2 seconds', d: 0.6, hold: 1.0 },
      { cap: 'Lower with control', d: 0.6, hold: 0.2 },
      { ra: [236, 58], rf: -18, lw: [18, -30], rw: [-16, -30], cap: 'Other side. Stay tall, no leaning back', d: 0.6, hold: 1.0 }
    ]
  };

  A['worlds-greatest'] = {
    view: 'side', hl: ['rth', 'torso'],
    base: { hx: 176, la: [246, 4], ra: [86, 14], rf: 70, lk: [0.2, 1], rk: [0, -1], lel: [-1, -0.4], rel: [-1, 0.2] },
    keys: [
      { hh: 46, t: 72, hd: -30, lwa: [230, 5], rwa: [242, 5], cap: 'Long lunge, both hands on the floor inside the front foot', d: 1.0, hold: 0.5 },
      { hh: 42, t: 80, hd: -30, lwa: [246, 10], rwa: [246, 5], cap: 'Sink the hips and drop the inside elbow toward the floor', d: 1.0, hold: 0.7 },
      { hh: 46, t: 64, hd: -78, lwa: [218, 136], lel: [-1, 0], rwa: [238, 5], cap: 'Rotate and reach to the ceiling. Eyes follow the hand', d: 1.0, hold: 1.1 }
    ]
  };

  // Top-view drills: adductor rock-back and the 90/90 lift-off
  (function () {
    const L = (pts, w, c, o) => `<polyline points="${pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o ? ' opacity="' + o + '"' : ''}/>`;
    const e = u => u * u * (3 - 2 * u);
    const head = (x, y) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="15.5" fill="#0f2f96"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="13" fill="#ffffff"/>`;
    const label = `<text x="200" y="26" text-anchor="middle" font-size="13" fill="#ffffff" font-family="Archivo, system-ui" font-weight="600">Seen from above</text>`;
    const limb = (pts, c) => L(pts, 15, '#0f2f96') + L(pts, 10, c);

    A['adductor-rockback'] = {
      view: 'top', keys: [{}], thumbT: 2.3,
      custom(time) {
        const cyc = 4.2, tt = time % cyc;
        let u, cap;
        if (tt < 0.8) { u = 0; cap = 'On hands and knees, one leg straight out to the side'; }
        else if (tt < 1.9) { u = e((tt - 0.8) / 1.1); cap = 'Rock your hips back toward your heel, back flat'; }
        else if (tt < 3.0) { u = 1; cap = 'Feel the inner thigh of the straight leg lengthen'; }
        else { u = 1 - e((tt - 3.0) / 1.2); cap = 'Rock forward to the start'; }
        const dy = 38 * u;
        const hip = [190, 140 + dy], sh = [190, 88 + dy * 0.8];
        let s = `<circle cx="200" cy="148" r="108" fill="#0f2f96" opacity=".45"/>` + label;
        s += limb([[sh[0] - 22, sh[1]], [170, 50]], '#ffffff') + limb([[sh[0] + 22, sh[1]], [210, 50]], '#ffffff');
        s += limb([[hip[0] - 13, hip[1]], [176, 172], [176, 232]], '#ffffff');
        s += limb([[hip[0] + 13, hip[1]], [318, 156]], '#ff6a0d');
        s += L([[318, 156], [320, 140]], 13, '#0f2f96') + L([[318, 156], [320, 140]], 8, '#ffffff');
        s += L([sh, hip], 42, '#0f2f96') + L([sh, hip], 36, '#ffffff');
        s += head(sh[0], sh[1] - 26);
        return { svg: s, cap, idx: u > 0.5 ? 1 : 0 };
      }
    };

    const pt = (o, len, deg) => [o[0] + len * Math.sin(deg * Math.PI / 180), o[1] - len * Math.cos(deg * Math.PI / 180)];
    A['hip-90-90-liftoff'] = {
      view: 'top', keys: [{}], thumbT: 2.2,
      custom(time) {
        const cyc = 4.4, tt = time % cyc;
        let u, cap;
        if (tt < 0.9) { u = 0; cap = 'Sit tall in 90/90, weight toward the front leg'; }
        else if (tt < 1.7) { u = e((tt - 0.9) / 0.8); cap = 'Lift the back foot. The knee stays down'; }
        else if (tt < 3.4) { u = 1; cap = 'Hold 2 seconds. Small lift, big effort'; }
        else { u = 1 - e((tt - 3.4) / 1.0); cap = 'Lower slowly'; }
        const H = [206, 150];
        const fk = pt(H, 52, 38), ff = pt(fk, 48, -78);
        const bk = pt(H, 52, -92), bf = pt(bk, 48, 180);
        const lifted = [bf[0] + 13 * u, bf[1] - 15 * u];
        let s = `<circle cx="200" cy="148" r="108" fill="#0f2f96" opacity=".45"/>` + label;
        s += limb([H, fk, ff], '#ffffff');
        s += L([bk, bf], 12, '#0a1a3a', (0.32 * u).toFixed(2));
        s += limb([H, bk], '#ff6a0d') + limb([bk, lifted], '#ff6a0d');
        s += `<circle cx="${lifted[0].toFixed(1)}" cy="${lifted[1].toFixed(1)}" r="${(7 + 3 * u).toFixed(1)}" fill="#ffffff" stroke="#0f2f96" stroke-width="2.5"/>`;
        s += `<ellipse cx="${H[0]}" cy="${H[1] - 6}" rx="32" ry="17" fill="#0f2f96"/><ellipse cx="${H[0]}" cy="${H[1] - 6}" rx="28" ry="13.5" fill="#ffffff"/>` + head(H[0], H[1] - 8);
        return { svg: s, cap, idx: u > 0.5 ? 1 : 0 };
      }
    };
  })();

  window.ANIMS = A;
})();
