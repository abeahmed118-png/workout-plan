/* Ball Hockey Training app. No build step, no dependencies. */
(function () {
  const $ = (s, r) => (r || document).querySelector(s);
  const EXMAP = {}; window.EX.forEach(e => { EXMAP[e.id] = e; });
  const MINS = { d1: 50, d2: 55, d3: 45, wu: 8 };
  const PHASES = ['Learn the moves', 'Build load', 'Peak volume'];
  const PHASE_TIPS = [
    'Use the low end of every range. Get the technique right and leave 2 to 3 reps in the tank. Power moves (throws, hops, jumps, swings) stay crisp and fast.',
    'Add weight on the strength lifts when all sets feel clean. Conditioning rounds go up. Keep power moves fast, and stop a set when speed drops.',
    'Top volume. Strength lifts should be hard but controlled, with 1 to 2 reps left. After week 6, repeat this block or switch to the in-season plan.'
  ];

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
  function todayKey() { return dkey(new Date()); }
  function parseKey(k) { const p = k.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
  function weekNum() { const ms = parseKey(todayKey()) - parseKey(S.start); return Math.max(1, Math.floor(Math.round(ms / 864e5) / 7) + 1); }
  function phaseIdx() { const w = weekNum(); return w <= 2 ? 0 : w <= 4 ? 1 : 2; }
  function setWeek(n) { n = Math.max(1, n); const d = parseKey(todayKey()); d.setDate(d.getDate() - (n - 1) * 7); S.start = dkey(d); save(); }
  function mondayKey() { const d = parseKey(todayKey()); const wd = (d.getDay() + 6) % 7; d.setDate(d.getDate() - wd); return dkey(d); }
  function doneThisWeek(dayId) { const m = mondayKey(); return Object.keys(S.done).some(k => k >= m && S.done[k].indexOf(dayId) >= 0); }
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

  /* ---------- plan helpers ---------- */
  function dayById(id) { return id === 'wu' ? window.WARMUP : window.DAYS.find(d => d.id === id); }
  function dayItems(day) {
    if (S.season === 'in' && day.id !== 'wu') {
      const keep = day.inSeason || [];
      const base = day.items.filter(i => keep.indexOf(i.id) >= 0);
      return base.concat(day.inSeasonExtra || []);
    }
    return day.items;
  }
  function visibleDays() {
    return S.season === 'in' ? window.DAYS.filter(d => d.id !== 'd2') : window.DAYS;
  }
  function rxText(item) {
    const idx = phaseIdx();
    return item.rx[idx];
  }
  function setCount(item) {
    const m = item.rx[0].match(/^(\d+)\s*×/);
    return item.rounds ? 1 : (m ? parseInt(m[1], 10) : 1);
  }
  function setsKey(dayId, exId) { return todayKey() + '|' + dayId + '|' + exId; }
  function getSets(dayId, exId, n) { const a = S.sets[setsKey(dayId, exId)] || []; const out = []; for (let i = 0; i < n; i++) out.push(!!a[i]); return out; }

  /* ---------- audio / rest / wake ---------- */
  let ac = null;
  function beep(freq, ms, vol) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      const o = ac.createOscillator(), g = ac.createGain();
      o.frequency.value = freq; o.type = 'sine'; g.gain.value = vol || 0.15;
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + ms / 1000);
    } catch (e) { /* audio unavailable */ }
  }
  function buzz(p) { try { navigator.vibrate && navigator.vibrate(p); } catch (e) { /* none */ } }
  let wake = null;
  async function keepAwake(on) {
    try {
      if (on && 'wakeLock' in navigator) wake = await navigator.wakeLock.request('screen');
      else if (!on && wake) { await wake.release(); wake = null; }
    } catch (e) { /* ignore */ }
  }

  let rest = null; // {end, total}
  function startRest(sec) {
    if (!sec) return;
    beep(660, 80, 0.08);
    rest = { end: Date.now() + sec * 1000, total: sec, done: false };
    drawRest();
  }
  function drawRest() {
    const bar = $('#restbar');
    if (!rest) { bar.classList.remove('on'); bar.innerHTML = ''; return; }
    const left = Math.max(0, Math.ceil((rest.end - Date.now()) / 1000));
    const pct = Math.max(0, Math.min(100, 100 * (1 - left / rest.total)));
    bar.classList.add('on');
    bar.innerHTML = `<div class="rb-fill" style="width:${pct}%"></div><div class="rb-row"><span class="rb-t">Rest ${Math.floor(left / 60)}:${pad(left % 60)}</span><button data-act="skiprest">Skip</button><button data-act="addrest">+15 s</button></div>`;
    if (left === 0 && !rest.done) { rest.done = true; beep(880, 250, 0.2); buzz([200, 100, 200]); setTimeout(() => { rest = null; drawRest(); }, 2500); }
  }
  setInterval(() => { if (rest) drawRest(); }, 250);

  /* ---------- animation playback ---------- */
  let raf = 0, playing = true, slow = false, animStart = 0, animEx = null;
  function stopAnim() { cancelAnimationFrame(raf); raf = 0; animEx = null; }
  function playAnim(ex) {
    stopAnim(); animEx = ex; animStart = performance.now();
    const box = $('#animsvg'), cap = $('#animcap');
    let last = performance.now(), tAcc = 0;
    function loop(now) {
      if (animEx !== ex) return;
      const dt = (now - last) / 1000; last = now;
      if (playing) tAcc += dt * (slow ? 0.45 : 1);
      const f = window.Engine.frame(ex, tAcc);
      box.innerHTML = f.svg;
      if (f.cap && cap.textContent !== f.cap) cap.textContent = f.cap;
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
  }
  function thumb(exId) {
    const e = EXMAP[exId], a = window.ANIMS[e.anim];
    return window.Engine.thumb(a);
  }
  function animOf(exId) { return window.ANIMS[EXMAP[exId].anim]; }

  /* ---------- views ---------- */
  function trainView() {
    const w = weekNum(), p = phaseIdx();
    const days = visibleDays();
    const next = days.find(d => !doneThisWeek(d.id));
    let h = `<header class="top"><h1>Ball Hockey Training</h1><p class="sub">Hips, bands, power and conditioning</p></header>`;
    h += `<section class="card weekcard"><div class="wk"><button class="rnd" data-act="weekdn" aria-label="Previous week">−</button><div class="wkmid"><div class="wkn">Week ${w}</div><div class="wkp">${PHASES[p]}${w > 6 ? ' · repeat or go in-season' : ''}</div></div><button class="rnd" data-act="weekup" aria-label="Next week">+</button></div><p class="tip">${esc(PHASE_TIPS[p])}</p>
      <div class="seg"><button class="${S.season === 'pre' ? 'on' : ''}" data-act="season" data-v="pre">Pre-season · 3 days</button><button class="${S.season === 'in' ? 'on' : ''}" data-act="season" data-v="in">In-season · 2 days</button></div></section>`;
    if (S.season === 'in') h += `<p class="note">In-season: keep Day 1 and a trimmed Day 3, and keep the adductor work. Games supply the conditioning, so the bike and rower rounds are dropped.</p>`;
    h += `<a class="card dayrow" href="#/day/wu"><div class="dnum wu">WU</div><div class="dmid"><div class="dt">Warm-up</div><div class="df">8 minutes before every session</div></div><div class="chev">›</div></a>`;
    days.forEach(d => {
      const done = doneThisWeek(d.id);
      const items = dayItems(d);
      h += `<a class="card dayrow ${next && next.id === d.id ? 'next' : ''}" href="#/day/${d.id}"><div class="dnum">${d.name.replace('Day ', '')}</div><div class="dmid"><div class="dt">${esc(d.title)}</div><div class="df">${esc(d.focus)}</div><div class="dm">${items.length} exercises · about ${MINS[d.id]} min${S.season === 'in' ? ' (shorter in-season)' : ''}</div></div><div class="badge ${done ? 'ok' : (next && next.id === d.id ? 'nx' : '')}">${done ? 'Done' : (next && next.id === d.id ? 'Next' : '')}</div></a>`;
    });
    return h;
  }

  function dayView(id) {
    const d = dayById(id); if (!d) return notFound();
    const items = dayItems(d), p = phaseIdx();
    let h = `<header class="top back"><a href="#/" class="backlink">‹ Train</a><h1>${esc(d.title === 'Every session, 8 minutes' ? 'Warm-up' : d.name + ' · ' + d.title)}</h1><p class="sub">${esc(d.focus)}</p></header>`;
    if (id !== 'wu') h += `<a class="card linkcard" href="#/day/wu">Start with the 8-minute warm-up <span>›</span></a>`;
    h += `<div class="list">`;
    items.forEach((it, i) => {
      const ex = EXMAP[it.id], n = setCount(it), sets = getSets(id, it.id, n);
      const last = S.loads[it.id] ? `<span class="last">Last: ${esc(S.loads[it.id])}</span>` : '';
      const dots = it.rounds
        ? `<a class="tbtn" href="#/timer?work=${ex.timer.work}&rest=${ex.timer.rest}&rounds=${it.rounds[p]}&ex=${it.id}&day=${id}">Start intervals</a><button class="chk ${sets[0] ? 'on' : ''}" data-act="set" data-day="${id}" data-ex="${it.id}" data-i="0" data-n="1" aria-label="Mark done">${sets[0] ? '✓' : ''}</button>`
        : (n === 1 && !/×/.test(it.rx[0])
          ? `<button class="chk ${sets[0] ? 'on' : ''}" data-act="set" data-day="${id}" data-ex="${it.id}" data-i="0" data-n="1" aria-label="Mark done">${sets[0] ? '✓' : ''}</button>`
          : sets.map((v, k) => `<button class="dot ${v ? 'on' : ''}" data-act="set" data-day="${id}" data-ex="${it.id}" data-i="${k}" data-n="${n}" aria-label="Set ${k + 1}">${k + 1}</button>`).join(''));
      h += `<div class="card ex"><a class="exhead" href="#/ex/${it.id}?day=${id}"><div class="thumb">${thumb(it.id)}</div><div class="exmid"><div class="exn">${i + 1}. ${esc(ex.name)}</div><div class="exrx">${esc(rxText(it))}</div><div class="exsub">${esc(ex.tag)}${ex.rest ? ' · rest ' + ex.rest + ' s' : ''}</div>${last}</div><div class="chev">›</div></a><div class="dots">${dots}</div></div>`;
    });
    h += `</div>`;
    if (id !== 'wu') h += `<button class="primary" data-act="finish" data-day="${id}">${doneToday(id) ? 'Session logged today ✓' : 'Finish session'}</button>`;
    return h;
  }
  function doneToday(id) { return (S.done[todayKey()] || []).indexOf(id) >= 0; }

  function exView(id, q) {
    const ex = EXMAP[id]; if (!ex) return notFound();
    const dayId = q.get('day'), day = dayId ? dayById(dayId) : null;
    const it = day ? day.items.concat(day.inSeasonExtra || []).find(x => x.id === id) : null;
    const p = phaseIdx();
    const back = day ? `#/day/${dayId}` : '#/library';
    let h = `<header class="top back"><a href="${back}" class="backlink">‹ ${day ? esc(day.id === 'wu' ? 'Warm-up' : day.name) : 'Library'}</a><h1>${esc(ex.name)}</h1><p class="sub">${esc(ex.tag)}</p></header>`;
    h += `<section class="card animcard"><div id="animsvg" class="animsvg"></div><div id="animcap" class="animcap"></div><div class="animctl"><button data-act="play" id="playbtn">${playing ? 'Pause' : 'Play'}</button><button data-act="slow" id="slowbtn" class="${slow ? 'on' : ''}">Slow motion</button></div></section>`;
    if (it) {
      h += `<section class="card rxcard"><div class="rxlab">Week ${weekNum()} prescription</div><div class="rxbig">${esc(rxText(it))}</div>${ex.rest ? `<div class="rxlab">Rest ${ex.rest} s between sets</div>` : ''}`;
      if (it.rounds) h += `<a class="primary sm" href="#/timer?work=${ex.timer.work}&rest=${ex.timer.rest}&rounds=${it.rounds[p]}&ex=${id}&day=${dayId}">Open interval timer</a>`;
      h += `</section>`;
    }
    h += `<section class="card"><h2>Why it is in your plan</h2><p>${esc(ex.why)}</p><div class="chips"><span class="chip">${esc(ex.equip)}</span></div></section>`;
    h += `<section class="card"><h2>Set up</h2><ol>${ex.setup.map(s => `<li>${esc(s)}</li>`).join('')}</ol></section>`;
    h += `<section class="card"><h2>How to do it</h2><ol>${ex.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol></section>`;
    h += `<section class="card feel"><h2>What you should feel</h2><ul>${ex.feel.map(s => `<li>${esc(s)}</li>`).join('')}</ul></section>`;
    h += `<section class="card warn"><h2>Common mistakes</h2><ul>${ex.avoid.map(s => `<li>${esc(s)}</li>`).join('')}</ul></section>`;
    h += `<section class="card"><h2>Make it easier or harder</h2><p><b>Easier:</b> ${esc(ex.easier)}</p><p><b>Harder:</b> ${esc(ex.harder)}</p></section>`;
    h += `<section class="card"><h2>Your load</h2><p class="muted">Type what you used so you can beat it next time.</p><input id="loadin" class="txt" type="text" inputmode="text" placeholder="e.g. 35 lb x 8, 8, 7" value="${esc(S.loads[id] || '')}" data-ex="${id}"></section>`;
    return h;
  }

  function libraryView() {
    const groups = [['Warm-up', window.WARMUP.items.map(i => i.id)]];
    window.DAYS.forEach(d => groups.push([d.name + ' · ' + d.title, d.items.map(i => i.id)]));
    const seen = {};
    let h = `<header class="top"><h1>Exercise library</h1><p class="sub">Tap any exercise to see the animation and coaching</p></header><input id="filter" class="txt" type="search" placeholder="Search exercises">`;
    groups.forEach(g => {
      const ids = g[1].filter(i => { if (seen[i]) return false; seen[i] = 1; return true; });
      if (!ids.length) return;
      h += `<h3 class="grp">${esc(g[0])}</h3><div class="list">` + ids.map(i => { const ex = EXMAP[i]; return `<a class="card exrow" data-name="${esc(ex.name.toLowerCase() + ' ' + ex.tag.toLowerCase())}" href="#/ex/${i}"><div class="thumb">${thumb(i)}</div><div class="exmid"><div class="exn">${esc(ex.name)}</div><div class="exsub">${esc(ex.tag)}</div></div><div class="chev">›</div></a>`; }).join('') + `</div>`;
    });
    return h;
  }

  function guideView() {
    let h = `<header class="top"><h1>Guide</h1><p class="sub">How to run the plan</p></header>`;
    h += `<section class="card"><h2>Weekly rhythm</h2><p>Three sessions a week with at least a day between them, for example Monday, Wednesday and Friday. Start each one with the 8-minute warm-up. Sessions run 45 to 55 minutes.</p></section>`;
    h += `<section class="card"><h2>Progression across 6 weeks</h2><ul><li><b>Weeks 1 and 2:</b> low end of every range. Learn the moves.</li><li><b>Weeks 3 and 4:</b> add load once every set looks clean. Conditioning rounds go up.</li><li><b>Weeks 5 and 6:</b> top volume. Strength lifts get a set added.</li><li>The app moves you through these automatically from the day you opened it. Use the + and − buttons on the Train screen to shift your week.</li></ul></section>`;
    h += `<section class="card"><h2>How hard to go</h2><ul><li><b>Strength lifts:</b> stop with 1 to 3 good reps still in the tank. Never grind a rep.</li><li><b>Power moves</b> (throws, hops, jumps, swings, slams): maximum speed, long rests. End the set the moment you slow down.</li><li><b>Conditioning:</b> go all out on the work interval. If your output falls off a cliff in the last rounds, cut a round next time.</li></ul></section>`;
    h += `<section class="card"><h2>In-season mode</h2><p>Switch to In-season on the Train screen. It drops to two sessions, Day 1 and a trimmed Day 3, and keeps the Copenhagen adductor work and the lateral band work. Keep legs to about two sessions a week, with speed and band work, and let games supply the conditioning.</p></section>`;
    h += `<section class="card warn"><h2>Safety</h2><ul><li>Stop an exercise if you feel sharp pain, a pinch at the front of the hip, or pain in the groin. Do not train through it.</li><li>Do plyometrics (hops, jumps) on a non-slip floor and only when fresh.</li><li>This is general training information, not medical advice. If you have an injury or a health concern, check with a physio or doctor first.</li></ul></section>`;
    h += `<section class="card"><h2>Put it on your home screen</h2><p><b>iPhone (Safari):</b> tap the Share button, choose <b>Add to Home Screen</b>, then Add.</p><p><b>Android (Chrome):</b> tap the three-dot menu, then <b>Install app</b> or <b>Add to Home screen</b>.</p><p class="muted">Once installed it works offline, and your progress is saved on this device.</p></section>`;
    h += `<section class="card"><h2>Sources</h2><ul class="src">${window.SOURCES.map(s => `<li><a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a></li>`).join('')}</ul></section>`;
    h += `<section class="card"><h2>Your data</h2><p class="muted">Progress is stored only on this device.</p><button class="ghost" data-act="reset">Reset all progress</button></section>`;
    return h;
  }

  function notFound() { return `<header class="top"><h1>Not found</h1></header><a class="primary" href="#/">Back</a>`; }

  /* ---------- interval timer ---------- */
  let tm = null;
  function timerView(q) {
    const work = parseInt(q.get('work') || '30', 10), rst = parseInt(q.get('rest') || '60', 10), rounds = parseInt(q.get('rounds') || '8', 10);
    const exId = q.get('ex');
    let h = `<header class="top"><h1>Interval timer</h1><p class="sub">${exId && EXMAP[exId] ? esc(EXMAP[exId].name) : 'Work and rest rounds'}</p></header>`;
    h += `<section class="card tcard" id="tcard"><div class="tphase" id="tphase">Ready</div><div class="tbig" id="tbig">${work}</div><div class="tround" id="tround">Round 0 of ${rounds}</div><div class="tbar"><div id="tprog"></div></div></section>`;
    h += `<section class="card"><div class="tfields"><label>Work (s)<input id="tw" type="number" min="5" max="300" value="${work}"></label><label>Rest (s)<input id="tr" type="number" min="0" max="300" value="${rst}"></label><label>Rounds<input id="tn" type="number" min="1" max="30" value="${rounds}"></label></div></section>`;
    h += `<div class="trow"><button class="primary" data-act="tstart" id="tstartbtn">Start</button><button class="ghost" data-act="treset">Reset</button></div><p class="muted c">Starts with a 5-second countdown. Beeps in the last 3 seconds of each interval. Keeps your screen awake.</p>`;
    return h;
  }
  function timerStart() {
    const w = Math.max(5, parseInt($('#tw').value, 10) || 30), r = Math.max(0, parseInt($('#tr').value, 10) || 0), n = Math.max(1, parseInt($('#tn').value, 10) || 1);
    if (tm && tm.paused) { tm.paused = false; tm.last = performance.now(); $('#tstartbtn').textContent = 'Pause'; return; }
    if (tm && tm.running) { tm.paused = true; $('#tstartbtn').textContent = 'Resume'; return; }
    rest = null; drawRest();
    beep(660, 60, 0.05);
    const seq = [{ k: 'ready', sec: 5, round: 0 }];
    for (let i = 1; i <= n; i++) { seq.push({ k: 'work', sec: w, round: i }); if (i < n && r > 0) seq.push({ k: 'rest', sec: r, round: i }); }
    tm = { seq, idx: 0, left: seq[0].sec, last: performance.now(), running: true, paused: false, n, lastWhole: -1 };
    keepAwake(true);
    $('#tstartbtn').textContent = 'Pause';
    tm.timer = setInterval(timerTick, 100);
    timerDraw();
  }
  function timerTick() {
    if (!tm || tm.paused) { if (tm) tm.last = performance.now(); return; }
    const now = performance.now(); tm.left -= (now - tm.last) / 1000; tm.last = now;
    const whole = Math.ceil(tm.left);
    if (whole !== tm.lastWhole) { tm.lastWhole = whole; if (whole > 0 && whole <= 3) { beep(720, 90, 0.12); } }
    if (tm.left <= 0) {
      tm.idx++;
      if (tm.idx >= tm.seq.length) { timerEnd(); return; }
      const ph = tm.seq[tm.idx]; tm.left = ph.sec; tm.lastWhole = -1;
      if (ph.k === 'work') { beep(1000, 350, 0.2); buzz([300]); } else { beep(520, 300, 0.2); buzz([120, 80, 120]); }
    }
    timerDraw();
  }
  function timerDraw() {
    if (!tm || !$('#tbig')) return;
    const ph = tm.seq[tm.idx], card = $('#tcard');
    $('#tbig').textContent = Math.max(0, Math.ceil(tm.left));
    $('#tphase').textContent = ph.k === 'work' ? 'GO!' : ph.k === 'rest' ? 'Rest' : 'Get ready';
    $('#tround').textContent = 'Round ' + Math.max(ph.round, 0) + ' of ' + tm.n;
    card.className = 'card tcard ' + ph.k;
    $('#tprog').style.width = (100 * (1 - Math.max(0, tm.left) / ph.sec)) + '%';
  }
  function timerEnd() {
    clearInterval(tm.timer); tm.running = false;
    beep(880, 200, 0.2); setTimeout(() => beep(1175, 400, 0.2), 250); buzz([300, 100, 300]);
    if ($('#tphase')) { $('#tphase').textContent = 'Done!'; $('#tbig').textContent = '✓'; $('#tcard').className = 'card tcard doneph'; $('#tstartbtn').textContent = 'Start'; }
    keepAwake(false); tm = null;
  }
  function timerReset() {
    if (tm) { clearInterval(tm.timer); tm = null; }
    keepAwake(false);
    route();
  }

  /* ---------- router ---------- */
  function parseHash() {
    const raw = location.hash.replace(/^#/, '') || '/';
    const [path, qs] = raw.split('?');
    return { parts: path.split('/').filter(Boolean), q: new URLSearchParams(qs || '') };
  }
  function route() {
    stopAnim();
    if (tm && tm.timer && parseHash().parts[0] !== 'timer') { clearInterval(tm.timer); tm = null; keepAwake(false); }
    const { parts, q } = parseHash();
    const main = $('#view');
    let tab = 'train', html;
    switch (parts[0]) {
      case 'day': html = dayView(parts[1]); break;
      case 'ex': html = exView(parts[1], q); tab = q.get('day') ? 'train' : 'library'; break;
      case 'library': html = libraryView(); tab = 'library'; break;
      case 'timer': html = timerView(q); tab = 'timer'; break;
      case 'guide': html = guideView(); tab = 'guide'; break;
      default: html = trainView();
    }
    main.innerHTML = html;
    window.scrollTo(0, 0);
    document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.dataset.tab === tab));
    if (parts[0] === 'ex' && EXMAP[parts[1]]) { playing = true; playAnim(animOf(parts[1])); }
  }

  /* ---------- events ---------- */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const a = b.dataset.act;
    if (a === 'weekup') { setWeek(weekNum() + 1); route(); }
    else if (a === 'weekdn') { setWeek(weekNum() - 1); route(); }
    else if (a === 'season') { S.season = b.dataset.v; save(); route(); }
    else if (a === 'set') {
      const k = setsKey(b.dataset.day, b.dataset.ex), n = +b.dataset.n, i = +b.dataset.i;
      const arr = getSets(b.dataset.day, b.dataset.ex, n); arr[i] = !arr[i]; S.sets[k] = arr; save();
      const y = window.scrollY; route(); window.scrollTo(0, y);
      if (arr[i] && n > 1) startRest(EXMAP[b.dataset.ex].rest);
    }
    else if (a === 'finish') {
      const t = todayKey(); S.done[t] = S.done[t] || [];
      if (S.done[t].indexOf(b.dataset.day) < 0) { S.done[t].push(b.dataset.day); save(); beep(880, 150, 0.15); }
      location.hash = '#/';
    }
    else if (a === 'skiprest') { rest = null; drawRest(); }
    else if (a === 'addrest') { if (rest) { rest.end += 15000; rest.total += 15; rest.done = false; drawRest(); } }
    else if (a === 'play') { playing = !playing; b.textContent = playing ? 'Pause' : 'Play'; }
    else if (a === 'slow') { slow = !slow; b.classList.toggle('on', slow); }
    else if (a === 'tstart') timerStart();
    else if (a === 'treset') timerReset();
    else if (a === 'reset') { if (confirm('Erase all saved progress and loads on this device?')) { localStorage.removeItem(KEY); load(); route(); } }
  });
  document.addEventListener('input', e => {
    if (e.target.id === 'loadin') { S.loads[e.target.dataset.ex] = e.target.value; save(); }
    if (e.target.id === 'filter') {
      const v = e.target.value.toLowerCase().trim();
      document.querySelectorAll('.exrow').forEach(r => { r.style.display = !v || r.dataset.name.indexOf(v) >= 0 ? '' : 'none'; });
    }
  });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && tm && tm.running) { keepAwake(true); } });
  window.addEventListener('hashchange', route);

  load();
  route();
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    navigator.serviceWorker.register('sw.js').catch(() => { });
  }
})();
