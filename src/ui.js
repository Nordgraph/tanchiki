// Экраны и HUD. Рисует DOM, решения отдаёт в game (main.js) и в мир.
import { PROTO, TANKS, RANKS, rankOf, UPS, RELICS, CURSES, RARITY, PERKS, EN, OBJ, MUTS, NODES, ZONES, EVENTS, PCOL, GADS, FAM, CLASS, famCount, rollCards, rollRelic, rollGads, gadOf, info } from './data.js';
import icons from './icons.gen.js';
import { describe } from './fx.js';
import { HAZ } from './foes.js';
import { play } from './audio.js';
import { cloud } from './cloud.js';

const $ = (s) => document.querySelector(s), scr = $('#screen'), hud = $('#hud'), modal = $('#modal');
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const ico = (n) => `<svg class="i" viewBox="0 0 512 512" aria-hidden="true">${icons[n] || ''}</svg>`;
// картинки собирает tools/art.mjs: t свой танк (оранжевый), u напарник (бирюзовый), b боссы, z зоны
const pic = (k, i = 0, c = '') => `<img class="tk ${c}" src="img/${i ? 'u' : 't'}/${k}.webp" alt="" draggable="false">`;
export const logo = `<h1 class="logo" aria-label="Башню сорвало"><span class="l1" data-t="Башню" aria-hidden="true">Башню</span><img src="img/turret.webp" alt="" draggable="false"><span class="l2" data-t="сорвало" aria-hidden="true">сорвало</span></h1>`;
export const plural = (n, a, b, c) => { n = Math.abs(Math.round(n)); const d = n % 10, h = n % 100; return d === 1 && h !== 11 ? a : d > 1 && d < 5 && (h < 12 || h > 14) ? b : c; };
const ABI = { scout: 'fire-dash', hammer: 'base-dome', engineer: 'turret', porcupine: 'missile-swarm', t34: 'bugle-call', sherman: 'smoke-bomb', renault: 'ghost', kv2: 'cannon-shot', tiger: 'supersonic-bullet', merkava: 'three-friends', abrams: 'airplane', maus: 'castle' };
// у новых танков иконка умения берётся по первому действию
export const DOI = { fast: 'bullets', blink: 'fire-dash', bolt: 'lightning-arc', fan: 'heavy-bullets', barrage: 'missile-swarm', ghost: 'ghost', line: 'supersonic-bullet', missile: 'missile-swarm', shield: 'checked-shield', healp: 'wrench', turret: 'turret', decoy: 'three-friends', snipe: 'supersonic-bullet', taunt: 'speaker', push: 'base-dome', big: 'cannon-shot', theal: 'wrench', ring: 'rolling-dices', bomb: 'cannon-shot', inv: 'dome', nova: 'base-dome', stun: 'bugle-call', vortex: 'moon-orbit', saws: 'gears' };
const abi = (k) => ABI[k] || DOI[/^[a-z]+/.exec(TANKS[k].do)[0]];
const cls = (id) => (RELICS[id] ? 'rr' : CURSES[id] ? 'rc' : GADS[id] ? 'rg' : 'r' + UPS[id].r);
const act = (el, f) => el && (el.onclick = (e) => { play('ui'); f(e); });
const all = (s, f, r = scr) => r.querySelectorAll(s).forEach((el) => (el.onclick = () => f(el.dataset.v, el)));

export function toast(t, sub = '', big = false) { const d = document.createElement('div'); d.className = 'toast' + (big ? ' big' : ''); d.textContent = t; if (sub) { const s = document.createElement('small'); s.textContent = sub; d.append(s); } $('#toasts').append(d); setTimeout(() => d.remove(), 2600); while ($('#toasts').children.length > 3) $('#toasts').firstChild.remove(); }
const school = (f, n) => `${FAM[f].n}, собрано ${n}: 3 детали: ${describe(FAM[f].b3)}. 6 деталей: ${describe(FAM[f].b6)}`;
const chips = (b) => `<div class="build">${Object.entries(famCount(b)).sort((a, c) => c[1] - a[1]).map(([f, n]) => `<span class="chip fam ${n >= 3 ? 'on' : ''}" style="--f:${FAM[f].c}" title="${school(f, n)}">${ico(FAM[f].i)}${FAM[f].n} <em>${n}/${n < 3 ? 3 : 6}</em></span>`).join('')}</div><div class="build">${Object.keys(b).filter((k) => info(k)).sort((a, c) => cls(c).localeCompare(cls(a))).map((k) => `<span class="chip ${cls(k)}" title="${info(k).n}: ${info(k).d}">${ico(info(k).i)}${b[k] > 1 ? `<u>${b[k]}</u>` : ''}</span>`).join('')}</div>`;
const famTag = (id, b) => { const f = UPS[id]?.f; if (!f) return ''; const n = (famCount(b)[f] || 0) + 1, hit = n === 3 ? 'b3' : n === 6 ? 'b6' : ''; return `<span class="ft-f ${hit ? 'hit' : ''}" style="--f:${FAM[f].c}">${ico(FAM[f].i)}${FAM[f].n} ${n > 6 ? '' : `${n}/${n <= 3 ? 3 : 6}`}</span>${hit ? `<span class="d hit">Соберёшь: ${describe(FAM[f][hit]).toLowerCase()}</span>` : ''}`; };
const swap = (id, b) => { const g = GADS[id] && gadOf(b); return g && g !== id ? `<span class="d swap">Встанет вместо «${GADS[g].n}»: слот на F один</span>` : ''; };
const card = (id, b, ft = '', dis = false) => `<button class="card ${cls(id)}" data-v="${id}" ${dis ? 'disabled' : ''}><span class="pic">${ico(info(id).i)}</span><span class="rar">${RELICS[id] ? 'Реликвия' : CURSES[id] ? 'Проклятие' : GADS[id] ? `Снаряжение, ${GADS[id].cd} с` : RARITY[UPS[id].r]}</span><b class="${/[а-яё]{13}/i.test(info(id).n) ? 'lw' : ''}">${info(id).n}</b><span class="d">${info(id).d}</span>${famTag(id, b)}${swap(id, b)}${b[id] || ft ? `<span class="ft"><span>${b[id] ? `Уже есть: ${b[id]}` : ''}</span>${ft ? `<span class="pr">${ft}</span>` : ''}</span>` : ''}</button>`;

// ---------- меню ----------
const gtxt = () => ({ off: gAcc ? 'Войди снова' : 'Подключить аккаунт', busy: 'Подключаю…', ok: 'Google ✓', err: 'Ещё раз' })[cloud.st]; let gAcc = false;
export function gbtn() { const e = $('#ggt'); if (e) e.textContent = gtxt(); }
export function menu(G) {
  hud.hidden = true; const s = G.save, cur = G.look || s.tank, t = TANKS[cur], own = s.open.includes(cur), w = G.world, inRoom = !!G.net, host = !G.guest, al = w?.ally, on = inRoom && G.net.up; gAcc = G.acc;
  const foc = document.activeElement?.id, home = G.page !== 'tanks', tok = `<span class="tok" title="Жетоны на танки и прокачку">${ico('medal')}<b>${s.tokens}</b></span>`, old = $('.tanks'), top = old?.dataset.tab === (G.tab || t.c) ? old.scrollTop : -1; document.body.classList.toggle('home', home);
  const deals = Object.entries(PERKS).filter(([k, p]) => p.cost[s.perks[k] || 0] <= s.tokens).length;
  scr.innerHTML = home ? `<div class="menu home">
    <header class="tb"><label class="who1">${pic(s.tank)}<span><em title="${RANKS[rankOf(s.xp)][0]}">${badge(rankOf(s.xp))}${RANKS[rankOf(s.xp)][0]}</em><input type="text" id="nm" placeholder="Позывной" aria-label="Позывной" maxlength="14" autocomplete="off" spellcheck="false" value="${esc(s.name)}"></span><i class="xp" style="--w:${rankW(s.xp)}%"></i></label><div class="row">${tok}${fsBtn(G, 'gear')}<button id="opt" class="btn gear" aria-label="Настройки" title="Настройки">${ico('cog')}</button></div></header>
    ${logo}
    <section class="mid">${inRoom ? room(G, host, on, al) : G.page === 'rooms' ? roomsPage : `
      <button class="duo" id="rm">${pic(s.tank, 0, 'a')}${pic('tiger', 1, 'b')}<b>Играть с кентом</b></button>
      ${s.runs?.solo ? `<div class="pair"><button class="btn main cont" id="cs">Продолжить<small>${where(s.runs.solo)}</small></button><button class="btn cont" id="solo">Новый забег<small>${s.mate ? 'с ботом' : 'одному'}, с нуля</small></button></div>` : `<button class="btn big" id="solo">${ico(s.mate ? 'robot-golem' : 'battle-tank')}Играть ${s.mate ? 'с ботом' : 'одному'}</button>`}
      ${s.runs?.duo ? `<p class="note">Ваш забег с ${esc(s.runs.duo.mate?.name || 'напарником')} сохранён (${where(s.runs.duo)}). Создай комнату, там будет «Продолжить».</p>` : ''}${heat(G)}`}</section>
    <nav class="dock"><button id="tk" class="dk">${pic(s.tank, 0, 'pop')}<b>Танки</b></button><button id="hang" class="dk">${ico('upgrade')}<b>Прокачка</b>${deals ? '<i class="bdg" title="Есть на что потратить жетоны">!</i>' : ''}</button>${cloud.on ? `<button id="gg" class="dk">${ico('person')}<b id="ggt">${gtxt()}</b></button>` : ''}</nav>
  </div>` : tanksPage(G, s, cur, t, own, tok);
  if (!home && top > 0) $('.tanks').scrollTop = top; else if (!home) { const e = $('.tanks [aria-pressed=true]'), l = $('.tanks'); if (e) l.scrollTop = e.offsetTop - l.clientHeight / 2 + 40; }
  act($('#tk'), () => G.go('tanks')); act($('#back'), () => G.go('home'));
  act($('#try'), () => G.range(cur)); act($('#buy'), () => G.buyTank(cur));
  const nm = $('#nm'); if (nm) nm.oninput = () => { G.setName(nm.value); }; if (nm && foc === 'nm') { nm.focus(); nm.setSelectionRange(99, 99); }
  all('.tabs button', (c) => { play('ui'); G.tab = c; menu(G); });
  all('.tanks button', (k) => { play('ui'); G.pickTank(k); });
  act($('#gg'), () => { play('ui'); G.cloud(); }); act($('#opt'), () => { play('ui'); G.settings(); }); act($('#rm'), () => G.go('rooms')); act($('#mk'), () => G.createRoom()); act($('#hm'), () => G.go('home')); act($('#kick'), () => G.kick()); if ($('#pub')) $('#pub').onchange = (e) => G.setPriv(!e.target.checked); if ($('#rl')) roomList(G, G.rooms?.ready); act($('#solo'), () => G.solo()); act($('#hang'), () => hangar(G)); act($('#go'), () => G.start()); act($('#cs'), () => G.resume('solo')); act($('#cd'), () => G.resume('duo')); act($('#leave'), () => G.leave()); act($('#join'), () => G.join());
  act($('#cp'), async () => { if (G.touch && navigator.share) return navigator.share({ title: 'Башню сорвало', text: 'Заезжай в танчики', url: G.link() }).catch(() => {}); try { await navigator.clipboard.writeText(G.link()); $('#cp').textContent = 'Скопировано'; } catch { $('#ln').hidden = false; $('#ln').select(); } });
  scr.querySelectorAll('.heat button').forEach((b) => act(b, () => G.setHeat(+b.dataset.v)));
}
// на телефоне полный экран включается сам, кнопка нужна компу
const canFs = (G) => !G.touch && document.fullscreenEnabled, FS = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h7v3H6v4H3zM14 3h7v7h-3V6h-4zM3 14h3v4h4v3H3zM18 14h3v7h-7v-3h4z"/></svg>';
const fsTxt = () => (document.fullscreenElement ? 'Свернуть в окно' : 'На весь экран');
const fsBtn = (G, c) => (canFs(G) ? `<button class="btn ${c} fs" title="${fsTxt()}" aria-label="${fsTxt()}">${c === 'gear' ? FS : fsTxt()}</button>` : '');
document.addEventListener('click', (e) => { if (e.target.closest?.('.fs')) { play('ui'); window.game.full(!document.fullscreenElement); } });
document.addEventListener('fullscreenchange', () => document.querySelectorAll('.fs').forEach((b) => { b.title = fsTxt(); b.ariaLabel = fsTxt(); if (!b.classList.contains('gear')) b.textContent = fsTxt(); }));
// погоны: лычки, звёздочки, большие звёзды
const star = (x, y, r) => `<path d="M${[...Array(10)].map((_, i) => { const a = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * 0.45 : r; return `${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}`; }).join('L')}z"/>`;
const badge = (r) => `<svg class="i rkb" viewBox="0 0 24 24" aria-hidden="true">${r === 0 ? '<path d="M4 10h16v4H4z"/>' : r < 4 ? [...Array(r)].map((_, i) => { const y = 12 - (r - 1) * 3 + i * 6; return `<path d="M3 ${y + 2}l9-5 9 5v3.4l-9-5-9 5z"/>`; }).join('') : r < 7 ? [[[12, 12]], [[7, 12], [17, 12]], [[12, 7], [6.5, 16.5], [17.5, 16.5]]][r - 4].map(([x, y]) => star(x, y, 5.6)).join('') : r === 7 ? star(12, 9, 8.4) + '<path d="M3 19h18v3H3z"/>' : r === 8 ? star(12, 12, 11) : star(12, 9.5, 9.5) + '<path d="M2 14c2 5 5 7.5 10 8.5 5-1 8-3.5 10-8.5l1 4c-2 4-6 6-11 6s-9-2-11-6z"/>'}</svg>`;
const rankW = (xp) => { const r = rankOf(xp), a = RANKS[r][2], b = RANKS[r + 1]?.[2]; return b ? Math.round(((xp - a) / (b - a)) * 100) : 100; };
const rankRow = (xp, plus = 0) => { const r = rankOf(xp), nx = RANKS[r + 1]; return `<div class="rank" title="Опыт дают за бои, сколько жетонов заработал, столько и опыта. Траты его не уменьшают">${badge(r)}<b>${RANKS[r][0]}</b><i class="xp" style="--w:${rankW(xp)}%"></i><span>${plus ? `+${plus} опыта. ` : ''}${nx ? `Ещё ${nx[2] - xp} до ${nx[1]}` : 'Выше некуда'}</span></div>`; };
const buyBtn = (s, k, c, id) => { const t = TANKS[k], no = t.rank > rankOf(s.xp), few = t.cost - s.tokens, m = `${ico('medal')} ${t.cost}`; return `<button class="btn ${c}" id="${id}" ${no || few > 0 ? 'disabled' : ''}>${no ? `Цена ${m}, со звания ${RANKS[t.rank][0]}` : few > 0 ? `Цена ${m}, не хватает ${few}` : `Купить за ${m}`}</button>`; };
const BACK = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 3 6 12l9.5 9 2.5-2.6L11.2 12 18 5.6z"/></svg>';
function tanksPage(G, s, cur, t, own, tok) {
  const tab = G.tab || t.c, rate = t.rate * (t.barrels || 1);
  const bar = (n, v, x) => `<div><span>${n}</span><b>${x}</b><i style="--w:${Math.round(Math.min(1, v) * 100)}%"></i></div>`;
  return `<div class="menu shop"><header class="tb"><button class="btn sm" id="back">${BACK}Назад</button><h2>Танки</h2>${tok}</header>
  <div class="panel list">${rankRow(s.xp)}<div class="tabs" role="tablist">${Object.keys(CLASS).map((c) => `<button role="tab" data-v="${c}" aria-selected="${c === tab}">${CLASS[c]}</button>`).join('')}</div>
    <div class="tanks" data-tab="${tab}">${Object.keys(TANKS).filter((k) => TANKS[k].c === tab).sort((a, c) => TANKS[a].cost - TANKS[c].cost).map((k) => { const o = s.open.includes(k); return `<button data-v="${k}" aria-pressed="${k === cur}" class="${o ? '' : 'lock'} ${k === s.tank ? 'mine' : ''}">${pic(k)}<b>${TANKS[k].name}</b>${o ? (k === s.tank ? '<small class="on">в бою</small>' : '') : TANKS[k].rank > rankOf(s.xp) ? `<small class="rk">${badge(TANKS[k].rank)}${RANKS[TANKS[k].rank][0]}</small>` : `<small class="${s.tokens >= TANKS[k].cost ? 'can' : ''}">${ico('medal')}${TANKS[k].cost}</small>`}</button>`; }).join('')}</div></div>
  <div class="pod"><div class="nm"><b>${t.name}</b><span>${CLASS[t.c]}${t.real ? `, ${t.real}` : ''}</span></div>
    <div class="panel spec"><div class="stats">${bar('Прочность', t.hp / 240, t.hp)}${bar('Скорость', t.speed / 13, Math.round(t.speed * 5))}${bar('Урон', (t.dmg * t.pellets) ** 0.6 / 28, t.dmg * t.pellets)}${bar('Выстрелов в минуту', (rate / 9) ** 0.6, Math.round(rate * 60))}</div>
      <p class="abl">${ico(abi(cur))}<span><b>${t.abName}</b>${t.ab}${t.fx ? ` Всегда: ${describe(t.fx).toLowerCase()}.` : ''}</span></p><p class="txt">${t.txt}</p>
      <div class="row"><button class="btn" id="try">Обкатать</button>${own ? `<span class="note">Поедет в бой. Танк можно покрутить ${G.touch ? 'пальцем' : 'мышкой'}</span>` : buyBtn(s, cur, 'main', 'buy')}</div></div></div>
  </div>`;
}
const where = (r) => `${ZONES[r.run.zi].n}, зона ${r.run.zone + 1}, точка ${Math.min(5, r.run.layer + 2)}`;
function heat(G) { const m = G.save.maxHeat; return !m ? '' : `<div class="heat" title="Жара делает врагов злее, а жетонов даёт больше"><b>${ico('flame')}Жара</b>${[0, 1, 2, 3, 4, 5].slice(0, m + 1).map((i) => `<button data-v="${i}" aria-label="Жара ${i}" aria-pressed="${G.save.heat === i}" class="${i && i <= G.save.heat ? 'lit' : ''}" ${i > m ? 'disabled' : ''}>${i}</button>`).join('')}</div>`; }
const roomsPage = `<div class="panel rooms"><h2>Комнаты</h2><div id="rl"></div><div class="row"><button class="btn main" id="mk">Создать комнату</button><button class="btn" id="hm">Назад</button></div></div>`;
export function roomList(G, ok) {
  const e = $('#rl'); if (!e) return;
  const h = G.list.map((r) => { const t = Object.hasOwn(TANKS, r.t) ? r.t : 't34', old = r.v !== PROTO; return `<button class="rm" data-v="${r.c}" ${old ? 'disabled' : ''}>${pic(t, 1)}<span><b>${esc(r.n || 'Без позывного')}</b><small>${old ? 'Другая версия игры, обновите страницу оба' : TANKS[t].name + (r.h ? `, жара ${r.h}` : '')}</small></span>${old ? '' : '<em>Зайти</em>'}</button>`; }).join('') || `<p class="note">${ok ? 'Сейчас никто не ждёт. Создай свою комнату, и друг увидит её здесь.' : 'Ищу комнаты…'}</p>`;
  if (e.dataset.h !== h) { e.dataset.h = h; e.innerHTML = h; all('.rm', (c) => { play('ui'); G.enter(c); }, e); }
}
function room(G, host, on, al) {
  if (G.guest && !G.joined) return `<h2 class="inv">Тебя зовут в бой</h2><button class="duo" id="join">${pic(G.save.tank, 0, 'a')}${pic('tiger', 1, 'b')}<b>Заехать</b></button><p class="note">Впиши позывной слева вверху и выбери танк, если хочешь другой.</p>`;
  const wait = { full: 'В комнате уже двое. Если это ты перезашёл, подожди пару секунд.', off: 'Ищу связь с комнатой…', gone: 'Комната молчит. Похоже, её закрыли' }[G.netState] || (host ? 'Жду напарника' : 'Стучусь в комнату…'), me = G.world?.me || 0;
  const slot = (i, k, n, sub, empty) => `<div class="slot ${empty ? 'empty' : ''}" style="--c:${PCOL[i]}">${empty ? '<i class="q">?</i>' : pic(k, i)}<b>${esc(n)}</b><small>${sub}</small></div>`, meS = slot(me, G.save.tank, G.save.name || 'Ты', TANKS[G.save.tank].name), alS = on ? slot(1 - me, al.tank, al.name || 'Напарник', al.active ? `на месте, ${G.net.ping} мс${G.net.mode === 'p2p' ? '' : ', через ретранслятор'}` : 'заезжает') : slot(1 - me, '', 'Напарник', wait, 1);
  return `<div class="slots">${me ? alS + meS : meS + alS}</div>
  ${host ? `${on ? `<input type="text" id="ln" readonly hidden value="${esc(G.link())}">` : `<div class="link"><label class="pub"><input type="checkbox" id="pub" ${G.save.priv ? '' : 'checked'}>Видна в комнатах</label><input type="text" id="ln" readonly hidden value="${esc(G.link())}" aria-label="Ссылка на комнату"><button class="btn sm" id="cp">${G.touch && navigator.share ? 'Отправить ссылку' : 'Скопировать ссылку'}</button></div><p class="note">${G.save.priv ? 'В списке комнаты нет, зайти можно только по ссылке.' : `Друг нажмёт «Играть с кентом» и найдёт тебя по позывному${G.save.name ? '' : '. Впиши его слева вверху'}.`}</p>`}${heat(G)}` : `<p class="note">Забег запускает ${on ? esc(al.name) : 'хозяин комнаты'}. Жара: ${G.world.heat}</p>`}
  <div class="row">${host && G.save.runs?.duo ? `<button class="btn go" id="cd" ${on ? '' : 'disabled'}>Продолжить<small>${where(G.save.runs.duo)}</small></button>` : ''}${host ? `<button class="btn main" id="go" ${on ? '' : 'disabled'}>${G.save.runs?.duo ? 'Новый забег' : 'Поехали'}</button>` : ''}${host && on ? '<button class="btn" id="kick">Выгнать</button>' : ''}<button class="btn" id="leave">Выйти</button></div>${G.warn ? `<p class="note bad">${esc(G.warn)}</p>` : ''}`;
}

export function hangar(G) {
  const s = G.save; modal.hidden = false;
  const list = (top) => Object.entries(PERKS).filter(([, p]) => !!p.top === !!top).map(([k, p]) => { const l = s.perks[k] || 0, c = p.cost[l]; return `<div class="perk ${c === undefined ? 'full' : ''}" title="${p.n}"><span class="chip ${top ? 'rr' : 'r0'}">${ico(p.i)}</span><div><b>${p.d}</b><span class="pips" aria-label="${l} из ${p.max}">${Array.from({ length: p.max }, (_, i) => `<i class="${i < l ? 'on' : ''}"></i>`).join('')}</span></div><button class="btn sm ${c <= s.tokens ? 'main' : ''}" data-v="${k}" ${c === undefined || c > s.tokens ? 'disabled' : ''}>${c === undefined ? 'Готово' : ico('medal') + c}</button></div>`; }).join('');
  const top = modal.scrollTop; modal.innerHTML = `<div class="panel wide"><div class="mh"><h2>Прокачка</h2><span class="tok">${ico('medal')}<b>${s.tokens}</b></span></div><p class="note">Действует во всех забегах, цифры за один уровень.</p><h3>Элитные</h3><div class="perks top">${list(1)}</div><h3>Обычные</h3><div class="perks">${list(0)}</div><details class="mv"><summary>Перенести прогресс на другое устройство</summary><p class="note">Танки, жетоны и прокачка сами хранятся в этом браузере. Чтобы забрать их на телефон или другой комп, войди в Google в меню на обоих. Без Google скопируй код и вставь его там. Загрузка только добавляет, ничего не стирает.</p><div class="link"><input type="text" id="cod" placeholder="Сюда вставь код" aria-label="Код прогресса" autocomplete="off"><button class="btn sm" id="cin">Загрузить</button><button class="btn sm" id="cout">Скопировать мой</button></div></details><button class="btn main" id="cl">Закрыть</button></div>`;
  act($('#cout'), async () => { const c = G.exportCode(); $('#cod').value = c; $('#cod').select(); try { await navigator.clipboard.writeText(c); $('#cout').textContent = 'Скопировано'; } catch { document.execCommand?.('copy'); } }); act($('#cin'), () => { const r = G.importCode($('#cod').value); if (r) { toast(r === true ? 'Прогресс загружен' : r); hangar(G); } else { play('no'); toast('Код не подходит', 'Скопируй его целиком'); } });
  all('.perk button', (k) => { if (G.buyPerk(k)) play('card'); hangar(G); }, modal); act($('#cl'), () => { modal.hidden = true; G.refresh(); }); $('#cl').focus({ preventScroll: true }); modal.scrollTop = top;
}
export function pause(G, vol) {
  modal.hidden = false; const run = G.world?.run && G.world.phase !== 'lobby';
  const row = `<div class="row prow"><button class="btn main" id="cl">${run ? 'Назад в игру' : 'Готово'}</button>${!run && (G.acc || cloud.st !== 'off') ? '<button class="btn" id="gout">Выйти из Google</button>' : ''}${run && !G.world.run.range && !G.guest ? '<button class="btn" id="nr">Начать заново</button>' : ''}${run ? '<button class="btn" id="qt">' + (G.world.run.range ? 'К танкам' : 'Выйти в меню') + '</button>' : ''}</div>`;
  modal.innerHTML = `<div class="panel"><h2>${!run ? 'Настройки' : G.net ? 'Меню' : 'Пауза'}</h2>${run ? row : ''}${G.net && run ? '<p class="note">Бой идёт дальше: напарник ведь не на паузе.</p>' : ''}<div class="set">${run ? '' : `<span>Промокод</span><div class="link"><input type="text" id="pc" placeholder="ТАНК-00-0000" aria-label="Промокод" autocomplete="off" spellcheck="false"><button class="btn sm" id="pcb">Ввести</button></div>`}<span>Звук</span><input type="range" id="v1" min="0" max="1" step=".05" value="${vol.sfx}" aria-label="Громкость звуков"><span>Мотор</span><input type="range" id="v6" min="0" max="1" step=".05" value="${vol.eng}" aria-label="Громкость мотора"><span>Музыка</span><input type="range" id="v2" min="0" max="1" step=".05" value="${vol.mus}" aria-label="Громкость музыки"><span>Тряска</span><input type="range" id="v3" min="0" max="1" step=".05" value="${G.save.shake}" aria-label="Тряска камеры">${G.touch ? '' : `<span>Прицел</span><input type="range" id="v4" min=".6" max="2" step=".1" value="${G.save.aim}" aria-label="Размер прицела"><span>Надписи</span><input type="range" id="v5" min=".7" max="1.5" step=".05" value="${G.save.hud}" aria-label="Размер надписей в бою">`}${!run ? `<span>Без кента</span><div class="row">${[['1', 'С ботом'], ['', 'Одному']].map(([v, n]) => `<button class="btn sm mt" data-v="${v}" ${!!v === G.save.mate ? 'disabled' : ''}>${n}</button>`).join('')}</div>` : ''}${canFs(G) ? `<span>Экран</span><div class="row">${fsBtn(G, 'sm')}</div>` : ''}<span>Картинка</span><div class="row">${['Проще', 'Средне', 'Красиво'].map((n, i) => `<button class="btn sm q" data-v="${i}" ${G.save.q === i ? 'disabled' : ''}>${n}</button>`).join('')}</div></div>${run && !G.world.run.range ? '<p class="note">Забег сохраняется на каждой развилке. Выйдешь, продолжишь с последней.</p>' : ''}${run && Object.keys(G.world.my.b).length ? `<h3>Твоя сборка</h3>${chips(G.world.my.b)}` : ''}${run && !G.touch ? '' : `<p class="note">${G.touch ? 'Левый палец едет, правый целится и стреляет. Башня сама доводит на врага. Просто держишь правый палец: огонь по ближайшему.' : `WASD ехать, мышь целиться, левая кнопка огонь, правая или E умение, F снаряжение, пробел рывок, колесо или Q метка напарнику, H подсказки в бою.`}</p>`}${run ? '' : row}</div>`;
  $('#v1').oninput = (e) => G.setVol('sfx', +e.target.value); $('#v1').onchange = () => play('shot', { k: G.save.tank, i: 0 }); $('#v6').oninput = (e) => G.setVol('eng', +e.target.value); $('#v2').oninput = (e) => G.setVol('mus', +e.target.value); $('#v3').oninput = (e) => G.setShake(+e.target.value); if ($('#v4')) { $('#v4').oninput = (e) => G.setAim(+e.target.value); $('#v5').oninput = (e) => G.setHud(+e.target.value); } all('.mt', (v) => { G.setMate(!!v); pause(G, vol); }, modal); all('.q', (v) => { G.setQ(+v); pause(G, vol); }, modal); act($('#pcb'), () => { const r = G.importCode($('#pc').value); if (!r) { play('no'); return toast('Код не подходит', 'Проверь буквы и цифры'); } if (r !== true) $('#pc').value = ''; play('card'); toast(r === true ? 'Прогресс загружен' : r, `Теперь у тебя ${G.save.tokens}`); G.refresh(); }); if ($('#pc')) $('#pc').onkeydown = (e) => { if (e.key === 'Enter') $('#pcb').click(); }; act($('#cl'), () => G.closeMenu()); act($('#nr'), (e) => { const b = $('#nr'); if (!b.dataset.y) { b.dataset.y = 1; b.textContent = 'Точно с нуля?'; b.classList.add('red'); } else G.restart(); }); act($('#gout'), () => { G.closeMenu(); G.cloudOut(); }); act($('#qt'), () => { G.closeMenu(); if (G.world?.run?.range) G.endRange(); else G.leave(); });
}

// ---------- карта ----------
export function map(G) {
  const w = G.world, r = w.run, L = r.map, can = r.layer >= 4 ? [] : w.options(), go = w.phase === 'go', X = (l) => 15 + l * 19, Y = (l, i) => (L[l].length === 1 ? 50 : 15 + i * 35);
  const at = r.layer < 0 ? [3, 50] : [X(r.layer), Y(r.layer, r.idx)]; let ln = ''; for (let l = 0; l < 4; l++) L[l].forEach((n, i) => n.to.forEach((j) => { const on = (l < r.layer && r.path[l] === i && r.path[l + 1] === j) || (l === r.layer && i === r.idx); ln += `<line x1="${X(l)}%" y1="${Y(l, i)}%" x2="${X(l + 1)}%" y2="${Y(l + 1, j)}%" class="${on ? 'on' : l === r.layer && i === r.idx ? 'near' : ''}"/>`; }));
  const z = ZONES[r.zi], nm = (n) => (n.t === 'boss' ? EN['boss' + r.zi].n : n.t === 'fight' ? OBJ[n.obj].n : NODES[n.t].n), ic = (n) => ico((n.t === 'fight' && OBJ[n.obj].i) || NODES[n.t].i);
  // карточки выбора: что делать, что дадут и чем опасно, чтобы решать не по одной иконке
  const pick = (i) => { const n = L[r.layer + 1][i]; return `<button class="pk ${go ? (r.next === i ? 'win' : 'no') : ''} ${n.t === 'boss' ? 'boss' : ''}" data-v="${i}" ${go ? 'disabled' : ''}>${ic(n)}<span><b>${nm(n)}</b><small>${n.t === 'boss' ? 'Главный враг зоны' : OBJ[n.obj]?.d && n.t === 'fight' ? OBJ[n.obj].d : NODES[n.t].d}</small>${NODES[n.t].r ? `<em>Дадут: ${NODES[n.t].r}</em>` : ''}${n.mut ? `<i class="mu">${MUTS[n.mut].n}: ${MUTS[n.mut].d.toLowerCase()}</i>` : ''}</span><span class="vt" data-n="${i}"></span></button>`; };
  scr.innerHTML = `<div class="run bg mapr" ${bg(w)}>${hdr(w, false)}<div class="ttl"><h2>${z.n}</h2><p class="sub">${r.zone > 3 ? `Бесконечность, зона ${r.zone + 1}` : `Зона ${r.zone + 1} из 4`}</p></div>
  <div class="map"><svg>${ln}</svg><span class="tok1" style="left:${at[0]}%;top:${at[1]}%">${pic(w.my.tank, w.me)}</span>${L.map((q, l) => q.map((n, i) => { const c = !go && l === r.layer + 1 && can.includes(i), N = NODES[n.t]; return `<button class="node n-${n.t} ${n.t === 'boss' ? 'boss' : ''} ${c ? 'can' : ''} ${l <= r.layer && r.path[l] === i ? 'done' : ''} ${go && l === r.layer + 1 && r.next === i ? 'win' : ''}" style="left:${X(l)}%;top:${Y(l, i)}%" data-v="${i}" ${c ? '' : 'disabled'} title="${n.mut ? MUTS[n.mut].n + ': ' + MUTS[n.mut].d : N.d || OBJ[n.obj]?.d || ''}"><span class="c">${n.t === 'boss' ? `<img src="img/b/${r.zi}.webp" alt="" draggable="false">` : ico((n.t === 'fight' && OBJ[n.obj].i) || N.i)}${l === r.layer + 1 ? `<span class="vt" data-n="${i}"></span>` : ''}${n.mut && l > r.layer ? '<i class="mt">!</i>' : ''}</span>${n.t === 'boss' ? EN['boss' + r.zi].n : n.t === 'fight' ? OBJ[n.obj].n : N.n}</button>`; }).join('')).join('')}</div>
  <p class="coin" id="coin">${G.net ? 'Куда едем? Голосуйте оба' : 'Куда едем?'}</p><div class="pks">${can.map(pick).join('')}</div></div>`;
  all('.node.can,.pk', (v) => { play('ui'); w.vote(+v); }); votes(G);
  coin(r, go);
}
// развилка между зонами: куда ехать после босса
export function zones(G) {
  const w = G.world, r = w.run, go = w.phase === 'go';
  scr.innerHTML = `<div class="run bg" ${bg(w)}>${hdr(w, false)}<div class="ttl"><h2>Куда дальше?</h2><p class="sub">${w.ally.active ? 'Голосуйте. Не договоритесь, решит монетка.' : 'Выбирай следующую зону.'}</p></div><div class="cards">${r.opts.map((z, i) => `<button class="card zone ${go && r.next === i ? 'win' : ''}" data-v="${i}" ${go ? 'disabled' : ''}><span class="pic" style="background-image:url(img/z/${z}.webp)"><img src="img/b/${z}.webp" alt="" draggable="false"><span class="vt" data-n="${i}"></span></span><b>${ZONES[z].n}</b><span class="d">${ZONES[z].sub}. ${ZONES[z].d}.${ZONES[z].hz ? ` <b class="hz">${HAZ[ZONES[z].hz]}</b>` : ''}</span><span class="ft"><span>Босс: ${EN['boss' + z].n}</span></span></button>`).join('')}</div><p class="coin" id="coin"></p></div>`;
  all('.zone', (v) => { play('ui'); w.vote(+v); }); votes(G); coin(r, go);
}
function coin(r, go) { if (!go) return; const c = $('#coin'); if (r.coin) { play('coin'); c.textContent = 'Монетка крутится…'; setTimeout(() => { if (c.isConnected) c.textContent = 'Монетка решила!'; }, 1100); } else c.textContent = 'Поехали!'; }
export function votes(G) { const w = G.world; scr.querySelectorAll('.pk,.node.can').forEach((e) => e.classList.toggle('my', +e.dataset.v === w.my.vote)); scr.querySelectorAll('.vt').forEach((el) => (el.innerHTML = w.players.filter((p) => p.active && p.vote === +el.dataset.n).map((p) => `<i style="--c:${PCOL[p.i]}"></i>`).join(''))); }
const wallet = (w) => `<span class="wal" title="Шестерёнки: на них покупаешь и чинишься в забеге">${ico('gears')}<span id="sc">${Math.floor(w.my.scrap)}</span></span>`;
const status = (w, cash) => { const p = w.my; return `<div class="bar"><span class="hpb" style="--w:${Math.round((p.hp / p.st.maxHp) * 100)}%">${ico('checked-shield')}${Math.ceil(p.hp)} / ${p.st.maxHp}</span>${cash ? wallet(w) : ''}<span title="Жетоны на танки и прокачку">${ico('medal')}${window.game?.save.tokens ?? 0}</span></div>`; };
const who = (w) => (w.ally.active ? `<div class="who">${w.players.map((p) => `<span class="${p.rdy ? 'ok' : ''}" style="--c:${PCOL[p.i]}">${pic(p.tank, p.i)}<b>${esc(p.name)}</b>${p.rdy ? 'готов' : 'выбирает'}</span>`).join('')}</div>` : '');
const parts = (b) => Object.keys(b).filter((k) => info(k)).sort((a, c) => cls(c).localeCompare(cls(a)));
document.addEventListener('click', (e) => { if (e.target.closest?.('#bld')) { play('ui'); build(window.game.world.my.b); } });
function build(b) { // моя сборка словами
  modal.hidden = false; modal.innerHTML = `<div class="panel wide bl"><h2>Сборка</h2><div class="fams">${Object.entries(famCount(b)).sort((a, c) => c[1] - a[1]).map(([f, n]) => `<div class="fam1 ${n >= 3 ? 'on' : ''}" style="--f:${FAM[f].c}">${ico(FAM[f].i)}<span><b>${FAM[f].n} ${n}/${n < 3 ? 3 : 6}</b><small>${n >= 6 ? 'Собрано всё' : describe(FAM[f][n < 3 ? 'b3' : 'b6'])}</small></span></div>`).join('')}</div><div class="perks">${parts(b).map((k) => `<div class="perk"><span class="chip ${cls(k)}">${ico(info(k).i)}${b[k] > 1 ? `<u>${b[k]}</u>` : ''}</span><div><b>${info(k).n}</b><small>${info(k).d}</small></div></div>`).join('')}</div><button class="btn main" id="cl">Закрыть</button></div>`;
  act($('#cl'), () => { modal.hidden = true; }); $('#cl').focus({ preventScroll: true });
}
const hdr = (w, r = true) => { const n = parts(w.my.b).length; return `<header class="hdr">${status(w, !r)}<div class="who2">${r ? who(w) : ''}${n ? `<button class="btn sm" id="bld">Сборка ${n}</button>` : ''}</div></header>`; }, bg = (w) => `style="--bg:url(img/z/${w.run.zi}.webp)"`;
export function rdy(G) { const el = scr.querySelector('.who'); if (el) el.outerHTML = who(G.world); if (G.world.my.rdy) { const b = $('#ok'); if (b) { b.disabled = true; b.textContent = 'Ждём напарника'; } } }

// ---------- трофеи, лавка, мастерская, событие ----------
const price = (w, id) => Math.round((RELICS[id] ? 105 : GADS[id] ? 45 : [30, 50, 85, 130][UPS[id].r]) * (1 + 0.05 * w.depth) * w.my.st.price);
const BUYERS = [['Скупщик Жора', 'Беру всё. Вопросов не задаю.'], ['Тётя Люба с весами', 'На вес, без торга, деньги сразу.'], ['Дед с тележкой', 'Металл принимаем? Металл принимаем.'], ['Мутный тип', 'Не краденое? А жаль.'], ['Прапорщик Запасной', 'На складе недостача, выручай.']];
const sellPrice = (w, id) => Math.max(1, Math.round(price(w, id) * 0.4));
const sellHtml = (w, S) => { const b = w.my.b, fam = famCount(b), l = Object.keys(b).filter((k) => !CURSES[k] && (UPS[k] || RELICS[k] || GADS[k])).sort((a, c) => sellPrice(w, a) - sellPrice(w, c)); const [n, t] = BUYERS[S.buyer];
  return `<div class="ttl"><h2>${n}</h2><p class="sub">${S.sells > 0 ? `«${t}» Возьмёт ещё ${S.sells} шт.` : 'Прицеп полный, больше не влезет.'}</p></div><div class="sells">${l.map((id) => { const f = UPS[id]?.f, k = f && fam[f], cut = k === 3 || k === 6; return `<button class="btn sell" data-v="${id}" title="${info(id).d}" ${S.sells > 0 && !w.my.rdy ? '' : 'disabled'}>${ico(info(id).i)}<span><b>${info(id).n}${b[id] > 1 ? ` ×${b[id]}` : ''}</b><small>${info(id).d}</small>${cut ? `<small class="cut">Собьёт бонус «${FAM[f].n} ${k}»</small>` : ''}</span><i class="pr">${ico('gears')}${sellPrice(w, id)}</i></button>`; }).join('') || '<p class="sub">Продавать нечего.</p>'}</div><button class="btn main" id="sb">Назад</button>`; };
// жребий по номеру точки, а не Math.random: скупщик и снаряжение приходят сразу к обоим
const both = (w, k) => { const x = Math.sin((w.node?.seed || 0) % 99991 * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
export function stage(G) { // состояние личного экрана: создаётся при входе в фазу
  const w = G.world, b = w.my.b, luck = (w.my.perks.luck || 0) + (w.my.st.luck || 0) + (w.node?.t === 'elite' ? 1 : 0), co = w.ally.active, n = 3 + (b.r_four ? 1 : 0);
  const S = { ph: w.phase, luck, n, rolls: 0 };
  if (w.phase === 'loot') { S.min = w.node.t === 'boss' ? 1 : 0; S.cards = rollCards(b, n, { coop: co, luck, min: S.min }); if (w.node.t !== 'fight') { const k = w.node.t === 'boss' ? 3 : 2; S.relics = []; for (let i = 0; i < k; i++) { const id = rollRelic(b, co, S.relics); if (id) S.relics.push(id); } if (!S.relics.length) S.relics = null; } }
  if (w.phase === 'loot' && (w.run.fights === 1 || both(w, 1) < 0.2)) S.gads = rollGads(b, w.run.fights === 1 ? 3 : 2);
  if (w.phase === 'shop') { S.cards = rollCards(b, 3, { coop: co, luck: luck + 1 }); const id = rollRelic(b, co); if (id) S.cards.push(id); S.cards.push(...rollGads(b, 1)); S.sold = {}; }
  if (w.phase === 'event') { const pool = EVENTS.filter((e) => co || !e.coop); S.ev = pool[w.node.ev % pool.length]; }
  if (w.phase === 'rest') S.up = Object.keys(b).filter((k) => UPS[k] && b[k] < UPS[k].max).sort(() => Math.random() - 0.5).slice(0, 3);
  if (w.phase === 'shop' || (w.phase === 'loot' && w.run.fights > 2 && both(w, 2) < 0.3)) { S.buyer = Math.floor(both(w, 3) * BUYERS.length); S.sells = 3; }
  G.S = S; draw(G);
}
// кто что сделал в бою: видно на экране трофеев
const num = (v) => Math.round(Math.max(0, v || 0)).toLocaleString('ru');
const fightHtml = (w) => { const l = w.players.filter((p) => p.active).map((p) => { const f = p.f0 || {}, d = (k) => (p[k] || 0) - (f[k] || 0); return { p, dmg: d('dmg'), k: d('kills'), tk: d('tk'), dn: d('downs') }; }), sum = l.reduce((s, q) => s + q.dmg, 0) || 1, top = l.length > 1 && l[0].dmg !== l[1].dmg ? Math.max(l[0].dmg, l[1].dmg) : -1, s = Math.round(w.fightT || 0);
  return `<span class="tm">Бой ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}</span>${l.map((q) => `<div class="pl ${q.dmg === top ? 'top' : ''}" style="--c:${PCOL[q.p.i]};--w:${Math.round((q.dmg / sum) * 100)}%">${pic(q.p.tank, q.p.i)}<span class="nm">${esc(q.p.name)}</span><b>${num(q.dmg)}</b><span>урона</span><small>подбил ${q.k}</small></div>`).join('')}`; };
export function statTick(G) { const el = scr.querySelector('#st'); if (!el || !G.world?.run) return; const h = fightHtml(G.world); if (el._h !== h) { el._h = h; el.innerHTML = h; } }
export function draw(G) {
  const w = G.world, S = G.S, p = w.my, b = p.b; if (!S || S.ph !== w.phase) return;
  const foot = (x = '', lab = 'Дальше') => `<div class="acts">${x}<button class="btn main" id="ok" ${p.rdy ? 'disabled' : ''}>${p.rdy ? 'Ждём напарника' : lab}</button></div>`;
  const fix = Math.round(20 * (1 + 0.05 * w.depth)), fixB = `<button class="btn" id="fix" ${p.scrap < fix || p.hp >= p.st.maxHp || p.rdy ? 'disabled' : ''}>Ремонт 40% за ${ico('gears')}${fix}</button>`; let h = '';
  const sel = S.buyer === undefined ? '' : `<button class="btn" id="sl" ${p.rdy ? 'disabled' : ''}>${S.ph === 'shop' ? 'Продать лишнее' : `${BUYERS[S.buyer][0]}: продать`}</button>`;
  if (S.selling) h = sellHtml(w, S);
  else if (S.ph === 'loot' && S.relics) h = `<div class="ttl"><h2>${w.node.t === 'boss' ? 'Трофей с босса' : 'Трофей с элиты'}</h2></div><div class="cards">${S.relics.map((id) => card(id, b)).join('')}</div>`;
  else if (S.ph === 'loot' && S.gads) h = `<div class="ttl"><h2>Снаряжение</h2><p class="sub">Второй скилл${G.touch ? ', появится круглой кнопкой справа' : ' на кнопку F'}. Носить можно одно${gadOf(b) ? `, сейчас у тебя «${GADS[gadOf(b)].n}»` : ''}.</p></div><div class="cards">${S.gads.map((id) => card(id, b)).join('')}</div><button class="btn" id="nog">${gadOf(b) ? 'Оставить своё' : 'Не брать'}</button>`;
  else if (S.ph === 'loot') {
    const free = !S.took, rp = p.rerolls > 0 ? 0 : 10 + S.rolls * 8;
    h = `<div class="ttl"><h2>${free ? 'Выбери деталь' : 'Можно докупить ещё'}</h2></div><div class="cards">${S.cards.map((id) => { const c = Math.round(price(w, id) * 1.15); return id ? card(id, b, free ? '' : `${ico('gears')}${c}`, p.rdy || (!free && p.scrap < c)) : ''; }).join('')}</div>${foot(`<button class="btn" id="rr" ${p.scrap < rp || p.rdy ? 'disabled' : ''}>Перебросить ${rp ? 'за ' + ico('gears') + rp : 'бесплатно (' + p.rerolls + ')'}</button>${fixB}${sel}`)}`;
  } else if (S.ph === 'shop') h = `<div class="ttl"><h2>Барахолка</h2></div><div class="cards">${S.cards.map((id) => (S.sold[id] ? '' : card(id, b, `${ico('gears')}${price(w, id)}`, p.rdy || p.scrap < price(w, id)))).join('') || '<p class="sub">Всё раскупил, лавка пустая.</p>'}</div>${foot(`${fixB}${sel}${Object.keys(b).some((k) => CURSES[k]) ? `<button class="btn" id="cln" ${p.scrap < 30 || p.rdy ? 'disabled' : ''}>Снять проклятие за ${ico('gears')}30</button>` : ''}`)}`;
  else if (S.ph === 'rest') h = `<div class="ttl"><h2>Мастерская</h2><p class="sub">${S.done ? S.done : 'Времени хватит на что-то одно.'}</p></div>${S.done ? '' : `<div class="opts"><button class="btn" id="heal">${ico('wrench')}Залатать броню: +55% прочности</button>${S.up.map((id) => `<button class="btn up" data-v="${id}">${ico(UPS[id].i)}Усилить «${UPS[id].n}» до ${b[id] + 1}: ${UPS[id].d.toLowerCase()}</button>`).join('')}</div>`}${S.done ? foot() : ''}`;
  else if (S.ph === 'event') { const e = S.ev; h = `<div class="ttl"><h2>${e.n}</h2><p class="sub">${S.done || e.d}</p></div>${S.done ? (S.got || []).length ? `<div class="cards">${S.got.map((id) => card(id, {}, '', false).replace('<button', '<div').replace('</button>', '</div>')).join('')}</div>` : '' : `<div class="opts">${e.c.map((c, i) => `<button class="btn ch" data-v="${i}" ${(c.need && p.scrap < c.need) || (c.needCurse && !Object.keys(b).some((k) => CURSES[k])) ? 'disabled' : ''}>${c.t}</button>`).join('')}</div>`}${S.done ? foot() : ''}`; }
  h = h.replace('</h2>', '</h2>' + wallet(w));
  scr.innerHTML = `<div class="run ${S.ph === 'loot' ? '' : 'bg'} p-${S.ph}" ${bg(w)}>${hdr(w)}${S.ph === 'loot' ? '<div class="st" id="st"></div>' : ''}${h}</div>`; statTick(G); bind(G);
}
function bind(G) {
  const w = G.world, S = G.S, p = w.my, pay = (n) => { p.scrap -= n; play('pick', { k: 'scrap' }); };
  act($('#ok'), () => { if (S.ph === 'loot' && !S.took && !S.warned && S.cards.length) { S.warned = 1; $('#ok').textContent = 'Уехать без детали?'; return; } w.ready(); });
  act($('#fix'), () => { const c = Math.round(20 * (1 + 0.05 * w.depth)); if (p.scrap < c) return; pay(c); w.heal(p, p.st.maxHp * 0.4); draw(G); });
  act($('#cln'), () => { if (p.scrap < 30) return; pay(30); const id = w.cleanse(); if (id) toast('Снято: ' + CURSES[id].n); draw(G); });
  act($('#rr'), () => { const rp = p.rerolls > 0 ? 0 : 10 + S.rolls * 8; if (rp) { pay(rp); S.rolls++; } else p.rerolls--; S.cards = rollCards(p.b, S.n, { coop: w.ally.active, luck: S.luck, min: S.min }); draw(G); });
  act($('#sl'), () => { S.selling = 1; play('ui'); draw(G); }); act($('#sb'), () => { S.selling = 0; play('ui'); draw(G); });
  all('.sell', (id) => { const c = sellPrice(w, id); if (S.sells < 1 || p.rdy || !w.sell(id)) return play('no'); S.sells--; p.scrap += c; play('pick', { k: 'scrap' }); draw(G); });
  act($('#nog'), () => { S.gads = null; draw(G); });
  all('button.card', (id) => {
    if (S.relics) { S.relics = null; w.give(id); play('card'); return draw(G); }
    if (S.gads) { S.gads = null; w.give(id); play('card'); return draw(G); }
    if (S.ph === 'loot') { const c = S.took ? Math.round(price(w, id) * 1.15) : 0; if (p.scrap < c) return play('no'); if (c) pay(c); S.took = 1; S.cards.splice(S.cards.indexOf(id), 1); w.give(id); play('card'); return draw(G); }
    if (S.ph === 'shop') { const c = price(w, id); if (p.scrap < c) return play('no'); pay(c); S.sold[id] = 1; w.give(id); play('card'); draw(G); }
  });
  act($('#heal'), () => { w.heal(p, p.st.maxHp * 0.55); S.done = 'Как новенький. Ну почти.'; draw(G); });
  all('.up', (id) => { w.give(id); play('card'); S.done = `«${UPS[id].n}» теперь ещё лучше.`; draw(G); });
  all('.ch', (i) => { play('ui'); const c = S.ev.c[i]; S.got = []; S.done = effect(G, c.e, S) || (S.got.length ? 'Забирай, твоё.' : 'Едем дальше.'); draw(G); });
}
function effect(G, e, S) {
  const w = G.world, p = w.my, co = w.ally.active; let txt = '';
  if (e.scrap) p.scrap = Math.max(0, p.scrap + e.scrap);
  if (e.hp > 0) w.heal(p, p.st.maxHp * e.hp); if (e.hp < 0) { p.hp = Math.max(1, p.hp + p.st.maxHp * e.hp); play('hurt', {}); }
  for (const k of ['up', 'up2']) if (e[k] !== undefined) { const id = rollCards(p.b, 9, { coop: co, min: e[k] }).find((q) => UPS[q].r === e[k]) || rollCards(p.b, 1, { coop: co, min: e[k] })[0]; if (id) { w.give(id); S.got.push(id); } }
  if (e.relic) { const id = rollRelic(p.b, co); if (id) { w.give(id); S.got.push(id); } }
  if (e.gad) { const id = rollGads(p.b, 1)[0]; w.give(id); S.got.push(id); }
  if (e.curse) { const c = Object.keys(CURSES).filter((k) => !p.b[k]); if (c.length) { const id = c[Math.floor(Math.random() * c.length)]; w.give(id); S.got.push(id); } }
  if (e.cleanse) { const id = w.cleanse(); if (id) txt = `Проклятие «${CURSES[id].n}» снято.`; }
  if (e.gift) w.send('gift', e.gift); if (S.got.length) play('card');
  if (e.roll) { let x = Math.random() * e.roll.reduce((s, r) => s + r[0], 0); for (const r of e.roll) { x -= r[0]; if (x <= 0) { effect(G, r[1], S); return r[2]; } } }
  return txt;
}

// ---------- финал ----------
export function over(G, tokens, best) {
  const w = G.world, win = w.result?.win, r = w.run, host = !G.guest, t = Math.round((w.time - r.t0) / 60);
  const l = w.players.filter((p) => p.active || p.dmg), rows = [['Подбил', (p) => p.kills], ['Урон', (p) => Math.round(p.dmg)], ['Словил', (p) => Math.round(Math.max(0, p.tk || 0))], ['Падал', (p) => p.downs]];
  const col = (p) => `<div class="rc1" style="--c:${PCOL[p.i]}">${pic(p.tank, p.i)}<b>${esc(p.name)}</b><small>${TANKS[p.tank].name}</small><dl>${rows.map(([n, f]) => { const v = f(p), best1 = l.length > 1 && v > 0 && n !== 'Падал' && n !== 'Словил' && l.every((q) => q === p || f(q) < v); return `<div class="${best1 ? 'best' : ''}"><dt>${n}</dt><dd>${v.toLocaleString('ru')}</dd></div>`; }).join('')}</dl></div>`;
  scr.innerHTML = `<div class="run bg fin ${win ? 'win' : 'lose'}" ${bg(w)}>${win ? `<div class="ttl"><h2>Победа!</h2><p class="sub">${EN['boss' + r.zi].n} уехал на металлолом. Вы прошли все четыре зоны. Можно домой, а можно дальше, пока не надоест. ` : `${logo}<div class="ttl"><p class="sub">Доехали до зоны «${ZONES[r.zi].n}», точка ${r.layer + 1} из 5. `}Боёв: ${r.fights}, минут в пути: ${t}.${best ? ' Это ваш рекорд!' : ''}</p></div>
  <div class="res">${l.map(col).join('')}</div>
  <p class="gain">${ico('medal')}<b>+${tokens}</b> ${plural(tokens, 'жетон', 'жетона', 'жетонов')} на танки и прокачку</p>${rankRow(G.save.xp, tokens)}
  <div class="acts">${host ? `${win ? '<button class="btn main" id="end">Ехать дальше</button>' : ''}<button class="btn ${win ? '' : 'main'}" id="ag">Новый забег</button>` : '<p class="sub">Ждём, что решит хозяин комнаты.</p>'}<button class="btn" id="lv">В меню</button></div></div>`;
  act($('#end'), () => w.endless()); act($('#ag'), () => G.again()); act($('#lv'), () => G.leave());
}

// ---------- HUD ----------
let H = null;
export function hudOn(G) {
  if (modal.querySelector('.bl')) modal.hidden = true; scr.innerHTML = ''; hud.hidden = false; const w = G.world, p = w.my, a = w.ally, t = TANKS[p.tank];
  hud.innerHTML = `<div class="plate" id="me" style="--c:${PCOL[w.me]}"><div class="hp seg"><i class="g"></i><i class="f"></i><span></span></div><div class="sk"><div><span class="ab" id="ab"><i></i>${ico(abi(p.tank))}</span><span title="${t.abName}"><small>${G.touch ? '' : 'ПКМ'}</small></span></div><div><span class="ab" id="da"><i></i><em id="dq"></em>${ico('rocket-thruster')}</span><span title="Рывок"><small id="dn">Пробел</small></span></div><div id="gd" ${gadOf(p.b) ? '' : 'hidden'}><span class="ab" id="ga"><i></i><em id="gq"></em>${gadOf(p.b) ? ico(GADS[gadOf(p.b)].i) : ''}</span><span><small id="gn">F</small></span></div></div></div>
  <div class="plate" id="al" style="--c:${PCOL[a.i]}" ${a.active ? '' : 'hidden'}>${pic(a.tank, a.i)}<span>${esc(a.name)}</span> <small></small><div class="hp"><i class="f"></i><span></span></div></div>
  <div class="plate" id="ob"><b></b><div class="hp" style="--c:var(--ye)"><i class="f"></i><span></span></div></div>
  <div class="plate" id="rt"><div class="g cash" title="Шестерёнки">${ico('gears')}<span></span></div><div class="g" title="Жетоны">${ico('medal')}<em></em></div><small></small></div><div id="cry" hidden></div>
  <button id="mb" aria-label="Меню"><svg class="i" viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg></button><button id="pb" aria-label="Метка напарнику" ${a.active ? '' : 'hidden'}><svg class="i" viewBox="0 0 24 24"><path d="M12 21 4 5h16z"/></svg></button>
  ${G.touch ? '' : `<div class="plate" id="keys" hidden><span><b>WASD</b>ехать</span><span><b>ЛКМ</b>огонь</span><span><b>ПКМ</b>умение</span><span><b>Пробел</b>рывок</span>${gadOf(p.b) ? '<span><b>F</b>снаряжение</span>' : ''}<span><b>Q</b>метка</span><span><b>Esc</b>настройки</span></div>`}`; if (!G.touch && w.run.fights < 4) q0('#me').insertAdjacentHTML('beforeend', '<span id="kh"><b>H</b>подсказки</span>');
  if (w.run.range) { const k = p.tank, s = G.save, c = t.cost; hud.insertAdjacentHTML('beforeend', `<div id="rx"><button class="btn sm" id="rb">К танкам</button>${s.open.includes(k) ? '' : buyBtn(s, k, 'sm main', 'ry')}</div>`); act($('#rb'), () => { play('ui'); G.endRange(); }); act($('#ry'), () => { G.buyTank(k); G.endRange(); }); }
  const q = (s) => hud.querySelector(s);
  H = { f: q('#me .f'), g: q('#me .g'), t: q('#me .hp span'), ab: q('#ab'), abi: q('#ab i'), da: q('#da'), dai: q('#da i'), dn: q('#dn'), ga: q('#ga'), gai: q('#ga i'), gn: q('#gn'), gq: q('#gq'), dq: q('#dq'), al: q('#al'), af: q('#al .f'), at: q('#al .hp span'), as: q('#al small'), ob: q('#ob'), on: q('#ob b'), obh: q('#ob .hp'), of: q('#ob .f'), ot: q('#ob .hp span'), sc: q('#rt .g span'), tk: q('#rt em'), cry: q('#cry'), rs: q('#rt small'), keys: q('#keys'), k: 0 };
}
const q0 = (s) => hud.querySelector(s);
export const keysToggle = () => { if (H?.keys) H.keys.hidden = !H.keys.hidden; }; // подсказки по клавише H, сами не висят
const set = (el, v) => { if (el.textContent !== v) el.textContent = v; }, sx = (el, v, a = 'X') => { const s = `scale${a}(${Math.max(0, Math.min(1, v)).toFixed(3)})`; if (el._s !== s) { el._s = s; el.style.transform = s; } };
export function hudTick(G) {
  if (!H || hud.hidden) return; const w = G.world, p = w.my, a = w.ally, s = p.st;
  sx(H.f, p.hp / s.maxHp); sx(H.g, p.hp / s.maxHp); set(H.t, p.state === 'ok' ? `${Math.ceil(p.hp)} / ${s.maxHp}${p.sh > 0 ? ` · щит ${p.sh}` : ''}` : p.state === 'down' ? 'подбит' : 'уничтожен');
  const f = 1 - p.abCd / s.abCd; sx(H.abi, f, 'Y'); H.ab.classList.toggle('rdy', f >= 1); sx(H.dai, p.dashN >= s.dashes ? 1 : 1 - p.dashCd / s.dashCd, 'Y'); set(H.dq, s.dashes > 1 ? String(p.dashN) : ''); H.da.classList.toggle('rdy', p.dashN > 0); set(H.dn, G.touch ? (s.dashes > 1 ? String(p.dashN) : '') : 'Пробел');
  const gk = gadOf(p.b); if (gk) { sx(H.gai, p.gadN >= s.gads ? 1 : 1 - p.gadCd / w.gadCool(p, gk), 'Y'); set(H.gq, s.gads > 1 ? String(p.gadN) : ''); H.ga.classList.toggle('rdy', p.gadN > 0); set(H.gn, G.touch ? (s.gads > 1 ? String(p.gadN) : '') : 'F'); }
  H.al.hidden = !a.active; if (a.active) { sx(H.af, a.hp / a.st.maxHp); set(H.at, a.state === 'ok' ? `${Math.ceil(a.hp)}` : a.state === 'down' ? 'подбит' : 'уничтожен'); const lag = G.net && (G.net.ping > 200 || performance.now() - G.net.last > 1200); set(H.as, !G.net ? '' : lag ? 'сеть тормозит' : `${G.net.ping} мс`); H.as.classList.toggle('lag', !!lag); }
  const sc = String(Math.floor(p.scrap)); if (H.sc.textContent !== sc) { const g = H.sc.parentNode; if (H.k && +sc > +H.sc.textContent) { g.classList.remove('up'); void g.offsetWidth; g.classList.add('up'); } H.k = 1; H.sc.textContent = sc; } set(H.tk, String(G.save.tokens));
  const cr = w.phase !== 'fight' ? '' : a.active && a.state === 'down' ? `${a.name} подбит! Подъедь и почини: ${Math.ceil(a.bleed)} с` : p.state === 'down' && a.active && !w.crew(p) ? `Ты подбит, жди напарника: ${Math.ceil(p.bleed)} с` : p.state === 'ok' && p.hp < s.maxHp * 0.3 ? 'Мало прочности!' : ''; H.cry.hidden = !cr; if (cr) set(H.cry, cr);
  const n = w.node; set(H.rs, w.run.range ? 'Полигон' : `${ZONES[w.run.zi].n}, ${w.run.layer + 1} из 5${n?.mut ? ' · ' + MUTS[n.mut].n : ''}${w.haz && HAZ[w.haz] ? ' · ' + HAZ[w.haz] : ''}`); const gt = w.phase === 'fight' ? w.goalText() : null;
  const boss = w.enemies.find((e) => EN[e.k].boss); H.ob.classList.toggle('boss', !!boss); if (!boss) H.obh.style.setProperty('--c', 'var(--ye)');
  if (boss) { set(H.on, EN[boss.k].n); H.obh.style.setProperty('--c', boss.inv ? '#8fe8ff' : '#d8342b'); H.obh.hidden = false; sx(H.of, boss.hp / boss.max); set(H.ot, boss.inv ? 'Неуязвим: взорвите генераторы' : ''); } else if (w.phase === 'clear') { set(H.on, 'Чисто!'); H.obh.hidden = true; } else if (gt) { set(H.on, gt[0]); H.obh.hidden = gt[1] === null; if (gt[1] !== null) { sx(H.of, gt[1]); set(H.ot, gt[2]); } } else if (n?.obj === 'capture') { set(H.on, 'Держите точку'); H.obh.hidden = false; sx(H.of, w.prog / 100); set(H.ot, Math.floor(w.prog) + '%'); } else if (n?.obj === 'convoy' || n?.obj === 'survive') { set(H.on, n.obj === 'convoy' ? 'Ведите грузовик к воротам' : 'Держитесь'); H.obh.hidden = false; sx(H.of, w.prog / 100); set(H.ot, n.obj === 'convoy' ? Math.floor(w.prog) + '%' : `${Math.max(0, Math.ceil(55 - w.prog * 0.55))} с`); } else if (n?.obj === 'nests') { set(H.on, `Сборочные цеха: осталось ${w.enemies.filter((e) => e.k === 'nest').length}`); H.obh.hidden = true; } else if (n?.obj === 'boss') { set(H.on, EN['boss' + w.run.zi].n); H.obh.hidden = true; } else { const tot = w.host ? w.waves.length : w.waveTotal || 0; set(H.on, w.waveN ? `Волна ${w.waveN} из ${tot}. Врагов: ${w.enemies.length}` : 'Готовьтесь'); H.obh.hidden = true; }
}
export const hudOff = () => { hud.hidden = true; };
export const clear = () => { scr.innerHTML = ''; };
export const closeModal = () => { modal.hidden = true; };
