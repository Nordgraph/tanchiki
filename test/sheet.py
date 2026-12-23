import sys
from PIL import Image
o,c,*f=sys.argv[1:]; c=int(c); w=960; h=540
im=Image.new('RGB',(w*c,h*((len(f)+c-1)//c)))
for i,p in enumerate(f): im.paste(Image.open(p).convert('RGB').resize((w,h)),(i%c*w,i//c*h))
im.save(o,quality=88)
