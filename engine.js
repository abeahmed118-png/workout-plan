/* Figure animation engine. World coords: x right, h = height above the floor (y up).
   Draws a white figure on the blue rink floor; orange marks the muscles doing the work. */
(function () {
  const FLOOR = 240, T = 60, TH = 50, SH = 48, UA = 34, FA = 32, HR = 13, FT = 15;
  const R = Math.PI / 180;
  const C = { near: '#ffffff', far: '#a9c1f8', hl: '#ff6a0d', edge: '#0f2f96', ink: '#0a1a3a', soft: '#5f86ee', band: '#ffe066' };
  const DEF = {
    hx: 200, hh: 100, t: 0, hd: 0,
    la: [204, 4], ra: [196, 4], lf: 0, rf: 0,
    lk: [1, 0], rk: [1, 0],
    lw: [6, -62], rw: [2, -62], lel: [-0.3, -1], rel: [-0.3, -1], sx: 0
  };
  const GROUPS = {
    legs: ['lth', 'lsh', 'rth', 'rsh'], thighs: ['lth', 'rth'], shins: ['lsh', 'rsh'],
    arms: ['lua', 'lfa', 'rua', 'rfa'], core: ['torso'], nearleg: ['lth', 'lsh'],
    nearthigh: ['lth'], all: []
  };

  function ik(h, a, L1, L2, bend) {
    const dx = a[0] - h[0], dy = a[1] - h[1];
    const d = Math.hypot(dx, dy) || 0.001;
    const dd = Math.min(Math.max(d, Math.abs(L1 - L2) + 0.5), L1 + L2 - 0.4);
    const ang = Math.atan2(dy, dx);
    const A = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + dd * dd - L2 * L2) / (2 * L1 * dd))));
    const c1 = [h[0] + L1 * Math.cos(ang + A), h[1] + L1 * Math.sin(ang + A)];
    const c2 = [h[0] + L1 * Math.cos(ang - A), h[1] + L1 * Math.sin(ang - A)];
    const s1 = (c1[0] - h[0]) * bend[0] + (c1[1] - h[1]) * bend[1];
    const s2 = (c2[0] - h[0]) * bend[0] + (c2[1] - h[1]) * bend[1];
    return { mid: s1 >= s2 ? c1 : c2, end: [h[0] + dd * Math.cos(ang), h[1] + dd * Math.sin(ang)] };
  }

  /* wide = a figure seen from the front, drawn with shoulder and hip width. */
  function joints(o, wide) {
    const tr = o.t * R;
    const hip = [o.hx, o.hh];
    const sh = [o.hx + T * Math.sin(tr), o.hh + T * Math.cos(tr)];
    const hd = [sh[0] + (HR + 6) * Math.sin((o.t + o.hd) * R), sh[1] + (HR + 6) * Math.cos((o.t + o.hd) * R)];
    const px = Math.cos(tr), py = -Math.sin(tr);
    const sw = wide ? 15 : 0, hw = wide ? 9 : 0;
    const shL = [sh[0] - px * sw, sh[1] - py * sw], shR = [sh[0] + px * sw, sh[1] + py * sw];
    const hipL = [hip[0] - px * hw, hip[1] - py * hw], hipR = [hip[0] + px * hw, hip[1] + py * hw];
    const l = ik(hipL, o.la, TH, SH, o.lk), r = ik(hipR, o.ra, TH, SH, o.rk);
    const lwA = o.lwa || [sh[0] + o.lw[0], sh[1] + o.lw[1]];
    const rwA = o.rwa || [sh[0] + o.rw[0], sh[1] + o.rw[1]];
    const le = ik(shL, lwA, UA, FA, o.lel), re = ik(shR, rwA, UA, FA, o.rel);
    const toe = (a, f) => [a[0] + FT * Math.cos(f * R), a[1] - FT * Math.sin(f * R)];
    return {
      hip, sh, hd, shL, shR, hipL, hipR, lk: l.mid, la: l.end, rk: r.mid, ra: r.end,
      le: le.mid, lw: le.end, re: re.mid, rw: re.end,
      ltoe: toe(l.end, o.lf), rtoe: toe(r.end, o.rf)
    };
  }

  function anchor(name, j, off) {
    let p;
    switch (name) {
      case 'hands': p = [(j.lw[0] + j.rw[0]) / 2, (j.lw[1] + j.rw[1]) / 2]; break;
      case 'lw': p = j.lw; break; case 'rw': p = j.rw; break;
      case 'la': p = j.la; break; case 'ra': p = j.ra; break;
      case 'ankles': p = [(j.la[0] + j.ra[0]) / 2, (j.la[1] + j.ra[1]) / 2]; break;
      case 'lk': p = j.lk; break; case 'rk': p = j.rk; break;
      case 'hip': p = j.hip; break; case 'sh': p = j.sh; break;
      default: p = j.hip;
    }
    return [p[0] + (off ? off[0] : 0), p[1] + (off ? off[1] : 0)];
  }

  function resolve(ex, k) {
    const o = Object.assign({}, DEF, ex.base || {}, k);
    ['la', 'ra', 'lw', 'rw', 'lk', 'rk', 'lel', 'rel'].forEach(n => { o[n] = o[n].slice(); });
    const j = joints(o, ex.wide);
    o.props = (ex.props || []).map((p, i) => (k.pf && k.pf[i]) ? k.pf[i].slice() : anchor(p.at, j, p.off));
    o.bands = (ex.bands || []).map(b => [
      Array.isArray(b.a) ? b.a.slice() : anchor(b.a, j),
      Array.isArray(b.b) ? b.b.slice() : anchor(b.b, j)
    ]);
    return o;
  }

  const lerp = (a, b, u) => a + (b - a) * u;
  const lerpA = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));
  function mix(a, b, u) {
    const o = {};
    ['hx', 'hh', 't', 'hd', 'lf', 'rf', 'sx'].forEach(n => { o[n] = lerp(a[n], b[n], u); });
    ['la', 'ra', 'lw', 'rw'].forEach(n => { o[n] = lerpA(a[n], b[n], u); });
    ['lk', 'rk', 'lel', 'rel'].forEach(n => { o[n] = (u < 0.5 ? a : b)[n]; });
    o.lwa = (a.lwa && b.lwa) ? lerpA(a.lwa, b.lwa, u) : null;
    o.rwa = (a.rwa && b.rwa) ? lerpA(a.rwa, b.rwa, u) : null;
    o.props = a.props.map((p, i) => lerpA(p, b.props[i], u));
    o.bands = a.bands.map((bd, i) => [lerpA(bd[0], b.bands[i][0], u), lerpA(bd[1], b.bands[i][1], u)]);
    return o;
  }
  function normalize(o, wide) {
    const j = joints(o, wide);
    o.lwa = o.lwa || [j.sh[0] + o.lw[0], j.sh[1] + o.lw[1]];
    o.rwa = o.rwa || [j.sh[0] + o.rw[0], j.sh[1] + o.rw[1]];
    return o;
  }

  const ease = u => u * u * (3 - 2 * u);

  function prep(ex) {
    if (ex._keys) return ex._keys;
    ex._keys = ex.keys.map(k => normalize(resolve(ex, k), ex.wide));
    return ex._keys;
  }

  function sample(ex, time) {
    const keys = prep(ex), raw = ex.keys, n = keys.length;
    const segs = [];
    let total = 0;
    const last = ex.wrap ? n - 1 : n;
    for (let i = 0; i < last; i++) {
      const hold = raw[i].hold != null ? raw[i].hold : 0.15;
      const d = raw[i].d != null ? raw[i].d : 0.9;
      segs.push({ i, j: (i + 1) % n, hold, d, start: total });
      total += hold + d;
    }
    if (ex.wrap) total += raw[n - 1].hold != null ? raw[n - 1].hold : 0;
    const tt = ((time % total) + total) % total;
    let s = segs[segs.length - 1];
    for (const sg of segs) { if (tt >= sg.start && tt < sg.start + sg.hold + sg.d) { s = sg; break; } }
    const lastSeg = segs[segs.length - 1];
    if (ex.wrap && tt >= lastSeg.start + lastSeg.hold + lastSeg.d) {
      return { frame: keys[0], cap: raw[0].cap, idx: 0 };
    }
    const local = tt - s.start;
    let u = local <= s.hold ? 0 : (local - s.hold) / s.d;
    u = Math.min(1, Math.max(0, u));
    const ez = raw[s.i].e === 'lin' ? u : ease(u);
    const frame = mix(keys[s.i], keys[s.j], ez);
    return { frame, cap: u > 0.12 ? raw[s.j].cap : raw[s.i].cap, idx: u > 0.5 ? s.j : s.i };
  }

  const f1 = n => n.toFixed(1);
  const P = p => f1(p[0]) + ',' + f1(FLOOR - p[1]);
  function path(pts, w, c) {
    return `<polyline points="${pts.map(P).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  /* A limb is drawn as a dark edge first, then its coloured segments, so crossing limbs stay readable. */
  function limb(pts, w, cols) {
    let s = path(pts, w + 5, C.edge);
    for (let i = 0; i < pts.length - 1; i++) s += path([pts[i], pts[i + 1]], i === 2 ? w - 2 : w, cols[i]);
    return s;
  }

  function drawProp(p, pos) {
    const x = f1(pos[0]), y = f1(FLOOR - pos[1]);
    const r = p.r || 12;
    switch (p.type) {
      case 'ball':
        return `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.ink}" stroke="#fff" stroke-width="2.5"/><path d="M${f1(pos[0] - r)} ${y} Q${x} ${f1(FLOOR - pos[1] - r * 0.7)} ${f1(pos[0] + r)} ${y}" fill="none" stroke="#fff" stroke-width="1.5" opacity=".7"/>`;
      case 'sball':
        return `<circle cx="${x}" cy="${y}" r="${r}" fill="rgba(255,255,255,.2)" stroke="#fff" stroke-width="2.5"/>`;
      case 'kb':
        return `<path d="M${f1(pos[0] - 7)} ${f1(FLOOR - pos[1] - 6)} q7 -16 14 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="${x}" cy="${f1(FLOOR - pos[1] + 4)}" r="${r}" fill="${C.ink}" stroke="#fff" stroke-width="2.5"/>`;
      case 'db':
        return `<line x1="${f1(pos[0] - 9)}" y1="${y}" x2="${f1(pos[0] + 9)}" y2="${y}" stroke="#fff" stroke-width="3"/><rect x="${f1(pos[0] - 14)}" y="${f1(FLOOR - pos[1] - 7)}" width="7" height="14" rx="2" fill="${C.ink}" stroke="#fff" stroke-width="2"/><rect x="${f1(pos[0] + 7)}" y="${f1(FLOOR - pos[1] - 7)}" width="7" height="14" rx="2" fill="${C.ink}" stroke="#fff" stroke-width="2"/>`;
      case 'seat':
        return `<rect x="${f1(pos[0] - 15)}" y="${f1(FLOOR - pos[1] - 3)}" width="30" height="6" rx="3" fill="${C.soft}"/>`;
      case 'handle':
        return `<line x1="${x}" y1="${f1(FLOOR - pos[1] - 9)}" x2="${x}" y2="${f1(FLOOR - pos[1] + 9)}" stroke="${C.band}" stroke-width="5" stroke-linecap="round"/>`;
      case 'slider':
        return `<rect x="${f1(pos[0] - 13)}" y="${f1(FLOOR - pos[1] - 3)}" width="26" height="6" rx="3" fill="${C.band}" stroke="${C.edge}" stroke-width="2"/>`;
      case 'pad':
        return `<rect x="${f1(pos[0] - 4)}" y="${f1(FLOOR - pos[1] - 10)}" width="8" height="20" rx="4" fill="${C.soft}" stroke="#fff" stroke-width="1.5"/>`;
      default: return '';
    }
  }

  function render(ex, f) {
    const j = joints(f, ex.wide);
    const hl = new Set();
    (ex.hl || []).forEach(g => (GROUPS[g] || [g]).forEach(s => hl.add(s)));
    const front = ex.view === 'front';
    const farC = front ? C.near : C.far;
    const c = (name, far) => hl.has(name) ? C.hl : (far ? farC : C.near);
    let s = '';
    /* floor */
    s += `<rect x="-20" y="${FLOOR + 1}" width="440" height="40" fill="${C.edge}" opacity=".6"/>`;
    s += `<line x1="-20" y1="${FLOOR + 1}" x2="420" y2="${FLOOR + 1}" stroke="#fff" stroke-width="2.5" opacity=".9"/>`;
    if (ex.scroll) {
      const sp = ex.scroll;
      for (let x = -sp; x < 440; x += sp) {
        const xx = x + (f.sx % sp);
        s += `<line x1="${f1(xx)}" y1="${FLOOR + 7}" x2="${f1(xx)}" y2="${FLOOR + 15}" stroke="#fff" stroke-width="3" opacity=".45"/>`;
      }
    }
    /* contact shadow under whatever is near the floor */
    const low = [j.la, j.ra, j.ltoe, j.rtoe, j.hip, j.sh, j.lw, j.rw, j.lk, j.rk].filter(p => p[1] < 46);
    if (low.length) {
      const xs = low.map(p => p[0]);
      const x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs);
      s += `<ellipse cx="${f1((x0 + x1) / 2)}" cy="${FLOOR + 5}" rx="${f1(Math.max(16, (x1 - x0) / 2 + 12))}" ry="4" fill="${C.ink}" opacity=".28"/>`;
    }
    (ex.scene || []).forEach(sc => { s += sc; });
    f.bands.forEach(b => {
      s += `<line x1="${f1(b[0][0])}" y1="${f1(FLOOR - b[0][1])}" x2="${f1(b[1][0])}" y2="${f1(FLOOR - b[1][1])}" stroke="${C.edge}" stroke-width="7" stroke-linecap="round"/>`;
      s += `<line x1="${f1(b[0][0])}" y1="${f1(FLOOR - b[0][1])}" x2="${f1(b[1][0])}" y2="${f1(FLOOR - b[1][1])}" stroke="${C.band}" stroke-width="3.5" stroke-linecap="round"/>`;
    });
    /* far side */
    s += limb([j.hipR, j.rk, j.ra, j.rtoe], 9, [c('rth', 1), c('rsh', 1), farC]);
    s += limb([j.shR, j.re, j.rw], 7.5, [c('rua', 1), c('rfa', 1)]);
    /* torso + head */
    const tc = c('torso', 0);
    if (ex.wide) {
      const quad = [j.shL, j.shR, j.hipR, j.hipL].map(P).join(' ');
      s += `<polygon points="${quad}" fill="${C.edge}" stroke="${C.edge}" stroke-width="15" stroke-linejoin="round"/>`;
      s += `<polygon points="${quad}" fill="${tc}" stroke="${tc}" stroke-width="10" stroke-linejoin="round"/>`;
    } else {
      s += path([j.hip, j.sh], 17, C.edge) + path([j.hip, j.sh], 12, tc);
    }
    s += `<circle cx="${f1(j.hd[0])}" cy="${f1(FLOOR - j.hd[1])}" r="${HR + 2.5}" fill="${C.edge}"/><circle cx="${f1(j.hd[0])}" cy="${f1(FLOOR - j.hd[1])}" r="${HR}" fill="${C.near}"/>`;
    /* near side */
    s += limb([j.hipL, j.lk, j.la, j.ltoe], 10, [c('lth', 0), c('lsh', 0), C.near]);
    s += limb([j.shL, j.le, j.lw], 8, [c('lua', 0), c('lfa', 0)]);
    (ex.props || []).forEach((p, i) => { s += drawProp(p, f.props[i]); });
    return s;
  }

  function svgWrap(inner, box) {
    return `<svg viewBox="${box || '0 0 400 262'}" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
  }
  const THUMB = '40 22 320 236';

  window.Engine = {
    FLOOR, C, prep,
    thumb(ex) {
      if (ex.custom) return svgWrap(ex.custom(ex.thumbT || 0.2).svg, THUMB);
      const keys = prep(ex);
      return svgWrap(render(ex, keys[ex.thumb != null ? ex.thumb : 0]), THUMB);
    },
    frame(ex, time) {
      if (ex.custom) { const c = ex.custom(time); return { svg: svgWrap(c.svg), cap: c.cap, idx: c.idx || 0 }; }
      const r = sample(ex, time);
      return { svg: svgWrap(render(ex, r.frame)), cap: r.cap, idx: r.idx };
    }
  };
})();
