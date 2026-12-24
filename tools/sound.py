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
if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for i in (1, 2):
        save(f'auto{i}', auto(), (.24, .4, .28, .08), 2.6, .05, .1, .6); save(f'small{i}', cannon(.12), (.26, .4, .27, .07), 3, .09, .13); save(f'mid{i}', cannon(.42), (.27, .4, .26, .07), 3.4, .13, .15); save(f'big{i}', cannon(.75), (.3, .4, .24, .06), 3.8, .19, .17)
        save(f'hit{i}', armor(330 + i * 60, .2), (.16, .42, .32, .1), 2.4, .07, .3, .4); save(f'boom{i}', boom(.25), (.3, .4, .25, .05), 3.4, .2, .16, .3); save(f'blast{i}', boom(.9), (.34, .4, .22, .04), 4, .34, .18, .3); save(f'ric{i}', ric())
    save('huge', cannon(1.15), (.33, .4, .22, .05), 4.4, .28, .2, .6); save('hitme', armor(170, 1), (.28, .42, .24, .06), 3, .12, .25)
