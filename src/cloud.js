// Вход через Google по желанию: прогресс лежит одним файлом в скрытой папке игры на Google Диске самого игрока.
// Своего сервера и секретов нет. Ключ доступа живёт около часа, потом Google просит нажать кнопку ещё раз.
const CID = '28710652228-cuu2dp1cocl3d9svlj6n5cfu0o3d0po0.apps.googleusercontent.com', SCOPE = 'https://www.googleapis.com/auth/drive.appdata', API = 'https://www.googleapis.com/', LIB = 'https://accounts.google.com/gsi/client';
let tok = null, client = null, H = null, file = null, busy = false, again = false, timer = 0;
export const cloud = { on: !!CID, st: 'off' }; // off не входил, busy, ok, err

const set = (st) => { if (cloud.st !== st) { cloud.st = st; H?.state(st); } };
const drop = () => { tok = null; file = null; try { sessionStorage.removeItem('tzg'); } catch {} set('off'); };
async function api(path, o = {}) {
  const r = await fetch(API + path, { ...o, headers: { ...o.headers, Authorization: 'Bearer ' + tok.t } });
  if (r.status === 401) { drop(); throw new Error('ключ истёк'); } if (!r.ok) throw new Error('Google Диск: ' + r.status); return r;
}

// файл = аккаунт: H.account переключает на его прогресс. Дальше забрать из облака, слить со своим, положить обратно, если есть что нового
export async function sync() {
  if (!tok) return false; if (tok.x < Date.now()) { drop(); return false; } if (busy) { again = true; return false; }
  busy = true; set('busy'); let good = false;
  try {
    file ||= (await (await api('drive/v3/files?spaces=appDataFolder&fields=files(id)&orderBy=createdTime&q=' + encodeURIComponent("name='save2.json'"))).json()).files?.[0]?.id;
    let old = ''; const had = file, type = { 'Content-Type': 'application/json' }; if (!file) file = (await (await api('drive/v3/files?fields=id', { method: 'POST', headers: type, body: JSON.stringify({ name: 'save2.json', parents: ['appDataFolder'] }) })).json()).id; H.account(file);
    if (had) { old = await (await api(`drive/v3/files/${file}?alt=media`)).text(); let d = null; try { d = JSON.parse(old); } catch { /* битый файл перезапишем своим */ } if (d) H.merge(d); }
    const now = JSON.stringify(H.data());
    if (now !== old) await api(`upload/drive/v3/files/${file}?uploadType=media`, { method: 'PATCH', headers: type, body: now });
    good = true; set('ok');
  } catch (e) { console.warn('облако:', e.message); if (tok) set('err'); }
  busy = false; if (again) { again = false; later(); } return good;
}
export function later() { if (!tok) return; clearTimeout(timer); timer = setTimeout(sync, 2500); }
export function logout() { const t = tok?.t; clearTimeout(timer); drop(); if (t) window.google?.accounts?.oauth2?.revoke(t); }
export function login() {
  if (!window.google?.accounts?.oauth2) { load(); return H.say('Google ещё грузится', 'Нажми ещё раз через пару секунд'); }
  client ||= google.accounts.oauth2.initTokenClient({
    client_id: CID, scope: SCOPE, error_callback: (e) => { if (e.type === 'popup_failed_to_open') H.say('Браузер не дал открыть окно Google', 'Разреши всплывающие окна для игры'); },
    callback: async (r) => {
      if (!r.access_token) return; if (!google.accounts.oauth2.hasGrantedAllScopes(r, SCOPE)) return H.say('Без галочки не сохранить', 'Разреши игре её папку на Google Диске');
      tok = { t: r.access_token, x: Date.now() + (r.expires_in - 60) * 1000 }; file = null; try { sessionStorage.setItem('tzg', JSON.stringify(tok)); } catch {}
      if (await sync()) H.say('Аккаунт Google подключён', 'Тут свой прогресс. На другом устройстве войди так же'); else H.say('Google не ответил', 'Попробуй ещё раз чуть позже');
    },
  });
  client.requestAccessToken({ prompt: '' });
}
function load() { if (document.querySelector(`script[src="${LIB}"]`)) return; const s = document.createElement('script'); s.src = LIB; s.async = true; s.onerror = () => s.remove(); document.head.append(s); }
export function start(h) { H = h; if (!CID) return; load(); try { tok = JSON.parse(sessionStorage.tzg || 'null'); } catch {} if (tok) sync(); }
