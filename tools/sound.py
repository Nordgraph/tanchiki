"""Просчитывает выстрелы, попадания и взрывы игры в web/snd/*.mp3. Всё из формул, чужих записей нет. python tools/sound.py"""
import numpy as np, subprocess, os, sys
from scipy.signal import butter, sosfilt, fftconvolve
SR = 44100; OUT = os.path.join(os.path.dirname(__file__), '..', 'web', 'snd'); rng = np.random.default_rng(7)
T = lambda d: np.arange(int(d * SR)) / SR
nz = lambda n: rng.standard_normal(n)
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [max(18, lo), min(hi, 20000)], 'band', fs=SR, output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def closing(x, f0, f1, tau):
    """шум, у которого верх гаснет раньше низа, как у настоящего взрыва: полосы с разным спадом"""
    n = len(x); t = np.arange(n) / SR; y = np.zeros(n); e = np.geomspace(30, 16000, 15)
    for a, b in zip(e[:-1], e[1:]):
        c = np.sqrt(a * b); life = tau * np.clip((f1 / c) ** 0.62, 0.05, 2.6); g = min(1, (f0 / c) ** 0.9) * (c / 200) ** -0.18
        y += bp(x, a, b) * np.exp(-t / life) * g * np.sqrt(200 / (b - a)) * 2.2
    return y
def sweep(d, f0, f1, k): t = T(d); return np.sin(2 * np.pi * np.cumsum(f1 + (f0 - f1) * np.exp(-t * k)) / SR)
def soft(q): m = min(len(q) // 3, int(.06 * SR)); q = q.copy(); q[len(q) - m:] *= np.linspace(1, 0, m) ** 2; return q # без щелчка в конце слоя
def fit(*l): n = max(map(len, l)); return sum(np.pad(soft(q), (0, n - len(q))) for q in l)
def at(x, s): return np.concatenate([np.zeros(int(s * SR)), x])
norm = lambda x, p=1: x / (np.abs(x).max() + 1e-9) * p
sat = lambda x, k: np.tanh(x * k) / np.tanh(k)
def field(dry, d, far, bright):
    """эхо открытого поля: редкие отражения от домов и леса, потом раскат; левый и правый каналы разные"""
    out = []
    for ch in (0, 1):
        n = int(d * SR); ir = np.zeros(n)
        for q, g in ((0.07, .5), (0.13, .42), (0.22, .36), (0.34, .3), (0.5, .22), (0.72, .16)):
            i = int(q * rng.uniform(.86, 1.16) * SR)
            if i < n - 700: ir[i:i + 700] += nz(700) * np.exp(-np.arange(700) / 160) * g * .16
        t = np.arange(n) / SR; ir += nz(n) * np.exp(-t * (4.6 / d)) * np.minimum(1, t / .05) * .02 * (1 + .6 * np.sin(2 * np.pi * (1.7 + ch * .4) * t + ch))
        out.append(hp(lp(fftconvolve(dry, ir), bright), 85) * far)
    return out
def cannon(z):
    """z калибр 0..1"""
    d = .5 + z * .75; n = int(d * SR); t = T(d)
    crack = hp(nz(int(.012 * SR)), 1200) * np.exp(-np.arange(int(.012 * SR)) / (SR * (.0022 + z * .001)))          # щелчок ударной волны
    blast = sat(norm(closing(nz(n), 5200 - z * 2600, 330 - z * 130, .1 + z * .12)), 3.4)                             # сам выстрел
    sub = sat(sweep(d, 135 - z * 40, 46 - z * 14, 15 - z * 6) * np.exp(-t / (.13 + z * .2)), 2.2)                     # удар в грудь
    knock = bp(nz(n), 130 - z * 40, 420 - z * 120) * np.exp(-t / (.045 + z * .03)); boom = bp(nz(n), 38, 120) * np.exp(-t / (.16 + z * .24)) * np.minimum(1, t / .012)
    grit = hp(nz(n), 900) * (rng.random(n) < .012 + z * .004) * np.exp(-t / (.12 + z * .12))                          # рваный треск газа
    dry = fit(norm(crack, .95), blast * .95, sub * (.75 + z * .25), norm(knock, .7), norm(boom, .5 + z * .35), norm(lp(grit, 5200), .3)); dry = sat(norm(dry), 2.6 + z * .8)
    l, r = field(dry, .9 + z * 1.5, .62 + z * .25, 1900 - z * 700); return fit(dry, l), fit(dry, r)
def auto():
    d = .22; n = int(d * SR); t = T(d); crack = hp(nz(300), 1500) * np.exp(-np.arange(300) / 60)
    dry = fit(norm(crack), sat(norm(closing(nz(n), 6500, 420, .045)), 3) * .9, sat(sweep(d, 190, 62, 26) * np.exp(-t / .06), 2) * .75, norm(bp(nz(n), 220, 700) * np.exp(-t / .022), .6)); dry = sat(norm(dry), 2.6)
    l, r = field(dry, .55, .4, 2600); return fit(dry, l), fit(dry, r)
def plate(f, d, m):
    """звон броневого листа: много негармоничных мод, низкие живут дольше"""
    t = T(d); y = np.zeros(len(t))
    for i in range(m): q = f * (1 + i * .57 + i * i * .083) * rng.uniform(.97, 1.03); y += np.sin(2 * np.pi * q * t + rng.uniform(0, 6)) * np.exp(-t * (5 + i * 2.4) / d * .8) / (1 + i * .3) if q < 15000 else 0
    return norm(y)
def armor(f, big):
    d = .55 + big * .35; n = int(.2 * SR); t = T(.2); thud = sat(sweep(.2, 210 - big * 70, 62, 24) * np.exp(-t / (.05 + big * .03)), 2.4); bite = hp(nz(n), 1400) * np.exp(-t / .009); crunch = bp(nz(n), 300, 2400) * np.exp(-t / (.028 + big * .02))
    dry = sat(norm(fit(norm(bite), norm(crunch, .8), thud * (.8 + big * .2), plate(f, d, 11) * .42, at(plate(f * 2.3, .2, 6) * .12, .03))), 2)
    l, r = field(dry, .5, .28, 3200); return fit(dry, l), fit(dry, r)
def ric():
    d = .7; t = T(d); f = 3100 * np.exp(-t * 2.1) + 600; w = np.sin(2 * np.pi * np.cumsum(f * (1 + .012 * np.sin(2 * np.pi * 31 * t))) / SR) * np.exp(-t * 6) * np.minimum(1, t / .01); dry = sat(norm(fit(w * .6, bp(nz(len(t)), 1800, 5200) * np.exp(-t * 11) * .25, plate(1150, .22, 7) * .5, hp(nz(300), 2000) * np.exp(-np.arange(300) / 50) * .5)), 1.4)
    l, r = field(dry, .7, .4, 4200); return fit(dry, l), fit(dry, r)
def boom(z):
    d = .9 + z * .9; n = int(d * SR); t = T(d); blast = sat(norm(closing(nz(n), 3400 - z * 1500, 260 - z * 90, .2 + z * .2)), 3.6); sub = sat(sweep(d, 105 - z * 30, 34 - z * 6, 8) * np.exp(-t / (.24 + z * .25)), 2.4)
    second = at(sat(norm(closing(nz(int(.5 * SR)), 1800, 200, .14)), 3) * .5, .07 + z * .03); deb = np.zeros(n)
    for _ in range(int(16 + z * 26)):
        i = int(rng.uniform(.2, d * .85) * SR); m = int(rng.uniform(.008, .03) * SR); q = bp(nz(m), *(lambda c: (c, c * 2.2))(rng.uniform(500, 2600))) * np.exp(-np.arange(m) / (m * .3)) * rng.uniform(.2, 1); deb[i:i + m] += q[:max(0, n - i)]
    dry = sat(norm(fit(hp(nz(500), 900) * np.exp(-np.arange(500) / 110) * .3, blast, sub * .95, second, norm(deb, .22))), 2.8); l, r = field(dry, 1.2 + z * 1.3, .6, 1500); return fit(dry, l), fit(dry, r)
def master(l, r, share, k, tau=.2, tail=.2, snap=.5):
    """сведение: доли низа, груди, середины и верха под заданный баланс, потом плотный перегруз, чтобы удар был сочным и на ноутбуке"""
    E = lambda x: (x ** 2).sum() + 1e-12; cut = [lambda x: lp(hp(x, 36), 120), lambda x: bp(x, 120, 500), lambda x: bp(x, 500, 3000), lambda x: hp(x, 3000)]; L = [c(l) for c in cut]; R = [c(r) for c in cut]
    g = [np.sqrt(q / (E(a) + E(b))) for q, a, b in zip(share, L, R)]; l = sum(a * q for a, q in zip(L, g)); r = sum(a * q for a, q in zip(R, g)); w = int(.15 * SR); m = max(np.abs(l[:w]).max(), np.abs(r[:w]).max()); l, r = np.tanh(l / m * k), np.tanh(r / m * k)
    t = np.arange(len(l)) / SR; e = tail + (1 - tail) * np.exp(-np.maximum(0, t - .02) / tau); c = hp(nz(400), 1600) * np.exp(-np.arange(400) / 90); c = np.pad(c / np.abs(c).max() * snap, (0, len(l) - 400)); return np.tanh((l * e + c) * 1.9), np.tanh((r * e + c) * 1.9)
GUN = (.34, .36, .24, .06); HIT = (.2, .42, .28, .1); BOOM = (.42, .34, .2, .04)
def save(name, lr, share=None, k=2.4, tau=.2, tail=.2, snap=.5, peak=.97):
    l, r = fit(lr[0], lr[1] * 0), fit(lr[1], lr[0] * 0); l, r = master(l, r, share, k, tau, tail, snap) if share else (l, r); m = max(np.abs(l).max(), np.abs(r).max()); x = np.stack([l, r], 1) / m; n = int(.12 * SR); x[-n:] *= np.linspace(1, 0, n)[:, None] ** 2; k = np.where(np.abs(x).max(1) > .0025)[0][-1]; x = np.clip(x[:k] * peak, -1, 1)
    p = os.path.join(OUT, name + '.mp3'); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '112k', p], input=(x * 32767).astype('<i2').tobytes(), check=True)
    a = x.mean(1); S = np.abs(np.fft.rfft(a)) ** 2; f = np.fft.rfftfreq(len(a), 1 / SR); E = lambda u, v: S[(f >= u) & (f < v)].sum() / S.sum(); L = lambda u, v: 20 * np.log10(np.sqrt((a[int(u * SR):int(v * SR)] ** 2).mean() + 1e-9)) if len(a) > u * SR else -99
    print(f'{name:8} {len(x)/SR:.2f} с {os.path.getsize(p)//1024:3} КБ | дБ: удар {L(0,.06):.0f}, 0.2с {L(.18,.26):.0f}, 0.5с {L(.45,.6):.0f}, 1с {L(.95,1.1):.0f} | низ {E(0,120):.2f} грудь {E(120,500):.2f} середина {E(500,3000):.2f} верх {E(3000,20000):.2f}')
# ---------- пушки с характером ----------
def shot(z, crack=1, f0=4200, f1=260, tau=.14, sub=(120, 40, 11), subt=.2, pop=.5, ring=0, rf=420, tail=1.4, wet=.7, bright=1500):
    """один выстрел: удар волны, газы, низ, мультяшный упругий «бом», звон ствола, эхо поля"""
    d = .45 + z * .8; n = int(d * SR); t = T(d); m = int(.009 * SR)
    nw = np.concatenate([np.linspace(1, -1, int(.0016 * SR + z * 40)), np.zeros(m)]); nw = fit(nw, hp(nz(m), 1500) * np.exp(-np.arange(m) / (SR * .0018)) * .6)  # N-волна
    gas = sat(norm(closing(nz(n), f0, f1, tau)), 3.2); low = sat(sweep(d, *sub) * np.exp(-t / subt), 2); chest = norm(bp(nz(n), 90, 330) * np.exp(-t / (.05 + z * .05)))
    toon = sweep(.26, 330 - z * 130, 74 - z * 20, 19) * np.exp(-T(.26) / .062)
    dry = fit(norm(nw, crack), gas * .9, low * (.8 + z * .25), chest * .7, toon * pop, plate(rf, .5, 8) * np.exp(-T(.5) * 5) * ring); dry = sat(norm(dry), 2.4 + z)
    l, r = field(dry, tail, wet, bright); return fit(dry, l), fit(dry, r)
def rocket():
    """пуск ракеты: хлопок и уходящий рёв струи"""
    d = 1.1; n = int(d * SR); t = T(d); jet = closing(nz(n), 7000, 900, .5) * np.minimum(1, t / .03) * np.exp(-t * 2.6) * (1 + .35 * lp(nz(n), 45) / .06); jet = norm(jet)
    wh = sweep(d, 900, 260, 3) * np.exp(-t * 5) * .12; dry = sat(norm(fit(norm(hp(nz(500), 700) * np.exp(-np.arange(500) / 130), .8), jet, wh, sat(sweep(.4, 150, 50, 14) * np.exp(-T(.4) / .09), 2) * .8)), 2.2)
    l, r = field(dry, 1.1, .5, 2400); return fit(dry, l), fit(dry, r)
# ---------- моторы: кольцевые записи, склейки не слышно ----------
def ring_conv(x, ir): n = len(x); return np.fft.irfft(np.fft.rfft(x) * np.fft.rfft(np.pad(ir, (0, max(0, n - len(ir))))[:n]), n)
def ring_eq(x, lo, hi, o=2): n = len(x); f = np.fft.rfftfreq(n, 1 / SR) + 1e-6; return np.fft.irfft(np.fft.rfft(x) / np.sqrt(1 + (lo / f) ** (2 * o)) / np.sqrt(1 + (f / hi) ** (2 * o)), n)
def modes(l, d): t = T(d); return sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * k) for f, k, a in l)
def engine(rpm, cyl, pipe, L=2.4, stroke=4, lope=.18, uneven=.0, gas=.5, knock=.3, valve=.12, whine=(), sup=0, drive=2.2, seed=1):
    """каждая вспышка отдельным хлопком через трубу выхлопа. lope: цилиндры стучат по-разному, uneven: вспышки неровно по времени"""
    g = np.random.default_rng(seed); cyc = max(1, round(rpm / 60 / (stroke / 2) * L)); n = int(L * SR); x = np.zeros(n); kn = np.zeros(n); va = np.zeros(n); amp = 1 + g.normal(0, lope, cyl); off = g.normal(0, uneven, cyl) / cyl
    env = np.zeros(n); step = n / cyc / cyl; w = np.exp(-np.arange(int(step * 1.6)) / (step * .42)) * np.minimum(1, np.arange(int(step * 1.6)) / 40)
    for c in range(cyc):
        for k in range(cyl):
            q = (c + k / cyl + off[k] + g.normal(0, .004)) * n / cyc; i = int(q) % n; a = max(.15, amp[k] * (1 + g.normal(0, .07))); x[i] += a; kn[int(q + g.normal(0, 12)) % n] += a * g.uniform(.5, 1.1); np.add.at(env, (i + np.arange(len(w))) % n, w * a)
            for u in (.3, .62): va[int(q + u * step) % n] += g.uniform(.4, 1)
    body = ring_conv(x, modes(pipe, .3) * np.minimum(1, T(.3) / .0012)); body /= np.abs(body).max(); nse = g.standard_normal(n); puff = ring_eq(nse * env, 160, 1500); puff /= np.abs(puff).max()
    y = body + puff * gas; m = ring_conv(kn, modes([(1450, 420, 1), (2300, 600, .7), (3700, 900, .4)], .03)); y += m / np.abs(m).max() * knock; m = ring_conv(va, modes([(4200, 900, 1), (6100, 1300, .6)], .015)); y += m / np.abs(m).max() * valve
    t = np.arange(n) / SR
    for f, a in whine: k = round(f * L); y += a * np.sin(2 * np.pi * k / L * t + .5 * np.sin(2 * np.pi * round(3 * L) / L * t))
    if sup: q = ring_eq(g.standard_normal(n), 700, 5200); y += q / np.abs(q).max() * sup
    y = np.tanh(y / np.abs(y).max() * drive); return ring_eq(y, 38, 6500)
def steam(rate, L=2.4):
    n = int(L * SR); k = round(rate * L); t = np.arange(n) / SR; ph = (t * k / L) % 1; q = ring_eq(rng.standard_normal(n), 260, 3800); y = q / np.abs(q).max() * np.exp(-ph * 5) * np.minimum(1, ph / .03) * (1 + .4 * (np.floor(t * k / L) % 4 == 0)); y += .35 * np.sin(2 * np.pi * round(62 * L) / L * t) * np.exp(-ph * 6); return np.tanh(y * 2)
def hum(f, L=2.4):
    n = int(L * SR); t = np.arange(n) / SR; R = lambda q: round(q * L) / L; return np.tanh(1.3 * sum(a * np.sin(2 * np.pi * R(f * k) * t + 1.6 * np.sin(2 * np.pi * R(v) * t)) for k, a, v in ((1, .6, 1.3), (1.5, .3, 2.1), (2.01, .25, 5), (4, .12, 7.4))))
def growl(f, L=2.4):
    y = engine(f * 30, 4, [(95, 26, 1), (210, 40, .8), (430, 60, .6), (820, 90, .35)], L, lope=.4, uneven=.18, gas=.9, knock=0, valve=0, seed=5); t = np.arange(len(y)) / SR; return y * (.72 + .28 * np.sin(2 * np.pi * round(1.6 * L) / L * t))
def tracks(L=2.4, links=30):
    """гусеница: удары траков, палец в проушине скрипит, хрустит грунт"""
    n = int(L * SR); x = np.zeros(n); y2 = np.zeros(n); g = np.random.default_rng(3)
    for i in range(links): q = int((i + g.normal(0, .06)) * n / links) % n; x[q] += g.uniform(.5, 1); y2[int(q + .5 * n / links) % n] += g.uniform(.2, .6)
    a = ring_conv(x, modes([(310, 70, 1), (690, 90, .7), (1240, 120, .5), (2100, 160, .3), (3350, 240, .15)], .12)); b = ring_conv(y2, modes([(1800, 200, 1), (2900, 260, .7)], .05)); gr = ring_eq(g.standard_normal(n), 200, 1700); e = ring_conv(x, np.exp(-T(.09) / .03)); t = np.arange(n) / SR
    sq = np.sin(2 * np.pi * round(1130 * L) / L * t + 2.2 * np.sin(2 * np.pi * round(links / L / 2) * t)) * np.maximum(0, np.sin(2 * np.pi * t * round(1.25 * L) / L)) ** 6
    return np.tanh(1.6 * (a / np.abs(a).max() + b / np.abs(b).max() * .3 + gr * e / np.abs(gr * e).max() * .7 + sq * .05))
def ring_mix(y, share):
    """баланс полос: без середины мотор пропадает на ноутбуке и телефоне, без низа звучит как бритва"""
    b = [ring_eq(y, 30, 120, 3), ring_eq(y, 120, 500, 3), ring_eq(y, 500, 3000, 3), ring_eq(y, 3000, 9000, 3)]; y = sum(q * np.sqrt(k / ((q ** 2).mean() + 1e-12)) for q, k in zip(b, share)); return np.tanh(y / np.sqrt((y ** 2).mean()) * .55)
MIX = dict(v12=(.34, .4, .22, .04), turbo=(.4, .36, .2, .04), turbine=(.16, .3, .42, .12), petrol=(.3, .46, .2, .04), radial=(.3, .42, .24, .04), four=(.2, .44, .32, .04), v8=(.32, .44, .21, .03), six=(.24, .44, .28, .04), two=(.22, .4, .32, .06), steam=(.24, .22, .4, .14), hum=(.42, .44, .14, 0), beast=(.32, .38, .28, .02), moto=(.18, .46, .32, .04), cool=(.44, .42, .13, .01), track=(.08, .4, .44, .08))
def loop(name, y):
    y = ring_mix(y, MIX[name[2:].rstrip('01')])
    """кольцо пишется с запасом 0.4 с, игра крутит любой кусок длиной ровно в кольцо"""
    y = y / np.sqrt((y ** 2).mean()) * .2; y = y / max(1, np.abs(y).max() / .97); x = np.concatenate([y, y[:int(.4 * SR)]]); p = os.path.join(OUT, name + '.mp3')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '64k', p], input=(x * 32767).astype('<i2').tobytes(), check=True)
    S = np.abs(np.fft.rfft(y)) ** 2; f = np.fft.rfftfreq(len(y), 1 / SR); E = lambda u, v: S[(f >= u) & (f < v)].sum() / S.sum(); print(f'{name:9} {len(y)/SR:.2f} с {os.path.getsize(p)//1024:3} КБ | центр {(S*f).sum()/S.sum():.0f} Гц | низ {E(0,120):.2f} грудь {E(120,500):.2f} середина {E(500,3000):.2f} верх {E(3000,20000):.2f}')
PIPE = dict(v12=[(58, 20, 1), (116, 30, .9), (205, 45, .6), (410, 80, .35), (760, 130, .2)], smooth=[(72, 26, 1), (150, 40, .8), (290, 60, .4), (560, 110, .2)], open=[(84, 30, 1), (190, 40, .9), (380, 60, .7), (850, 110, .45), (1500, 180, .25)], tin=[(120, 36, 1), (260, 50, .9), (540, 80, .6), (1150, 130, .4)], deep=[(46, 16, 1), (92, 24, .8), (170, 40, .5), (330, 80, .25)])
ENG = { # имя: (холостые, ход)
    'v12': lambda r: engine((520, 1250)[r], 12, PIPE['v12'], lope=.3, uneven=.12, gas=.55, knock=(.5, .34)[r], seed=11),                                            # советский дизель: грубый, с перестуком
    'turbo': lambda r: engine((620, 1450)[r], 8, PIPE['deep'], lope=.12, uneven=.02, gas=.6, knock=.22, whine=((900, .03), (1360, .02)) if not r else ((1900, .06), (2850, .04)), sup=(.05, .12)[r], seed=12),
    'turbine': lambda r: engine((900, 1500)[r], 12, PIPE['smooth'], lope=.03, gas=1, knock=0, valve=0, whine=((640, .22), (1285, .12), (2570, .05)) if not r else ((980, .3), (1965, .17), (3930, .08)), sup=(.5, .8)[r], drive=1.5, seed=13),
    'petrol': lambda r: engine((560, 1500)[r], 12, PIPE['smooth'], lope=.14, uneven=.04, gas=.45, knock=.06, valve=.2, seed=14),                                     # «Майбах»: ровный рык
    'radial': lambda r: engine((480, 1200)[r], 9, PIPE['open'], lope=.34, uneven=.2, gas=.6, knock=.12, valve=.22, seed=15),                                         # звезда от самолёта: хлопает
    'four': lambda r: engine((430, 1050)[r], 4, PIPE['tin'], lope=.3, uneven=.08, gas=.6, knock=.2, valve=.3, seed=16),                                              # старый трактор: тук-тук
    'v8': lambda r: engine((600, 1700)[r], 8, PIPE['open'], lope=.3, uneven=.26, gas=.45, knock=.05, valve=.12, seed=17),                                            # булькает
    'six': lambda r: engine((560, 1350)[r], 6, PIPE['tin'], lope=.16, uneven=.04, gas=.5, knock=.34, valve=.2, seed=18),                                             # грузовик
    'two': lambda r: engine((560, 1300)[r], 8, PIPE['open'], stroke=2, lope=.12, uneven=.03, gas=.4, knock=.3, whine=((700, .04),) if not r else ((1620, .09), (3240, .03)), seed=19),
    'steam': lambda r: steam((2.9, 6.6)[r]), 'hum': lambda r: hum((74, 118)[r]), 'beast': lambda r: growl((9, 17)[r]),
    'moto': lambda r: engine((900, 2300)[r], 2, PIPE['tin'], stroke=2, lope=.2, uneven=.1, gas=.35, knock=.05, valve=.1, seed=20),                                    # лодочный моторчик
    'cool': lambda r: engine((1450, 1450)[r], 2, PIPE['deep'], lope=.05, gas=.15, knock=0, valve=.35, whine=((100, .5), (200, .25), (300, .12)) if not r else ((150, .5), (300, .25), (450, .14)), drive=1.3, seed=21),
}
GUNS = { # имя: (выстрел, доли низ/грудь/середина/верх, перегруз, спад, хвост)
    'mg': (lambda: shot(.02, 1, 7000, 520, .03, (240, 90, 34), .04, .35, .1, 900, .5, .35, 2900), (.14, .42, .36, .08), 2.4, .045, .08), 'pak': (lambda: shot(.14, 1, 6200, 420, .06, (210, 66, 24), .08, .6, .35, 760, .9, .5, 2400), (.2, .42, .3, .08), 2.8, .08, .13),
    'long': (lambda: shot(.5, 1, 5200, 300, .11, (150, 46, 13), .18, .5, .4, 520, 1.7, .75, 1900), (.26, .4, .27, .07), 3.2, .14, .2), 'smooth': (lambda: shot(.62, 1, 6400, 240, .09, (140, 38, 15), .2, .55, .12, 300, 1.8, .8, 1700), (.32, .36, .25, .07), 3.8, .13, .2),
    'heavy': (lambda: shot(.85, .9, 3600, 190, .19, (112, 33, 8), .3, .6, .25, 260, 2.2, .85, 1200), (.36, .39, .21, .04), 4, .22, .2), 'how': (lambda: shot(1.1, .6, 2300, 140, .27, (96, 28, 6), .4, .8, .1, 180, 2.5, .95, 950), (.42, .39, .17, .02), 4.2, .3, .24), 'rkt': (rocket, (.2, .34, .36, .1), 2.4, .5, .3),
}
if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for k, (f, *q) in GUNS.items():
        for i in (1, 2): save(f'{k}{i}', f(), *q, .45)
    for k, f in ENG.items(): loop(f'e_{k}0', f(0)); loop(f'e_{k}1', f(1))
    loop('e_track', tracks())
    if 'new' in sys.argv: sys.exit()
    for i in (1, 2):
        save(f'auto{i}', auto(), (.24, .4, .28, .08), 2.6, .05, .1, .6); save(f'small{i}', cannon(.12), (.26, .4, .27, .07), 3, .09, .13); save(f'mid{i}', cannon(.42), (.27, .4, .26, .07), 3.4, .13, .15); save(f'big{i}', cannon(.75), (.3, .4, .24, .06), 3.8, .19, .17)
        save(f'hit{i}', armor(330 + i * 60, .2), (.16, .42, .32, .1), 2.4, .07, .3, .4); save(f'boom{i}', boom(.25), (.3, .4, .25, .05), 3.4, .2, .16, .3); save(f'blast{i}', boom(.9), (.34, .4, .22, .04), 4, .34, .18, .3); save(f'ric{i}', ric())
    save('huge', cannon(1.15), (.33, .4, .22, .05), 4.4, .28, .2, .6); save('hitme', armor(170, 1), (.28, .42, .24, .06), 3, .12, .25)
