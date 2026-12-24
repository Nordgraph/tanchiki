// Комната по ссылке без своего сервера.
// Знакомство идёт через публичные MQTT-брокеры (сразу три, чтобы падение одного ничего не сломало),
// потом игроки соединяются напрямую по WebRTC. Если провайдер не пускает напрямую, игра едет через те же брокеры.
// Всё, что проходит через брокер, зашифровано ключом из кода комнаты.
const BROKERS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
const ICE = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }];
const ABC = 'abcdefghjkmnpqrstuvwxyz23456789';
const enc = new TextEncoder(), dec = new TextDecoder();
export const newCode = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (v) => ABC[v % ABC.length]).join('');

// минимальный MQTT 3.1.1, только QoS 0
class Mqtt {
  constructor(url, topic, onmsg, onup) { Object.assign(this, { url, topic, onmsg, onup, up: false, dead: false, wait: 1500 }); this.open(); }
  open() {
    if (this.dead) return;
    let ws; try { ws = new WebSocket(this.url, 'mqtt'); } catch { return this.retry(); }
    this.ws = ws; ws.binaryType = 'arraybuffer'; this.buf = new Uint8Array(0);
    ws.onopen = () => this.pkt(0x10, [...str('MQTT'), 4, 2, 0, 50, ...str('t' + newCode())]);
    ws.onmessage = (e) => this.feed(new Uint8Array(e.data));
    ws.onclose = () => { this.up = false; clearInterval(this.pi); this.retry(); }; ws.onerror = () => {};
  }
  retry() { if (!this.dead) { setTimeout(() => this.open(), this.wait); this.wait = Math.min(15000, this.wait * 1.7); } }
  pkt(h, body) { if (this.ws.readyState !== 1) return; const l = []; let n = body.length; do { let b = n % 128; n = Math.floor(n / 128); l.push(n ? b | 128 : b); } while (n); const o = new Uint8Array(1 + l.length + body.length); o[0] = h; o.set(l, 1); o.set(body, 1 + l.length); this.ws.send(o); }
  feed(d) {
    const b = new Uint8Array(this.buf.length + d.length); b.set(this.buf); b.set(d, this.buf.length); let p = 0;
    for (;;) {
      if (b.length - p < 2) break; let n = 0, m = 1, q = p + 1, c; do { if (q >= b.length) { this.buf = b.slice(p); return; } c = b[q++]; n += (c & 127) * m; m *= 128; } while (c & 128);
      if (b.length < q + n) break; const t = b[p] >> 4, body = b.subarray(q, q + n); p = q + n;
      if (t === 2 && body[1] === 0) { this.pkt(0x82, [0, 1, ...str(this.topic), 0]); this.pi = setInterval(() => this.pkt(0xc0, []), 25000); this.wait = 1500; } else if (t === 9) { this.up = true; this.onup(); } else if (t === 3) { const tl = (body[0] << 8) | body[1]; this.onmsg(body.slice(2 + tl)); }
    }
    this.buf = b.slice(p);
  }
  again() { if (this.dead) return; this.up = false; clearInterval(this.pi); const w = this.ws; if (w) { w.onclose = w.onmessage = w.onopen = null; try { w.close(); } catch {} } this.wait = 1500; this.open(); }
  pub(topic, data) { if (!this.up) return; const t = str(topic), o = new Uint8Array(t.length + data.length); o.set(t); o.set(data, t.length); this.pkt(0x30, o); }
  close() { this.dead = true; clearInterval(this.pi); try { this.ws.close(); } catch {} }
}
const str = (s) => { const b = enc.encode(s); return [b.length >> 8, b.length & 255, ...b]; };

// Список открытых комнат на тех же брокерах, без сервера и без хранения. Кто смотрит список, раз в 2,5 секунды
// спрашивает «кто есть?», хозяева комнат отвечают. Никто не смотрит: в эфире тишина. Проверки и localhost живут в своём списке.
const LIST = 'tnk1/' + (navigator.webdriver || location.hostname === 'localhost' ? 'dev' : 'rooms') + '/';
export class Rooms {
  // info: хозяин отдаёт сведения о своей комнате. on: смотрящий получает [{ c код, n имя, t танк, h жара, v версия }]
  constructor({ info, on }) {
    Object.assign(this, { info, on, map: new Map(), last: -1e9, ready: false });
    this.br = BROKERS.map((u) => new Mqtt(u, LIST + (info ? 'q' : 'a'), (d) => (info ? this.tell() : this.got(d)), () => { if (info) this.tell(true); else this.ask(); }));
    if (!info) this.timer = setInterval(() => { this.ask(); const n = performance.now(); for (const [c, r] of this.map) if (n - r.at > 9000) this.map.delete(c); this.show(); }, 2500);
  }
  pub(t, o) { for (const b of this.br) b.pub(LIST + t, enc.encode(JSON.stringify(o))); }
  ask() { this.pub('q', 1); if (!this.ready) setTimeout(() => { this.ready = true; this.show(); }, 1200); }
  tell(now) { const n = performance.now(); if (!now && n - this.last < 700) return; this.last = n; this.pub('a', this.info()); }
  got(d) { // чужие данные: берём только то, что похоже на комнату
    if (d.length > 400) return; let o; try { o = JSON.parse(dec.decode(d)); } catch { return; }
    if (!o || !/^[a-z0-9]{8,20}$/.test(o.c)) return;
    if (o.x) this.map.delete(o.c); else if (this.map.has(o.c) || this.map.size < 40) this.map.set(o.c, { c: o.c, n: String(o.n || '').slice(0, 14), t: String(o.t), h: Math.max(0, Math.min(5, o.h | 0)), v: o.v | 0, at: performance.now() });
    this.show();
  }
  show() { if (!this.dead) this.on([...this.map.values()].sort((a, b) => (a.c < b.c ? -1 : 1)), this.ready); }
  wake() { for (const b of this.br) b.again(); }
  close() { this.dead = true; if (this.info) this.pub('a', { c: this.info().c, x: 1 }); clearInterval(this.timer); for (const b of this.br) b.close(); }
}

// метка вкладки: переживает обновление страницы, по ней хозяин узнаёт вернувшегося
const tabId = () => { try { return (sessionStorage.tzu ||= newCode()); } catch { return ''; } };
export class Net {
  // on: { msg(t,d), up(), down(), state(текст) }
  constructor(code, host, on) {
    Object.assign(this, { code, host, on, up: false, mode: '', last: 0, seen: new Set(), n: 0, me: newCode(), peer: null, ping: 0, miss: 0, q: Promise.resolve(), closed: false });
    this.noRtc = /[?&]relay/.test(location.search); this.init();
  }
  async init() {
    const h = new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode('tanchiki:' + this.code)));
    this.key = await crypto.subtle.importKey('raw', h.slice(0, 16), 'AES-GCM', false, ['encrypt', 'decrypt']);
    const base = 'tnk1/' + Array.from(h.slice(16, 26), (v) => v.toString(16).padStart(2, '0')).join('') + '/';
    if (this.closed) return;
    this.out = base + (this.host ? 'g' : 'h');
    this.br = BROKERS.map((u) => new Mqtt(u, base + (this.host ? 'h' : 'g'), (d) => { this.q = this.q.then(() => this.inBroker(d)).catch(() => {}); }, () => { this.on.state('ready'); if (!this.host) this.hello(); }));
    this.timer = setInterval(() => this.tick(), 1000);
  }
  hello() { if (!this.up) this.sig({ k: 'hi', id: this.me, u: tabId() }); }
  tick() {
    const now = performance.now();
    if (!this.up) { if (!this.host) { this.hello(); if (++this.miss === 12) this.on.state('gone'); } return; }
    this.miss = 0;
    this.raw(['!', [Math.round(now), 0]], true);
    if (now - this.last > 9000) this.drop();
    if (this.mode === 'relay' && this.dcOk()) { this.mode = 'p2p'; this.on.state('p2p'); }
  }
  drop() { if (!this.up) return; this.up = false; this.mode = ''; this.kill(); this.peer = null; this.on.down(); }
  kill() { if (this.pc) { this.pc.onconnectionstatechange = null; this.pc.close(); } this.pc = this.dr = this.du = null; }
  // --- через брокер ---
  async sig(o) { return this.brokerSend(JSON.stringify(o)); }
  async brokerSend(s) {
    const iv = crypto.getRandomValues(new Uint8Array(12)), n = ++this.n;
    const c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, this.key, enc.encode(JSON.stringify([this.me, n]) + '\n' + s)));
    const o = new Uint8Array(12 + c.length); o.set(iv); o.set(c, 12); for (const b of this.br) b.pub(this.out, o);
  }
  async inBroker(d) {
    if (d.length < 29) return; let s; try { s = dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: d.slice(0, 12) }, this.key, d.slice(12))); } catch { return; }
    const nl = s.indexOf('\n'), id = s.slice(0, nl); if (this.seen.has(id)) return; this.seen.add(id); if (this.seen.size > 3000) this.seen = new Set([...this.seen].slice(-800));
    const [from, n] = JSON.parse(id); this.order(from, n, JSON.parse(s.slice(nl + 1)));
  }
  // три брокера могут доставить вразнобой: ставим сообщения каждого отправителя в очередь по номеру
  order(from, n, o) {
    const q = ((this.ord ||= {})[from] ||= { next: 0, buf: new Map() }); // новый отправитель: чуть ждём, чтобы не принять второе сообщение за первое
    if (n < q.next) return; q.buf.set(n, o);
    const run = () => { while (q.buf.has(q.next)) { const m = q.buf.get(q.next); q.buf.delete(q.next++); this.ch = (this.ch || Promise.resolve()).then(() => this.handle(from, m)).catch(() => {}); } };
    run(); if (q.buf.size && !q.tm) q.tm = setTimeout(() => { q.tm = 0; if (q.buf.size) { q.next = Math.min(...q.buf.keys()); run(); } }, q.next ? 350 : 120);
  }
  async handle(from, o) {
    if (Array.isArray(o)) { if (from === this.peer) this.recv(o); return; }
    if (this.host) {
      if (o.k === 'hi') { if (this.up && this.peer !== from) { if (!o.u || o.u !== this.pu) return this.sig({ k: 'full', to: from }); this.drop(); } if (this.peer === from) return this.sig({ k: 'ok', to: from }); this.peer = from; this.pu = o.u; this.offer(from); this.sig({ k: 'ok', to: from }); }
    } else if (o.to !== this.me) return;
    if (o.k === 'full') { this.miss = 0; this.on.state('full'); }
    if (o.k === 'ok' && !this.up && !this.host) { this.peer = from; this.sig({ k: 'ok2', to: from }); this.start(); }
    if (o.k === 'ok2' && this.host && from === this.peer && !this.up) this.start();
    if (from !== this.peer) return;
    if (o.k === 'sdp') { if (!this.host) this.mkPc(from); await this.pc.setRemoteDescription(o.d); for (const c of this.ice || []) this.pc.addIceCandidate(c).catch(() => {}); this.ice = []; if (!this.host) { await this.pc.setLocalDescription(await this.pc.createAnswer()); this.sig({ k: 'sdp', to: from, d: this.pc.localDescription }); } }
    if (o.k === 'ice') { if (this.pc?.remoteDescription) this.pc.addIceCandidate(o.d).catch(() => {}); else (this.ice ||= []).push(o.d); }
  }
  // связь уже есть (через брокер), прямой канал подхватится сам, когда откроется
  start() { this.up = true; this.last = performance.now(); this.mode = 'relay'; this.on.state('relay'); this.on.up(); }
  mkPc(to) {
    this.kill(); this.ice = this.ice || []; const pc = (this.pc = new RTCPeerConnection({ iceServers: ICE }));
    pc.onicecandidate = (e) => e.candidate && this.sig({ k: 'ice', to, d: e.candidate }); pc.ondatachannel = (e) => this.chan(e.channel);
    pc.onconnectionstatechange = () => { if (pc.connectionState === 'failed' && this.mode === 'p2p') { this.mode = 'relay'; this.on.state('relay'); } };
    return pc;
  }
  async offer(to) { if (this.noRtc) return; this.ice = []; const pc = this.mkPc(to); this.chan(pc.createDataChannel('r')); this.chan(pc.createDataChannel('u', { ordered: false, maxRetransmits: 0 })); await pc.setLocalDescription(await pc.createOffer()); this.sig({ k: 'sdp', to, d: pc.localDescription }); }
  chan(c) { if (c.label === 'r') this.dr = c; else this.du = c; c.onmessage = (e) => this.recv(JSON.parse(e.data)); }
  dcOk() { return this.dr?.readyState === 'open' && this.du?.readyState === 'open'; }
  recv(m) {
    this.last = performance.now();
    if (m[0] === 'bye') return this.drop();
    if (m[0] === '!') { if (m[1][1]) this.ping = Math.round(this.last - m[1][0]); else this.raw(['!', [m[1][0], 1]], true); return; }
    if (this.up) this.on.msg(m[0], m[1]);
  }
  raw(m, loose) {
    const s = JSON.stringify(m);
    // прямой канал замолчал: положение и прицел дублируем через брокер, чтобы напарник не застыл
    if (this.mode === 'p2p' && loose && performance.now() - this.last > 1200 && this.dcOk()) this.brokerSend(s).catch(() => {});
    if (this.mode === 'p2p' && this.dcOk()) { try { (loose ? this.du : this.dr).send(s); return; } catch {} }
    // порядок сообщений через брокер держим очередью
    this.sq = (this.sq || Promise.resolve()).then(() => this.brokerSend(s)).catch(() => {});
  }
  send(t, d, loose = false) { if (this.up) this.raw([t, d], loose); }
  // телефон проснулся: старые сокеты могли умереть молча
  wake() { for (const b of this.br || []) b.again(); }
  close() { if (this.up) this.raw(['bye'], false); this.closed = true; clearInterval(this.timer); for (const b of this.br || []) b.close(); this.up = false; const pc = this.pc; this.pc = this.dr = this.du = null; if (pc) { pc.onconnectionstatechange = null; setTimeout(() => pc.close(), 300); } } // сразу не рвём: «пока» должно успеть уйти
}
