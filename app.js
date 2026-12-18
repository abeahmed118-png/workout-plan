/* Hockey Prep. No build step, no dependencies. */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const EXMAP = {}; window.EX.forEach(e => { EXMAP[e.id] = e; });
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- storage ---------- */
  const KEY = 'ht-app-v1';
  let S;
  function load() {
    try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
    S.start = S.start || todayKey();
    S.season = S.season || 'pre';
    S.sets = S.sets || {}; S.done = S.done || {}; S.loads = S.loads || {};
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage blocked */ } }
  function pad(n) { return String(n).padStart(2, '0'); }
  function dkey(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function todayKey() { return window.__today || dkey(new Date()); }
  function parseKey(k) { const p = k.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
  function addDays(k, n) { const d = parseKey(k); d.setDate(d.getDate() + n); return dkey(d); }
  function daysTo(k) { return Math.round((parseKey(k) - parseKey(todayKey())) / 864e5); }
  function fmtDay(k) { const p = k.split('-').map(Number); return MONTHS[p[1] - 1] + ' ' + p[2]; }
  /* The season calendar decides the sets, the number of gym days and the rest days. */
  function phaseAt(k) {
    const s = window.SEASON;
    for (let i = 0; i < s.phases.length; i++) {
      if (k <= s.phases[i].to) return Object.assign({ i, from: i ? addDays(s.phases[i - 1].to, 1) : s.start }, s.phases[i]);
    }
    return Object.assign({ i: -1, from: addDays(s.phases[s.phases.length - 1].to, 1) }, s.after);
  }
  function curPhase() { return phaseAt(todayKey()); }
  function twoDay() { return !!curPhase().two || S.season === 'in'; }
  function countdown() {
    const ts = window.SEASON.tryouts, b = daysTo(window.SEASON.tournament);
    for (let i = 0; i < ts.length; i++) {
      const a = daysTo(ts[i]);
      if (a === 0) return 'Tryout ' + (i + 1) + ' of ' + ts.length + ' today';
      if (a > 0) return a + (a === 1 ? ' day' : ' days') + ' to tryout ' + (i + 1) + ' of ' + ts.length;
    }
    if (b > 0) return b + (b === 1 ? ' day' : ' days') + ' to the tournament';
    if (b === 0) return 'Tournament today';
    return 'Season done';
  }
  function mondayKey() { const d = parseKey(todayKey()); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return dkey(d); }
  function doneThisWeek(dayId) { const m = mondayKey(); return Object.keys(S.done).some(k => k >= m && S.done[k].indexOf(dayId) >= 0); }
  function doneToday(id) { return (S.done[todayKey()] || []).indexOf(id) >= 0; }
  function countThisWeek(id) { const m = mondayKey(); return Object.keys(S.done).filter(k => k >= m && S.done[k].indexOf(id) >= 0).length; }
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  function mmss(sec) { sec = Math.max(0, Math.round(sec)); return Math.floor(sec / 60) + ':' + pad(sec % 60); }

  /* ---------- plan helpers ---------- */
  function dayById(id) { return id === 'wu' ? window.WARMUP : id === 'daily' ? window.DAILY : window.DAYS.find(d => d.id === id); }
  const solo = id => id === 'wu' || id === 'daily';
  function dayItems(day) {
    let items = day.items;
    if (twoDay() && day.inSeason) {
      const keep = day.inSeason || [];
      items = day.items.filter(i => keep.indexOf(i.id) >= 0).concat(day.inSeasonExtra || []);
    }
    if (curPhase().run) items = items.map(it => it.id === 'bike-intervals' ? Object.assign({}, it, { id: 'run-intervals' }) : it);
    return items;
  }
  function visibleDays() { return twoDay() ? window.DAYS.filter(d => d.id !== 'd2') : window.DAYS; }
  function rxOf(it) {
    const ph = curPhase(), r = it.p[ph.level];
    if (!ph.half || it.fixed) return r;
    const o = Object.assign({}, r);
    if (o.rounds) o.rounds = Math.ceil(o.rounds / 2); else o.sets = Math.max(1, Math.ceil(o.sets / 2));
    return o;
  }
  function setCount(it) { const r = rxOf(it); return r.rounds ? 1 : r.sets; }
  function rxText(it) {
    const r = rxOf(it), ex = EXMAP[it.id];
    if (r.rounds) return r.rounds + ' rounds, ' + ex.timer.work + ' s on, ' + ex.timer.rest + ' s off';
    if (r.hold) return r.sets > 1 ? r.sets + ' × ' + r.hold + ' s' + (r.side ? ' / side' : '') : r.hold + ' s' + (r.side ? ' per side' : '');
    return r.sets > 1 ? r.sets + ' × ' + r.reps : r.reps;
  }
  function rxBig(it) {
    const r = rxOf(it);
    if (r.rounds) return r.rounds + ' rounds';
    if (r.hold) return r.hold + ' s' + (r.side ? ' / side' : '');
    return r.reps;
  }
  function dayMeta(d) {
    const n = dayItems(d).length;
    if (solo(d.id)) return n + ' moves, about ' + d.mins + ' minutes';
    const f = (twoDay() ? 0.7 : 1) * (curPhase().half ? 0.65 : 1);
    return n + ' moves, about ' + Math.max(15, Math.round(d.mins * f / 5) * 5) + ' minutes';
  }
  function setsKey(dayId, exId) { return todayKey() + '|' + dayId + '|' + exId; }
  function getSets(dayId, exId, n) { const a = S.sets[setsKey(dayId, exId)] || []; const out = []; for (let i = 0; i < n; i++) out.push(!!a[i]); return out; }
  function markSet(dayId, exId, i, n, val) { const a = getSets(dayId, exId, n); a[i] = val == null ? true : val; S.sets[setsKey(dayId, exId)] = a; save(); return a; }
  function logDone(dayId) {
    const t = todayKey(); S.done[t] = S.done[t] || [];
    if (S.done[t].indexOf(dayId) < 0) { S.done[t].push(dayId); save(); return true; }
    return false;
  }

  /* ---------- sound, haptics, wake lock ---------- */
  let ac = null;
  function beep(freq, ms, vol) {
    if (S.mute) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      const o = ac.createOscillator(), g = ac.createGain();
      o.frequency.value = freq; o.type = 'sine';
      g.gain.setValueAtTime(vol || 0.15, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + ms / 1000);
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + ms / 1000 + 0.02);
    } catch (e) { /* audio unavailable */ }
  }
  function chime() { beep(784, 180, 0.2); setTimeout(() => beep(1175, 420, 0.2), 170); }
  function buzz(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) { /* none */ } }
  let wake = null, wantWake = false;
  async function keepAwake(on) {
    wantWake = on;
    try {
      if (on && 'wakeLock' in navigator) wake = await navigator.wakeLock.request('screen');
      else if (!on && wake) { await wake.release(); wake = null; }
    } catch (e) { /* ignore */ }
  }

  /* ---------- timed sequences (rest, holds, intervals) ---------- */
  function Seq(phases, cb) {
    let idx = 0, end = 0, paused = false, leftP = 0, timer = null, lastWhole = -1, dead = false;
    function cue(ph) {
      if (ph.k === 'work') { beep(1000, 380, 0.22); buzz([300]); }
      else if (ph.k === 'rest') { beep(520, 320, 0.2); buzz([120, 80, 120]); }
    }
    function tick() {
      if (dead || paused) return;
      let left = (end - Date.now()) / 1000, moved = false;
      while (left <= 0) {
        idx++;
        if (idx >= phases.length) { api.stop(); if (cb.end) cb.end(); return; }
        end += phases[idx].sec * 1000; left = (end - Date.now()) / 1000; moved = true;
      }
      if (moved) { lastWhole = -1; cue(phases[idx]); if (cb.phase) cb.phase(phases[idx], idx); }
      const whole = Math.ceil(left);
      if (whole !== lastWhole) { lastWhole = whole; if (whole > 0 && whole <= 3) beep(720, 90, 0.12); }
      if (cb.tick) cb.tick(phases[idx], left, 1 - left / phases[idx].sec, idx);
    }
    const api = {
      start() { idx = 0; end = Date.now() + phases[0].sec * 1000; if (cb.phase) cb.phase(phases[0], 0); timer = setInterval(tick, 100); tick(); return api; },
      toggle() { if (paused) { paused = false; end = Date.now() + leftP; } else { paused = true; leftP = end - Date.now(); } return paused; },
      add(s) { end += s * 1000; phases[idx].sec += s; if (paused) leftP += s * 1000; tick(); },
      stop() { dead = true; clearInterval(timer); },
      get paused() { return paused; }
    };
    return api;
  }
  let seq = null;
  function killSeq() { if (seq) { seq.stop(); seq = null; } }

  function clockHTML(left) {
    const whole = Math.max(0, Math.ceil(left));
    const txt = whole >= 60 ? mmss(whole) : String(whole);
    return txt.split('').map(ch => ch === ':' ? '<i class="c">:</i>' : '<i>' + ch + '</i>').join('');
  }
  /* Paint one timer panel: big clock, a label, and the ball rolling along its rail. */
  function paintTimer(root, ph, left, frac) {
    if (!root) return;
    const c = $('[data-clock]', root), l = $('[data-label]', root), t = $('.track', root);
    const html = clockHTML(left);
    if (c && c._h !== html) { c._h = html; c.innerHTML = html; }
    if (l && ph.label && l.textContent !== ph.label) l.textContent = ph.label;
    if (t) t.style.setProperty('--p', Math.max(0, Math.min(1, frac)).toFixed(4));
  }
  const trackHTML = '<div class="track"><div class="tball"><span class="ball"></span></div></div>';
  const STATE = { ready: 'ready', work: 'go', rest: 'rest' };

  /* ---------- quick rest bar (when you tick sets on the list) ---------- */
  let restSeq = null;
  function startRest(sec) {
    if (!sec) return;
    if (restSeq) restSeq.stop();
    const bar = $('#restbar');
    bar.innerHTML = '<b class="rb-t" data-clock aria-label="Rest timer"></b>' + trackHTML + '<button data-act="addrest">Add 15 s</button><button data-act="skiprest">Skip</button>';
    bar.classList.add('on');
    restSeq = Seq([{ k: 'rest0', sec: sec }], {
      tick: (ph, left, frac) => paintTimer(bar, ph, left, frac),
      end: () => { chime(); buzz([200, 100, 200]); endRest(); }
    }).start();
  }
  function endRest() { if (restSeq) restSeq.stop(); restSeq = null; const b = $('#restbar'); b.classList.remove('on'); b.innerHTML = ''; }

  /* ---------- demo playback ---------- */
  const anim = { raf: 0, def: null, playing: true, slow: false };
  function stopAnim() { cancelAnimationFrame(anim.raf); anim.raf = 0; anim.def = null; }
  function playAnim(def, box, cap) {
    stopAnim(); anim.def = def; anim.playing = true;
    let last = performance.now(), t = 0, drawn = -1, lastCap = '';
    function loop(now) {
      if (anim.def !== def || !box.isConnected) return;
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (anim.playing) t += dt * (anim.slow ? 0.4 : 1);
      if (now - drawn > 30) {
        drawn = now;
        const f = window.Engine.frame(def, t);
        box.innerHTML = f.svg;
        if (cap && f.cap && f.cap !== lastCap) { lastCap = f.cap; cap.textContent = f.cap; }
      }
      anim.raf = requestAnimationFrame(loop);
    }
    anim.raf = requestAnimationFrame(loop);
  }
  function animOf(exId) { return window.ANIMS[EXMAP[exId].anim]; }
  function thumb(exId) { return window.Engine.thumb(animOf(exId)); }

  /* ---------- small pieces ---------- */
  const ball = '<span class="ball"></span>';
  function goBtn(label, attrs, cls) { return '<button class="go ' + (cls || '') + '" ' + attrs + '>' + ball + '<span class="lbl">' + esc(label) + '</span></button>'; }
  function goLink(label, href, cls) { return '<a class="go ' + (cls || '') + '" href="' + href + '">' + ball + '<span class="lbl">' + esc(label) + '</span></a>'; }
  function marks(days) {
    const n = days.filter(d => doneThisWeek(d.id)).length;
    return '<span class="marks" role="img" aria-label="' + n + ' of ' + days.length + ' sessions done this week">' +
      days.map(d => '<i class="mk' + (doneThisWeek(d.id) ? ' on' : '') + '"></i>').join('') + '</span>';
  }

  /* ---------- Train (home) ---------- */
  function homeView() {
    const days = visibleDays();
    const allDone = days.every(d => doneThisWeek(d.id));
    const next = days.find(d => !doneThisWeek(d.id)) || days[0];
    const resume = S.live && S.live.date === todayKey() && dayById(S.live.day) ? S.live : null;
    const ph = curPhase();
    const restDay = !!ph.rest && !resume;
    const hero = resume ? dayById(resume.day) : restDay ? window.DAILY : next;
    const first = dayItems(hero)[0];
    let h = '<header class="rink top-home"><div class="toprow"><span class="wk">' + countdown() + '</span>' + marks(days) + '</div>';
    h += '<h1 class="poster"><span class="dim">' + esc(restDay ? ph.name : hero.name) + '</span>' + esc(hero.title) + '</h1>';
    h += '<div class="stage" id="herostage" data-act="play" data-ex="' + first.id + '"></div>';
    h += '<p class="stagenote">First move: ' + esc(EXMAP[first.id].name.toLowerCase()) + '</p></header>';
    h += '<section class="pad">';
    if (resume) {
      h += '<p class="lede">You have a session in progress.</p>' + goLink('Resume ' + hero.name, '#/go/' + hero.id) +
        '<a class="plain" href="#/go/' + hero.id + '?new=1">Start it over</a>';
    } else if (restDay) {
      h += '<p class="lede">' + esc(ph.tip) + '</p>' + goLink(doneToday('daily') ? 'Run the daily hips again' : 'Start the daily hips', '#/go/daily');
    } else {
      h += '<p class="lede">' + (allDone ? 'Every session is done this week. Rest up, or run one again.' : esc(dayMeta(hero)) + ', after an 8 minute warm-up.') + '</p>' +
        goLink('Start ' + hero.name, '#/go/' + hero.id);
    }
    if (!restDay && !(resume && resume.day === 'daily')) h += '<a class="plain" href="#/go/daily">' + (doneToday('daily') ? 'Daily hips is done for today. Run it again' : 'Not a gym day? Do the ' + window.DAILY.mins + ' minute daily hips') + '</a>';
    h += '</section>';
    h += '<section><h2 class="pad-h">This week</h2><div class="roster">';
    days.forEach(d => {
      const done = doneThisWeek(d.id);
      h += '<a class="rrow" href="#/day/' + d.id + '"><span class="num">' + d.name.replace('Day ', '') + '</span><span class="rmid"><b>' + esc(d.title) + '</b><small>' + esc(dayMeta(d)) + '</small></span>' +
        '<span class="state">' + (done ? 'Done' : (d.id === next.id && !allDone ? 'Next' : '')) + '</span><i class="mk' + (done ? ' on' : '') + '"></i></a>';
    });
    const nd = countThisWeek('daily');
    h += '<a class="rrow" href="#/day/daily"><span class="num">D</span><span class="rmid"><b>Daily hips</b><small>' + esc(dayMeta(window.DAILY)) + (nd ? ', ' + nd + ' this week' : '') + '</small></span><span class="state">' + (doneToday('daily') ? 'Done today' : '') + '</span><i class="mk' + (doneToday('daily') ? ' on' : '') + '"></i></a>';
    h += '<a class="rrow" href="#/day/wu"><span class="num">W</span><span class="rmid"><b>Warm-up only</b><small>' + esc(dayMeta(window.WARMUP)) + '</small></span></a></div></section>';
    const nextPh = ph.i >= 0 ? phaseAt(addDays(ph.to, 1)) : null;
    h += '<section class="pad plan"><h2>Your season</h2><p class="lede"><b>' + esc(ph.name) + '</b>' + (ph.to ? (ph.from === ph.to ? ', today' : ', until ' + fmtDay(ph.to)) : '') + '</p>';
    h += '<p class="note">' + esc(ph.tip) + '</p>';
    if (nextPh) h += '<p class="note">Next: ' + esc(nextPh.name.toLowerCase()) + ', from ' + fmtDay(nextPh.from) + '.</p>';
    h += '<a class="plain" href="#/guide">See the whole road to ' + fmtDay(window.SEASON.tournament) + '</a>';
    if (ph.two) h += '<p class="note">This part of the season runs on two gym days: Day 1 and a shorter Day 3.</p>';
    else {
      h += '<div class="seg"><button class="' + (S.season === 'pre' ? 'on' : '') + '" data-act="season" data-v="pre" aria-pressed="' + (S.season === 'pre') + '">3 gym days</button><button class="' + (S.season === 'in' ? 'on' : '') + '" data-act="season" data-v="in" aria-pressed="' + (S.season === 'in') + '">2 gym days, game week</button></div>';
      if (S.season === 'in') h += '<p class="note">A game week keeps Day 1 and a shorter Day 3, with the adductor work moved across. Games supply the conditioning, so the intervals are dropped.</p>';
    }
    h += '</section>';
    return h;
  }

  /* ---------- one day ---------- */
  function dayView(id) {
    const d = dayById(id); if (!d) return notFound();
    const items = dayItems(d);
    const isWu = id === 'wu', isSolo = solo(id);
    let h = '<header class="rink top-sub"><a href="#/" class="back">Train</a><h1 class="poster sm">' + (isSolo ? '' : '<span class="dim">' + esc(d.name) + '</span>') + esc(d.title) + '</h1><p class="hsub">' + esc(d.focus) + '.' + (isSolo ? '' : ' ' + esc(curPhase().name) + '.') + '</p></header>';
    const inProgress = S.live && S.live.day === id && S.live.date === todayKey();
    h += '<section class="pad">';
    if (inProgress) h += goLink('Resume where you left off', '#/go/' + id) + '<a class="plain" href="#/go/' + id + '?new=1">Start it over</a>';
    else {
      h += goLink(isWu ? 'Start the warm-up' : id === 'daily' ? 'Start the daily session' : 'Start with the warm-up', '#/go/' + id + '?new=1');
      if (!isSolo) h += '<a class="plain" href="#/go/' + id + '?new=1&nowarm=1">Skip the warm-up and start</a>';
    }
    h += '</section><ol class="roster moves">';
    items.forEach((it, i) => {
      const ex = EXMAP[it.id], r = rxOf(it), n = setCount(it), sets = getSets(id, it.id, n);
      const last = S.loads[it.id] ? '<small>Last time: ' + esc(S.loads[it.id]) + '</small>' : '';
      h += '<li class="mrow"><a class="mlink" href="#/ex/' + it.id + '?day=' + id + '"><span class="num">' + (i + 1) + '</span><span class="thumb">' + thumb(it.id) + '</span><span class="rmid"><b>' + esc(ex.name) + '</b><span class="rx">' + esc(rxText(it)) + '</span>' + last + '</span></a><div class="setballs">';
      h += sets.map((v, k) => '<button class="sb' + (v ? ' on' : '') + '" data-act="set" data-day="' + id + '" data-ex="' + it.id + '" data-i="' + k + '" data-n="' + n + '" aria-pressed="' + v + '" aria-label="' + (r.rounds ? 'Intervals' : 'Set ' + (k + 1)) + (v ? ', done' : '') + '"><span>' + (n > 1 ? k + 1 : '') + '</span></button>').join('');
      if (r.rounds) h += '<a class="plain inl" href="#/timer?work=' + ex.timer.work + '&rest=' + ex.timer.rest + '&rounds=' + r.rounds + '&ex=' + it.id + '">Open the timer</a>';
      h += '</div></li>';
    });
    h += '</ol>';
    if (!isWu) h += '<section class="pad">' + (doneToday(id) ? '<p class="lede">Session logged today.</p>' : goBtn('Log this session as done', 'data-act="finish" data-day="' + id + '"', 'quiet')) + '</section>';
    return h;
  }

  /* ---------- one exercise ---------- */
  function coaching(ex) {
    let h = '<section class="sec"><h2>Set up</h2><ol class="steps">' + ex.setup.map(s => '<li>' + esc(s) + '</li>').join('') + '</ol></section>';
    h += '<section class="sec"><h2>How to do it</h2><ol class="steps">' + ex.steps.map(s => '<li>' + esc(s) + '</li>').join('') + '</ol></section>';
    h += '<section class="sec"><h2><i class="limb"></i>What you should feel</h2><ul class="dots">' + ex.feel.map(s => '<li>' + esc(s) + '</li>').join('') + '</ul><p class="note">Orange in the demo marks the muscles doing the work.</p></section>';
    h += '<section class="sec"><h2>Common mistakes</h2><ul class="x">' + ex.avoid.map(s => '<li>' + esc(s) + '</li>').join('') + '</ul></section>';
    h += '<section class="sec"><h2>Easier or harder</h2><p><b>Easier.</b> ' + esc(ex.easier) + '</p><p><b>Harder.</b> ' + esc(ex.harder) + '</p></section>';
    return h;
  }
  function exView(id, q) {
    const ex = EXMAP[id]; if (!ex) return notFound();
    const dayId = q.get('day'), day = dayId ? dayById(dayId) : null;
    const it = day ? dayItems(day).concat(day.items, day.inSeasonExtra || []).find(x => x.id === id) : null;
    let h = '<header class="rink top-sub"><a href="' + (day ? '#/day/' + dayId : '#/library') + '" class="back">' + (day ? esc(day.name) : 'Moves') + '</a><h1 class="poster sm">' + esc(ex.name) + '</h1>';
    h += '<div class="stage" id="animsvg" data-act="play"></div><p class="cap" id="animcap"></p>';
    h += '<div class="stagectl"><button class="pill" data-act="play" id="playbtn">Pause</button><button class="pill' + (anim.slow ? ' on' : '') + '" data-act="slow" aria-pressed="' + anim.slow + '">Slow motion</button></div></header>';
    h += '<section class="pad">';
    if (it) {
      const r = rxOf(it);
      h += '<p class="rxline"><b>' + esc(rxText(it)) + '</b>' + (ex.rest ? 'Rest ' + ex.rest + ' seconds between sets.' : (r.rounds ? esc(ex.roundNote || 'Go all out on every round.') : 'No rest needed.')) + '</p>';
      if (r.rounds) h += goLink('Open the interval timer', '#/timer?work=' + ex.timer.work + '&rest=' + ex.timer.rest + '&rounds=' + r.rounds + '&ex=' + id, 'quiet');
    }
    h += '<p>' + esc(ex.why) + '</p><p class="note">You need: ' + esc(ex.equip.toLowerCase()) + '.' + (ex.from ? ' Drill from ' + esc(ex.from) + '.' : '') + '</p></section>';
    h += '<div class="pad-x">' + coaching(ex) + '<section class="sec"><h2>Your load</h2><label class="note" for="loadin">Note what you used, so you can beat it next time.</label><input id="loadin" class="txt" type="text" placeholder="35 lb for 8, 8, 7" value="' + esc(S.loads[id] || '') + '" data-ex="' + id + '"></section></div>';
    return h;
  }

  /* ---------- Moves (library) ---------- */
  function libraryView() {
    const groups = [['Warm-up', window.WARMUP.items.map(i => i.id)], ['Daily hips', window.DAILY.items.map(i => i.id)]];
    window.DAYS.forEach(d => groups.push([d.name + ', ' + d.title.toLowerCase(), d.items.map(i => i.id)]));
    groups.push(['Other moves you can swap in', window.EXTRAS || []]);
    const seen = {};
    let h = '<header class="rink top-sub"><h1 class="poster sm">Moves</h1><p class="hsub">Every exercise in the plan, with its demo and coaching.</p></header>';
    h += '<section class="pad"><label class="vh" for="filter">Search moves</label><input id="filter" class="txt" type="search" placeholder="Search moves"></section>';
    groups.forEach(g => {
      const ids = g[1].filter(i => { if (seen[i]) return false; seen[i] = 1; return true; });
      if (!ids.length) return;
      h += '<section class="grp"><h2 class="pad-h">' + esc(g[0]) + '</h2><div class="roster">' + ids.map(i => {
        const ex = EXMAP[i];
        return '<a class="rrow exrow" data-name="' + esc((ex.name + ' ' + ex.tag + ' ' + ex.equip).toLowerCase()) + '" href="#/ex/' + i + '"><span class="thumb">' + thumb(i) + '</span><span class="rmid"><b>' + esc(ex.name) + '</b><small>' + esc(ex.tag) + '</small></span></a>';
      }).join('') + '</div></section>';
    });
    h += '<p class="pad note" id="nomatch" hidden>No move matches that. Try a muscle or a piece of equipment, like band or glute.</p>';
    return h;
  }

  /* ---------- Guide ---------- */
  function guideView() {
    let h = '<header class="rink top-sub"><h1 class="poster sm">Guide</h1><p class="hsub">How to run the plan.</p></header><div class="pad-x first">';
    h += '<section class="sec"><h2>Weekly rhythm</h2><p>Three sessions a week with at least a day between them. Monday, Wednesday and Friday works well. Each one starts with the 8 minute warm-up and runs 45 to 55 minutes. On the other days, do the daily hips session.</p></section>';
    h += '<section class="sec"><h2>Daily hips</h2><p>Ten minutes at home with a mini band. It runs active mobility first, then activation, so your hips get the range and then learn to use it. The drills come from Don Zerio and Dr. Mat Frankel. On gym days the warm-up covers similar ground, so you can skip it.</p><p class="note">It is all controlled movement with no long holds, so it also works before a game. Stop any drill that pinches at the front of the hip or hurts in the groin.</p></section>';
    const cur = curPhase();
    h += '<section class="sec"><h2>The road to ' + fmtDay(window.SEASON.tournament) + '</h2><p>The app follows this calendar on its own. Tryouts are on ' + window.SEASON.tryouts.map(fmtDay).join(', ').replace(/, ([^,]*)$/, ' and $1') + ', and the tournament is on ' + fmtDay(window.SEASON.tournament) + '.</p><ol class="road">';
    window.SEASON.phases.forEach((p, k) => {
      const from = k ? addDays(window.SEASON.phases[k - 1].to, 1) : window.SEASON.start;
      const what = p.rest ? 'No gym, daily hips only' : (p.two ? 'Two gym days' : 'Three gym days') + (p.half ? ', half the sets' : '') + (p.run ? ', running on Day 3' : '');
      h += '<li class="' + (cur.i === k ? 'now' : (p.to < todayKey() ? 'past' : '')) + '"><span class="when">' + (from === p.to ? fmtDay(from) : fmtDay(from) + ' to ' + fmtDay(p.to)) + '</span><b>' + esc(p.name) + (cur.i === k ? ' (now)' : '') + '</b><small>' + what + '</small></li>';
    });
    h += '</ol><p class="note">If a date moves, the calendar can be shifted to match.</p></section>';
    h += '<section class="sec"><h2>How hard to go</h2><ul class="dots"><li><b>Strength lifts.</b> Stop with 1 to 3 good reps left. Never grind a rep.</li><li><b>Power moves.</b> Band presses, hops, jumps, swings and slams go at full speed with long rests. End the set the moment you slow down.</li><li><b>Conditioning.</b> Go all out on the work interval. If your output collapses in the last rounds, do one round fewer next time.</li></ul></section>';
    h += '<section class="sec"><h2>Game weeks</h2><p>In a week with a lot of hockey, switch to 2 gym days under Your season on the Train screen. It keeps Day 1 and a shorter Day 3, and drops the intervals, because games supply the conditioning.</p></section>';
    h += '<section class="sec"><h2>Safety</h2><ul class="x"><li>Sharp pain, a pinch at the front of the hip, or pain in the groin means stop that exercise.</li><li>Hops and jumps need a floor that is not slippery, and fresh legs.</li><li>Check bands for nicks and tug the anchor before every band move.</li></ul><p class="note">This is general training information, not medical advice. With an injury or a health concern, see a physio or doctor first.</p></section>';
    h += '<section class="sec"><h2>Sound</h2><p>Timers beep for the last 3 seconds and when a phase changes.</p><div class="seg"><button class="' + (!S.mute ? 'on' : '') + '" data-act="mute" data-v="0" aria-pressed="' + !S.mute + '">Sound on</button><button class="' + (S.mute ? 'on' : '') + '" data-act="mute" data-v="1" aria-pressed="' + !!S.mute + '">Sound off</button></div></section>';
    h += '<section class="sec"><h2>Add it to your home screen</h2><p><b>iPhone.</b> In Safari, tap Share, then Add to Home Screen.</p><p><b>Android.</b> In Chrome, open the menu, then Install app.</p><p class="note">Once installed it works offline. Your progress stays on this phone.</p></section>';
    h += '<section class="sec"><h2>Sources</h2><ul class="src">' + window.SOURCES.map(s => '<li><a href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + esc(s[0]) + '</a></li>').join('') + '</ul></section>';
    h += '<section class="sec"><h2>Your data</h2><p class="note">Sets, loads and your week are stored only on this phone.</p><div id="resetbox"><button class="go quiet" data-act="reset">' + ball + '<span class="lbl">Erase my progress</span></button></div></section></div>';
    return h;
  }

  function notFound() { return '<header class="rink top-sub"><h1 class="poster sm">Nothing here</h1><p class="hsub">That page does not exist.</p></header><section class="pad">' + goLink('Go to Train', '#/') + '</section>'; }

  /* ---------- Timer ---------- */
  function timerView(q) {
    const work = parseInt(q.get('work') || '30', 10), rst = parseInt(q.get('rest') || '60', 10), rounds = parseInt(q.get('rounds') || '8', 10);
    const exId = q.get('ex');
    let h = '<header class="rink top-sub"><h1 class="poster sm">Interval timer</h1><p class="hsub">' + (exId && EXMAP[exId] ? esc(EXMAP[exId].name) + '.' : 'Work and rest rounds.') + '</p></header>';
    h += '<section class="tm" id="tm" data-state="ready"><p class="tlabel" data-label>Set your rounds, then start</p><div class="clock" data-clock>' + clockHTML(work) + '</div>' + trackHTML + '</section>';
    h += '<section class="pad"><div class="tfields"><label>Work, seconds<input id="tw" class="txt" type="number" inputmode="numeric" min="5" max="300" value="' + work + '"></label><label>Rest, seconds<input id="tr" class="txt" type="number" inputmode="numeric" min="0" max="300" value="' + rst + '"></label><label>Rounds<input id="tn" class="txt" type="number" inputmode="numeric" min="1" max="30" value="' + rounds + '"></label></div>';
    h += goBtn('Start the timer', 'data-act="tstart" id="tstartbtn"') + '<button class="plainbtn" data-act="treset">Reset</button><p class="note">A 5 second countdown comes first. The screen stays awake while it runs.</p></section>';
    return h;
  }
  function intervalPhases(work, rest, rounds) {
    const p = [{ k: 'ready', sec: 5, label: 'Get ready' }];
    for (let i = 1; i <= rounds; i++) {
      p.push({ k: 'work', sec: work, label: 'Go. Round ' + i + ' of ' + rounds });
      if (i < rounds && rest > 0) p.push({ k: 'rest', sec: rest, label: 'Easy. ' + (rounds - i) + (rounds - i === 1 ? ' round' : ' rounds') + ' to go' });
    }
    return p;
  }
  function timerStart() {
    const btn = $('#tstartbtn .lbl');
    if (seq) { btn.textContent = seq.toggle() ? 'Resume' : 'Pause'; return; }
    const w = Math.max(5, parseInt($('#tw').value, 10) || 30), r = Math.max(0, parseInt($('#tr').value, 10) || 0), n = Math.max(1, parseInt($('#tn').value, 10) || 1);
    endRest(); beep(660, 60, 0.05); keepAwake(true);
    const root = $('#tm');
    btn.textContent = 'Pause';
    seq = Seq(intervalPhases(w, r, n), {
      phase: ph => { root.dataset.state = STATE[ph.k]; },
      tick: (ph, left, frac) => paintTimer(root, ph, left, frac),
      end: () => {
        seq = null; chime(); buzz([300, 100, 300]); keepAwake(false);
        root.dataset.state = 'ready'; $('[data-label]', root).textContent = 'Done. ' + n + (n === 1 ? ' round' : ' rounds') + ' finished';
        const c = $('[data-clock]', root); c._h = ''; c.innerHTML = clockHTML(0); btn.textContent = 'Start the timer';
      }
    }).start();
  }

  /* ---------- guided workout ---------- */
  let live = null, plTick = 0;
  function buildSteps(dayId, warm) {
    const steps = [];
    if (warm && !solo(dayId)) window.WARMUP.items.forEach(it => steps.push({ it, day: 'wu' }));
    dayItems(dayById(dayId)).forEach(it => steps.push({ it, day: dayId }));
    return steps;
  }
  function saveLive() {
    S.live = live && live.mode !== 'done' ? { day: live.day, warm: live.warm, i: live.i, set: live.set, t0: live.t0, done: live.done, date: todayKey() } : null;
    save();
  }
  function enterLive(dayId, q) {
    if (!dayById(dayId)) return false;
    const fresh = q.get('new') === '1';
    if (!fresh && live && live.day === dayId && live.mode !== 'done') { if (live.mode !== 'work') live.mode = 'work'; return true; }
    const sv = S.live;
    if (!fresh && sv && sv.day === dayId && sv.date === todayKey()) {
      live = { day: dayId, warm: sv.warm, steps: buildSteps(dayId, sv.warm), i: sv.i, set: sv.set, t0: sv.t0, done: sv.done || 0, mode: 'work' };
      if (live.i >= live.steps.length) { live.i = 0; live.set = 0; }
    } else {
      const warm = q.get('nowarm') !== '1';
      live = { day: dayId, warm, steps: buildSteps(dayId, warm), i: 0, set: 0, t0: Date.now(), done: 0, mode: 'work' };
    }
    saveLive();
    return true;
  }
  function stepInfo(i) {
    const st = live.steps[i], block = live.steps.filter(s => s.day === st.day);
    const d = dayById(st.day);
    return { st, ex: EXMAP[st.it.id], n: setCount(st.it), rx: rxOf(st.it), where: (solo(st.day) ? d.title : d.name) + ', move ' + (block.indexOf(st) + 1) + ' of ' + block.length };
  }
  function playerTop(exId, showCap) {
    const segs = live.steps.map((s, k) => {
      const n = setCount(s.it);
      const f = k < live.i ? 1 : (k === live.i ? live.set / n : 0);
      return '<i style="--f:' + f.toFixed(3) + '"></i>';
    }).join('');
    return '<div class="rink pl-top"><div class="pl-bar"><button class="pl-x" data-act="pl-exit" aria-label="Leave the workout">' +
      '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></button>' +
      '<div class="segs" role="img" aria-label="Move ' + (live.i + 1) + ' of ' + live.steps.length + '">' + segs + '</div><span class="pl-clock" id="plclock">' + mmss((Date.now() - live.t0) / 1000) + '</span></div>' +
      '<div class="stage" id="animsvg" data-act="play"></div>' +
      '<p class="cap" id="animcap"' + (showCap ? '' : ' hidden') + '></p></div>';
  }
  function subBtns(list) { return '<div class="pl-sub">' + list.map(b => '<button data-act="' + b[0] + '">' + b[1] + '</button>').join('') + '</div>'; }
  function setBalls(n, done) { let s = '<div class="pl-balls" role="img" aria-label="' + done + ' of ' + n + ' sets done">'; for (let k = 0; k < n; k++) s += '<i class="' + (k < done ? 'on' : '') + '"></i>'; return s + '</div>'; }

  function drawPlayer() {
    stopAnim(); killSeq();
    document.body.classList.add('playing');
    const view = $('#view');
    if (live.mode === 'done') { drawDone(view); return; }
    const { st, ex, n, rx, where } = stepInfo(live.i);
    const lastSet = live.set + 1 >= n, lastStep = live.i + 1 >= live.steps.length;
    let state = 'work', body = '', actions = '', demo = st.it.id;

    if (live.mode === 'rest') {
      state = 'rest';
      const sameMove = live.set > 0;
      const nextLine = sameMove ? 'Next: set ' + (live.set + 1) + ' of ' + n + ', ' + rxBig(st.it) : 'Next: ' + ex.name.toLowerCase() + ', ' + rxText(st.it);
      body = '<p class="tlabel" data-label>Rest</p><div class="clock" data-clock>' + clockHTML(live.restSec) + '</div>' + trackHTML + '<p class="pl-next">' + esc(nextLine) + '</p>';
      actions = goBtn('Skip the rest', 'data-act="pl-skiprest"') + subBtns([['pl-add', 'Add 15 seconds'], ['pl-how', 'How to do it']]);
    } else if (live.mode === 'timer') {
      state = 'ready';
      body = '<p class="pl-block">' + esc(ex.name) + '</p><p class="tlabel" data-label>Get ready</p><div class="clock" data-clock>' + clockHTML(5) + '</div>' + trackHTML;
      actions = goBtn('Pause', 'data-act="pl-pause" id="plpause"') + subBtns([['pl-endtimer', 'End the timer'], ['pl-how', 'How to do it']]);
    } else {
      const timed = rx.hold || rx.rounds;
      body = '<p class="pl-block">' + esc(where) + '</p><h1 class="pl-name">' + esc(ex.name) + '</h1>' +
        '<div class="pl-rx"><span class="pl-big">' + esc(rxBig(st.it)) + '</span>' + (n > 1 ? '<span class="pl-set">Set ' + (live.set + 1) + ' of ' + n + '</span>' : (rx.rounds ? '<span class="pl-set">' + ex.timer.work + ' s hard, ' + ex.timer.rest + ' s easy</span>' : '')) + '</div>' +
        (n > 1 ? setBalls(n, live.set) : '') +
        '<p class="pl-feel"><i class="limb"></i>Feel it in ' + esc(ex.target) + '.</p>' +
        (ex.setNotes && ex.setNotes[live.set] ? '<p class="pl-note">' + esc(ex.setNotes[live.set]) + '</p>' : '');
      if (!timed && !solo(st.day)) body += '<label class="pl-load"><span>Load</span><input id="loadin" class="txt" type="text" placeholder="' + esc(S.loads[st.it.id] ? 'Last time: ' + S.loads[st.it.id] : 'Optional, like 35 lb') + '" value="" data-ex="' + st.it.id + '" data-keep="1"></label>';
      const after = lastSet && lastStep ? 'finish' : (ex.rest > 0 ? 'start rest' : (lastSet ? 'next move' : 'next set'));
      if (timed) {
        actions = goBtn(rx.rounds ? 'Start the intervals' : 'Start the ' + rx.hold + ' second timer', 'data-act="pl-timer"') + subBtns([['pl-back', 'Back'], ['pl-how', 'How to do it'], ['pl-done', 'Mark done']]);
      } else {
        actions = goBtn('Done, ' + after, 'data-act="pl-done"') + subBtns([['pl-back', 'Back'], ['pl-how', 'How to do it'], ['pl-skip', 'Skip move']]);
      }
    }
    view.innerHTML = '<div class="pl" data-state="' + state + '">' + playerTop(demo, live.mode === 'work') + '<div class="pl-body">' + body + '</div><div class="pl-actions">' + actions + '</div></div>';
    window.scrollTo(0, 0);
    playAnim(animOf(demo), $('#animsvg'), $('#animcap'));

    const root = $('.pl');
    if (live.mode === 'rest') {
      seq = Seq([{ k: 'rest0', sec: live.restSec, label: 'Rest' }], {
        tick: (ph, left, frac) => paintTimer(root, ph, left, frac),
        end: () => { seq = null; chime(); buzz([200, 100, 200]); live.mode = 'work'; drawPlayer(); }
      }).start();
    } else if (live.mode === 'timer') {
      const verb = ex.verb || 'Hold';
      const sides = ex.sides || [verb + ', first side', verb + ', second side'];
      let phases;
      if (rx.rounds) phases = intervalPhases(ex.timer.work, ex.timer.rest, rx.rounds);
      else {
        phases = [{ k: 'ready', sec: 5, label: 'Get into position' }, { k: 'work', sec: rx.hold, label: rx.side ? sides[0] : verb }];
        if (rx.side) phases.push({ k: 'ready', sec: 5, label: ex.sides ? 'Change over' : 'Switch sides' }, { k: 'work', sec: rx.hold, label: sides[1] });
      }
      seq = Seq(phases, {
        phase: ph => { root.dataset.state = STATE[ph.k]; },
        tick: (ph, left, frac) => paintTimer(root, ph, left, frac),
        end: () => { seq = null; chime(); buzz([300, 100, 300]); completeSet(); }
      }).start();
    }
  }

  function completeSet() {
    const { st, ex, n } = stepInfo(live.i);
    markSet(st.day, st.it.id, live.set, n); live.done++;
    if (live.set + 1 >= n) { live.i++; live.set = 0; } else live.set++;
    if (live.i >= live.steps.length) { finishLive(); return; }
    live.mode = ex.rest > 0 ? 'rest' : 'work'; live.restSec = ex.rest;
    saveLive(); drawPlayer();
  }
  function finishLive() {
    live.mode = 'done'; live.secs = (Date.now() - live.t0) / 1000;
    if (live.day !== 'wu') logDone(live.day);
    saveLive(); chime(); buzz([200, 80, 200, 80, 400]);
    drawPlayer();
  }
  function drawDone(view) {
    const d = dayById(live.day), days = visibleDays();
    const nWeek = days.filter(x => doneThisWeek(x.id)).length;
    view.innerHTML = '<div class="pl done rink"><canvas id="balls" aria-hidden="true"></canvas><div class="done-in"><h1 class="poster">' + esc(solo(d.id) ? d.title : d.name) + ' done</h1>' +
      '<dl class="stats"><div><dt>Time</dt><dd>' + mmss(live.secs) + '</dd></div><div><dt>Sets finished</dt><dd>' + live.done + '</dd></div>' +
      (d.id === 'wu' ? '' : d.id === 'daily' ? '<div><dt>Daily sessions this week</dt><dd>' + countThisWeek('daily') + '</dd></div>' : '<div><dt>Sessions this week</dt><dd>' + nWeek + ' of ' + days.length + '</dd></div>') + '</dl>' +
      '<p class="done-note">One ball for every set you finished.</p>' + goLink('Back to Train', '#/', 'light') + '</div></div>';
    window.scrollTo(0, 0);
    dropBalls($('#balls'), Math.max(1, Math.min(60, live.done)));
  }
  function plBack() {
    if (live.set > 0) live.set--;
    else if (live.i > 0) { live.i--; live.set = setCount(live.steps[live.i].it) - 1; }
    live.mode = 'work'; saveLive(); drawPlayer();
  }
  function plSkip() {
    live.i++; live.set = 0;
    if (live.i >= live.steps.length) { finishLive(); return; }
    live.mode = 'work'; saveLive(); drawPlayer();
  }

  /* One orange ball per finished set, dropped onto the floor. */
  function dropBalls(cv, n) {
    if (!cv) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight, r = 14, floor = H - 22;
    cv.width = W * dpr; cv.height = H * dpr;
    const c = cv.getContext('2d'); c.scale(dpr, dpr);
    const bs = [];
    for (let i = 0; i < n; i++) bs.push({ x: r + Math.random() * (W - 2 * r), y: -r - i * 46 - Math.random() * 60, vx: (Math.random() - 0.5) * 160, vy: 0, a: Math.random() * 6 });
    function draw() {
      c.clearRect(0, 0, W, H);
      c.fillStyle = 'rgba(15,47,150,.6)'; c.fillRect(0, floor, W, H - floor);
      c.fillStyle = 'rgba(255,255,255,.9)'; c.fillRect(0, floor - 1, W, 2.5);
      for (const b of bs) {
        c.save(); c.translate(b.x, b.y); c.rotate(b.a);
        c.beginPath(); c.arc(0, 0, r, 0, 6.2832); c.fillStyle = '#ff6a0d'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = '#0a1a3a'; c.stroke();
        c.beginPath(); c.arc(0, 0, r - 5, -2.2, -0.6); c.lineWidth = 2; c.strokeStyle = 'rgba(10,26,58,.55)'; c.stroke();
        c.restore();
      }
    }
    if (reduced) { bs.forEach((b, i) => { b.x = r + 2 + (i * (2 * r + 2)) % Math.max(1, W - 2 * r); b.y = floor - r - Math.floor(i * (2 * r + 2) / Math.max(1, W - 2 * r)) * (2 * r); }); draw(); return; }
    const t0 = performance.now(); let last = t0;
    function step(now) {
      if (!cv.isConnected) return;
      const dt = Math.min(0.03, (now - last) / 1000); last = now;
      for (const b of bs) {
        b.vy += 2000 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.vx * dt / r;
        if (b.x < r) { b.x = r; b.vx = Math.abs(b.vx) * 0.7; }
        if (b.x > W - r) { b.x = W - r; b.vx = -Math.abs(b.vx) * 0.7; }
        if (b.y > floor - r) { b.y = floor - r; b.vy = Math.abs(b.vy) < 120 ? 0 : -b.vy * 0.5; b.vx *= 0.96; }
      }
      for (let k = 0; k < 2; k++) for (let i = 0; i < bs.length; i++) for (let j = i + 1; j < bs.length; j++) {
        const a = bs[i], b = bs[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
        if (d > 0 && d < 2 * r) {
          const nx = dx / d, ny = dy / d, push = (2 * r - d) / 2;
          a.x -= nx * push; a.y -= ny * push; b.x += nx * push; b.y += ny * push;
          const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (rv < 0) { const imp = rv * 0.75; a.vx += imp * nx; a.vy += imp * ny; b.vx -= imp * nx; b.vy -= imp * ny; }
        }
      }
      for (const b of bs) if (b.y > floor - r) b.y = floor - r;
      draw();
      if (now - t0 < 9000) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- how-to sheet ---------- */
  function openSheet(exId) {
    const ex = EXMAP[exId], sh = $('#sheet');
    sh.innerHTML = '<div class="bg" data-act="sheet-close"></div><div class="card" role="dialog" aria-modal="true" aria-label="' + esc(ex.name) + '"><div class="sheet-head"><h2>' + esc(ex.name) + '</h2><button class="pill dark" data-act="sheet-close">Close</button></div>' + coaching(ex) + '</div>';
    sh.classList.add('on');
    const b = $('.sheet-head button', sh); if (b) b.focus();
  }
  function closeSheet() { const sh = $('#sheet'); sh.classList.remove('on'); sh.innerHTML = ''; }

  /* ---------- router ---------- */
  function parseHash() {
    const raw = location.hash.replace(/^#/, '') || '/';
    const cut = raw.indexOf('?');
    return { parts: (cut < 0 ? raw : raw.slice(0, cut)).split('/').filter(Boolean), q: new URLSearchParams(cut < 0 ? '' : raw.slice(cut + 1)) };
  }
  function route() {
    stopAnim(); killSeq(); closeSheet(); clearInterval(plTick);
    const { parts, q } = parseHash();
    const main = $('#view');
    if (parts[0] === 'go' && enterLive(parts[1], q)) {
      if (q.get('new') || q.get('nowarm')) { history.replaceState(null, '', '#/go/' + parts[1]); }
      endRest(); keepAwake(true);
      drawPlayer();
      plTick = setInterval(() => { const c = $('#plclock'); if (c && live && live.mode !== 'done') c.textContent = mmss((Date.now() - live.t0) / 1000); }, 1000);
      return;
    }
    document.body.classList.remove('playing');
    if (wantWake) keepAwake(false);
    let tab = 'train', html;
    switch (parts[0]) {
      case 'day': html = dayView(parts[1]); break;
      case 'ex': html = exView(parts[1], q); tab = q.get('day') ? 'train' : 'library'; break;
      case 'library': html = libraryView(); tab = 'library'; break;
      case 'timer': html = timerView(q); tab = 'timer'; break;
      case 'guide': html = guideView(); tab = 'guide'; break;
      default: html = homeView();
    }
    main.innerHTML = html;
    window.scrollTo(0, 0);
    document.querySelectorAll('#nav a').forEach(a => { const on = a.dataset.tab === tab; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (parts[0] === 'ex' && EXMAP[parts[1]]) playAnim(animOf(parts[1]), $('#animsvg'), $('#animcap'));
    const hero = $('#herostage');
    if (hero) { if (reduced) hero.innerHTML = window.Engine.frame(animOf(hero.dataset.ex), 1).svg; else playAnim(animOf(hero.dataset.ex), hero, null); }
  }

  /* ---------- events ---------- */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const a = b.dataset.act;
    switch (a) {
      case 'season': S.season = b.dataset.v; save(); rerender(); break;
      case 'mute': S.mute = b.dataset.v === '1'; save(); rerender(); if (!S.mute) beep(880, 120, 0.15); break;
      case 'set': {
        const n = +b.dataset.n, i = +b.dataset.i;
        const arr = getSets(b.dataset.day, b.dataset.ex, n);
        markSet(b.dataset.day, b.dataset.ex, i, n, !arr[i]);
        b.classList.toggle('on', !arr[i]); b.setAttribute('aria-pressed', String(!arr[i]));
        if (!arr[i]) { beep(660, 70, 0.08); buzz(30); if (n > 1) startRest(EXMAP[b.dataset.ex].rest); }
        break;
      }
      case 'finish': if (logDone(b.dataset.day)) chime(); location.hash = '#/'; break;
      case 'skiprest': endRest(); break;
      case 'addrest': if (restSeq) restSeq.add(15); break;
      case 'play': {
        anim.playing = !anim.playing;
        const pb = $('#playbtn'); if (pb) pb.textContent = anim.playing ? 'Pause' : 'Play';
        break;
      }
      case 'slow': anim.slow = !anim.slow; b.classList.toggle('on', anim.slow); b.setAttribute('aria-pressed', String(anim.slow)); break;
      case 'tstart': timerStart(); break;
      case 'treset': killSeq(); keepAwake(false); route(); break;
      case 'reset': $('#resetbox').innerHTML = '<p>This erases every set, load and your week on this phone.</p>' + goBtn('Keep my progress', 'data-act="reset-no"') + '<button class="plainbtn" data-act="reset-yes">Erase my progress</button>'; break;
      case 'reset-yes': try { localStorage.removeItem(KEY); } catch (err) { /* ignore */ } live = null; load(); location.hash = '#/'; route(); break;
      case 'reset-no': rerender(); break;
      /* guided workout */
      case 'pl-exit': saveLive(); location.hash = '#/day/' + live.day; break;
      case 'pl-done': beep(660, 70, 0.08); buzz(30); completeSet(); break;
      case 'pl-timer': beep(660, 60, 0.05); live.mode = 'timer'; drawPlayer(); break;
      case 'pl-pause': if (seq) $('#plpause .lbl').textContent = seq.toggle() ? 'Resume' : 'Pause'; break;
      case 'pl-endtimer': killSeq(); live.mode = 'work'; drawPlayer(); break;
      case 'pl-skiprest': killSeq(); live.mode = 'work'; drawPlayer(); break;
      case 'pl-add': if (seq) seq.add(15); break;
      case 'pl-back': plBack(); break;
      case 'pl-skip': plSkip(); break;
      case 'pl-how': openSheet(live.steps[live.i].it.id); break;
      case 'sheet-close': closeSheet(); break;
    }
  });
  function rerender() { const y = window.scrollY; route(); window.scrollTo(0, y); }
  document.addEventListener('input', e => {
    if (e.target.id === 'loadin') { const v = e.target.value.trim(); if (v || !e.target.dataset.keep) { S.loads[e.target.dataset.ex] = v; save(); } }
    if (e.target.id === 'filter') {
      const v = e.target.value.toLowerCase().trim(); let any = false;
      document.querySelectorAll('.exrow').forEach(r => { const ok = !v || r.dataset.name.indexOf(v) >= 0; r.hidden = !ok; if (ok) any = true; });
      document.querySelectorAll('.grp').forEach(g => { g.hidden = !g.querySelector('.exrow:not([hidden])'); });
      $('#nomatch').hidden = any;
    }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#sheet').classList.contains('on')) closeSheet(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && wantWake) keepAwake(true); });
  window.addEventListener('hashchange', route);

  window.WARMUP.items.concat(window.DAILY.items).forEach(it => { it.fixed = true; });
  load();
  route();
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    navigator.serviceWorker.register('sw.js').catch(() => { });
  }
})();
