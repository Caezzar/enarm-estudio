/* Motor: ruta de temas en 4 pasos (Aprende, Memoriza, Comprueba, Aplica), flashcards con autoevaluación,
   preguntas y casos con vidas, repetición espaciada (Leitner), racha, XP, logros y simulacro.
   El progreso vive en localStorage y, si la página corre como artifact de Claude, también en tu cuenta (db). */
{
'use strict';
const RUTA = window.RUTA, TEMAS = window.TEMAS || {}, FIGS = window.FIGS || {};
const BANK = (window.MATERIAS || [])[0];
const CAT = window.CATALOGO || [{ id: 'farmacologia', nombre: RUTA.materia, color: '#3b5bdb', ic: 'pastilla', ruta: RUTA, desc: '' }];
const MATS = CAT.filter(m => m.ruta), MATI = {};
CAT.forEach(m => { MATI[m.id] = m; });
const FARMACOS = window.FARMACOS || [];

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const dnum = d => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
const today = () => dnum(new Date());
const wday = n => (new Date(n * 864e5).getUTCDay() + 6) % 7;
const fdate = n => new Date(n * 864e5).toLocaleDateString('es-MX', { timeZone: 'UTC', day: 'numeric', month: 'short' });
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const plural = (n, s, p) => n + ' ' + (n === 1 ? s : p);
const pct = x => Math.round(x * 100);
const LET = ['A', 'B', 'C', 'D'];
const KEY = 'enarm-farmaco-v1';
const INT = [0, 1, 3, 7, 16, 35, 90];
const RANGOS = ['Estudiante', 'Estudiante', 'Interno de pregrado', 'Interno de pregrado', 'Pasante de servicio social', 'Pasante de servicio social', 'Aspirante ENARM', 'Aspirante ENARM', 'Aspirante ENARM', 'Residente R1', 'Residente R2', 'Residente R3', 'Residente R4', 'Jefe de residentes', 'Médico adscrito'];
const DEF = () => ({ v: 2, xp: 0, meta: 50, q: {}, hist: {}, logros: {}, leido: {}, protect: 0, comboMax: 0, casos: 0, casoDia: 0, simBest: 0, chk: 0, last: '', ts: 0, plan: { ex: 0, fin: {}, ini: {}, base: {} } });

/* ---------- índice de contenidos ---------- */
const MOD = {}, TOPIC = {}, ITEM = {}, UNIT = {};
MATS.forEach(mt => mt.ruta.modulos.forEach((m, i) => { m.mat = mt; m.n = i + 1; MOD[m.id] = m; m.temas.forEach(t => { TOPIC[t.id] = { ...t, mod: m }; }); }));
if (BANK) BANK.unidades.forEach(u => {
  UNIT[u.id] = u;
  u.preguntas.forEach(q => { ITEM[q.id] = { id: q.id, kind: 'mcq', q, color: u.color, label: u.nombre, isCase: true }; });
});
Object.values(TEMAS).forEach(t => {
  const m = MOD[t.modulo]; t.color = t.color || m.color;
  const sname = {}; t.secciones.forEach(s => { sname[s.id] = s.titulo; });
  t.tarjetas.forEach(c => { ITEM[c.id] = { id: c.id, kind: 'card', q: c, color: t.color, label: t.nombre + ' · ' + (sname[c.s] || ''), tema: t.id }; });
  t.quiz.forEach(q => { ITEM[q.id] = { id: q.id, kind: 'mcq', q, color: t.color, label: t.nombre + ' · teoría', tema: t.id }; });
  t.casos.forEach(q => { ITEM[q.id] = { id: q.id, kind: 'mcq', q, color: t.color, label: t.nombre + ' · caso clínico', tema: t.id, isCase: true }; });
  t.allCasos = [...t.casos.map(q => q.id), ...(t.casosBanco || []).filter(id => ITEM[id])];
});
const ALL = Object.values(ITEM);
const CASES = ALL.filter(i => i.isCase);

/* ---------- estado ---------- */
function load() { try { const r = JSON.parse(localStorage.getItem(KEY)); if (r && r.v) return Object.assign(DEF(), r, { v: 2 }); } catch (e) {} return DEF(); }
let S = load();
let Z = null, TAB = 'aprende', CUR = null;
function saveLocal() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function save() { S.ts = Date.now(); saveLocal(); cloudQueue(); }

const day = n => S.hist[n] || (S.hist[n] = { xp: 0, n: 0, ok: 0 });
const metDay = n => { const h = S.hist[n]; return !!(h && (h.m || h.f)); };
function streak() { let n = today(), s = 0; if (!metDay(n)) n--; while (metDay(n)) { s++; n--; } return s; }
const lvl = xp => Math.floor(Math.sqrt(xp / 40)) + 1;
const lvlXP = l => 40 * (l - 1) ** 2;
const rango = l => RANGOS[Math.min(l - 1, RANGOS.length - 1)];
const box = id => (S.q[id] ? S.q[id].b : 0);
const mast = ids => ids.length ? ids.reduce((a, id) => a + Math.min(box(id), 4), 0) / (4 * ids.length) : 0;
const domin = ids => ids.filter(id => box(id) >= 3).length;
const isDue = id => { const s = S.q[id]; return !!(s && s.d <= today()); };
const answered = () => Object.values(S.q).reduce((a, s) => a + s.ok + s.ko, 0);
const correct = () => Object.values(S.q).reduce((a, s) => a + s.ok, 0);

function addXP(x) {
  if (!x) return;
  S.xp += x; const h = day(today()); h.xp += x;
  if (!h.m && h.xp >= S.meta) {
    h.m = 1; const s = streak();
    toast('Meta diaria cumplida. Racha de ' + plural(s, 'día', 'días'));
    if (s > 0 && s % 7 === 0 && S.protect < 2) { S.protect++; toast('Ganaste un protector de racha'); }
  }
}
function gradeMCQ(id, ok) {
  const t = today(), isNew = !S.q[id], s = S.q[id] || { b: 0, d: t, ok: 0, ko: 0 };
  if (ok) { s.b = isNew ? 2 : Math.min(s.b + 1, 6); s.ok++; } else { s.b = 0; s.ko++; }
  s.d = t + (ok ? INT[s.b] : 1); s.l = t; S.q[id] = s;
  const h = day(t); h.n++; if (ok) h.ok++;
}
function gradeCard(id, g) {
  const t = today(), isNew = !S.q[id], s = S.q[id] || { b: 0, d: t, ok: 0, ko: 0 };
  if (g === 0) { s.b = 0; s.ko++; s.d = t + 1; }
  else if (g === 1) { s.b = isNew ? 1 : Math.max(1, s.b); s.ok++; s.d = t + 1; }
  else if (g === 2) { s.b = isNew ? 2 : Math.min(s.b + 1, 6); s.ok++; s.d = t + INT[s.b]; }
  else { s.b = isNew ? 3 : Math.min(s.b + 2, 6); s.ok++; s.d = t + INT[s.b]; }
  s.l = t; S.q[id] = s;
  const h = day(t); h.n++; if (g > 0) h.ok++;
}
function checkFreeze() {
  const t = today(); if (S.chk === t) return; S.chk = t;
  let n = t - 1, gap = 0;
  while (gap <= 3 && !metDay(n)) { gap++; n--; }
  if (gap > 0 && gap <= S.protect && metDay(n)) {
    for (let k = 1; k <= gap; k++) day(n + k).f = 1;
    S.protect -= gap; save();
    toast('Usaste ' + plural(gap, 'protector', 'protectores') + ': tu racha sigue viva');
  }
}
/* orden: vencidas primero, luego nuevas (en orden o al azar), luego las menos dominadas */
function prio(ids, keepOrder) {
  const t = today(), q = id => S.q[id];
  const due = ids.filter(id => q(id) && q(id).d <= t).sort((a, b) => q(a).d - q(b).d);
  const fresh = ids.filter(id => !q(id)); if (!keepOrder) shuffle(fresh);
  const rest = ids.filter(id => q(id) && q(id).d > t).sort((a, b) => q(a).b - q(b).b || q(a).d - q(b).d);
  return [...due, ...fresh, ...rest];
}

/* ---------- progreso por tema ---------- */
const secKey = (t, s) => t + ':' + s;
function temaProg(t) {
  const read = t.secciones.filter(s => S.leido[secKey(t.id, s.id)]).length;
  const cards = t.tarjetas.map(c => c.id), quiz = t.quiz.map(q => q.id);
  const p = { read, readT: t.secciones.length, cards, quiz, casos: t.allCasos,
    mCards: mast(cards), mQuiz: mast(quiz), mCasos: mast(t.allCasos),
    dueCards: cards.filter(isDue).length, newCards: cards.filter(id => !S.q[id]).length };
  p.total = (read / p.readT + p.mCards + p.mQuiz + p.mCasos) / 4;
  return p;
}
function modProg(m) {
  const ready = m.temas.filter(t => TEMAS[t.id]);
  if (ready.length) return ready.reduce((a, t) => a + temaProg(TEMAS[t.id]).total, 0) / ready.length;
  return m.casos && UNIT[m.casos] ? mast(UNIT[m.casos].preguntas.map(q => q.id)) * 0.25 : 0;
}
function nextStep(t) {
  const p = temaProg(t);
  const unread = t.secciones.find(s => !S.leido[secKey(t.id, s.id)]);
  if (unread && p.read < p.readT) return { tab: 'aprende', txt: 'Paso 1 · Aprende: ' + unread.titulo, sec: unread.id };
  if (p.dueCards || p.newCards) return { tab: 'memoriza', txt: 'Paso 2 · Memoriza: ' + plural(p.dueCards + p.newCards, 'flashcard', 'flashcards') + ' por repasar' };
  if (p.mQuiz < 0.75) return { tab: 'comprueba', txt: 'Paso 3 · Comprueba: preguntas de teoría' };
  return { tab: 'aplica', txt: 'Paso 4 · Aplica: casos clínicos' };
}
const casoDelDia = () => CASES[((today() * 2654435761) % 4294967296) % CASES.length];

/* ---------- logros ---------- */
const BADGES = [
  { id: 'primera', n: 'Primera dosis', d: 'Responde tu primera pregunta o flashcard', t: () => answered() >= 1 },
  { id: 'lector', n: 'Monografía leída', d: 'Estudia todas las secciones de un tema', t: () => Object.values(TEMAS).some(t => temaProg(t).read === t.secciones.length) },
  { id: 'mazo', n: 'Memoria de elefante', d: 'Domina 30 flashcards', t: () => ALL.filter(i => i.kind === 'card' && box(i.id) >= 3).length >= 30 },
  { id: 'perfecta', n: 'Sin efectos adversos', d: 'Termina una sesión de preguntas sin errores', t: c => !!(c && c.perfect) },
  { id: 'combo10', n: 'Dosis de carga', d: '10 aciertos seguidos', t: () => S.comboMax >= 10 },
  { id: 'racha3', n: 'Buena adherencia', d: 'Racha de 3 días', t: () => streak() >= 3 },
  { id: 'racha7', n: 'Esquema completo', d: 'Racha de 7 días', t: () => streak() >= 7 },
  { id: 'racha30', n: 'Tratamiento crónico', d: 'Racha de 30 días', t: () => streak() >= 30 },
  { id: 'cien', n: 'Cien tomas', d: '100 respuestas en total', t: () => answered() >= 100 },
  { id: 'tema', n: 'Tema dominado', d: 'Lleva un tema al 80%', t: () => Object.values(TEMAS).some(t => temaProg(t).total >= 0.8) },
  { id: 'caso5', n: 'Pase de visita', d: 'Resuelve 5 casos del día', t: () => S.casos >= 5 },
  { id: 'sim80', n: 'Listo para el ENARM', d: '80% o más en un simulacro', t: () => S.simBest >= 80 }
];
function checkBadges(c) {
  const nb = [];
  BADGES.forEach(b => { if (!S.logros[b.id] && b.t(c)) { S.logros[b.id] = today(); nb.push(b); } });
  nb.forEach(b => toast('Logro desbloqueado: ' + b.n));
  return nb;
}
const medal = c => `<svg width="52" height="60" viewBox="0 0 52 60" aria-hidden="true"><path d="M15 1h9l4 17h-9zM37 1h-9l-4 17h9z" fill="${c}" opacity=".55"/><circle cx="26" cy="37" r="20" fill="${c}"/><circle cx="26" cy="37" r="15" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2"/><g transform="rotate(-30 26 37)"><rect x="15" y="32" width="22" height="10" rx="5" fill="#fff"/><path d="M21 32h5v10h-5a5 5 0 0 1 0-10z" fill="#ffd23f"/></g></svg>`;
const MCOL = MATS.flatMap(mt => mt.ruta.modulos.map(m => m.color));

/* ---------- íconos ---------- */
const IC = {
  flame: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z" fill="#f76707"/></svg>',
  bolt: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="#f59f00"/></svg>',
  shield: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z" fill="#4dabf7"/></svg>',
  cap: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><g transform="rotate(-30 12 12)"><rect x="2" y="8" width="20" height="8" rx="4" fill="var(--ink)"/><path d="M7 8h5v8H7a4 4 0 0 1 0-8z" fill="#ffd23f"/></g></svg>',
  heart: on => `<svg width="26" height="24" viewBox="0 0 24 22" aria-hidden="true"><path d="M12 21s-9-5.6-9-12A5 5 0 0 1 12 6a5 5 0 0 1 9 3c0 6.4-9 12-9 12z" fill="${on ? '#e5484d' : 'var(--line)'}"/></svg>`
};
function chipsHTML() {
  const s = streak(), L = lvl(S.xp);
  return `<span class="chip c-st" title="Racha">${IC.flame}<b>${s}</b><small>${s === 1 ? 'día' : 'días'}</small></span>` +
    `<span class="chip c-xp" title="Experiencia total">${IC.bolt}<b>${S.xp}</b><small>XP</small></span>` +
    `<span class="chip c-lv" title="Faltan ${lvlXP(L + 1) - S.xp} XP para el siguiente nivel">${IC.cap}<b>${L}</b><small>Nivel · ${rango(L)}</small></span>` +
    `<span class="chip c-pr" title="Protectores de racha: cubren un día sin estudiar. Ganas uno cada 7 días de racha (máximo 2).">${IC.shield}<b>${S.protect}</b><small>${S.protect === 1 ? 'protector' : 'protectores'}</small></span>`;
}

/* ---------- toast ---------- */
const tq = []; let tBusy = false;
function toast(m) { tq.push(m); if (!tBusy) tNext(); }
function tNext() {
  const m = tq.shift(); if (!m) { tBusy = false; return; } tBusy = true;
  const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = m;
  document.body.appendChild(t); setTimeout(() => { t.remove(); tNext(); }, 2400);
}

/* ---------- vistas ---------- */
let MCUR = null;
function show(v) { ['home', 'materia', 'farmacos', 'calc', 'tema', 'quiz', 'result'].forEach(id => $('#' + id).classList.toggle('hide', id !== v)); document.body.dataset.view = v; const nv = v === 'home' ? 'home' : v === 'farmacos' ? 'fx' : v === 'calc' ? 'calc' : (v === 'materia' || v === 'tema') ? 'study' : ''; document.querySelectorAll('#tabbar [data-nav]').forEach(b => b.classList.toggle('on', b.dataset.nav === nv)); }
function route() {
  if (Z && !$('#quiz').classList.contains('hide')) return;
  const h = location.hash.slice(1);
  if (h.startsWith('tema-') && TEMAS[h.slice(5)]) { renderTema(h.slice(5)); show('tema'); window.scrollTo(0, 0); return; }
  if (h.startsWith('m-') && MATI[h.slice(2)] && MATI[h.slice(2)].ruta) { renderMateria(h.slice(2)); show('materia'); window.scrollTo(0, 0); return; }
  if (h === 'calc') { renderCalcs(); show('calc'); window.scrollTo(0, 0); return; }
  if (h === 'alg') { renderAlgos(); show('calc'); window.scrollTo(0, 0); return; }
  if (h.startsWith('alg-') && AI[h.slice(4)]) { renderAlgo(h.slice(4)); show('calc'); window.scrollTo(0, 0); return; }
  if (h.startsWith('calc-') && CI[h.slice(5)]) { renderCalc(h.slice(5)); show('calc'); window.scrollTo(0, 0); return; }
  if (h === 'farmacos') { renderFarmacos(); show('farmacos'); window.scrollTo(0, 0); return; }
  renderHome(); show('home'); window.scrollTo(0, 0);
}

const STEPS = [['aprende', 'Aprende'], ['memoriza', 'Memoriza'], ['comprueba', 'Comprueba'], ['aplica', 'Aplica']];
const icon = window.icon, ILLU = window.ILLU;
function ringHTML(frac, big, small, color) {
  const R = 36, C = 2 * Math.PI * R;
  return `<svg viewBox="0 0 86 86" aria-hidden="true"><circle cx="43" cy="43" r="${R}" fill="none" stroke="var(--line)" stroke-width="10"/><circle cx="43" cy="43" r="${R}" fill="none" stroke="${color}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - Math.min(frac, 1))}" style="transition:stroke-dashoffset .8s"/></svg><span>${big}<small>${small}</small></span>`;
}

/* ---------- utilidades de materias y fechas ---------- */
const fdateY = n => new Date(n * 864e5).toLocaleDateString('es-MX', { timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric' });
const dToIn = n => new Date(n * 864e5).toISOString().slice(0, 10);
const inToD = v => { const [y, m, d] = String(v).split('-').map(Number); return y && m && d ? Math.round(Date.UTC(y, m - 1, d) / 864e5) : 0; };
const matTopics = mt => mt.ruta.modulos.flatMap(m => m.temas);
const temaMat = id => TOPIC[id] && TOPIC[id].mod.mat;
/* un tema cuenta como estudiado cuando lees todas sus secciones; devuelve el día en que terminaste */
function studiedOn(id) {
  const T = TEMAS[id]; if (!T) return 0;
  const ds = T.secciones.map(s => S.leido[secKey(id, s.id)]);
  return ds.every(Boolean) ? Math.max(...ds.map(Number)) : 0;
}
function matStats(mt) {
  const all = matTopics(mt), ready = all.filter(x => TEMAS[x.id]);
  const done = all.filter(x => studiedOn(x.id)).length;
  const prog = ready.length ? ready.reduce((a, x) => a + temaProg(TEMAS[x.id]).total, 0) / all.length : 0;
  return { all, ready, done, prog };
}
function goTema(id, tab, sec) {
  const d = $('#sheet'); if (d.open) d.close();
  closeSearch();
  CUR = id; TAB = tab || 'aprende';
  const h = 'tema-' + id;
  if (location.hash.slice(1) === h) route(); else location.hash = h;
  if (sec && sec !== TEMAS[id].secciones[0].id) setTimeout(() => { const s = $('#sec-' + sec); if (s) s.scrollIntoView(); }, 90);
}
function lastFor(mt) {
  if (TEMAS[S.last] && (!mt || temaMat(S.last) === mt)) return TEMAS[S.last];
  const pool = mt ? matTopics(mt) : MATS.flatMap(matTopics);
  const f = pool.find(x => TEMAS[x.id] && !studiedOn(x.id)) || pool.find(x => TEMAS[x.id]);
  return f && TEMAS[f.id];
}

/* ---------- plan de estudio ---------- */
function planStats(mt) {
  const t = today(), mon = t - wday(t), all = matTopics(mt);
  const dates = all.map(x => studiedOn(x.id));
  const done = dates.filter(Boolean).length, week = dates.filter(d => d >= mon).length;
  const P = S.plan, fin = P.fin[mt.id] || 0;
  const r = { all, dates, done, week, fin, total: all.length };
  if (!fin) return r;
  const ini = P.ini[mt.id] || t, base = P.base[mt.id] || 0;
  const weeksLeft = Math.max(1, Math.ceil((fin - mon + 1) / 7));
  const remStart = all.length - done + week;
  r.goal = remStart ? Math.ceil(remStart / weeksLeft) : 0;
  const frac = fin > ini ? Math.min(1, Math.max(0, (t - ini) / (fin - ini))) : 1;
  r.expected = base + Math.floor((all.length - base) * frac);
  r.diff = done - r.expected;
  if (done >= all.length) r.st = ['ok', 'Materia terminada'];
  else if (fin < t) r.st = ['bad', 'La fecha ya pasó'];
  else if (r.diff < 0) r.st = ['bad', 'Atrasado ' + plural(-r.diff, 'tema', 'temas')];
  else if (r.diff >= 2) r.st = ['ok', 'Adelantado ' + plural(r.diff, 'tema', 'temas')];
  else r.st = ['ok', 'Al día'];
  /* lo que toca esta semana: lo ya estudiado esta semana + los siguientes pendientes en orden de la ruta */
  const wk = all.filter((x, i) => dates[i] >= mon).map(x => ({ x, done: true }));
  const nxt = all.filter((x, i) => !dates[i]).slice(0, Math.max(0, r.goal - week)).map(x => ({ x, done: false }));
  r.list = [...wk, ...nxt].slice(0, 8);
  return r;
}
function renderPlan() {
  const P = S.plan, t = today(), el = $('#plan'), lt = lastFor();
  const contBtn = lt ? (() => { const ns = nextStep(lt); return `<button class="btn pri" data-tema="${lt.id}" data-tab="${ns.tab}" data-sec="${ns.sec || ''}">${S.last ? 'Seguir con' : 'Empezar con'} ${esc(lt.nombre.length > 34 ? lt.nombre.slice(0, 32) + '…' : lt.nombre)} →</button>`; })() : '';
  if (!P.ex) {
    el.className = 'plan empty';
    el.innerHTML = `<div class="ptop"><span class="pcount">${icon('calendario')}</span><div><h2>Arma tu plan de estudio</h2><p>Pon la fecha de tu ENARM y cuándo quieres terminar cada materia. La página calcula cuántos temas te tocan por semana y te avisa si te atrasas.</p></div><button class="btn yel" data-plan>Crear mi plan</button></div>${contBtn ? `<div class="pfoot"><p>O sigue estudiando donde te quedaste.</p>${contBtn}</div>` : ''}`;
    return;
  }
  el.className = 'plan';
  const days = P.ex - t, wk = Math.max(0, Math.ceil(days / 7));
  const fins = MATS.map(mt => P.fin[mt.id]).filter(Boolean), lastFin = fins.length ? Math.max(...fins) : 0;
  const repaso = lastFin && P.ex > lastFin ? Math.floor((P.ex - lastFin) / 7) : 0;
  let anyPend = false;
  const soon = CAT.length - MATS.length;
  const rows = MATS.map(mt => {
    const r = planStats(mt);
    if (!r.fin) return `<div class="pmat" style="--c:${mt.color}"><div class="pmh"><span class="lic">${icon(mt.ic)}</span><div><b>${esc(mt.nombre)}</b><span>${r.done} de ${r.total} temas estudiados · sin fecha para terminar</span></div><button class="btn" data-plan>Poner fecha</button></div></div>`;
    const chips = r.list.map(({ x, done }) => {
      const ready = !!TEMAS[x.id]; if (!ready) anyPend = true;
      return done ? `<button class="done" data-tema="${x.id}"><i>✓</i>${esc(x.nombre)}</button>`
        : ready ? `<button data-tema="${x.id}"><i>${icon('libro')}</i>${esc(x.nombre)}</button>`
        : `<button class="pend" data-pend="${x.id}"><i></i>${esc(x.nombre)} · en preparación</button>`;
    }).join('');
    const wfrac = r.goal ? Math.min(1, r.week / r.goal) : 1;
    return `<div class="pmat" style="--c:${mt.color}">
      <div class="pmh"><span class="lic">${icon(mt.ic)}</span><div><b>${esc(mt.nombre)}</b><span>${r.goal ? 'Meta: ' + plural(r.goal, 'tema', 'temas') + ' por semana' : 'Sin temas pendientes'} · terminar el ${fdateY(r.fin)}</span></div><span class="tag ${r.st[0]}">${r.st[1]}</span></div>
      <div class="pbar"><div class="track"><u style="width:${pct(wfrac)}%"></u></div><span>Esta semana: ${r.week} de ${r.goal}</span></div>
      ${chips ? `<div class="pweek">${chips}</div>` : ''}
      <div class="pbar"><div class="track"><u style="width:${pct(r.done / r.total)}%;opacity:.55"></u></div><span>Total: ${r.done} de ${r.total}</span></div>
    </div>`;
  }).join('');
  el.innerHTML = `<div class="ptop"><span class="pcount"><b>${days >= 0 ? wk : 0}</b><small>${wk === 1 ? 'semana' : 'semanas'}</small></span><div><h2>${days >= 0 ? 'ENARM: ' + fdateY(P.ex) : 'La fecha del ENARM ya pasó'}</h2><p>${days > 0 ? 'Faltan ' + plural(days, 'día', 'días') + '.' : ''}${repaso ? (soon ? ' Después del ' + fdateY(lastFin) + ' te quedan ' + plural(repaso, 'semana', 'semanas') + ' para las demás materias y el repaso final.' : ' Te quedan ' + plural(repaso, 'semana', 'semanas') + ' de repaso final después de terminar tus materias.') : lastFin ? ' Tu última materia termina justo antes del examen: deja tiempo para el repaso final.' : ''}</p></div><button class="btn" data-plan>Editar plan</button></div>
    ${rows}
    <div class="pfoot"><p>Un tema cuenta como estudiado al leer todas sus secciones; el repaso del día evita que lo olvides.${anyPend ? ' Los temas en preparación aún no tienen teoría escrita.' : ''}${soon ? ' Las otras ' + soon + ' materias entran al plan cuando tengan contenido.' : ''}</p>${contBtn}</div>`;
}
function openPlan() {
  const P = S.plan, d = $('#sheet'), t = today();
  d.style.setProperty('--c', 'var(--cob)');
  d.innerHTML = `<div class="dh"><div><h2>Tu plan de estudio</h2><small>Puedes cambiar las fechas cuando quieras</small></div><button class="x" data-close aria-label="Cerrar">✕</button></div>
  <div class="db"><div class="form">
    <label>Fecha de tu ENARM<input type="date" id="pEx" value="${P.ex ? dToIn(P.ex) : ''}" min="${dToIn(t + 1)}"><small>Si todavía no sale la convocatoria, pon una fecha aproximada y la ajustas después.</small></label>
    ${MATS.map(mt => { const r = planStats(mt), rem = r.total - r.done; return `<label>Terminar ${esc(mt.nombre)} el<input type="date" data-fin="${mt.id}" value="${P.fin[mt.id] ? dToIn(P.fin[mt.id]) : ''}" min="${dToIn(t + 7)}"><small>Te faltan ${plural(rem, 'tema', 'temas')}. Para terminar en 6 meses serían unos ${plural(Math.ceil(rem / 26), 'tema', 'temas')} por semana; en 3 meses, ${Math.ceil(rem / 13)}.</small></label>`; }).join('')}
  </div>
  <div class="dbrow"><button class="btn yel" data-plansave>Guardar plan</button>${P.ex ? '<button class="btn" data-plandel>Borrar plan</button>' : ''}</div>
  <p id="planMsg" style="margin:12px 0 0;color:var(--bad);font-weight:700"></p></div>`;
  if (!d.open) d.showModal();
}
function savePlan() {
  const t = today(), ex = inToD($('#pEx').value), msg = m => { $('#planMsg').textContent = m; };
  if (!ex || ex <= t) return msg('Pon una fecha de examen futura.');
  const fin = {};
  for (const inp of document.querySelectorAll('[data-fin]')) {
    const v = inToD(inp.value); if (!v) continue;
    if (v <= t) return msg('La fecha para terminar ' + MATI[inp.dataset.fin].nombre + ' debe ser futura.');
    if (v > ex) return msg('La fecha para terminar ' + MATI[inp.dataset.fin].nombre + ' cae después del examen.');
    fin[inp.dataset.fin] = v;
  }
  const P = S.plan;
  Object.keys(fin).forEach(id => { if (P.fin[id] !== fin[id]) { P.ini[id] = t; P.base[id] = planStats(MATI[id]).done; } });
  P.ex = ex; P.fin = fin;
  save(); $('#sheet').close(); route(); toast('Plan guardado');
}

/* ---------- portada ---------- */
function renderHome() {
  const t = today(), h = S.hist[t] || { xp: 0 }, s = streak();
  $('#chips').innerHTML = chipsHTML();
  $('#tStats').innerHTML = chipsHTML();
  renderPlan();

  $('#ring').innerHTML = ringHTML(h.xp / S.meta, h.xp, '/' + S.meta + ' XP', h.xp >= S.meta ? '#ffb400' : 'var(--ink)');
  $('#streakTitle').textContent = s ? 'Racha de ' + plural(s, 'día', 'días') : 'Empieza tu racha';
  $('#streakSub').textContent = (h.m ? 'Meta de hoy cumplida.' : 'Te faltan ' + (S.meta - h.xp) + ' XP para la meta de hoy.') + (S.protect ? ' Protectores: ' + S.protect + '.' : '');

  const mon = t - wday(t), DL = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  $('#week').innerHTML = DL.map((l, i) => {
    const n = mon + i, hd = S.hist[n];
    const cls = hd && hd.m ? 'met' : hd && hd.f ? 'frz' : n === t ? 'now' : '';
    return `<div class="dbox ${cls}" title="${fdate(n)}${hd ? ': ' + hd.xp + ' XP' : ''}"><i></i>${l}</div>`;
  }).join('');

  const due = ALL.filter(i => isDue(i.id)).length, cdd = S.casoDia === t;
  $('#acts').innerHTML = [
    ['repaso', 'ciclo', 'Repaso del día', due ? 'Flashcards y preguntas de todos tus temas que tocan hoy' : 'Nada pendiente por hoy', due || '', !due, true],
    ['caso', 'foco', 'Caso del día', cdd ? 'Resuelto hoy' : 'Una pregunta con XP doble', '', cdd],
    ['sim', 'reloj', 'Simulacro', '20 casos clínicos en 20 minutos', '', false]
  ].map(([go, ic, b, sp, em, dis, hot]) => `<button class="act${hot && !dis ? ' hot' : ''}" data-go="${go}" ${dis ? 'disabled' : ''}><i>${icon(ic)}</i><span><b>${b}</b>${sp}</span>${em !== '' ? `<em>${em}</em>` : '<span></span>'}</button>`).join('');

  $('#matSub').textContent = 'Toca una materia para ver su ruta. Las grises llegan pronto.';
  const lt = lastFor();
  $('#cont0').innerHTML = lt ? `<button class="contb" data-tema="${lt.id}" style="--c:${lt.color || 'var(--cob)'}"><i>▶</i><span><small>Continuar donde te quedaste</small><b>${esc(lt.nombre)}</b></span><em>${esc(TOPIC[lt.id] ? TOPIC[lt.id].mod.nombre : '')}</em></button>` : '';
  $('#mats').innerHTML = CAT.map(mt => {
    if (!mt.ruta) return `<button class="tile off" data-soon="${mt.id}" style="--c:${mt.color}" title="${esc(mt.nombre)}: próximamente"><span class="tlock">${icon('candado')}</span><i>${icon(mt.ic)}</i><b>${esc(mt.corto || mt.nombre)}</b><small>Pronto</small></button>`;
    const st = matStats(mt), p = pct(st.prog);
    return `<button class="tile on" data-mat="${mt.id}" style="--c:${mt.color}"><em>${p}%</em><i>${icon(mt.ic)}</i><b>${esc(mt.nombre)}</b><small>${st.done} de ${st.all.length} temas · ${mt.ruta.modulos.length} módulos</small><span class="tbar"><u style="width:${Math.max(p, 3)}%"></u></span></button>`;
  }).join('');
  $('#tools').innerHTML = [
    ['#farmacos', '', 'pastilla', '#0c8599', 'Fármacos', FARMACOS.length + ' fichas'],
    ['#calc', '', 'calc', '#2f9e44', 'Calculadoras', CALCS.length + ' escalas y fórmulas'],
    ['#alg', '', 'ciclo', '#1971c2', 'Algoritmos', ALGOS.length + ' guías paso a paso'],
    ['', 'data-nav="search"', 'lupa', '#7048e8', 'Buscar', 'En todo el contenido'],
    ['', 'data-plan', 'calendario', '#e67700', 'Plan de estudio', S.plan.ex ? 'Revisa tus fechas' : 'Crea el tuyo']
  ].map(([h, at, ic, c, n, sb]) => h ? `<a class="qk" href="${h}" style="--c:${c}"><i>${icon(ic)}</i><b>${n}</b><small>${sb}</small></a>` : `<button class="qk" ${at} style="--c:${c}"><i>${icon(ic)}</i><b>${n}</b><small>${sb}</small></button>`).join('');

  const end = t + (6 - wday(t)), start = end - 18 * 7 + 1; let cells = '';
  for (let n = start; n <= end; n++) {
    const hd = S.hist[n]; let c = '';
    if (n > t) c = '" style="visibility:hidden';
    else if (hd && hd.m) c = 'l4'; else if (hd && hd.f) c = 'fz'; else if (hd && hd.xp >= S.meta / 2) c = 'l2'; else if (hd && hd.xp > 0) c = 'l1';
    cells += `<i class="${c}" title="${fdate(n)}: ${hd ? hd.xp : 0} XP"></i>`;
  }
  $('#heat').innerHTML = cells;
  const A = answered();
  $('#figs').innerHTML = `<div><b>${A}</b><span>respuestas</span></div><div><b>${A ? pct(correct() / A) + '%' : '—'}</b><span>aciertos</span></div><div><b>${ALL.filter(i => box(i.id) >= 3).length}</b><span>dominadas</span></div><div><b>${S.simBest ? S.simBest + '%' : '—'}</b><span>mejor simulacro</span></div>`;

  const got = BADGES.filter(b => S.logros[b.id]).length;
  $('#bdgSub').textContent = got + ' de ' + BADGES.length + ' desbloqueados.';
  $('#badges').innerHTML = BADGES.map((b, i) => `<div class="bdg ${S.logros[b.id] ? '' : 'off'}">${medal(MCOL[i % MCOL.length])}<b>${esc(b.n)}</b><span>${esc(b.d)}</span></div>`).join('');
  $('#metaSeg').innerHTML = [[30, 'Ligera'], [50, 'Normal'], [100, 'Intensa']].map(([v, l]) => `<button data-meta="${v}" aria-pressed="${S.meta === v}">${l} · ${v} XP</button>`).join('');
}
function openSoon(id) {
  const mt = MATI[id], d = $('#sheet');
  d.style.setProperty('--c', mt.color);
  d.innerHTML = `<div class="dh"><div><h2>${esc(mt.nombre)}</h2><small>Próximamente</small></div><button class="x" data-close aria-label="Cerrar">✕</button></div>
  <div class="db"><p>${esc(mt.desc)}</p><p>Esta materia todavía no tiene contenido. Cuando esté lista aparecerá aquí con su propia ruta de temas, con el mismo método de cuatro pasos, y entrará en tu plan de estudio. Tu racha, tu XP y tu repaso diario son los mismos para todas las materias.</p></div>`;
  if (!d.open) d.showModal();
}

/* ---------- materia ---------- */
function renderMateria(id) {
  const mt = MATI[id]; MCUR = mt;
  $('#materia').style.setProperty('--c', mt.color);
  $('#mChips').innerHTML = chipsHTML();
  $('#mBrand').textContent = mt.nombre;
  $('#mCrumbs').innerHTML = `<a href="#">Inicio</a><span>›</span><span>Materia</span>`;
  $('#mTitle').textContent = mt.nombre + (id === 'farmacologia' ? ' desde cero' : '');
  $('#mLead').textContent = mt.desc;
  const lastT = lastFor(mt), cb = $('#cont');
  if (lastT) {
    const ns = nextStep(lastT), p = temaProg(lastT), m = MOD[lastT.modulo];
    const done = [p.read >= p.readT, p.mCards >= 0.75, p.mQuiz >= 0.75, p.mCasos >= 0.75];
    cb.classList.remove('hide');
    cb.style.setProperty('--c', lastT.color); cb.dataset.tema = lastT.id; cb.dataset.tab = ns.tab; cb.dataset.sec = ns.sec || '';
    cb.innerHTML = `<span class="ill">${icon(m.ic)}</span><div><small>${S.last === lastT.id ? 'Continúa donde te quedaste' : 'Siguiente tema'} · ${esc(m.nombre)} · ${pct(p.total)}%</small><h2>${esc(lastT.nombre)}</h2>
      <div class="minis">${STEPS.map((st, i) => `<span class="${done[i] ? 'done' : ''}${st[0] === ns.tab ? ' on' : ''}"><i>${done[i] ? '✓' : i + 1}</i>${st[1]}</span>`).join('')}</div>
      <p>${esc(ns.txt)}</p></div><span class="go">Continuar →</span>`;
  } else cb.classList.add('hide');

  const st = matStats(mt), ids = st.ready.flatMap(x => TEMAS[x.id].tarjetas.map(c => c.id));
  const r = planStats(mt);
  $('#mSide').innerHTML = `<div class="goal"><div class="ring">${ringHTML(st.prog, pct(st.prog) + '%', 'avance', mt.color)}</div><div><h3>Tu avance en ${esc(mt.nombre)}</h3><p>${st.done} de ${st.all.length} temas estudiados.${r.fin ? ' Meta: ' + plural(r.goal || 0, 'tema', 'temas') + ' por semana.' : ''}</p></div></div>
    <div class="figs"><div><b>${st.ready.length}</b><span>temas con teoría</span></div><div><b>${ids.filter(i => box(i) >= 3).length}</b><span>flashcards dominadas</span></div><div><b>${ids.filter(i => !S.q[i]).length}</b><span>flashcards nuevas</span></div></div>
    ${id === 'farmacologia' ? `<a class="btn" href="#farmacos" style="text-decoration:none">${icon('lupa').replace('<svg', '<svg width="20" height="20"')}Índice de fármacos</a>` : ''}
    ${r.fin ? '' : '<button class="btn" data-plan>Poner fecha para terminar esta materia</button>'}`;

  const mods = mt.ruta.modulos;
  $('#routeSub').textContent = `${mods.length} módulos y ${st.all.length} temas${id === 'farmacologia' ? ', en el orden de tu temario' : ''} · ${st.ready.length} con teoría lista`;
  $('#route').innerHTML = mods.map((m, mi) => {
    const mp = modProg(m), nc = m.casos && UNIT[m.casos] ? UNIT[m.casos].preguntas.length : 0;
    return `<article class="line" style="--c:${m.color}"><div class="lh"><span class="lic">${icon(m.ic)}</span><div><small>Módulo ${mi + 1}</small><h3>${esc(m.nombre)}</h3></div><span class="lpct">${pct(mp)}%</span></div>
      <ol class="stops">${m.temas.map(tp => {
        const T = TEMAS[tp.id], ex = tp.extra ? 'Extra ENARM · ' : '';
        if (!T) return `<li class="pend"><button class="stop" data-pend="${tp.id}"><span class="dot"></span><span><b>${esc(tp.nombre)}</b><small>${ex}En preparación</small></span></button></li>`;
        const p = temaProg(T);
        return `<li class="ready"><button class="stop" data-tema="${tp.id}"><span class="dot"></span><span><b>${esc(tp.nombre)}</b><small>${ex}${esc(nextStep(T).txt.split(':')[0])}</small></span><span class="spct${p.total ? '' : ' new'}">${p.total ? pct(p.total) + '%' : 'Nuevo'}</span></button></li>`;
      }).join('')}</ol>
      ${nc ? `<button class="mcases" data-modcasos="${m.casos}"><span>Casos clínicos del módulo</span><span>${nc} →</span></button>` : ''}</article>`;
  }).join('');
}

/* ---------- índice de fármacos ---------- */
const norm = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const FXC = f => { const T = (f.t || []).map(id => TEMAS[id]).find(Boolean); return T ? T.color : 'var(--cob)'; };
function renderFarmacos() {
  $('#fxSub').textContent = `${FARMACOS.length} fármacos de los temas ya escritos, acomodados por sistema y familia. Toca uno para ver su ficha. El índice crece con cada tema nuevo.`;
  renderFxList();
}
function renderFxList() {
  const q = norm($('#fxFilter').value.trim()), FAMS = window.FAMILIAS || [], byFam = {};
  FARMACOS.forEach((f, i) => {
    if (q && !norm([f.n, ...(f.a || []), f.g].join(' ')).includes(q)) return;
    const k = FAMS.some(x => x.id === f.fam) ? f.fam : 'otros';
    (byFam[k] = byFam[k] || []).push(i);
  });
  const fams = [...FAMS, { id: 'otros', sis: 'Otros', n: 'Otros fármacos' }].filter(x => byFam[x.id]);
  const sis = [...new Set(fams.map(x => x.sis))];
  const sid = x => 'fx-' + norm(x).replace(/[^a-z0-9]+/g, '-');
  $('#fxAbc').innerHTML = sis.map(x => `<a href="#farmacos" data-abc="${sid(x).slice(3)}">${esc(x)}</a>`).join('');
  $('#fxList').innerHTML = sis.length ? sis.map(x => `<div class="fxlet" id="${sid(x)}"><h2>${esc(x)}</h2>${fams.filter(f => f.sis === x).map(f => {
    const ids = byFam[f.id], c = FXC(FARMACOS[ids[0]]);
    return `<section class="fxfam" style="--c:${c}"><h3>${esc(f.n)} <span>${ids.length}</span></h3>${f.d ? `<p>${md(f.d)}</p>` : ''}<div class="fxgrid">${ids.map(i => { const d = FARMACOS[i], al = (d.a || []).filter((y, j, A) => norm(y) !== norm(d.n) && A.findIndex(z => norm(z) === norm(y)) === j); return `<button class="drow" style="--c:${FXC(d)}" data-farmaco="${i}"><span><b>${esc(d.n)}</b><small>${esc(d.g)}${al.length ? ' · también: ' + esc(al.join(', ')) : ''}</small></span></button>`; }).join('')}</div></section>`;
  }).join('')}</div>`).join('')
    : '<p class="muted">Ningún fármaco coincide con ese filtro.</p>';
}
function openFarmaco(i) {
  const f = FARMACOS[i], d = $('#sheet'), c = FXC(f);
  closeSearch();
  d.style.setProperty('--c', c);
  const rows = [['Mecanismo', f.mec], ['Usos', f.uso], ['Efectos adversos', f.ram], ['Contraindicaciones', f.ci], ['Interacciones', f.ix], ['Otros nombres', f.a && f.a.join(', ')]].filter(r => r[1]);
  const temas = (f.t || []).filter(id => TEMAS[id]);
  d.innerHTML = `<div class="dh"><div><h2>${esc(f.n)}</h2><small>${esc(f.g)}</small></div><button class="x" data-close aria-label="Cerrar">✕</button></div>
  <div class="db"><dl class="dfx">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${md(v)}</dd></div>`).join('')}${f.dato ? `<div class="star"><dt>Dato ENARM</dt><dd>${md(f.dato)}</dd></div>` : ''}</dl>
  ${toolsForFx(f.n)}
  ${temas.length ? `<p class="muted" style="margin-bottom:8px">Se estudia en:</p><div class="dbrow">${temas.map(id => `<button class="btn" data-tema="${id}">${esc(TEMAS[id].nombre)} →</button>`).join('')}</div>` : ''}</div>`;
  if (!d.open) d.showModal();
}

/* ---------- buscador ---------- */
function blockText(b) {
  if (b.p) return b.p; if (b.ul) return b.ul.join(' · '); if (b.ol) return b.ol.join(' · ');
  if (b.ojo) return b.ojo; if (b.mnemo) return b.mnemo;
  if (b.tabla) return [b.tabla.cab, ...b.tabla.filas].map(r => r.join(' · ')).join(' · ');
  if (b.ficha) return [b.ficha.t, b.ficha.sub || '', ...b.ficha.filas.map(r => r.join(': '))].join(' · ');
  if (b.flujo) return b.flujo.map(x => [x.t, x.d || ''].join(': ')).join(' · ');
  if (b.mapa) return [b.mapa.centro, ...b.mapa.ramas.map(r => [r.t, ...r.hijos].join(' · '))].join(' · ');
  if (b.pie) return b.pie;
  return '';
}
let SIDX = null;
function searchIndex() {
  if (SIDX) return SIDX;
  const E = [], add = e => { e.raw = e.raw ? String(e.raw).replace(/\*\*/g, '') : ''; e.ht = norm(e.title); e.hb = norm(e.raw); E.push(e); };
  FARMACOS.forEach((f, i) => add({ k: 'f', i, title: f.n, sub: f.g, raw: [...(f.a || []), f.g, f.mec, f.uso].join(' · '), alias: norm((f.a || []).join(' ')), c: FXC(f), ic: 'pastilla' }));
  ALGOS.forEach(a => { const k = ccat(a.cat); add({ k: 'a', id: a.id, title: a.n, sub: 'Algoritmo · ' + k[1], raw: a.d, c: k[2], ic: 'ciclo' }); });
  CALCS.forEach(c => { const k = ccat(c.cat); add({ k: 'k', id: c.id, title: c.n, sub: 'Calculadora · ' + k[1], raw: c.d, c: k[2], ic: 'calc' }); });
  MATS.forEach(mt => mt.ruta.modulos.forEach(m => m.temas.forEach(tp => add({ k: 't', id: tp.id, ready: !!TEMAS[tp.id], title: tp.nombre, sub: mt.nombre + ' · ' + m.nombre + (TEMAS[tp.id] ? '' : ' · en preparación'), raw: tp.desc || '', c: m.color, ic: m.ic }))));
  Object.values(TEMAS).forEach(T => {
    const sn = {};
    T.secciones.forEach(s => { sn[s.id] = s.titulo; add({ k: 's', tema: T.id, sec: s.id, title: s.titulo, sub: T.nombre, raw: [s.esencial || '', ...s.bloques.map(blockText)].join(' · '), c: T.color, ic: 'libro' }); });
    T.tarjetas.forEach(c => add({ k: 'c', tema: T.id, sec: c.s, title: c.f, sub: T.nombre + ' · ' + (sn[c.s] || ''), raw: Array.isArray(c.b) ? c.b.join(' · ') : c.b, c: T.color, ic: 'foco' }));
  });
  return (SIDX = E);
}
function hl(raw, toks) {
  const n = norm(raw), mk = new Array(raw.length).fill(false);
  toks.forEach(t => { let p = n.indexOf(t); while (p >= 0) { for (let j = p; j < p + t.length; j++) mk[j] = true; p = n.indexOf(t, p + t.length); } });
  let o = '', on = false;
  for (let j = 0; j < raw.length; j++) { if (mk[j] !== on) { o += mk[j] ? '<mark>' : '</mark>'; on = mk[j]; } o += esc(raw[j]); }
  return o + (on ? '</mark>' : '');
}
function snippet(raw, toks) {
  const n = norm(raw); let p = -1;
  for (const t of toks) { p = n.indexOf(t); if (p >= 0) break; }
  if (p < 0) return '';
  let a = Math.max(0, p - 50); const b = Math.min(raw.length, p + 90);
  if (a) { const sp = raw.indexOf(' ', a); if (sp > 0 && sp < p) a = sp + 1; }
  return (a ? '…' : '') + hl(raw.slice(a, b), toks) + (b < raw.length ? '…' : '');
}
function runSearch(q) {
  const toks = norm(q).split(/\s+/).filter(t => t.length > 1 || /\d/.test(t));
  if (!toks.length) return null;
  const res = [], full = norm(q).trim();
  searchIndex().forEach(e => {
    let sc = 0;
    for (const t of toks) {
      if (e.ht.startsWith(t)) sc += 30; else if (e.ht.includes(' ' + t) || (e.alias && e.alias.includes(t))) sc += 20; else if (e.ht.includes(t)) sc += 12;
      else if (e.hb.includes(t)) sc += 2; else return;
    }
    if (e.ht === full) sc += 50;
    sc += { f: 6, t: 5, s: 3, c: 0 }[e.k];
    res.push([sc, e]);
  });
  res.sort((a, b) => b[0] - a[0]);
  return { toks, res: res.map(r => r[1]) };
}
const SGROUPS = [['f', 'Fármacos', 6], ['k', 'Calculadoras', 3], ['a', 'Algoritmos', 3], ['t', 'Temas', 4], ['s', 'Secciones de teoría', 5], ['c', 'Flashcards', 5]];
function renderSearch(box) {
  const inp = box.querySelector('input'), out = box.querySelector('.sres'), q = inp.value.trim();
  const r = runSearch(q);
  if (!r) { out.classList.add('hide'); return; }
  let html = '';
  SGROUPS.forEach(([k, name, cap]) => {
    const g = r.res.filter(e => e.k === k).slice(0, cap); if (!g.length) return;
    html += `<h4>${name}</h4>` + g.map(e => {
      const attr = e.k === 'f' ? `data-farmaco="${e.i}"` : e.k === 'k' ? `data-calcgo="${e.id}"` : e.k === 'a' ? `data-alggo="${e.id}"` : e.k === 't' ? (e.ready ? `data-tema="${e.id}"` : `data-pend="${e.id}"`) : `data-tema="${e.tema}" data-sec="${e.sec}"`;
      let sub = esc(e.sub);
      if ((e.k === 's' || e.k === 'c') && !r.toks.every(t => e.ht.includes(t))) { const sn = snippet(e.raw, r.toks); if (sn) sub += ' — ' + sn; }
      return `<button ${attr} style="--c:${e.c}"><i>${icon(e.ic)}</i><span><b>${hl(e.title, r.toks)}</b><small>${sub}</small></span></button>`;
    }).join('');
  });
  out.innerHTML = (html || `<p class="none">Nada coincide con “${esc(q)}”. Prueba con otra palabra.</p>`) + `<a class="all" href="#farmacos">Ver índice de fármacos</a>`;
  out.classList.remove('hide');
}
function closeSearch() { const ov = $('#sOver'); if (ov) ov.classList.add('hide'); document.querySelectorAll('.srch').forEach(b => { b.querySelector('.sres').classList.add('hide'); b.querySelector('input').value = ''; }); }
let sTimer = 0;
document.addEventListener('input', e => {
  if (e.target.matches('[data-search]')) { const box = e.target.closest('.srch'); clearTimeout(sTimer); sTimer = setTimeout(() => renderSearch(box), 90); }
  if (e.target.id === 'fxFilter') renderFxList();
});
document.addEventListener('keydown', e => {
  const inS = e.target.closest && e.target.closest('.srch'); if (!inS) return;
  const btns = [...inS.querySelectorAll('.sres button, .sres a')], i = btns.indexOf(document.activeElement);
  if (e.key === 'Escape') { closeSearch(); e.target.blur(); return; }
  if (e.key === 'Enter' && e.target.matches('[data-search]') && btns.length > 1) { e.preventDefault(); btns[0].click(); return; }
  if (e.key === 'ArrowDown' && btns.length) { e.preventDefault(); btns[Math.min(btns.length - 1, i + 1)].focus(); }
  if (e.key === 'ArrowUp' && btns.length) { e.preventDefault(); if (i <= 0) inS.querySelector('input').focus(); else btns[i - 1].focus(); }
});
document.addEventListener('focusin', e => { if (e.target.matches && e.target.matches('[data-search]') && e.target.value.trim()) renderSearch(e.target.closest('.srch')); });
document.addEventListener('pointerdown', e => { if (!e.target.closest('.srch')) document.querySelectorAll('.sres').forEach(o => o.classList.add('hide')); });
document.addEventListener('click', e => { const a = e.target.closest('[data-abc]'); if (a) { e.preventDefault(); const s = $('#fx-' + a.dataset.abc); if (s) s.scrollIntoView({ behavior: 'smooth' }); } const l = e.target.closest('.sres a'); if (l) closeSearch(); });

/* ---------- tema ---------- */
function block(b) {
  if (b.p) return `<p>${md(b.p)}</p>`;
  if (b.ul) return `<ul>${b.ul.map(x => `<li>${md(x)}</li>`).join('')}</ul>`;
  if (b.ol) return `<ol>${b.ol.map(x => `<li>${md(x)}</li>`).join('')}</ol>`;
  if (b.ojo) return `<div class="ojo">${icon('alerta')}<div><b>Ojo ENARM</b>${md(b.ojo)}</div></div>`;
  if (b.mnemo) return `<div class="mnemo">${icon('foco')}<div><b>Para recordar</b>${md(b.mnemo)}</div></div>`;
  if (b.fig) return FIGS[b.fig] ? `<figure>${FIGS[b.fig]()}${b.pie ? `<figcaption><b>Esquema</b><span>${md(b.pie)}</span></figcaption>` : ''}</figure>` : '';
  if (b.tabla) {
    const cab = b.tabla.cab;
    return `<div class="tbw"><table class="tb stack"><thead><tr>${cab.map(c => `<th>${md(c)}</th>`).join('')}</tr></thead><tbody>${b.tabla.filas.map(r => `<tr>${r.map((c, i) => `<td data-l="${esc(cab[i] || '')}">${md(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  if (b.mapa) {
    const r = b.mapa.ramas;
    return `<div class="cmap"><div class="cm-root">${md(b.mapa.centro)}${b.mapa.sub ? `<small>${md(b.mapa.sub)}</small>` : ''}</div><div class="cm-br" style="--n:${r.length}">${r.map(x => `<div class="cm-b" style="--k:${x.c || 'var(--c)'}"><div class="cm-h">${md(x.t)}${x.s ? `<small>${md(x.s)}</small>` : ''}</div><ul>${x.hijos.map(h => `<li>${md(h)}</li>`).join('')}</ul></div>`).join('')}</div></div>`;
  }
  if (b.ficha) {
    const f = b.ficha, n = f.filas.length;
    return `<div class="ficha" style="--k:${f.c || 'var(--c)'}"><div class="fi-h"><span class="fi-ic">${icon(f.ic || 'pastilla')}</span><div><b>${md(f.t)}</b>${f.sub ? `<small>${md(f.sub)}</small>` : ''}</div><span class="fi-org">${(f.org || []).map(o => icon(o)).join('')}</span></div>
      <dl class="fi-g">${f.filas.map(([k, v], i) => `<div class="${n % 2 && i === n - 1 ? 'w' : ''}"><dt>${esc(k)}</dt><dd>${md(v)}</dd></div>`).join('')}</dl></div>`;
  }
  if (b.flujo) return `<div class="flujo" style="--n:${b.flujo.length}">${b.flujo.map((x, i) => `<div class="fl"${x.c ? ` style="--k:${x.c}"` : ''}><em>${esc(x.e || 'Paso ' + (i + 1))}</em><b>${md(x.t)}</b><span>${md(x.d || '')}</span></div>`).join('')}</div>`;
  return '';
}
function renderTema(id) {
  const t = TEMAS[id], m = MOD[t.modulo], p = temaProg(t);
  if (CUR !== id) { CUR = id; TAB = 'aprende'; }
  S.last = id; saveLocal();
  $('#tema').style.setProperty('--c', t.color);
  $('#tChips').innerHTML = chipsHTML();
  const mt = m.mat;
  $('#tBack').href = '#m-' + mt.id; $('#tBack').textContent = '← ' + mt.nombre;
  $('#tBrand').textContent = mt.nombre;
  $('#tMod').innerHTML = `<a href="#">Inicio</a><span>›</span><a href="#m-${mt.id}">${esc(mt.nombre)}</a><span>›</span><span>Módulo ${m.n} · ${esc(m.nombre)}</span>`;
  $('#tTitle').textContent = t.nombre;
  $('#tIntro').textContent = t.intro;
  $('#tBig').innerHTML = `<div class="ring">${ringHTML(p.total, pct(p.total) + '%', 'del tema', t.color)}</div><span class="lic" style="--c:${t.color}">${icon(m.ic)}</span>`;
  const st = [
    [`${p.read} de ${p.readT} secciones`, p.read / p.readT],
    [`${p.cards.length - p.newCards} de ${p.cards.length} vistas${p.dueCards ? ' · ' + p.dueCards + ' hoy' : ''}`, p.mCards],
    [`${domin(p.quiz)} de ${p.quiz.length} dominadas`, p.mQuiz],
    [`${domin(p.casos)} de ${p.casos.length} dominados`, p.mCasos]
  ];
  $('#tSteps').innerHTML = STEPS.map(([k, name], i) => { const [sub, v] = st[i]; return `<button class="stp${v >= 0.999 ? ' done' : ''}" data-tab="${k}" aria-pressed="${TAB === k}"><i>${v >= 0.999 ? '✓' : i + 1}</i><b>${name}</b><span>${sub}</span><span class="bar"><u style="width:${pct(v)}%"></u></span></button>`; }).join('');
  $('#tBody').innerHTML = TAB === 'aprende' ? tabAprende(t, p) : TAB === 'memoriza' ? tabMemoriza(t, p) : TAB === 'comprueba' ? tabComprueba(t, p) : tabAplica(t, p);
  watchToc();
}
let tocObs = null;
function watchToc() {
  if (tocObs) tocObs.disconnect();
  const secs = document.querySelectorAll('#tBody .sec, #tBody .mapcard'); if (!secs.length || !window.IntersectionObserver) return;
  tocObs = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) document.querySelectorAll('.toc button').forEach(b => b.classList.toggle('cur', 'sec-' + b.dataset.goto === e.target.id)); });
  }, { rootMargin: '-20% 0px -70% 0px' });
  secs.forEach(s => tocObs.observe(s));
}
function tabAprende(t, p) {
  const nC = sid => t.tarjetas.filter(c => c.s === sid).length;
  return `<div class="art"><details class="toc"${matchMedia('(min-width:1081px)').matches ? ' open' : ''}><summary><h3>Contenido del tema</h3><div class="tocp"><span class="track"><i style="width:${pct(p.read / p.readT)}%"></i></span>${p.read}/${p.readT}</div></summary>
    <nav>${t.mapa ? '<button data-goto="mapa"><i>★</i>Mapa del tema</button>' : ''}${t.secciones.map((s, i) => { const d = S.leido[secKey(t.id, s.id)]; return `<button data-goto="${s.id}" class="${d ? 'done' : ''}"><i>${d ? '✓' : i + 1}</i>${esc(s.titulo)}</button>`; }).join('')}</nav>
    <p class="src"><b>Fuentes:</b> ${t.fuentes.map(esc).join('; ')}.</p></details>
    <div>${t.mapa ? `<section class="mapcard" id="sec-mapa"><h2>Mapa del tema</h2><p>Todo el tema en una sola vista. Léelo antes de empezar y vuelve aquí al final para repasar.</p>${block({ mapa: t.mapa })}</section>` : ''}
    ${t.secciones.map((s, i) => {
      const done = !!S.leido[secKey(t.id, s.id)];
      return `<section class="sec" id="sec-${s.id}"><div class="sech2"><span class="n">${i + 1}</span><div><small>Sección ${i + 1} de ${t.secciones.length}</small><h2>${esc(s.titulo)}</h2></div></div>
        <div class="esen">${icon('llave')}<div><b>Lo esencial</b>${md(s.esencial)}</div></div>${s.bloques.map(block).join('')}
        <div class="secf"><button class="btn ${done ? 'done' : 'yel'}" data-read="${s.id}">${done ? '✓ Estudiada' : 'Marcar como estudiada · +5 XP'}</button>${nC(s.id) ? `<button class="btn" data-go="cards" data-sec="${s.id}">Flashcards de esta sección (${nC(s.id)})</button>` : ''}</div></section>`;
    }).join('')}${toolsForTema(t.id)}</div></div>`;
}
function startCard(pic, title, text, nums, btn, extra) {
  return `<section class="start"><div class="pic">${ILLU[pic]}</div><div><h2>${title}</h2><p>${text}</p><div class="nums">${nums.map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join('')}</div>${btn}${extra || ''}</div></section>`;
}
function tabMemoriza(t, p) {
  const n = Math.min(15, p.dueCards + p.newCards) || 15, secs = t.secciones.filter(s => t.tarjetas.some(c => c.s === s.id));
  return `<div class="tabp">${startCard('cartas', 'Flashcards', 'Lee la pregunta, respóndela en tu cabeza y voltea la tarjeta. Califícate con honestidad: lo que no sabías vuelve mañana y lo que sabes se espacia 3, 7, 16 días o más.',
      [[p.dueCards, 'para hoy'], [p.newCards, 'nuevas'], [domin(p.cards), 'dominadas']], `<button class="btn yel" data-go="cards">Estudiar ${n} flashcards</button>`,
      `<div class="chipsx">${secs.map(s => `<button data-go="cards" data-sec="${s.id}">${esc(s.titulo)} · ${t.tarjetas.filter(c => c.s === s.id).length}</button>`).join('')}</div>`)}
    <section class="panel deck wide"><h2>Mazo completo</h2><p>Para leer de corrido. Los puntos muestran tu nivel en cada tarjeta.</p>
      ${secs.map(s => `<details><summary>${esc(s.titulo)}</summary>${t.tarjetas.filter(c => c.s === s.id).map(c => `<div class="crd"><b>${esc(c.f)}</b><div>${Array.isArray(c.b) ? `<ul>${c.b.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : esc(c.b)}</div><span class="lvl" title="Nivel ${box(c.id)} de 6">${[1, 2, 3, 4, 5, 6].map(k => `<i class="${box(c.id) >= k ? 'on' : ''}"></i>`).join('')}</span></div>`).join('')}</details>`).join('')}</section></div>`;
}
function tabComprueba(t, p) {
  return `<div class="tabp">${startCard('check', 'Preguntas directas', 'Preguntas cortas de teoría, sin caso clínico, para confirmar que entendiste. Tienes 3 vidas y lo que falles se repite al final.',
      [[`${domin(p.quiz)}/${p.quiz.length}`, 'dominadas'], [p.quiz.filter(id => S.q[id]).length, 'contestadas']], '<button class="btn yel" data-go="quiz">Hacer 10 preguntas</button>')}
    <section class="panel"><h2>¿Ya estás listo?</h2><p>Haz este paso después de estudiar las secciones y repasar las flashcards una vez.</p><ul><li>Secciones estudiadas: <b>${p.read} de ${p.readT}</b></li><li>Flashcards vistas: <b>${p.cards.length - p.newCards} de ${p.cards.length}</b></li></ul></section>
    <section class="panel"><h2>Si fallas</h2><p>Cada explicación dice el porqué. Si fallas varias de un mismo tema, vuelve a esa sección en Aprende y luego a sus flashcards.</p></section></div>`;
}
function tabAplica(t, p) {
  return `<div class="tabp">${startCard('caso', 'Casos clínicos', 'Casos estilo ENARM que obligan a usar lo aprendido: elegir el fármaco, reconocer el efecto adverso o seguir el algoritmo de la guía.',
      [[`${domin(p.casos)}/${p.casos.length}`, 'dominados'], [p.casos.filter(id => S.q[id]).length, 'resueltos']], `<button class="btn yel" data-go="casos">Resolver ${Math.min(8, p.casos.length)} casos</button>`)}
    <section class="panel"><h2>Cómo leer un caso</h2><ul><li>Subraya edad, embarazo, comorbilidades y fármacos que ya toma.</li><li>Busca la "firma" del efecto adverso: tos, edema, gota, potasio, QT.</li><li>Revisa si piden el <b>siguiente paso</b>, el <b>mecanismo</b> o el <b>fármaco de elección</b>.</li></ul></section>
    <section class="panel"><h2>Para sumar más XP</h2><p>El caso del día de la portada da XP doble y el simulacro mezcla casos de todos los módulos con tiempo.</p></section></div>`;
}

/* ---------- sesiones ---------- */
function start(mode, opt) {
  opt = opt || {};
  const t = opt.tema ? TEMAS[opt.tema] : null;
  let ids = [], title = '', color = '#2340c8', hearts = 3, mult = 1, secs = 0;
  if (mode === 'cards') {
    let pool = t.tarjetas.filter(c => !opt.sec || c.s === opt.sec).map(c => c.id);
    ids = prio(pool, true).slice(0, opt.sec ? 30 : 15); title = 'Flashcards · ' + t.nombre; color = t.color; hearts = null;
  } else if (mode === 'quiz') { ids = shuffle(prio(t.quiz.map(q => q.id)).slice(0, 10)); title = 'Comprueba · ' + t.nombre; color = t.color; }
  else if (mode === 'casos') { ids = shuffle(prio(t.allCasos).slice(0, 8)); title = 'Casos · ' + t.nombre; color = t.color; }
  else if (mode === 'modcasos') { const u = UNIT[opt.unit]; ids = shuffle(prio(u.preguntas.map(q => q.id)).slice(0, 8)); title = 'Casos · ' + u.nombre; color = u.color; }
  else if (mode === 'repaso') { ids = ALL.filter(i => isDue(i.id)).sort((a, b) => S.q[a.id].d - S.q[b.id].d).slice(0, 20).map(i => i.id); title = 'Repaso del día'; hearts = null; }
  else if (mode === 'caso') { ids = [casoDelDia().id]; title = 'Caso del día'; hearts = null; mult = 2; }
  else { ids = shuffle(CASES.map(i => i.id)).slice(0, 20); title = 'Simulacro'; hearts = null; secs = 20 * 60; }
  if (!ids.length) { toast('No hay nada pendiente aquí por ahora'); return; }
  if ($('#sheet').open) $('#sheet').close();
  Z = { mode, opt, title, color, hearts, mult, sim: mode === 'sim', left: secs, tick: 0, i: 0, ok: 0, ko: 0, xp: 0, combo: 0, wrong: [], newB: [], ans: [], answered: false, shown: false, t0: Date.now(), back: location.hash,
    items: ids.map(id => ({ it: ITEM[id], ord: shuffle([0, 1, 2, 3]), again: false })) };
  $('#quiz').style.setProperty('--c', color);
  $('#qTimer').classList.toggle('hide', !Z.sim);
  show('quiz'); window.scrollTo(0, 0); renderQ();
  if (Z.sim) { tickTimer(); Z.tick = setInterval(tickTimer, 1000); }
}
function tickTimer() {
  if (!Z) return;
  $('#qTimer').textContent = Math.floor(Z.left / 60) + ':' + String(Z.left % 60).padStart(2, '0');
  if (Z.left <= 0) { finish(true); return; }
  Z.left--;
}
const heartsHTML = () => Z.hearts == null ? '' : [0, 1, 2].map(k => IC.heart(k < Z.hearts)).join('');
function backHTML(b) { return Array.isArray(b) ? `<ol>${b.map(x => `<li>${esc(x)}</li>`).join('')}</ol>` : `<p style="margin:0">${esc(b)}</p>`; }
function renderQ() {
  const cur = Z.items[Z.i], it = cur.it, q = it.q;
  $('#qProg').style.width = (Z.i / Z.items.length * 100) + '%';
  $('#qHearts').innerHTML = heartsHTML();
  $('#qBody').style.setProperty('--c', it.color);
  $('#qInfo').textContent = `${Z.title} · ${Z.i + 1} de ${Z.items.length}` + (Z.mult > 1 ? ' · XP doble' : '');
  Z.answered = false; Z.shown = false;
  if (it.kind === 'card') {
    $('#qBody').innerHTML = `<span class="tag">Flashcard · ${esc(it.label)}</span>${cur.again ? '<span class="combo">Otra vez</span>' : ''}
      <div class="card"><div class="front">${esc(q.f)}</div><div class="back hide" id="cBack">${backHTML(q.b)}</div></div>
      <p class="hint" id="cHint">Piensa tu respuesta y luego voltea la tarjeta (barra espaciadora).</p>`;
    $('#qActs').innerHTML = `<button class="btn pri" data-act="reveal">Mostrar respuesta</button>`;
    return;
  }
  $('#qBody').innerHTML = `<span class="tag">${esc(it.label)}</span>${cur.again ? '<span class="combo">Otra oportunidad</span>' : ''}${Z.combo >= 3 && !Z.sim ? `<span class="combo">Combo ×${Z.combo}</span>` : ''}
    ${q.caso ? `<p class="case">${esc(q.caso)}</p>` : ''}<p class="qq">${esc(q.q)}</p>
    <div class="opts">${cur.ord.map((o, k) => `<button class="opt${Z.sim && Z.ans[Z.i] === o ? ' pick' : ''}" data-k="${k}"><span class="k">${LET[k]}</span><span>${esc(q.o[o])}</span></button>`).join('')}</div><div id="fb"></div>`;
  $('#qActs').innerHTML = `<button class="btn pri" data-act="next" ${Z.sim && Z.ans[Z.i] != null ? '' : 'disabled'}>${Z.sim ? (Z.i === Z.items.length - 1 ? 'Terminar simulacro' : 'Siguiente') : 'Continuar'}</button>`;
}
function reveal() {
  if (!Z || Z.shown) return;
  Z.shown = true;
  $('#cBack').classList.remove('hide'); $('#cHint').textContent = '¿Qué tan bien lo sabías? (teclas 1 a 4)';
  $('#qActs').innerHTML = [['Otra vez', 'mañana'], ['Difícil', 'mañana'], ['Bien', 'en días'], ['Fácil', 'más tarde']].map(([l, s], g) => `<button class="btn gr g${g}" data-grade="${g}">${l}<small>${s}</small></button>`).join('');
}
function gradeC(g) {
  if (!Z || !Z.shown) return;
  const cur = Z.items[Z.i];
  if (!cur.again) {
    gradeCard(cur.it.id, g);
    if (g === 0) { Z.ko++; Z.wrong.push({ it: cur.it }); } else Z.ok++;
  }
  const x = [1, 3, 5, 5][g] * Z.mult; Z.xp += x; addXP(x);
  if (g === 0 && !cur.again) Z.items.push({ it: cur.it, ord: [0, 1, 2, 3], again: true });
  Z.newB.push(...checkBadges()); save();
  advance();
}
function pick(k) {
  if (!Z) return;
  const cur = Z.items[Z.i]; if (cur.it.kind !== 'mcq') return;
  const q = cur.it.q, chosen = cur.ord[k];
  if (chosen == null) return;
  if (Z.sim) {
    Z.ans[Z.i] = chosen;
    document.querySelectorAll('.opt').forEach((b, j) => b.classList.toggle('pick', j === k));
    $('[data-act=next]').disabled = false; return;
  }
  if (Z.answered) return;
  Z.answered = true;
  const ok = chosen === q.r;
  if (!cur.again) gradeMCQ(cur.it.id, ok);
  document.querySelectorAll('.opt').forEach((b, j) => {
    b.disabled = true;
    if (cur.ord[j] === q.r) b.classList.add('ok', 'now'); else if (j === k) b.classList.add('ko');
  });
  if (ok) {
    Z.combo++; S.comboMax = Math.max(S.comboMax, Z.combo);
    let g = cur.again ? 5 : 10; if (Z.combo >= 5) g += 5; g *= Z.mult;
    Z.xp += g; addXP(g); if (!cur.again) Z.ok++;
  } else {
    Z.combo = 0;
    if (!cur.again) { Z.ko++; Z.wrong.push({ it: cur.it, chosen }); }
    if (Z.hearts != null) Z.hearts--;
    if (!cur.again && Z.mode !== 'caso' && (Z.hearts == null || Z.hearts > 0)) Z.items.push({ it: cur.it, ord: shuffle([0, 1, 2, 3]), again: true });
    $('#qHearts').innerHTML = heartsHTML();
  }
  const PR = ['¡Correcto!', '¡Exacto!', '¡Así es!', '¡Bien razonado!'];
  $('#fb').innerHTML = `<div class="fb ${ok ? 'good' : 'bad'}" role="status"><h3>${ok ? PR[Math.floor(Math.random() * PR.length)] : 'Respuesta correcta: ' + esc(q.o[q.r])}</h3>
    <p>${esc(q.exp)}</p>${q.perla ? `<p class="perla"><b>Perla:</b> ${esc(q.perla)}</p>` : ''}${q.ref ? `<p class="ref">Fuente: ${esc(q.ref)}</p>` : ''}</div>`;
  Z.newB.push(...checkBadges()); save();
  const nx = $('[data-act=next]');
  nx.textContent = Z.hearts === 0 ? 'Ver resultados' : Z.i === Z.items.length - 1 ? 'Terminar' : 'Continuar';
  nx.disabled = false; nx.focus({ preventScroll: true });
  $('#qProg').style.width = ((Z.i + 1) / Z.items.length * 100) + '%';
  $('#fb').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
function next() {
  if (!Z) return;
  const cur = Z.items[Z.i];
  if (cur.it.kind === 'card') return;
  if (Z.sim) { if (Z.ans[Z.i] == null) return; }
  else { if (!Z.answered) return; if (Z.hearts === 0) return finish(false); }
  advance();
}
function advance() {
  Z.i++;
  if (Z.i >= Z.items.length) return finish(true);
  renderQ(); window.scrollTo(0, 0);
}
function finish(complete) {
  if (!Z) return;
  clearInterval(Z.tick);
  let bonus = 0, perfect = false;
  if (Z.sim) {
    const upto = complete ? Z.items.length : Z.i + (Z.ans[Z.i] != null ? 1 : 0);
    for (let i = 0; i < upto; i++) {
      const it = Z.items[i].it, a = Z.ans[i], ok = a === it.q.r;
      gradeMCQ(it.id, ok);
      if (ok) { Z.ok++; bonus += 5; } else { Z.ko++; Z.wrong.push({ it, chosen: a }); }
    }
    if (complete) { bonus += 20; S.simBest = Math.max(S.simBest, pct(Z.ok / Z.items.length)); }
  } else if (complete) {
    if (Z.mode === 'caso') { S.casos++; S.casoDia = today(); }
    else { bonus = 10; if (Z.ko === 0 && Z.items.length >= 5 && Z.items[0].it.kind === 'mcq') { bonus += 15; perfect = true; } }
  }
  if (bonus) { addXP(bonus); Z.xp += bonus; }
  Z.newB.push(...checkBadges({ perfect }));
  save();
  renderResult(complete, perfect);
}
function renderResult(complete, perfect) {
  const total = Z.ok + Z.ko, p = total ? pct(Z.ok / total) : 0, secs = Math.round((Date.now() - Z.t0) / 1000), s = streak();
  const cards = Z.items[0].it.kind === 'card' && Z.mode === 'cards';
  let head;
  if (Z.hearts === 0) head = 'Te quedaste sin vidas';
  else if (!complete) head = 'Sesión interrumpida';
  else if (perfect) head = 'Sesión perfecta';
  else head = p >= 80 ? 'Excelente dosis' : p >= 60 ? 'Buen avance' : 'Toca repasar';
  const sub = Z.sim ? `Simulacro: ${Z.ok} de ${complete ? Z.items.length : total} correctas.` : cards ? `${Z.title}: sabías ${Z.ok} de ${total} a la primera.` : `${Z.title}: ${Z.ok} de ${total} correctas a la primera.`;
  const backTema = Z.opt && Z.opt.tema;
  $('#rBody').innerHTML = `<div class="rhead"><div class="bx">+${Z.xp}</div><div><h1>${head}</h1><p>${esc(sub)} Lo que fallaste vuelve mañana en tu repaso.</p></div></div>
  <div class="rstats"><div><b>${p}%</b><span>${cards ? 'sabías' : 'precisión'}</span></div><div><b>${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</b><span>tiempo</span></div><div><b>${plural(s, 'día', 'días')}</b><span>racha</span></div><div><b>Nivel ${lvl(S.xp)}</b><span>${rango(lvl(S.xp))}</span></div></div>
  ${Z.newB.length ? `<div class="panel"><h2>Logros nuevos</h2><div class="newb">${Z.newB.map(b => `<div class="bdg">${medal('#2340c8')}<b>${esc(b.n)}</b><span>${esc(b.d)}</span></div>`).join('')}</div></div>` : ''}
  <div class="rlist">${Z.wrong.length ? `<h2>Para repasar (${Z.wrong.length})</h2>` + Z.wrong.map(w => {
    const q = w.it.q;
    if (w.it.kind === 'card') return `<div class="miss" style="--c:${w.it.color}"><p><b>${esc(q.f)}</b></p>${backHTML(q.b)}</div>`;
    return `<div class="miss" style="--c:${w.it.color}">${q.caso ? `<p>${esc(q.caso)}</p>` : ''}<p><b>${esc(q.q)}</b></p>${w.chosen != null ? `<p class="you">Tu respuesta: ${esc(q.o[w.chosen])}</p>` : '<p class="you">Sin responder</p>'}<p class="good">Correcta: ${esc(q.o[q.r])}</p><p>${esc(q.exp)}</p>${q.perla ? `<p class="perla"><b>Perla:</b> ${esc(q.perla)}</p>` : ''}</div>`;
  }).join('') : (total ? '<h2>Sin errores en esta sesión</h2>' : '')}</div>
  <div class="ractions">${Z.mode !== 'caso' ? `<button class="btn yel" data-again="1">Otra ronda</button>` : ''}${backTema ? `<button class="btn pri" data-back="1">Volver al tema</button>` : ''}<button class="btn" data-home="1">Ir a la ruta</button></div>`;
  show('result'); window.scrollTo(0, 0);
}
function exitSession(toHash) {
  if (Z) clearInterval(Z.tick);
  Z = null;
  if (location.hash === toHash) route(); else location.hash = toHash;
}

/* ---------- hoja para temas en preparación ---------- */
function openPend(id) {
  const tp = TOPIC[id], m = tp.mod, u = m.casos && UNIT[m.casos], d = $('#sheet');
  d.style.setProperty('--c', m.color);
  d.innerHTML = `<div class="dh"><div><h2>${esc(tp.nombre)}</h2></div><button class="x" data-close aria-label="Cerrar">✕</button></div>
  <div class="db"><p>${esc(tp.desc)}</p><p>La teoría, las flashcards y las preguntas de este tema todavía no están escritas. Se van agregando en el orden de la ruta.</p>${tp.extra ? '<p>Este tema no venía en tu temario: se agregó porque el ENARM lo pregunta.</p>' : ''}
  ${u ? `<p>Mientras tanto puedes practicar los <b>${u.preguntas.length} casos clínicos</b> del módulo ${esc(m.nombre)}, cada uno con explicación.</p><button class="btn yel" data-modcasos="${m.casos}">Practicar casos del módulo</button>` : '<p>Este módulo aún no tiene casos clínicos.</p>'}</div>`;
  if (!d.open) d.showModal();
}

/* ---------- nube (artifact de Claude) ---------- */
let cref = null, cBusy = false, cAgain = false, cTimer = 0;
const setSync = t => { $('#sync').textContent = t; };
function cloudQueue() { if (!cref) return; clearTimeout(cTimer); cTimer = setTimeout(cloudPush, 1500); }
async function cloudPush() {
  if (!cref) return;
  if (cBusy) { cAgain = true; return; }
  cBusy = true;
  try { await cref.set({ json: JSON.stringify(S), ts: S.ts }); setSync('Progreso guardado en tu cuenta'); }
  catch (e) { setSync('Sin conexión a tu cuenta: el progreso queda en este navegador'); }
  cBusy = false;
  if (cAgain) { cAgain = false; cloudPush(); }
}
async function cloudInit() {
  try {
    if (!window.claude || typeof window.claude.use !== 'function') return;
    const db = await window.claude.use('db'), user = await window.claude.use('user');
    if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    const ref = db.doc('data/users/' + id + '/farmacologia');
    const snap = await ref.get();
    cref = ref;
    if (snap.exists) {
      let rs = null; try { rs = JSON.parse(snap.data().json); } catch (e) {}
      if (rs && rs.v && (rs.ts || 0) > (S.ts || 0) && !Z) { S = Object.assign(DEF(), rs, { v: 2 }); saveLocal(); route(); setSync('Progreso cargado de tu cuenta'); return; }
    }
    if (S.ts) cloudPush(); else setSync('Progreso guardado en tu cuenta');
  } catch (e) { /* se queda en localStorage */ }
}

/* ---------- eventos ---------- */
let resetArm = 0;
const bkMsg = t => { $('#bkMsg').textContent = t; };
document.addEventListener('click', e => {
  const el = e.target.closest('button, dialog'); if (!el) return;
  if (el.tagName === 'DIALOG') { if (e.target === el) el.close(); return; }
  const d = el.dataset;
  if (d.tema) return goTema(d.tema, d.tab, d.sec);
  if (d.farmaco != null) return openFarmaco(+d.farmaco);
  if (d.mat) { location.hash = 'm-' + d.mat; return; }
  if (d.soon) return openSoon(d.soon);
  if (d.plan != null) return openPlan();
  if (d.plansave != null) return savePlan();
  if (d.plandel != null) { S.plan = DEF().plan; save(); $('#sheet').close(); route(); toast('Plan borrado'); return; }
  if (d.pend) { closeSearch(); return openPend(d.pend); }
  if (d.modcasos) return start('modcasos', { unit: d.modcasos });
  if (d.close != null) return $('#sheet').close();
  if (d.tab) { TAB = d.tab; renderTema(CUR); if (window.scrollY > 300) $('#tBody').scrollIntoView(); return; }
  if (d.goto) { const s = $('#sec-' + d.goto); if (s) s.scrollIntoView({ behavior: 'smooth' }); return; }
  if (d.read) {
    const k = secKey(CUR, d.read);
    if (!S.leido[k]) { S.leido[k] = today(); addXP(5); Z = null; checkBadges(); save(); }
    const y = window.scrollY; renderTema(CUR); window.scrollTo(0, y); return;
  }
  if (d.go) {
    if (['cards', 'quiz', 'casos'].includes(d.go)) return start(d.go, { tema: CUR, sec: d.sec });
    return start(d.go, {});
  }
  if (d.act === 'reveal') return reveal();
  if (d.act === 'next') return next();
  if (d.grade != null) return gradeC(+d.grade);
  if (d.k != null) return pick(+d.k);
  if (d.again) { const m = Z.mode, o = Z.opt; Z = null; return start(m, o); }
  if (d.back) return exitSession('#tema-' + Z.opt.tema);
  if (d.home) return exitSession('#');
  if (d.meta) { S.meta = +d.meta; const h = S.hist[today()]; if (h && !h.m && h.xp >= S.meta) h.m = 1; save(); renderHome(); return; }
});
$('#qExit').addEventListener('click', () => {
  if (!Z) return;
  const any = Z.sim ? Z.ans.some(a => a != null) : (Z.ok + Z.ko > 0);
  if (any) finish(false); else exitSession(Z.back || '#');
});
document.addEventListener('keydown', e => {
  if ($('#quiz').classList.contains('hide') || !Z || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key.toLowerCase(), cur = Z.items[Z.i];
  if (cur.it.kind === 'card') {
    if ((k === ' ' || k === 'enter') && !Z.shown) { reveal(); e.preventDefault(); }
    else if (Z.shown && '1234'.includes(k) && k.length === 1) { gradeC(+k - 1); e.preventDefault(); }
    return;
  }
  const map = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
  if (k in map) { pick(map[k]); e.preventDefault(); }
  else if (k === 'enter') {
    if (document.activeElement && document.activeElement.tagName === 'BUTTON') return;
    const nx = $('[data-act=next]'); if (nx && !nx.disabled) { next(); e.preventDefault(); }
  }
});
$('.set').addEventListener('toggle', e => { if (e.target.open) { $('#bk').value = JSON.stringify(S); bkMsg(''); } });
$('#bkCopy').addEventListener('click', async () => {
  const ta = $('#bk'); ta.value = JSON.stringify(S);
  try { await navigator.clipboard.writeText(ta.value); bkMsg('Respaldo copiado. Pégalo en una nota o correo para guardarlo.'); }
  catch (err) { ta.select(); bkMsg('Selecciona el texto y cópialo con Ctrl+C.'); }
});
$('#bkLoad').addEventListener('click', () => {
  try {
    const r = JSON.parse($('#bk').value);
    if (!r || !r.v || typeof r.q !== 'object') throw 0;
    S = Object.assign(DEF(), r, { v: 2 }); save(); renderHome(); bkMsg('Progreso restaurado.');
  } catch (err) { bkMsg('Ese texto no es un respaldo válido.'); }
});
$('#reset').addEventListener('click', e => {
  const b = e.currentTarget;
  if (Date.now() - resetArm > 4000) { resetArm = Date.now(); b.textContent = 'Toca de nuevo para borrar todo'; setTimeout(() => { b.textContent = 'Borrar progreso'; }, 4000); return; }
  S = DEF(); save(); renderHome(); b.textContent = 'Borrar progreso'; bkMsg('Progreso borrado.'); resetArm = 0;
});
window.addEventListener('hashchange', route);


/* ---------- pomodoro ---------- */
const PKEY = 'enarm-pomo';
const PMODES = { focus: ['Enfoque', '#e8590c'], short: ['Descanso corto', '#2f9e44'], long: ['Descanso largo', '#1c7ed6'] };
const PRESETS = { '25': { focus: 25, short: 5, long: 15 }, '50': { focus: 50, short: 10, long: 20 } };
let PO = (() => { try { const r = JSON.parse(localStorage.getItem(PKEY)); if (r && r.mode) return r; } catch (e) {} return { mode: 'focus', end: 0, left: 0, n: 0, pre: '25' }; })();
const pLen = m => PRESETS[PO.pre][m] * 60000;
const pSave = () => { try { localStorage.setItem(PKEY, JSON.stringify(PO)); } catch (e) {} };
const pLeft = () => PO.end ? Math.max(0, PO.end - Date.now()) : (PO.left || pLen(PO.mode));
const mmss = ms => { const s = Math.ceil(ms / 1000); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
const TITLE = document.title;
function pBeep() {
  try {
    const A = new (window.AudioContext || window.webkitAudioContext)();
    [0, 0.35, 0.7].forEach(t => { const o = A.createOscillator(), g = A.createGain(); o.frequency.value = 880; o.connect(g); g.connect(A.destination); g.gain.setValueAtTime(0.0001, A.currentTime + t); g.gain.exponentialRampToValueAtTime(0.3, A.currentTime + t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, A.currentTime + t + 0.28); o.start(A.currentTime + t); o.stop(A.currentTime + t + 0.3); });
  } catch (e) {}
}
function pDone(silent) {
  const was = PO.mode;
  PO.end = 0; PO.left = 0;
  if (was === 'focus') {
    PO.n = (PO.n || 0) + 1;
    const h = day(today()); h.p = (h.p || 0) + 1; save();
    PO.mode = PO.n % 4 === 0 ? 'long' : 'short';
  } else PO.mode = 'focus';
  pSave();
  if (!silent) { pBeep(); toast(was === 'focus' ? '¡Pomodoro terminado! Toma un descanso.' : 'Descanso terminado: a estudiar.'); }
  pRender();
}
function pRender() {
  const fab = $('#pomoFab'), pan = $('#pomoPanel'); if (!fab) return;
  const run = !!PO.end, left = pLeft(), [mname, mcol] = PMODES[PO.mode], frac = 1 - left / pLen(PO.mode);
  fab.style.setProperty('--pc', mcol);
  fab.classList.toggle('run', run || !!PO.left);
  fab.innerHTML = `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="27" r="16" fill="currentColor"/><path d="M24 11c-2-4-6-5-9-4 3 1 5 3 6 5M24 11c2-4 6-5 9-4-3 1-5 3-6 5M24 11v-5" stroke="#2f9e44" stroke-width="3" fill="none" stroke-linecap="round"/></svg>${run || PO.left ? `<b>${mmss(left)}</b>` : '<b>Pomodoro</b>'}`;
  fab.setAttribute('aria-label', 'Pomodoro' + (run ? ', quedan ' + mmss(left) : ''));
  const tbp = $('#tbPomo'); if (tbp) { tbp.classList.toggle('run', run || !!PO.left); tbp.querySelector('b').textContent = run || PO.left ? mmss(left) : 'Pomodoro'; }
  document.title = run ? mmss(left) + ' · ' + mname + ' — ' + TITLE : TITLE;
  if (pan.classList.contains('hide')) return;
  const R = 70, C = 2 * Math.PI * R, h = S.hist[today()] || {};
  pan.style.setProperty('--pc', mcol);
  pan.innerHTML = `<div class="ph"><b>Pomodoro</b><button class="x" data-pomo="close" aria-label="Cerrar">✕</button></div>
    <div class="seg pmodes">${Object.entries(PMODES).map(([k, [n]]) => `<button data-pomo="mode" data-m="${k}" aria-pressed="${PO.mode === k}">${n}</button>`).join('')}</div>
    <div class="pclock"><svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="${R}" fill="none" stroke="var(--line)" stroke-width="10"/><circle cx="80" cy="80" r="${R}" fill="none" stroke="var(--pc)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - Math.min(1, Math.max(0, frac)))}" transform="rotate(-90 80 80)"/></svg><span><b>${mmss(left)}</b><small>${mname}</small></span></div>
    <div class="pbtns"><button class="btn yel" data-pomo="toggle">${run ? 'Pausar' : PO.left ? 'Reanudar' : 'Iniciar'}</button><button class="btn" data-pomo="reset" ${!run && !PO.left ? 'disabled' : ''}>Reiniciar</button><button class="btn" data-pomo="skip" title="Pasar al siguiente bloque">Saltar</button></div>
    <div class="pdots" title="Cada 4 pomodoros toca un descanso largo">${[0, 1, 2, 3].map(i => `<i class="${i < (PO.n || 0) % 4 ? 'on' : ''}"></i>`).join('')}<span>Hoy: ${plural(h.p || 0, 'pomodoro', 'pomodoros')}</span></div>
    <div class="seg ppre">${Object.keys(PRESETS).map(k => `<button data-pomo="pre" data-pk="${k}" aria-pressed="${PO.pre === k}">${PRESETS[k].focus} / ${PRESETS[k].short} min</button>`).join('')}</div>
    <p class="pnote">Estudia sin distracciones durante el bloque de enfoque y descansa al terminar. Suena una alarma al acabar cada bloque; el reloj sigue aunque cambies de tema.</p>`;
}
document.addEventListener('click', e => {
  const fab = e.target.closest('#pomoFab');
  if (fab) { $('#pomoPanel').classList.toggle('hide'); pRender(); return; }
  const b = e.target.closest('[data-pomo]'); if (!b) return;
  const a = b.dataset.pomo;
  if (a === 'close') $('#pomoPanel').classList.add('hide');
  if (a === 'toggle') { if (PO.end) { PO.left = PO.end - Date.now(); PO.end = 0; } else { PO.end = Date.now() + pLeft(); PO.left = 0; } }
  if (a === 'reset') { PO.end = 0; PO.left = 0; }
  if (a === 'skip') { PO.end = 0; PO.left = 0; PO.mode = PO.mode === 'focus' ? ((PO.n || 0) % 4 === 3 ? 'long' : 'short') : 'focus'; }
  if (a === 'mode') { PO.mode = b.dataset.m; PO.end = 0; PO.left = 0; }
  if (a === 'pre') { PO.pre = b.dataset.pk; if (!PO.end) PO.left = 0; }
  pSave(); pRender();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#pomoPanel').classList.contains('hide')) $('#pomoPanel').classList.add('hide'); });
setInterval(() => { if (PO.end && Date.now() >= PO.end) pDone(false); else if (PO.end) pRender(); }, 1000);
if (PO.end && Date.now() >= PO.end) pDone(true);
pRender();


/* ---------- tamaño del texto ---------- */
const FS = [0.85, 0.92, 1, 1.1, 1.2, 1.32, 1.45];
let fsI = (() => { const v = +localStorage.getItem('enarm-fs'); const i = FS.indexOf(v); return i >= 0 ? i : 2; })();
function fsApply() {
  document.documentElement.style.setProperty('--fs', FS[fsI]);
  try { localStorage.setItem('enarm-fs', FS[fsI]); } catch (e) {}
  document.querySelectorAll('[data-fs="-1"]').forEach(b => { b.disabled = fsI === 0; });
  document.querySelectorAll('[data-fs="1"]').forEach(b => { b.disabled = fsI === FS.length - 1; });
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-fs]'); if (!b) return;
  fsI = Math.max(0, Math.min(FS.length - 1, fsI + +b.dataset.fs));
  fsApply(); toast('Tamaño del texto: ' + Math.round(FS[fsI] * 100) + '%');
});
fsApply();


/* ---------- barra inferior (celular) y búsqueda a pantalla completa ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-nav]'), c = e.target.closest('[data-sclose]');
  if (c) { closeSearch(); return; }
  if (!b) return;
  const n = b.dataset.nav;
  if (n === 'home') { if (location.hash && location.hash !== '#') location.hash = ''; else window.scrollTo({ top: 0, behavior: 'smooth' }); }
  if (n === 'study') { const mt = temaMat(S.last) || MATS[0]; const h = '#m-' + mt.id; if (location.hash === h) window.scrollTo({ top: 0, behavior: 'smooth' }); else location.hash = h; }
  if (n === 'fx') location.hash = 'farmacos';
  if (n === 'calc') location.hash = 'calc';
  if (n === 'search' && matchMedia('(min-width:761px)').matches) { const i = document.querySelector('body > div:not(.hide) .top [data-search]'); if (i) { window.scrollTo({ top: 0, behavior: 'smooth' }); i.focus(); } return; }
  if (n === 'search') { const ov = $('#sOver'); ov.classList.remove('hide'); const i = ov.querySelector('input'); i.value = ''; ov.querySelector('.sres').classList.add('hide'); setTimeout(() => i.focus(), 30); }
  if (n === 'pomo') { $('#pomoPanel').classList.toggle('hide'); pRender(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#sOver').classList.contains('hide')) closeSearch(); });



/* ---------- algoritmos ---------- */
const ALGOS = window.ALGOS || [], AI = {};
ALGOS.forEach(a => { AI[a.id] = a; });
let AID = null, AP = [], AL = [], CPRE = null;
const cSwitch = cur => `<nav class="cswitch" aria-label="Herramientas clínicas"><a href="#calc"${cur === 'calc' ? ' aria-current="page"' : ''}>${icon('calc')}Calculadoras <span>${CALCS.length}</span></a><a href="#alg"${cur === 'alg' ? ' aria-current="page"' : ''}>${icon('ciclo')}Algoritmos <span>${ALGOS.length}</span></a></nav>`;
function renderAlgos() {
  AID = null; CCUR = null;
  $('#calc .brand span').textContent = 'Algoritmos';
  $('#cBody').innerHTML = `<section class="in fxhead chead">${cSwitch('alg')}
    <h1>Algoritmos</h1>
    <p class="lead">Las guías de práctica clínica convertidas en preguntas: contestas lo que encuentras en el paciente y llegas a la conducta a seguir, que es justo lo que pregunta el ENARM.</p></section>
  <section class="in clist"><div class="agrid">${ALGOS.map(a => { const k = ccat(a.cat), nq = Object.values(a.nodes).filter(n => !n.f).length, nf = Object.values(a.nodes).filter(n => n.f).length; return `<a class="acard" href="#alg-${a.id}" style="--c:${k[2]}"><i>${icon(k[3])}</i><span><small>${esc(k[1])}</small><b>${esc(a.n)}</b><em>${esc(a.d)}</em><u>${nq} decisiones · ${nf} desenlaces</u></span></a>`; }).join('')}</div></section>`;
}
function renderAlgo(id) {
  AID = id; CCUR = null; AP = [AI[id].start]; AL = [];
  $('#calc .brand span').textContent = 'Algoritmos';
  drawAlgo(false);
}
function drawAlgo(scroll) {
  const a = AI[AID], k = ccat(a.cat), cur = a.nodes[AP[AP.length - 1]];
  const past = AP.slice(0, -1).map((nid, i) => `<li class="adone"><span class="an">${i + 1}</span><div><p>${esc(a.nodes[nid].q)}</p><b>${esc(AL[i])}</b></div><button data-aback="${i}" aria-label="Cambiar esta respuesta">Cambiar</button></li>`).join('');
  const now = cur.f
    ? `<li class="afin ${cur.lvl}"><span class="an">✓</span><div><small>Conducta</small><h3>${esc(cur.t)}</h3><p>${esc(cur.x)}</p>${cur.l ? `<ul>${cur.l.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}<button class="btn" data-areset>↺ Empezar de nuevo</button></div></li>`
    : `<li class="anow"><span class="an">${AP.length}</span><div><p class="aq">${esc(cur.q)}</p>${cur.h ? `<p class="ah">${esc(cur.h)}</p>` : ''}<div class="aopts">${cur.o.map(([l, n]) => `<button data-ao="${n}" data-al="${esc(l)}">${esc(l)}<i>→</i></button>`).join('')}</div></div></li>`;
  $('#cBody').innerHTML = `<section class="in cone" style="--c:${k[2]}">
    <a class="cback" href="#alg">← Todos los algoritmos</a>
    <div class="ctit"><i>${icon(k[3])}</i><div><small>${esc(k[1])} · Algoritmo</small><h1>${esc(a.n)}</h1><p>${esc(a.d)}</p></div></div>
    <ol class="apath">${past}${now}</ol>
    ${AP.length > 1 && !cur.f ? '<button class="btn alnk" data-areset>↺ Empezar de nuevo</button>' : ''}
    ${relHTML(a.rel, a.id)}
    <p class="cref">Basado en: ${esc(a.ref)} Revisa siempre la versión vigente de la guía.</p>
  </section>`;
  if (scroll) { const el = document.querySelector('.anow, .afin'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
}

/* ---------- conexiones entre temas, fármacos, calculadoras y algoritmos ---------- */
const fxIdx = n => FARMACOS.findIndex(f => norm(f.n) === norm(n));
const pedIdx = n => (window.DOSIS_PED || []).findIndex(p => norm(p.fx || p.n) === norm(n));
function relHTML(rel, self) {
  if (!rel) return '';
  const temas = (rel.t || []).filter(id => TEMAS[id]);
  const fx = (rel.fx || []).map(fxIdx).filter(i => i >= 0);
  const calcs = (rel.k || []).filter(id => CI[id] && id !== self);
  const algos = ALGOS.filter(a => a.id !== self && ((a.rel.k || []).includes(self) || (rel.t || []).some(t => (a.rel.t || []).includes(t) && TEMAS[t])));
  if (!temas.length && !fx.length && !calcs.length && !algos.length) return '';
  const grp = (title, html) => html ? `<div><h4>${title}</h4><div class="rchips">${html}</div></div>` : '';
  return `<section class="relx"><h3>Conectado con</h3>
    ${grp('Temas', temas.map(id => `<button data-tema="${id}">${icon('libro')}${esc(TEMAS[id].nombre)}</button>`).join(''))}
    ${grp('Fármacos', fx.map(i => `<button data-farmaco="${i}">${icon('pastilla')}${esc(FARMACOS[i].n)}</button>`).join(''))}
    ${grp('Calculadoras', calcs.map(id => `<button data-calcgo="${id}">${icon('calc')}${esc(CI[id].n)}</button>`).join(''))}
    ${grp('Algoritmos', algos.map(a => `<button data-alggo="${a.id}">${icon('ciclo')}${esc(a.n)}</button>`).join(''))}
  </section>`;
}
function toolsForFx(name) {
  const n = norm(name);
  const calcs = CALCS.filter(c => (c.rel.fx || []).some(x => norm(x) === n));
  const algos = ALGOS.filter(a => (a.rel.fx || []).some(x => norm(x) === n));
  const pi = pedIdx(name);
  if (!calcs.length && !algos.length && pi < 0) return '';
  return `<p class="muted" style="margin-bottom:8px">Herramientas clínicas:</p><div class="dbrow">${pi >= 0 ? `<button class="btn" data-calcgo="dosisped" data-pre='{"f":${pi}}'>${icon('calc')} Dosis pediátrica →</button>` : ''}${calcs.filter(c => c.id !== 'dosisped').map(c => `<button class="btn" data-calcgo="${c.id}">${icon('calc')} ${esc(c.n)} →</button>`).join('')}${algos.map(a => `<button class="btn" data-alggo="${a.id}">${icon('ciclo')} ${esc(a.n)} →</button>`).join('')}</div>`;
}
function toolsForTema(id) {
  const calcs = CALCS.filter(c => (c.rel.t || []).includes(id));
  const algos = ALGOS.filter(a => (a.rel.t || []).includes(id));
  if (!calcs.length && !algos.length) return '';
  return `<section class="relx ttools"><h3>Úsalo en la práctica</h3><p>Herramientas clínicas conectadas con este tema.</p><div class="rchips">${algos.map(a => `<button data-alggo="${a.id}">${icon('ciclo')}${esc(a.n)}</button>`).join('')}${calcs.map(c => `<button data-calcgo="${c.id}">${icon('calc')}${esc(c.n)}</button>`).join('')}</div></section>`;
}

/* ---------- calculadoras ---------- */
const CALCS = window.CALCS || [], CCAT = window.CALC_CAT || [], CI = {};
CALCS.forEach(c => { CI[c.id] = c; });
const ccat = id => CCAT.find(x => x[0] === id) || ['gen', 'Generales', '#495057', 'grafica'];
let CV = {}, CCUR = null, cFilt = 'all';
const CREC = 'enarm-calc-rec';
function calcRecent() { try { return JSON.parse(localStorage.getItem(CREC)) || []; } catch (e) { return []; } }
function renderCalcs() {
  CCUR = null;
  const rec = calcRecent().filter(id => CI[id]);
  const cats = [['all', 'Todas']].concat(CCAT.filter(c => CALCS.some(x => x.cat === c[0])).map(c => [c[0], c[1]]));
  $('#calc .brand span').textContent = 'Calculadoras';
  $('#cBody').innerHTML = `<section class="in fxhead chead">
    ${cSwitch('calc')}
    <h1>Calculadoras</h1>
    <p class="lead">${CALCS.length} escalas y fórmulas clínicas que salen en el ENARM. Cada una te da el resultado, qué significa y el dato que suelen preguntar.</p>
    <div class="fxtools"><input type="search" id="cFilter" placeholder="Buscar: Glasgow, sodio, Apgar…" aria-label="Buscar calculadora" autocomplete="off">
    <nav class="ccats" aria-label="Especialidades">${cats.map(([id, n]) => `<button data-ccat="${id}" aria-pressed="${cFilt === id}">${esc(n)}</button>`).join('')}</nav></div>
  </section>
  ${rec.length ? `<section class="in crec"><h3>Usadas recientemente</h3><div>${rec.map(id => `<a href="#calc-${id}">${esc(CI[id].n)}</a>`).join('')}</div></section>` : ''}
  <section class="in clist" id="cList"></section>`;
  renderCalcList();
}
function renderCalcList() {
  const fi = $('#cFilter'), q = fi ? norm(fi.value).trim() : '';
  const L = CALCS.filter(c => (cFilt === 'all' || c.cat === cFilt) && (!q || norm(c.n + ' ' + c.d).includes(q)));
  const cats = CCAT.filter(k => L.some(c => c.cat === k[0]));
  $('#cList').innerHTML = cats.length ? cats.map(k => `<div class="cgrp" style="--c:${k[2]}"><h2><i>${icon(k[3])}</i>${esc(k[1])}</h2><div class="cgrid">${L.filter(c => c.cat === k[0]).map(c => `<a class="crow" href="#calc-${c.id}"><span><b>${esc(c.n)}</b><small>${esc(c.d)}</small></span><em>${c.s ? 'Escala' : 'Fórmula'}</em></a>`).join('')}</div></div>`).join('')
    : '<p class="muted">Ninguna calculadora coincide con esa búsqueda.</p>';
}
const ptxt = p => (p > 0 ? '+' : '') + p;
function cFieldHTML(f, sc) {
  if (f.t === 'head') return `<h3 class="chd">${esc(f.l)}</h3>`;
  if (f.t === 'yn') return `<div class="cf yn"><span class="cl">${esc(f.l)}</span><div class="cseg" role="group" aria-label="${esc(f.l)}"><button type="button" data-cf="${f.k}" data-cv="0" aria-pressed="true">No</button><button type="button" data-cf="${f.k}" data-cv="1" aria-pressed="false">Sí${sc ? `<small>${ptxt(f.p)}</small>` : ''}</button></div></div>`;
  if (f.t === 'sel') return `<fieldset class="cf sel"><legend class="cl">${esc(f.l)}</legend><div class="copts">${f.o.map((o, i) => `<button type="button" data-cf="${f.k}" data-cv="${i}" aria-pressed="false"><span>${esc(o[0])}</span>${sc ? `<small>${ptxt(o[1])}</small>` : ''}</button>`).join('')}</div></fieldset>`;
  if (f.t === 'num') return `<label class="cf num"><span class="cl">${esc(f.l)}</span><span class="cin"><input type="text" inputmode="decimal" data-cn="${f.k}" placeholder="${esc(f.ph || '')}" autocomplete="off">${f.u ? `<em>${esc(f.u)}</em>` : ''}</span></label>`;
  if (f.t === 'date') return `<label class="cf num"><span class="cl">${esc(f.l)}</span><span class="cin"><input type="date" data-cd="${f.k}"></span></label>`;
  return '';
}
function renderCalc(id) {
  const c = CI[id], k = ccat(c.cat); CCUR = c; CV = {}; $('#calc .brand span').textContent = 'Calculadoras';
  try { localStorage.setItem(CREC, JSON.stringify([id, ...calcRecent().filter(x => x !== id)].slice(0, 6))); } catch (e) {}
  $('#cBody').innerHTML = `<section class="in cone" style="--c:${k[2]}">
    <a class="cback" href="#calc">← Todas las calculadoras</a>
    <div class="ctit"><i>${icon(k[3])}</i><div><small>${esc(k[1])} · ${c.s ? 'Escala' : 'Fórmula'}</small><h1>${esc(c.n)}</h1><p>${esc(c.d)}</p></div></div>
    <div class="cwrap">
      <div class="cform">${c.f.map(f => cFieldHTML(f, c.s)).join('')}<button type="button" class="btn" data-creset>Borrar respuestas</button></div>
      <aside class="cres" id="cRes" aria-live="polite"></aside>
    </div>
    ${c.perla ? `<div class="cperla"><b>Dato ENARM</b><p>${esc(c.perla)}</p></div>` : ''}
    ${relHTML(c.rel, c.id)}
    ${c.ref ? `<p class="cref">Referencia: ${esc(c.ref)}</p>` : ''}
  </section>`;
  if (CPRE && CPRE.id === id) { Object.entries(CPRE.v).forEach(([k, i]) => { CV[k] = i; const b = document.querySelector(`[data-cf="${k}"][data-cv="${i}"]`); if (b) { b.parentNode.querySelectorAll('[data-cf]').forEach(x => x.setAttribute('aria-pressed', x === b)); } }); CPRE = null; }
  calcRun();
}
function calcRun() {
  const c = CCUR; if (!c) return;
  const v = {}; let tot = 0, miss = 0;
  c.f.forEach(f => {
    if (f.t === 'yn') { v[f.k] = CV[f.k] || 0; if (v[f.k]) tot += f.p; }
    else if (f.t === 'sel') { if (CV[f.k] == null) miss++; else { v[f.k] = f.o[CV[f.k]][1]; if (c.s) tot += v[f.k]; } }
    else if (f.t === 'num' || f.t === 'date') v[f.k] = CV[f.k];
  });
  tot = Math.round(tot * 10) / 10;
  let R = null;
  if (c.s) {
    if (!miss) {
      if (c.r) R = c.r(v, tot);
      else { const b = c.bands.find(x => tot <= x[0]) || c.bands[c.bands.length - 1]; R = { lvl: b[1], t: b[2], x: b[3] }; }
      if (R.big == null) { R.big = String(tot); R.u = tot === 1 ? 'punto' : 'puntos'; }
    }
  } else R = c.r(v);
  const el = $('#cRes');
  if (!R) {
    el.className = 'cres empty';
    el.innerHTML = c.s ? `<small>Resultado</small><div class="cbig"><b>${tot}</b><span>puntos hasta ahora</span></div><p>Falta${miss > 1 ? 'n' : ''} ${plural(miss, 'respuesta', 'respuestas')}.</p>` : `<small>Resultado</small><div class="cbig"><b>—</b></div><p>Llena los datos para ver el resultado.</p>`;
    return;
  }
  el.className = 'cres ' + (R.lvl || '');
  el.innerHTML = `<small>Resultado</small>${R.big != null ? `<div class="cbig"><b>${esc(R.big)}</b><span>${esc(R.u || '')}</span></div>` : ''}<h3>${esc(R.t || '')}</h3>${R.x ? `<p>${esc(R.x)}</p>` : ''}${R.rows && R.rows.length ? `<dl>${R.rows.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>` : ''}`;
}
document.addEventListener('click', e => {
  const g = e.target.closest('[data-calcgo]'); if (g) { const d = $('#sheet'); if (d.open) d.close(); closeSearch(); if (g.dataset.pre) CPRE = { id: g.dataset.calcgo, v: JSON.parse(g.dataset.pre) }; location.hash = 'calc-' + g.dataset.calcgo; return; }
  const ag = e.target.closest('[data-alggo]'); if (ag) { const d = $('#sheet'); if (d.open) d.close(); closeSearch(); location.hash = 'alg-' + ag.dataset.alggo; return; }
  const ao = e.target.closest('[data-ao]'); if (ao && AID) { AP.push(ao.dataset.ao); AL.push(ao.dataset.al); drawAlgo(true); return; }
  const ab = e.target.closest('[data-aback]'); if (ab && AID) { const i = +ab.dataset.aback; AP = AP.slice(0, i + 1); AL = AL.slice(0, i); drawAlgo(true); return; }
  if (e.target.closest('[data-areset]') && AID) { AP = [AI[AID].start]; AL = []; drawAlgo(true); return; }
  const b = e.target.closest('[data-cf]');
  if (b && CCUR) { CV[b.dataset.cf] = +b.dataset.cv; b.parentNode.querySelectorAll('[data-cf]').forEach(x => x.setAttribute('aria-pressed', x === b)); calcRun(); return; }
  if (e.target.closest('[data-creset]') && CCUR) { const y = window.scrollY; renderCalc(CCUR.id); window.scrollTo(0, y); return; }
  const ct = e.target.closest('[data-ccat]'); if (ct) { cFilt = ct.dataset.ccat; document.querySelectorAll('[data-ccat]').forEach(x => x.setAttribute('aria-pressed', x === ct)); renderCalcList(); }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.cn && CCUR) { const n = parseFloat(t.value.replace(',', '.')); CV[t.dataset.cn] = isFinite(n) ? n : undefined; calcRun(); }
  else if (t.dataset.cd && CCUR) { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t.value); CV[t.dataset.cd] = m ? Date.UTC(+m[1], m[2] - 1, +m[3]) : undefined; calcRun(); }
  else if (t.id === 'cFilter') renderCalcList();
});

/* ---------- arranque ---------- */
checkFreeze();
route();
cloudInit();
}
