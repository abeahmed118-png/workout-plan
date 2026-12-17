/* Stick-figure animation engine. World coords: x right, h = height above floor (y up). */
(function () {
  const FLOOR = 240, T = 60, TH = 50, SH = 48, UA = 34, FA = 32, HR = 13, FT = 15;
  const R = Math.PI / 180;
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

  function joints(o) {
    const hip = [o.hx, o.hh];
    const sh = [o.hx + T * Math.sin(o.t * R), o.hh + T * Math.cos(o.t * R)];
    const hd = [sh[0] + (HR + 6) * Math.sin((o.t + o.hd) * R), sh[1] + (HR + 6) * Math.cos((o.t + o.hd) * R)];
    const l = ik(hip, o.la, TH, SH, o.lk), r = ik(hip, o.ra, TH, SH, o.rk);
    const lwA = o.lwa || [sh[0] + o.lw[0], sh[1] + o.lw[1]];
    const rwA = o.rwa || [sh[0] + o.rw[0], sh[1] + o.rw[1]];
    const le = ik(sh, lwA, UA, FA, o.lel), re = ik(sh, rwA, UA, FA, o.rel);
    const toe = (a, f) => [a[0] + FT * Math.cos(f * R), a[1] - FT * Math.sin(f * R)];
    return {
      hip, sh, hd, lk: l.mid, la: l.end, rk: r.mid, ra: r.end,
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
    // copy arrays so lerp never mutates source
    ['la', 'ra', 'lw', 'rw', 'lk', 'rk', 'lel', 'rel'].forEach(n => { o[n] = o[n].slice(); });
    const j = joints(o);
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
  // abs wrist targets: resolve to abs for any key that mixes rel/abs, so lerp is consistent
  function normalize(o) {
    const j = joints(o);
    o.lwa = o.lwa || [j.sh[0] + o.lw[0], j.sh[1] + o.lw[1]];
    o.rwa = o.rwa || [j.sh[0] + o.rw[0], j.sh[1] + o.rw[1]];
    return o;
  }

  const ease = u => u * u * (3 - 2 * u);

  function prep(ex) {
    if (ex._keys) return ex._keys;
    ex._keys = ex.keys.map(k => normalize(resolve(ex, k)));
    return ex._keys;
  }

  // Given time t (sec), return {frame, cap, idx}
  function sample(ex, time) {
    const keys = prep(ex), raw = ex.keys, n = keys.length;
    const period = ex.period || 0;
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
    if (ex.wrap && tt >= segs[segs.length - 1].start + segs[segs.length - 1].hold + segs[segs.length - 1].d) {
      return { frame: keys[0], cap: raw[0].cap, idx: 0 };
    }
    const local = tt - s.start;
    let u = local <= s.hold ? 0 : (local - s.hold) / s.d;
    u = Math.min(1, Math.max(0, u));
    const ez = raw[s.i].e === 'lin' ? u : ease(u);
    const frame = mix(keys[s.i], keys[s.j], ez);
    return { frame, cap: u > 0.12 ? raw[s.j].cap : raw[s.i].cap, idx: u > 0.5 ? s.j : s.i };
  }

  const COL = { near: '#eaf2f8', far: '#7b8fa3', hl: '#ff7a1a', prop: '#4cc9f0' };

  function seg(a, b, w, c) {
    return `<line x1="${a[0].toFixed(1)}" y1="${(FLOOR - a[1]).toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${(FLOOR - b[1]).toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  }
  const P = p => `${p[0].toFixed(1)},${(FLOOR - p[1]).toFixed(1)}`;

  function drawProp(p, pos) {
    const x = pos[0].toFixed(1), y = (FLOOR - pos[1]).toFixed(1);
    const r = p.r || 12;
    switch (p.type) {
      case 'ball':
        return `<circle cx="${x}" cy="${y}" r="${r}" fill="#c4521a" stroke="#ffb27a" stroke-width="2"/><path d="M${(pos[0] - r).toFixed(1)} ${y} Q${x} ${(FLOOR - pos[1] - r * 0.7).toFixed(1)} ${(pos[0] + r).toFixed(1)} ${y}" fill="none" stroke="#ffb27a" stroke-width="1.5"/>`;
      case 'sball':
        return `<circle cx="${x}" cy="${y}" r="${r}" fill="rgba(76,201,240,.22)" stroke="#4cc9f0" stroke-width="2.5"/>`;
      case 'kb':
        return `<path d="M${(pos[0] - 7).toFixed(1)} ${(FLOOR - pos[1] - 6).toFixed(1)} q7 -16 14 0" fill="none" stroke="#9aa9b8" stroke-width="4" stroke-linecap="round"/><circle cx="${x}" cy="${(FLOOR - pos[1] + 4).toFixed(1)}" r="${r}" fill="#2b3642" stroke="#9aa9b8" stroke-width="2.5"/>`;
      case 'db':
        return `<line x1="${(pos[0] - 9).toFixed(1)}" y1="${y}" x2="${(pos[0] + 9).toFixed(1)}" y2="${y}" stroke="#9aa9b8" stroke-width="3"/><rect x="${(pos[0] - 14).toFixed(1)}" y="${(FLOOR - pos[1] - 7).toFixed(1)}" width="7" height="14" rx="2" fill="#2b3642" stroke="#9aa9b8" stroke-width="2"/><rect x="${(pos[0] + 7).toFixed(1)}" y="${(FLOOR - pos[1] - 7).toFixed(1)}" width="7" height="14" rx="2" fill="#2b3642" stroke="#9aa9b8" stroke-width="2"/>`;
      case 'roller':
        return `<circle cx="${x}" cy="${y}" r="${r}" fill="#243445" stroke="#4cc9f0" stroke-width="2.5"/>`;
      case 'seat':
        return `<rect x="${(pos[0] - 15).toFixed(1)}" y="${(FLOOR - pos[1] - 3).toFixed(1)}" width="30" height="6" rx="3" fill="#3a4a5b"/>`;
      case 'handle':
        return `<line x1="${x}" y1="${(FLOOR - pos[1] - 9).toFixed(1)}" x2="${x}" y2="${(FLOOR - pos[1] + 9).toFixed(1)}" stroke="#4cc9f0" stroke-width="5" stroke-linecap="round"/>`;
      case 'pad':
        return `<rect x="${(pos[0] - 4).toFixed(1)}" y="${(FLOOR - pos[1] - 10).toFixed(1)}" width="8" height="20" rx="4" fill="#4cc9f0" opacity=".85"/>`;
      default: return '';
    }
  }

  function render(ex, f, opts) {
    opts = opts || {};
    const j = joints(f);
    const hl = new Set();
    (ex.hl || []).forEach(g => (GROUPS[g] || [g]).forEach(s => hl.add(s)));
    const front = ex.view === 'front';
    const nearC = COL.near, farC = front ? COL.near : COL.far;
    const c = (name, far) => hl.has(name) ? COL.hl : (far ? farC : nearC);
    let s = '';
    // floor + scrolling ticks
    s += `<line x1="0" y1="${FLOOR + 1}" x2="400" y2="${FLOOR + 1}" stroke="#2b3a49" stroke-width="3"/>`;
    if (ex.scroll) {
      const sp = ex.scroll;
      for (let x = -sp; x < 440; x += sp) {
        const xx = x + (f.sx % sp);
        s += `<line x1="${xx.toFixed(1)}" y1="${FLOOR + 8}" x2="${xx.toFixed(1)}" y2="${FLOOR + 16}" stroke="#2b3a49" stroke-width="3"/>`;
      }
    }
    (ex.scene || []).forEach(sc => { s += sc; });
    // bands behind figure
    f.bands.forEach(b => { s += `<line x1="${b[0][0].toFixed(1)}" y1="${(FLOOR - b[0][1]).toFixed(1)}" x2="${b[1][0].toFixed(1)}" y2="${(FLOOR - b[1][1]).toFixed(1)}" stroke="#4cc9f0" stroke-width="3" stroke-dasharray="${ex.bandDash || '0'}" stroke-linecap="round"/>`; });
    // far limbs
    s += seg(j.hip, j.rk, 9, c('rth', 1)) + seg(j.rk, j.ra, 9, c('rsh', 1)) + seg(j.ra, j.rtoe, 7, farC);
    s += seg(j.sh, j.re, 8, c('rua', 1)) + seg(j.re, j.rw, 7, c('rfa', 1));
    // torso
    s += seg(j.hip, j.sh, 12, c('torso', 0));
    // head
    s += `<circle cx="${j.hd[0].toFixed(1)}" cy="${(FLOOR - j.hd[1]).toFixed(1)}" r="${HR}" fill="${nearC}"/>`;
    // near limbs
    s += seg(j.hip, j.lk, 10, c('lth', 0)) + seg(j.lk, j.la, 10, c('lsh', 0)) + seg(j.la, j.ltoe, 8, nearC);
    s += seg(j.sh, j.le, 8, c('lua', 0)) + seg(j.le, j.lw, 7, c('lfa', 0));
    // joints
    [j.hip, j.lk, j.rk, j.sh].forEach(p => { s += `<circle cx="${p[0].toFixed(1)}" cy="${(FLOOR - p[1]).toFixed(1)}" r="3.2" fill="#0b1118" opacity=".55"/>`; });
    // props on top
    (ex.props || []).forEach((p, i) => { s += drawProp(p, f.props[i]); });
    return s;
  }

  function svgWrap(inner, vb) {
    return `<svg viewBox="${vb || '0 0 400 262'}" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">${inner}</svg>`;
  }

  window.Engine = {
    FLOOR,
    prep,
    thumb(ex) {
      if (ex.custom) return svgWrap(ex.custom(ex.thumbT || 0.2).svg);
      const keys = prep(ex);
      const idx = ex.thumb != null ? ex.thumb : 0;
      return svgWrap(render(ex, keys[idx]));
    },
    frame(ex, time) {
      if (ex.custom) { const c = ex.custom(time); return { svg: svgWrap(c.svg), cap: c.cap, idx: c.idx || 0 }; }
      const r = sample(ex, time);
      return { svg: svgWrap(render(ex, r.frame)), cap: r.cap, idx: r.idx };
    }
  };
})();
