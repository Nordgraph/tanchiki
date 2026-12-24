# Склейка снимков в один лист, чтобы смотреть разом. python test/collage.py <файл.jpg> <колонок> <ширина> <высота> <картинки...>
import sys, glob
from PIL import Image
out, n, w, h = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
f = [q for a in sys.argv[5:] for q in sorted(glob.glob(a))]
o = Image.new('RGB', (n * w, -(-len(f) // n) * h), (30, 40, 70))
for i, p in enumerate(f):
    m = Image.open(p).convert('RGBA'); m.thumbnail((w - 4, h - 4)); o.paste(m, (i % n * w, i // n * h), m)
o.save(out, quality=88); print(len(f), o.size)
