import { World } from './sim.js';
import { View } from './view.js';
import { Net, Rooms, newCode } from './net.js';
import { PROTO, TANKS, PERKS, RANKS, rankOf, refund, EN, OBJ, MUTS, UPS, RELICS, ZONES, ACTS, info, rollCards, PCOL } from './data.js';
import { bot } from './bot.js';
import { initAudio, engine, play, setMusic, setVol, vol } from './audio.js';
import * as ui from './ui.js';
import * as cl from './cloud.js';
import { Buddy } from './buddy.js';
import { HAZ } from './foes.js';
import * as touch from './touch.js';
const T = touch.T;

// Сохранение. Настройки общие, а прогресс свой у гостя и свой у аккаунта Google. Прогресс первой версии игры остался под ключом «tanchiki», новая его не читает.
const KEY = 'tanchiki2', conf = { sfx: 0.7, mus: 0.45, eng: 0.7, q: T.on ? 1 : 2, shake: 0.3, aim: 1, hud: 1, mate: true, priv: false, full: false };
const okRun = (r) => { try { return r && r.v === 1 && ZONES[r.run.zi] && TANKS[r.me.tank] && r.run.map.length ? r : undefined; } catch { return undefined; } }, read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const fresh0 = () => ({ tank: 't34', open: Object.keys(TANKS).filter((k) => !TANKS[k].cost), tokens: 0, perks: {}, heat: 0, maxHeat: 0, best: 0, at: 0, runs: {}, got: [], xp: 0 });
// прогресс до званий: опыт равен всему заработанному, по старым ценам
const perkSum = (p) => Object.entries(p).reduce((a, [k, l]) => a + (PERKS[k]?.cost.slice(0, l).reduce((x, y) => x + y, 0) || 0), 0), earned = (o) => (o.tokens || 0) + o.open.reduce((a, k) => a + (TANKS[k]?.was || 0), 0) + perkSum(o.perks);
const prog = (o) => { const f = fresh0(), p = {}; for (const k in f) p[k] = o?.[k] ?? f[k]; p.open = [...new Set([...f.open, ...p.open.filter((k) => TANKS[k])])]; p.perks = { ...p.perks }; refund(p); if (o && o.xp === undefined) p.xp = earned(p); if (!TANKS[p.tank]) p.tank = 't34'; p.runs = { solo: okRun(p.runs?.solo), duo: okRun(p.runs?.duo) }; return JSON.parse(JSON.stringify(p)); };
const old = read(KEY) || Object.fromEntries(Object.entries(read('tanchiki') || {}).filter(([k]) => k in conf || k === 'name')), save = { ...conf, name: '', ...old, ...prog(old) };
let acc = old.acc ? read(KEY + 'g') : null, guest = null; if (acc) { guest = prog(save); Object.assign(save, prog(acc)); } // acc.fid: чей это прогресс
vol.sfx = save.sfx; vol.mus = save.mus; vol.eng = save.eng;
const store = () => { try { localStorage.setItem(KEY, JSON.stringify({ ...save, ...(acc && guest), acc: !!acc })); if (acc) localStorage.setItem(KEY + 'g', JSON.stringify({ ...prog(save), fid: acc.fid })); } catch {} }, persist = () => { store(); cl.later(); };

const view = new View(document.getElementById('gl'), document.getElementById('ov'));
view.onFar = (pan) => { if (playing()) play('far', { pan: Math.max(-0.8, Math.min(0.8, pan)) }); }; view.phone = T.on; if (save.q !== 2 || T.on) view.setQuality(save.q); view.shakeK = save.shake; view.aimK = save.aim;
const inp = { gad: false, mx: 0, my: 0, ax: 0, ay: 0, fire: false, ability: false, dash: false }, keys = new Set(), M = { mx: innerWidth / 2, my: innerHeight / 2, ax: 0, ay: 0, mouse: true, menu: false };

const G = {
  save, view, look: null, home: undefined, get touch() { return T.on; }, get netWorld() { return this.home || this.world; }, page: 'home', get acc() { return !!acc; }, net: null, world: null, guest: false, joined: false, netState: '', warn: '', S: null,
  refresh() { if (!this.world || this.world.phase === 'lobby') { ui.menu(this); if (this.page === 'tanks' || demo.slow) this.showTanks(); } this.syncRooms(); },
  // список комнат: хозяин показывается, пока ждёт напарника, смотрящий слушает, пока открыт экран «Комнаты»
  syncRooms() {
    const n = this.net, k = n && !this.guest && !save.priv && !n.up && this.netWorld?.phase === 'lobby' ? this.code : !n && this.page === 'rooms' ? 'look' : ''; if (k === this.rk) return;
    const c = this.code; this.rooms?.close(); this.rk = k; this.list = []; this.rooms = !k ? null : new Rooms(k === 'look' ? { on: (l, ok) => { this.list = l; ui.roomList(this, ok); } } : { info: () => ({ v: PROTO, c, n: save.name, t: save.tank, h: save.heat }) });
  },
  enter(c) { this.code = c; this.guest = true; this.page = 'home'; history.replaceState(null, '', '#' + c); this.join(); }, // код в адресе: обновил страницу, вернулся в ту же комнату
  // полный экран. Esc в нём отдаём игре (пауза, закрыть окно), выйти можно кнопкой или долгим Esc. Включил раз: дальше игра разворачивается сама
  full(on) { save.full = on; persist(); if (on) toFull(); else document.exitFullscreen?.().catch(() => {}); },
  setPriv(v) { save.priv = v; persist(); this.refresh(); },
  kick() { const n = this.net; n.send('kick', 1); setTimeout(() => { if (this.net !== n) return; n.close(); this.createRoom(); }, 300); }, // новая комната с новым кодом: по старому выгнанный не вернётся
  go(p) { this.page = p; this.look = null; this.refresh(); scrollTo(0, 0); },
  showTanks() { const w = this.world, t = [null, null], me = w ? w.me : this.guest ? 1 : 0; t[me] = this.look || save.tank; if (w && w.ally.active) t[1 - me] = w.ally.tank; view.showLobby(true, t); },
  setName(v) { save.name = v.trim().slice(0, 14); persist(); this.syncMe(); this.rooms?.info && this.rooms.tell(true); },
  // нажал на танк: свой выбирается, чужой только встаёт на подиум. Деньги списывает одна кнопка «Купить»
  pickTank(k) { if (save.open.includes(k)) { save.tank = k; this.look = null; persist(); this.syncMe(); } else this.look = k; this.tab = TANKS[k].c; this.refresh(); },
  buyTank(k) { if (save.open.includes(k) || save.tokens < TANKS[k].cost || rankOf(save.xp) < TANKS[k].rank) return play('no'); save.tokens -= TANKS[k].cost; save.open.push(k); save.tank = k; this.look = null; persist(); play('card'); ui.toast(`${TANKS[k].name} твой!`); this.syncMe(); this.refresh(); },
  range(k) { initAudio(); big(); this.home = this.world; this.world = new World({ me: 0, coop: false, send: () => {}, fx, ui: onUi }); this.world.my.name = save.name || 'Командир'; this.world.startRange(k, save.perks); },
  endRange() { if (!this.world?.run?.range) return; this.world = this.home; this.home = undefined; M.menu = false; ui.closeModal(); document.body.classList.remove('play', 'ingame'); setMusic('menu'); this.syncMe(); this.refresh(); },
  setHeat(h) { save.heat = h; persist(); if (this.world) this.world.heat = h; this.net?.send('heat', h); this.refresh(); },
  buyPerk(k) { const l = save.perks[k] || 0, c = PERKS[k].cost[l]; if (c === undefined || c > save.tokens) return false; save.tokens -= c; save.perks[k] = l + 1; persist(); this.syncMe(); return true; },
  syncMe(s = true) { const w = this.world; if (!w) return; const p = w.my; if (w.phase !== 'lobby') return; Object.assign(p, { name: save.name || (w.me ? 'Кент' : 'Командир'), tank: save.tank, perks: save.perks }); w.recalc(p); if (s) w.sendBuild(); },
  mkWorld(me, coop, bot) { this.mate = null; this.world = new World({ me, coop, send: (t, d) => (bot ? this.mate?.recv(t, d) : this.net?.send(t, d, false)), fx, ui: onUi }); this.world.heat = me ? 0 : save.heat; this.syncMe(false); if (bot) this.mate = new Buddy(this.world); window.game = this; },
  link() { return location.href.split('#')[0] + '#' + this.code; },
  solo() { initAudio(); big(); this.mkWorld(0, false, save.mate); this.world.startRun(save.heat); },
  // жетоны капают после каждой комнаты, вместе со снимком забега. run.tok помнит, сколько уже выдано
  bank(end) { const w = this.world, r = w.run, win = end && w.result?.win, n = r.zone * 5 + (end ? r.layer + (win ? 1 : 0) : r.layer + 1), sum = Math.round(n * 1.6 + r.zone * 4 + (end ? 2 + w.heat * 2 : 0) + (win ? 12 : 0)), d = Math.max(0, sum - (r.tok || 0)); r.tok = (r.tok || 0) + d; save.tokens += d; const was = rankOf(save.xp); save.xp += d; const now = rankOf(save.xp); if (now > was) { const l = Object.values(TANKS).filter((t) => t.rank > was && t.rank <= now).sort((a, b) => a.cost - b.cost).map((t) => t.name); play('win'); ui.toast(`Новое звание: ${RANKS[now][0]}`, `Открылись танки: ${l.slice(0, 4).join(', ')}${l.length > 4 ? ` и ещё ${l.length - 4}` : ''}`, true); } if (d && !end) ui.toast(`+${d} ${ui.plural(d, 'жетон', 'жетона', 'жетонов')}`, `Всего ${save.tokens}, тратить в меню на танки и прокачку`); return r.tok; },
  // забег: снимок на каждой развилке, стирается, когда забег кончился
  keepRun() { const w = this.world; save.runs[this.net ? 'duo' : 'solo'] = w.snapshot(); save.at = Date.now(); persist(); },
  dropRun() { delete save.runs[this.net ? 'duo' : 'solo']; save.at = Date.now(); persist(); },
  resume(k) { let r = save.runs[k]; if (!r) return; initAudio(); big(); if (k === 'solo') { this.mkWorld(0, false, save.mate); if (save.mate && !r.mate) r = { ...r, mate: Buddy.mate(r.me) }; } else if (!this.net?.up || !this.world?.ally.active) return; else this.world.coop = true; this.world.restore(r); ui.toast('С возвращением', 'Продолжаем с последней развилки'); },
  exportCode() { return 'T2.' + btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify({ o: save.open, t: save.tokens, p: save.perks, h: save.maxHeat, b: save.best, x: save.xp })))); },
  importCode(c) {
    try { c = c.trim(); const g = /^(?:танк|tank)-(\d{1,2})-(\d{4})$/i.exec(c); if (g) return this.gift(+g[1], g[2]); if (!c.startsWith('T2.')) return false; return this.merge(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(c.slice(3)), (q) => q.charCodeAt(0))))); } catch { return false; }
  },
  // подарочный код ТАНК-30-1234: жетоны один раз на прогресс, последние цифры отличают один подарок от другого
  gift(n, id) { if (save.got.includes(id)) return 'Этот подарок уже забран'; save.got.push(id); save.tokens += n; persist(); return `Подарок: +${n} ${ui.plural(n, 'жетон', 'жетона', 'жетонов')}`; },
  // слить два прогресса: танки и прокачку складываются, жетоны считаются от заработанного, чтобы траты не возвращались
  merge(d) {
    if (!Array.isArray(d?.o)) return false; const q = refund({ perks: { ...d.p }, tokens: +d.t || 0 }); d = { ...d, p: q.perks, t: q.tokens }; const n = (v, m) => Math.max(0, Math.min(m, Math.floor(+v) || 0)), was = JSON.stringify(save);
    const open = [...new Set(d.o)].filter((k) => Object.hasOwn(TANKS, k)), perks = {}; for (const k in d.p || {}) if (Object.hasOwn(PERKS, k)) perks[k] = n(d.p[k], PERKS[k].max);
    const spent = (o, p) => o.reduce((a, k) => a + (TANKS[k]?.cost || 0), 0) + perkSum(p), all = Math.max(save.tokens + spent(save.open, save.perks), n(d.t, 99999) + spent(open, perks));
    for (const k of open) if (!save.open.includes(k)) save.open.push(k); for (const k in perks) save.perks[k] = Math.max(save.perks[k] || 0, perks[k]);
    save.tokens = Math.max(0, all - spent(save.open, save.perks)); save.maxHeat = Math.max(save.maxHeat, n(d.h, 5)); save.best = Math.max(save.best, n(d.b, 9999)); save.xp = Math.max(save.xp, n(d.x ?? earned({ tokens: n(d.t, 99999), open, perks }), 99999)); if (Array.isArray(d.g)) save.got = [...new Set([...save.got, ...d.g.filter((q) => /^\d{4}$/.test(q))])];
    if (JSON.stringify(save) !== was) { store(); this.syncMe(); } return true;
  },
  cloud() { if (cl.cloud.st === 'ok') { cl.sync(); ui.toast('Аккаунт Google подключён', 'Сохраняется сам. Выйти можно в настройках'); } else cl.login(); },
  cloudOut() { cl.logout(); if (acc) { store(); acc = null; Object.assign(save, guest); guest = null; store(); } this.look = null; this.syncMe(); this.refresh(); ui.toast('Вышел из Google', 'Прогресс аккаунта ждёт там, здесь снова гостевой'); },
  createRoom() { initAudio(); this.page = 'home'; this.code = newCode(); this.guest = false; this.mkWorld(0, true); this.connect(); },
  join() { initAudio(); big(); this.joined = true; this.mkWorld(1, true); this.connect(); },
  connect() {
    this.warn = ''; this.netState = 'off';
    this.net = new Net(this.code, !this.guest, {
      state: (s) => { this.netState = s; if (s === 'p2p' && this.netWorld.phase !== 'lobby') ui.toast('Связь напрямую'); this.refresh(); },
      up: () => { const w = this.netWorld; this.netState = ''; this.net.send('hello', { v: PROTO, name: w.my.name, tank: w.my.tank, perks: w.my.perks }); },
      down: () => { const w = this.netWorld; w.ally.active = false; if (w.phase !== 'lobby') { ui.toast('Связь пропала', this.guest ? 'Возвращаю в комнату…' : 'Напарник вернётся, если обновит страницу'); if (w.host) { w.checkVotes(); w.checkReady(); } } else { this.warn = 'Напарник вышел.'; } this.refresh(); },
      msg: (t, d) => this.msg(t, d),
    }); this.refresh();
  },
  msg(t, d) {
    if (this.home && ['run', 'sync', 'lobby'].includes(t)) this.endRange(); // напарник поехал, полигон закрывается
    const w = this.netWorld, o = 1 - w.me;
    if (t === 'at') return this.check(w, d);
    if (t === 'p') return w.unpack(d, o); if (t === 'e') return w.unpackEnemies(d);
    if (t === 'hello') {
      if (d.v !== PROTO) { this.warn = 'Разные версии игры. Обновите страницу оба.'; return this.refresh(); }
      this.warn = ''; const a = w.ally, back = w.host && w.run && w.phase !== 'lobby'; a.active = true; if (!back) Object.assign(a, { name: d.name, tank: d.tank, perks: d.perks }); else a.name = d.name; w.recalc(a); if (w.host) { this.net.send('heat', w.heat); if (back) { a.x = a.tx = 5; a.y = a.ty = 22; a.state = 'ok'; this.net.send('sync', w.sync()); ui.toast(`${a.name} вернулся`); if (['loot', 'shop', 'event', 'rest'].includes(w.phase)) a.rdy = false; ui.rdy(this); } } play('ping'); return this.refresh();
    }
    if (t === 'heat') { w.heat = d; return this.refresh(); }
    if (t === 'kick') { this.leave(); return ui.toast('Хозяин занял место для другого'); }
    if (t === 'lobby') return this.toLobby();
    if (t === 'sync') { w.ally.active = true; return w.applySync(d); }
    w.on(t, d, o);
  },
  // гость сверяет, на том ли он экране, что и хозяин. Сообщение могло пропасть в сети: три раза подряд не сошлось, просим всё заново
  check(w, d) {
    const h = JSON.stringify(d); if (h === JSON.stringify(where(w)) || h !== this.atWas) { this.atWas = h; this.atN = 0; return; }
    if (++this.atN < 2) return; this.atN = 0; if (d[0] === 'lobby') return this.toLobby(); this.net.send('hello', { v: PROTO, name: w.my.name, tank: w.my.tank, perks: w.my.perks });
  },
  start() { big(); if (this.net?.up && this.world.ally.active) { this.world.coop = true; this.world.startRun(save.heat); } },
  restart() { this.closeMenu(); this.again(); if (this.net) this.start(); }, // из паузы: бросить этот забег и сразу начать новый, напарника берём с собой
  again() { if (!this.net) return this.solo(); this.net.send('lobby', 1); this.toLobby(); },
  toLobby() { const w = this.world; w.phase = 'lobby'; w.run = null; w.reset(); this.syncMe(); setMusic('menu'); ui.closeModal(); M.menu = false; document.body.classList.remove('play', 'ingame'); this.refresh(); },
  leave() { this.endRange(); this.net?.close(); this.net = null; this.world = this.mate = null; this.guest = this.joined = false; this.page = 'home'; M.menu = false; ui.closeModal(); document.body.classList.remove('play', 'ingame'); if (location.hash) history.replaceState(null, '', location.pathname + location.search); setMusic('menu'); this.refresh(); },
  closeMenu() { ui.closeModal(); M.menu = false; },
  setVol(k, v) { vol[k] = save[k] = v; setVol(); persist(); },
  setShake(v) { save.shake = view.shakeK = v; persist(); },
  settings() { initAudio(); M.menu = true; ui.pause(this, vol); },
  setMate(v) { save.mate = v; persist(); this.refresh(); },
  setHud(v) { save.hud = v; persist(); hudSize(); },
  setAim(v) { save.aim = view.aimK = v; persist(); },
  setQ(q) { save.q = q; persist(); view.setQuality(q); },
};

// ---------- события мира ----------
function fx(t, d) {
  const w = G.world; if (!w) return;
  if (t === 'wave') { play('wave'); return ui.toast(d[0] === d[1] ? 'Последняя волна' : `Волна ${d[0]} из ${d[1]}`); }
  if (hiddenRun) return;
  view.fx(t, d, w); const at = d.x === undefined ? { v: 1, pan: 0 } : { v: Math.max(0, 1 - Math.hypot(d.x - w.my.x, d.y - w.my.y) / 42) ** 1.3, pan: Math.max(-0.8, Math.min(0.8, (d.x - w.my.x) / 30)) };
  play(t === 'die' ? 'boom' : t, t === 'die' ? { r: d.r * (EN[d.k].boss ? 3 : 1.4), m: 1 } : d, at);
  if (t === 'down') { const p = w.players[d.i]; if (d.i !== w.me) ui.toast(`${p.name} подбит!`, 'Подъедь вплотную, чтобы поднять'); }
  if (t === 'ping' && d.i !== w.me) ui.toast(`${w.players[d.i].name} зовёт`, 'Смотри на метку');
  if (t === 'rally') ui.toast('Ура!'); if (t === 'shieldup') ui.toast('Щит включён', 'Взорвите оба генератора');
}
function onUi(t, d) {
  const w = G.world || this; if (!G.world) return;
  if (t === 'phase') {
    const f = d === 'fight'; phaseT = performance.now(); document.body.classList.toggle('ingame', d !== 'lobby'); document.body.classList.toggle('play', f || d === 'clear');
    if (f && w.run.range) { view.build(w); ui.hudOn(G); setMusic('map', 0); ui.toast('Полигон', 'Мишени не стреляют, прочность не кончается'); M.ax = w.my.x + 8; M.ay = w.my.y; } else if (f) { view.build(w); ui.hudOn(G); G.S = null; const n = w.node, z = w.run.zi; setMusic(n.obj === 'boss' ? 'boss' : 'fight', z); if (n.obj === 'boss') ui.toast(EN['boss' + z].n, '', true); else ui.toast(n.t === 'elite' ? 'Элита' : OBJ[n.obj].n, (n.mut ? `${MUTS[n.mut].n}. ${MUTS[n.mut].d}. ` : '') + OBJ[n.obj].d + (w.haz && HAZ[w.haz] && !n.mut ? `. Осторожно: ${HAZ[w.haz].toLowerCase()}` : '')); if (n.obj === 'boss') play('roar'); M.ax = w.my.x + 8; M.ay = w.my.y; auto.t = auto.n = 0; } else if (d === 'clear') { play('win'); setMusic('map', w.run.zi); } else {
      ui.hudOff(); setMusic(d === 'over' ? 'menu' : 'map', w.run ? w.run.zi : 0); if (d === 'map' || d === 'zones') { G.bank(); G.keepRun(); } else if (d === 'over') G.dropRun();
      if (d === 'zones' || (d === 'go' && w.run.opts)) ui.zones(G); else if (d === 'map' || d === 'go') ui.map(G); else if (d === 'over') { play(w.result?.win ? 'win' : 'lose'); const r = w.run, n = r.zone * 5 + r.layer + (w.result?.win ? 1 : 0), tok = G.bank(true); const best = n > save.best; if (best) save.best = n; if (w.result?.win && w.heat >= save.maxHeat && save.maxHeat < 5) { save.maxHeat = w.heat + 1; ui.toast(`Открыта жара ${save.maxHeat}`); } persist(); ui.over(G, tok, best); } else if (d === 'lobby') G.refresh(); else ui.stage(G);
    }
  }
  if (t === 'vote') ui.votes(G); if (t === 'rdy') ui.rdy(G);
  if (t === 'allygot') { const i = info(d); if (i) ui.toast(`${w.ally.name}: ${i.n}`, RELICS[d] ? i.d : ''); }
  if (t === 'build' && w.phase === 'lobby') G.refresh();
  if (t === 'gift') ui.toast(`Напарник скинул ${d} шестерёнок`); if (t === 'tape') ui.toast('Изолента выдержала!');
}

// ---------- ввод ----------
const CODE = { KeyW: 'u', ArrowUp: 'u', KeyS: 'd', ArrowDown: 'd', KeyA: 'l', ArrowLeft: 'l', KeyD: 'r', ArrowRight: 'r' };
// Esc закрывает любое открытое окно так же, как его жёлтая кнопка. Раньше остальных клавиш: фокус может стоять в ползунке или поле
addEventListener('keydown', (e) => { if (e.code !== 'Escape' || e.repeat) return; const b = document.querySelector('#modal:not([hidden]) #cl'); if (b) { b.click(); e.stopImmediatePropagation(); } });
addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT') return; const w = G.world, f = w && (w.phase === 'fight' || w.phase === 'clear');
  if (e.code === 'Escape' && !M.menu && G.page !== 'home' && (!w || w.phase === 'lobby')) return G.go('home');
  if (e.code === 'Escape') { if (M.menu) G.closeMenu(); else openMenu(); return; }
  if (CODE[e.code]) keys.add(CODE[e.code]); if (!f) return; if (e.code === 'Space') { inp.dash = true; e.preventDefault(); } if (e.code === 'KeyE') inp.ability = true; if (e.code === 'KeyF' && !e.repeat) inp.gad = true; if (e.code === 'KeyQ') ping(); if (e.code === 'KeyH' && !e.repeat && !e.ctrlKey) ui.keysToggle(); if (e.code.startsWith('Arrow') || e.code === 'Tab') e.preventDefault();
});
addEventListener('keyup', (e) => { if (CODE[e.code]) keys.delete(CODE[e.code]); if (e.code === 'KeyE') inp.ability = false; });
addEventListener('blur', () => { keys.clear(); inp.fire = inp.ability = false; });
const openMenu = () => { const w = G.world; if (!w || w.phase === 'lobby') return; M.menu = true; keys.clear(); touch.reset(); inp.fire = inp.ability = false; ui.pause(G, vol); };
addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; M.mx = e.clientX; M.my = e.clientY; });
const cv = document.getElementById('gl'), playing = () => G.world && (G.world.phase === 'fight' || G.world.phase === 'clear') && !M.menu;
addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch' || !playing()) return; e.preventDefault(); document.activeElement?.blur?.(); if (e.button === 0) inp.fire = true; if (e.button === 2) inp.ability = true; if (e.button === 1) ping(); });
addEventListener('mousedown', (e) => { if (e.button === 1 && playing()) e.preventDefault(); });
addEventListener('pointerup', (e) => { if (e.pointerType === 'touch') return; if (e.button === 0) inp.fire = false; if (e.button === 2) inp.ability = false; }); addEventListener('contextmenu', (e) => { if (e.target.tagName !== 'INPUT') e.preventDefault(); });
// чем больше монитор, тем крупнее надписи
function hudSize() { const k = T.on ? 1 : Math.max(1, Math.min(2, innerHeight / 800)) * save.hud; view.uiK = k; document.documentElement.style.setProperty('--hz', k); }
addEventListener('resize', hudSize); hudSize();
addEventListener('pointerdown', () => initAudio(), { once: true }); // музыка меню с первого касания
// покрутить танк на подиуме
let drag = null; addEventListener('pointerdown', (e) => { if (view.inLobby && !e.target.closest?.('.panel, button, input, #modal')) { drag = [e.pointerId, e.clientX]; document.body.classList.add('drag'); } });
addEventListener('pointermove', (e) => { if (drag?.[0] === e.pointerId) { view.lobA = (view.lobA || 0) + (e.clientX - drag[1]) * 0.012; drag[1] = e.clientX; } }); for (const t of ['pointerup', 'pointercancel']) addEventListener(t, () => { drag = null; document.body.classList.remove('drag'); });
let pingT = 0; function ping() { const n = performance.now(); if (n - pingT < 700) return; pingT = n; G.world.emit('ping', { i: G.world.me, x: Math.round(M.ax * 10) / 10, y: Math.round(M.ay * 10) / 10 }); play('ping'); }

// ---------- телефон ----------
let phaseT = -1e9, sleptAt = 0;
touch.init({ playing, ping, menu: openMenu, inp });
// на весь экран и боком (Android; на iPhone браузер этого не даёт, там просто повернуть)
function toFull() { document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }).then(() => navigator.keyboard?.lock?.(['Escape'])).catch(() => {}); }
document.addEventListener('fullscreenchange', () => { if (!T.on && !document.fullscreenElement && save.full && !document.hidden) { save.full = false; persist(); } });
function big() { if (!T.on) { if (save.full && !document.fullscreenElement) toFull(); return; } navigator.wakeLock?.request('screen').catch(() => {}); if (!document.fullscreenElement) document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }).then(() => screen.orientation?.lock?.('landscape')).catch(() => {}); }
// палец ещё давит на огонь, а под ним уже карточка: первые полсекунды экрана нажатия не считаем
addEventListener('click', (e) => { if (T.on && performance.now() - phaseT < 500 && e.target.closest?.('#screen')) { e.stopPropagation(); e.preventDefault(); } }, true);
addEventListener('click', (e) => { const c = e.target.closest?.('.chip[title]'); if (c && T.on) { const [n, ...d] = c.title.split(': '); ui.toast(n, d.join(': ')); } });
document.addEventListener('visibilitychange', () => { if (document.hidden) { engine(0, false); engine(1, false); sleptAt = performance.now(); touch.reset(); return; } if (T.on) { initAudio(true); if (performance.now() - sleptAt > 4000) { G.net?.wake?.(); G.rooms?.wake(); } } });

// ---------- бой на фоне главного меню: два бота в настоящем мире, без звука и надписей ----------
const demo = { w: null, b: null, t: 0, S: {}, n: 0, slow: false }, any = (l) => l[Math.floor(Math.random() * l.length)];
function demoNew() {
  let b = null; const w = new World({ me: 0, coop: false, send: (t, d) => b?.recv(t, d), fx: (t, d) => { if (t !== 'wave' && !document.hidden) view.fx(t, d, w); }, ui() {} }), pool = Object.keys(TANKS).filter((k) => TANKS[k].real && TANKS[k].c !== 'x');
  w.my.tank = any(pool); w.recalc(w.my); b = new Buddy(w); const a = b.w; a.my.tank = w.ally.tank = any(pool); a.recalc(a.my); w.startRun(0); b.tick(0.001); const zi = any(ACTS[0]), node = { t: 'fight', obj: 'survive', seed: Math.floor(Math.random() * 1e6), to: [] };
  for (const q of [w, a]) { Object.assign(q.run, { zone: 1, zi, layer: 1, idx: 0, fights: 3 }); q.run.map[2] = [{ ...node }]; for (let i = 0; i < 9; i++) q.give(rollCards(q.my.b, 1, { coop: true })[0]); } w.emit('phase', { ph: 'node', idx: 0 }); b.tick(0.001);
  Object.assign(demo, { w, b, t: 0, S: {} }); if (w.phase === 'fight') view.build(w); else demo.slow = true;
}
function demoFrame(dt) {
  if (!demo.w || view.inLobby || demo.w.phase !== 'fight' || (demo.t += dt) > 48) demoNew(); if (demo.slow) return G.showTanks(); const { w, b } = demo, i = bot(w, demo.S, 0.6);
  for (const q of [w.my, b.w.my]) { q.hp = Math.max(q.hp, q.st.maxHp * 0.5); } w.update(Math.min(dt, 0.05), i); b.tick(Math.min(dt, 0.05)); view.zoom = 1.12; if (view.cam.aspect > 1.4 && !T.on) view.cam.setViewOffset(view.w, view.h, view.w * 0.25, 0, view.w, view.h); view.frame(w, dt, { ax: i.ax, ay: i.ay, mx: -99, my: -99, mouse: false }); view.cam.clearViewOffset(); // свои слева от панели, враги едут справа
  view.g.clearRect(0, 0, view.w, view.h);
  if (demo.t > 3) { demo.n += dt < 0.045 ? -1 : 2; demo.n = Math.max(0, demo.n); if (demo.n > 240) demo.slow = true; } // слабый комп: вместо боя подиум
}
// ---------- экран загрузки: уходит, когда шрифты и картинки на месте и сцена уже нарисована ----------
const load = document.querySelector('#load'), step = (p, t) => { load.style.setProperty('--p', p); if (t) load.querySelector('p').textContent = t; }; let shown = 0, ready = false, t0 = performance.now(); step(0.55, 'Завожу моторы');
Promise.all([document.fonts.ready, ...[`img/t/${save.tank}.webp`, 'img/u/tiger.webp', 'img/turret.webp'].map((u) => { const i = new Image(); i.src = u; return i.decode().catch(() => {}); })]).then(() => { ready = true; step(0.8, 'Выезжаем'); });
function loaded() { // зовётся после каждого кадра, пока экран загрузки на месте
  if (!load.isConnected || load.classList.contains('off') || ++shown < 4 || (!ready && performance.now() - t0 < 6000)) return;
  step(1); document.body.classList.add('intro'); load.classList.add('off'); setTimeout(() => load.remove(), 700); setTimeout(() => document.body.classList.remove('intro'), 1500);
}
// ---------- цикл ----------
let lastT = performance.now(), sp = 0, se = 0, hiddenRun = false; const auto = { t: 0, n: 0 };
let sw = 0; const where = (w) => [w.phase, w.run?.seed ?? 0, w.run?.zone ?? 0, w.run?.layer ?? 0];
function sim(dt) {
  const w = G.world; if (!w || w.phase === 'lobby') return;
  if (!G.net && M.menu) return;
  inp.mx = M.menu ? 0 : (keys.has('r') ? 1 : 0) - (keys.has('l') ? 1 : 0); inp.my = M.menu ? 0 : (keys.has('d') ? 1 : 0) - (keys.has('u') ? 1 : 0); if (T.on && !M.menu) { [M.ax, M.ay] = touch.read(w, inp); } inp.ax = M.ax; inp.ay = M.ay; if (G.bot) G.bot(w, inp);
  w.update(Math.min(dt, 0.3), inp); inp.dash = inp.gad = false; if (G.mate?.host === w) G.mate.tick(dt);
  if (G.net?.up && !w.run?.range) { const k = G.net.mode === 'p2p' ? 1 : 2; if ((sp += dt) > 0.033 * k) { sp = 0; G.net.send('p', w.pack(), true); } if (w.host && (sw += dt) > 1.5) { sw = 0; G.net.send('at', where(w), true); } if (w.host && w.phase === 'fight' && (se += dt) > 0.05 * k) { se = 0; G.net.send('e', w.packEnemies(), true); } }
}
const lastTur = [0, 0];
function motors(w, dt) { // мотор свой и напарника
  const live = w && (w.phase === 'fight' || w.phase === 'clear') && !(M.menu && !G.net) && !document.hidden;
  for (let i = 0; i < 2; i++) { const p = w?.players[i]; if (!live || !p.active || p.state !== 'ok') { engine(i, false); continue; } const dx = p.x - w.my.x, dy = p.y - w.my.y, a = Math.abs(Math.atan2(Math.sin(p.t - lastTur[i]), Math.cos(p.t - lastTur[i]))) / dt; lastTur[i] = p.t; engine(i, true, { k: p.tank, speed: Math.min(1, Math.hypot(p.vx, p.vy) / 12), turn: Math.min(1, a / 5), v: Math.max(0, 1 - Math.hypot(dx, dy) / 36) * (i === w.me ? 1 : 0.7), pan: Math.max(-0.8, Math.min(0.8, dx / 30)) }); }
}
function frame(now) {
  requestAnimationFrame(frame); const dt = Math.min(0.1, Math.max(0.0001, (now - lastT) / 1000)); lastT = now; const w = G.world;
  if (w && !view.inLobby && !T.on) { const a = view.aim(M.mx, M.my); if (a) { M.ax = a[0]; M.ay = a[1]; } }
  sim(dt); const W = G.world;
  if (W && W.phase !== 'lobby' && W.run?.fights && W.gridV !== undefined && view.L && !view.inLobby) { if (T.on) { [M.mx, M.my] = view.scr(M.ax, M.ay, 1); M.mouse = T.has; } else M.mouse = true; view.frame(W, dt, M); if (T.on && playing()) touch.draw(view.g, view.w, view.h, PCOL[W.me]); ui.hudTick(G); } else if ((!W || W.phase === 'lobby') && G.page !== 'tanks' && !demo.slow) demoFrame(dt); else { view.time += dt; if (!view.inLobby && (!W || W.phase === 'lobby' || !W.run?.fights)) G.showTanks(); view.g.clearRect(0, 0, view.w, view.h); if (view.inLobby) view.frameLobby(dt); } if (W) ui.statTick(G); motors(W, dt); loaded();
  // не тянет: сами упрощаем картинку
  if (playing()) { auto.t += dt; auto.n++; if (auto.t > 5) { if (auto.n / auto.t < 38 && save.q > 0) { G.setQ(save.q - 1); ui.toast('Упростил картинку, чтобы не тормозило'); } auto.t = auto.n = 0; } }
}
// свёрнутая вкладка не должна вешать бой напарнику: браузер глушит кадры, поэтому тикаем из воркера
const tk = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),33)'], { type: 'text/javascript' })));
tk.onmessage = () => { if (!document.hidden) { hiddenRun = false; return; } const n = performance.now(), dt = (n - lastT) / 1000; if (dt < 0.02) return; lastT = n; hiddenRun = true; if (G.net) sim(dt); };
addEventListener('pagehide', () => { G.net?.close(); G.rooms?.close(); });
addEventListener('beforeunload', (e) => { if (G.world && !G.world.run?.range && !['lobby', 'over'].includes(G.world.phase)) e.preventDefault(); });

if (location.hash.length > 6) { G.code = location.hash.slice(1).replace(/[^a-z0-9]/g, ''); G.guest = true; G.net = { up: false, mode: '', ping: 0, send() {}, close() {} }; }
// вышла новая версия: в меню страница обновляется сама, посреди забега и в комнате не трогаем
const ver = /v=(\w+)/.exec(document.querySelector('script[src*="game.js"]')?.src || '')?.[1]; let verT = -1e9;
async function fresh() {
  if (!ver || document.hidden || performance.now() - verT < 60000 || (G.world && G.world.phase !== 'lobby') || (G.net && !(G.guest && !G.joined))) return; verT = performance.now();
  try { const v = /game\.js\?v=(\w+)/.exec(await (await fetch(location.pathname, { cache: 'reload' })).text())?.[1]; if (v && v !== ver && sessionStorage.tzv !== v && !G.world && (!G.net || !G.joined)) { sessionStorage.tzv = v; location.reload(); } } catch { /* нет сети: играем в то, что есть */ }
}
fresh(); setInterval(fresh, 20000); document.addEventListener('visibilitychange', fresh);
cl.start({
  // вошли в Google: у аккаунта свой прогресс, гостевой откладываем до выхода
  account: (fid) => { if (acc?.fid === fid) return; if (!acc) guest = prog(save); acc = { fid }; Object.assign(save, prog(null)); store(); G.look = null; G.syncMe(); if (!G.world || G.world.phase === 'lobby') G.refresh(); },
  say: (a, b) => ui.toast(a, b), state: () => ui.gbtn(),
  data: () => ({ o: save.open, t: save.tokens, p: save.perks, h: save.maxHeat, b: save.best, n: save.name, r: save.runs, a: save.at, g: save.got, x: save.xp }),
  merge: (d) => { const was = JSON.stringify(save), idle = !G.world || G.world.phase === 'lobby'; G.merge(d); if (!save.name && typeof d.n === 'string') save.name = d.n.slice(0, 14); if (idle && d.a > save.at && d.r && typeof d.r === 'object') { save.runs = d.r; save.at = d.a; } if (JSON.stringify(save) !== was) { store(); if (idle) G.refresh(); } },
});
G.refresh(); document.fonts?.load("20px 'Dela Gothic One'", 'Башню').then(() => {}); window.game = G; requestAnimationFrame(frame);
