// OSI-Frames – Browser-Teil
const s = io(), $ = id => document.getElementById(id);
const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
                set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
let S = null, fv = {}, lastSig = '', lastId = '', joined = null, lexGroup = 'all';
let mode = store.get('osi-lang') || 'de';
const startLevel = Number(new URLSearchParams(location.search).get('level')) || undefined;   // z. B. ?level=2 von einer Seite in Heft

// ---------- Sprache ----------
const langs = () => ({ de: ['de'], en: ['en'], 'de-uk': ['de', 'uk'], 'de-tr': ['de', 'tr'] }[mode] || ['de']);
// B(getter): Text in Hauptsprache + Übersetzung darunter. getter bekommt das Sprachpaket.
function B(g) {
  const [a, b] = langs(), m = g(UI[a]), t = b ? g(UI[b]) : null;
  return esc(m) + (t && t !== m ? '<span class="tr">' + esc(t) + '</span>' : '');
}
const B1 = g => g(UI[langs()[0]]);                     // nur Hauptsprache
function TL(o) {                                       // Text aus dem Lexikon {de,en,uk,tr}
  const [a, b] = langs(), m = o[a] || o.de;
  return esc(m) + (b && o[b] && o[b] !== m ? '<span class="tr">' + esc(o[b]) + '</span>' : '');
}
$('lang').value = mode;
$('lang').onchange = () => { mode = $('lang').value; store.set('osi-lang', mode); refresh(); };
function chrome() {
  $('btnHelp').textContent = B1(u => u.help); $('btnLex').textContent = B1(u => u.lexicon);
  $('chatTitle').innerHTML = B(u => u.chat); $('chatin').placeholder = B1(u => u.chatPh); $('chatsend').textContent = B1(u => u.send);
  document.documentElement.lang = langs()[0];
}
function refresh() { chrome(); lastSig = ''; if (S) render(); else login(); if (!$('modal').hidden) modalRender(); }

// ---------- Übersetzung von Server-Meldungen ----------
const why = (u, w) => typeof w === 'string' ? w : (u.why[w.k] ? u.why[w.k](w, u.fields[w.f] || w.f) : w.k);
function logText(u, e) {
  if (typeof e === 'string') return e;
  const tx = e.tx && u.tx[e.tx] || e.tx;
  switch (e.k) {
    case 'drop': return u.log.drop(e, why(u, e.why));
    case 'timeout': return u.log.timeout(e, tx);
    case 'final': return u.log.final(e, tx);
    default: return u.log[e.k] ? u.log[e.k](e) : e.k;
  }
}
const infoText = (u, l) => Array.isArray(l) ? (u.info[l[0]] ? u.info[l[0]](...l.slice(1)) : l.join(' ')) : l;
const valText = (u, v) => typeof v === 'string' && v[0] === '_' ? (u.special[v] || v) : v;

// ---------- Anleitung ----------
function howHTML() {
  const [a, b] = langs();
  return '<div class="how"><h2>' + B(u => u.howTitle) + '</h2><ol>' +
    UI[a].how.map((t, i) => '<li>' + esc(t) + (b ? '<span class="tr">' + esc(UI[b].how[i]) + '</span>' : '') + '</li>').join('') + '</ol></div>';
}

// ---------- Startseite ----------
function login() {
  $('layout').classList.remove('ingame'); $('chatbox').hidden = true;
  $('top').innerHTML = $('topo').innerHTML = $('log').innerHTML = '';
  $('main').innerHTML = '<div class="card">' + howHTML() + '</div><div class="card" id="login"><input id="nm" maxlength="20"><input id="room" maxlength="8">' +
    '<p class="err" id="joinErr" role="alert" hidden></p><button class="big" id="join">' + B(u => u.join) + '</button></div>';
  $('nm').placeholder = B1(u => u.name); $('room').placeholder = B1(u => u.room);
  $('nm').value = store.get('osi-name') || ''; $('room').value = store.get('osi-room') || '';
  $('room').onkeydown = $('nm').onkeydown = e => { if (e.key === 'Enter') doJoin(); };
}
function doJoin() {
  const name = $('nm').value.trim(), room = $('room').value.trim(); if (!name || !room) return;
  store.set('osi-name', name); store.set('osi-room', room);
  joined = { room, name, level: startLevel }; s.emit('join', joined);
}

// ---------- Eingaben ----------
document.addEventListener('change', e => { if (e.target.dataset && e.target.dataset.k) fv[e.target.dataset.k] = e.target.value; });
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'join') doJoin();
  else if (b.dataset.claim) s.emit('claim', b.dataset.claim);
  else if (b.dataset.lv) s.emit('level', b.dataset.lv);
  else if (b.id === 'rel') s.emit('release'); else if (b.id === 'start') s.emit('start'); else if (b.id === 'again') s.emit('again');
  else if (b.id === 'open') s.emit('open');
  else if (b.dataset.hop) { const f = {}; document.querySelectorAll('[data-k]').forEach(c => { f[c.dataset.k] = c.value; }); s.emit('send', { next: b.dataset.hop, fields: f }); }
});

// ---------- Spielansicht ----------
function render() {
  $('layout').classList.add('ingame'); $('chatbox').hidden = false;
  $('top').innerHTML = '<div class="card">' + esc(B1(u => u.roomL)) + ' <b>' + esc(S.code) + '</b> · ' + esc(B1(u => u.you)) + ': <span class="me">' + esc(S.me) + '</span>' +
    (S.phase !== 'lobby' ? ' · ' + esc(B1(u => u.progress)) + ' <b>' + S.progress.done + '/' + S.progress.total + '</b> · ' + esc(B1(u => u.errors)) + ' <b>' + S.errCount + '</b>' : '') + '</div>';
  $('topo').innerHTML = S.phase === 'lobby' ? '' : topo();
  if (S.phase === 'lobby') lobby(); else if (S.phase === 'done') done(); else play();
  $('log').innerHTML = S.log.length ? '<div class="card log"><b>' + B(u => u.events) + '</b>' + S.log.slice().reverse().map(l => '<div>' + B(u => logText(u, l)) + '</div>').join('') + '</div>' : '';
}
function chip(d) {
  return '<div class="chip' + (S.dev && S.dev.id === d.id ? ' mine' : '') + (d.work ? ' work' : '') + '"><b>' + esc(d.n) + '</b><br>' + (d.who ? esc(d.who) : esc(B1(u => u.computer))) + '</div>';
}
function topo() {
  const R = S.roster, g = id => R.find(d => d.id === id);
  return '<div class="card topo"><div class="topo">' + R.filter(d => d.t === 'client').map(chip).join('') + '</div>→' + chip(g('SW1')) + '→' + chip(g('R1')) + '→' + chip(g('R2')) + '→' + chip(g('SW2')) + '→<div>' + chip(g('DNS')) + chip(g('WEB')) + '</div></div>';
}
function lobby() {
  const sig = 'L' + mode + JSON.stringify([S.roster, S.level, S.isHost]); if (sig === lastSig) return; lastSig = sig;
  let h = '<div class="card"><b>' + B(u => u.chooseDev) + '</b><span class="hint">' + B(u => u.freeHint) + '</span><div class="grid">';
  S.roster.forEach(d => {
    const mine = d.who === S.me;
    h += '<div class="chip"><b>' + esc(d.n) + '</b><br>' + (d.who ? esc(d.who) : esc(B1(u => u.free))) + '<br>' +
      (mine ? '<button id="rel" class="alt">' + esc(B1(u => u.leave)) + '</button>' : (d.who ? '' : '<button data-claim="' + d.id + '">' + esc(B1(u => u.take)) + '</button>')) + '</div>';
  });
  h += '</div><button data-claim="NEW" class="alt">' + esc(B1(u => u.moreClient)) + '</button></div><div class="card"><b>' + B(u => u.level) + '</b>';
  for (const n of [1, 2, 3]) h += S.isHost
    ? '<button data-lv="' + n + '" class="lvl ' + (S.level === n ? 'on' : 'alt') + '">' + B(u => u.levels[n]) + '</button>'
    : '<div style="margin:6px 0;' + (S.level === n ? 'color:#4ade80;font-weight:bold' : 'opacity:.6') + '">' + B(u => u.levels[n]) + '</div>';
  h += S.isHost ? '<button id="start" class="big">' + B(u => u.start) + '</button>' : '<p class="hint">' + B(u => u.waitHost(S.host)) + '</p>';
  $('main').innerHTML = h + '</div>';
}
function ctl(k) {
  const v = fv[k] || '', L = S.lists;
  if (k === 'l3.ttl') return '<input type="number" data-k="' + k + '" value="' + esc(v) + '" placeholder="' + esc(B1(u => u.number)) + '">';
  const arr = k === 'l7' ? L.l7 : (k.startsWith('l2') || k === 'l3.mac') ? L.macs : k.startsWith('l3') ? L.ips : L.ports;
  return '<select data-k="' + k + '"><option value="">' + esc(B1(u => u.choose)) + '</option>' + arr.map(o => '<option' + (String(o) === v ? ' selected' : '') + '>' + esc(o) + '</option>').join('') + '</select>';
}
function play() {
  const d = S.dev;
  if (!d) { if (lastSig !== 'none' + mode) { $('main').innerHTML = '<div class="card">' + B(u => u.noDev) + '</div>'; lastSig = 'none' + mode; } return; }
  const id = [d.mode, d.frame && d.frame.tx, d.frame && d.frame.leg].join('|'); if (id !== lastId) { fv = {}; lastId = id; }
  // Nur neu zeichnen, wenn sich etwas ändert – sonst gehen offene Auswahllisten verloren
  const sig = mode + JSON.stringify([d.mode, d.frame, d.queue, d.info, d.opts]); if (sig === lastSig) return; lastSig = sig;
  let h = '<div class="card"><h2>' + esc(d.n) + '</h2><div class="hint">' + B(u => u.worksUpTo(d.lim)) + '</div><details><summary>' + B(u => u.myTables) + '</summary>' +
    d.info.map(l => '<div>' + B(u => infoText(u, l)) + '</div>').join('') + '</details></div>';
  if (!d.mode) h += '<div class="card hint">' + B(u => u.waiting(d.queue)) + '</div>';
  else {
    h += '<div class="card"><b>' + B(u => (d.mode === 'create' ? u.newTask : u.frameRecv) + ': ' + u.tx[d.task.tx] + ' – ' + u.frameOf(d.task.leg, d.task.n)) + '</b>';
    d.frame.layers.forEach(l => {
      h += l.open
        ? '<div class="layer open"><b>' + B(u => u.layerL(l.n, u.layers[l.n - 1])) + '</b>' +
          l.rows.map(r => '<div class="row"><span>' + (r[0] && r[0][0] !== '_' || r[0] === '_signal' ? B(u => u.fields[r[0]] || r[1]) : '') + '</span><span class="v">' + B(u => valText(u, r[2])) + '</span></div>').join('') + '</div>'
        : '<div class="layer locked">🔒 ' + B(u => u.layerL(l.n, u.layers[l.n - 1])) + '</div>';
    });
    if (d.mode === 'recv' && d.frame.opened < 7) h += '<button id="open">' + B(u => u.openNext(d.frame.opened + 1)) + '</button>';
    if (d.keys.length) h += '<div class="form">' + d.keys.map(k => '<label>' + B(u => u.form[k]) + '</label>' + ctl(k)).join('') + '</div>';
    h += '<p><b>' + B(u => u.whatDo) + '</b></p><div class="hops">' + d.opts.map(o =>
      '<button data-hop="' + o.id + '" class="' + (o.id === 'DROP' ? 'alt' : '') + '">' + (o.dev ? '→ ' + esc(o.dev) : B(u => u.opt[o.id])) + '</button>').join('') + '</div></div>';
  }
  $('main').innerHTML = h;
}
function done() {
  const sig = 'D' + mode + S.errCount + S.isHost; if (sig === lastSig) return; lastSig = sig;
  let h = '<div class="card"><h2>' + B(u => u.doneT) + '</h2>' + B(u => u.doneS(S.progress.done, S.progress.total, S.errCount));
  if (S.errors && S.errors.length) h += '<p><b>' + B(u => u.errEval) + '</b></p>' + S.errors.map(e => '<div>• ' + B(u => e.dev + ' (' + e.tx + '): ' + why(u, e.why)) + '</div>').join('');
  h += S.isHost ? '<button id="again" class="big">' + B(u => u.backLobby) + '</button>' : '<p class="hint">' + B(u => u.waitFor(S.host)) + '</p>';
  $('main').innerHTML = h + '</div>';
}

// ---------- Lexikon / Anleitung ----------
let modalType = null;
function openModal(t) { modalType = t; $('modal').hidden = false; modalRender(); }
$('mclose').onclick = () => { $('modal').hidden = true; };
$('modal').onclick = e => { if (e.target.id === 'modal') $('modal').hidden = true; };
document.addEventListener('keydown', e => { if (e.key === 'Escape') $('modal').hidden = true; });
$('btnHelp').onclick = () => openModal('help');
$('btnLex').onclick = () => openModal('lex');
function modalRender() {
  if (modalType === 'help') { $('mcontent').innerHTML = howHTML(); return; }
  const q = ($('lexq') && $('lexq').value) || '';
  const groups = [['all', B1(u => u.allTopics)], ['0', B1(u => u.general)], ...[2, 3, 4, 7].map(n => [String(n), B1(u => u.layerL(n, u.layers[n - 1]))])];
  $('mcontent').innerHTML = '<h2>' + B(u => u.lexicon) + '</h2><div class="lexbar"><select id="lexsel">' +
    groups.map(([v, l]) => '<option value="' + v + '"' + (lexGroup === v ? ' selected' : '') + '>' + esc(l) + '</option>').join('') +
    '</select><input id="lexq"></div><div id="lexlist"></div>';
  $('lexq').placeholder = B1(u => u.search); $('lexq').value = q;
  $('lexsel').onchange = () => { lexGroup = $('lexsel').value; lexList(); };
  $('lexq').oninput = lexList; lexList();
}
function lexList() {
  const q = $('lexq').value.trim().toLowerCase();
  let items = GLOSSARY.filter(g => lexGroup === 'all' || String(g.g) === lexGroup);
  if (q) items = GLOSSARY.filter(g => (g.term + ' ' + Object.values(g.text).join(' ')).toLowerCase().includes(q));
  $('lexlist').innerHTML = items.map(g => '<dl class="lex"><dt>' + esc(g.term) + '</dt><dd>' + TL(g.text) + '</dd></dl>').join('') || '<p class="hint">–</p>';
}

// ---------- Chat ----------
function addMsg(m) {
  const own = S && m.n === S.me, d = document.createElement('div');
  d.className = 'msg' + (own ? ' own' : '');
  d.innerHTML = '<b>' + esc(m.n) + ' · ' + new Date(m.ts).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) + '</b>' + esc(m.t);
  const list = $('chatlist'), atBottom = list.scrollHeight - list.scrollTop - list.clientHeight < 40;
  list.appendChild(d); if (atBottom || own) list.scrollTop = list.scrollHeight;
}
$('chatform').onsubmit = e => { e.preventDefault(); const t = $('chatin').value.trim(); if (!t) return; s.emit('chat', t); $('chatin').value = ''; };
s.on('chatlog', msgs => { $('chatlist').innerHTML = ''; msgs.forEach(addMsg); });
s.on('chat', addMsg);

// ---------- Verbindung ----------
// Kein alert(): Im Rahmen (Heft) zeigt der Browser solche Fenster nicht an.
s.on('err', k => { const el = $('joinErr'); if (!el) return; el.innerHTML = B(u => u[k] || k); el.hidden = false; });
s.on('state', x => { S = x; render(); });
s.on('disconnect', () => { S = null; lastSig = ''; login(); });
s.on('connect', () => { if (joined) s.emit('join', joined); });
chrome(); login();
