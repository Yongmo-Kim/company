from pathlib import Path
from math import dist
import sys
from PIL import Image, ImageDraw, ImageFilter

source = Image.open(sys.argv[1]).convert("RGB")
base = source.crop((34, 97, 925, 598))
route = [(406, 286), (405, 361), (452, 366), (543, 374), (649, 383),
         (650, 277), (650, 204), (657, 200), (678, 202)]
route = [(x-34, y-97) for x,y in route]
lengths = [dist(a,b) for a,b in zip(route,route[1:])]

def at(fraction):
    remaining = fraction*sum(lengths)
    for a,b,length in zip(route,route[1:],lengths):
        if remaining<=length:
            return tuple(a[i]+(b[i]-a[i])*remaining/length for i in (0,1))
        remaining-=length
    return route[-1]

frames=[]
for i in range(55):
    t=i/54
    light=Image.new("RGBA",base.size)
    glow=ImageDraw.Draw(light)
    core=Image.new("RGBA",base.size)
    draw=ImageDraw.Draw(core)
    if .13<t<.71:
        phase=min(1, max(0, (t-.13)/.58))
        for offset in (-13, -7, 0):
            end=405+244*phase
            start=max(405,end-44)
            def rdl_y(x):
                return 361+(x-405)*22/244+offset
            draw.line((start-34,rdl_y(start)-97,end-34,rdl_y(end)-97),
                      fill=(18,135,230,240),width=3)
            x,y=end-34,rdl_y(end)-97
            glow.ellipse((x-8,y-8,x+8,y+8),fill=(18,158,255,190))
            draw.ellipse((x-3,y-3,x+3,y+3),fill=(220,251,255,255))
    for j in range(20, -1, -1):
        progress=t*1.19-j*.009
        if not 0<=progress<=1:
            continue
        x,y=at(progress)
        alpha=int(230*(1-j/23))
        glow.ellipse((x-11,y-11,x+11,y+11), fill=(25,145,255,alpha))
        radius=5 if j==0 else 2.6
        draw.ellipse((x-radius,y-radius,x+radius,y+radius), fill=(98,235,255,alpha))
        if j==0:
            draw.ellipse((x-2,y-2,x+2,y+2),fill=(255,255,255,255))
    frame=Image.alpha_composite(base.convert("RGBA"),light.filter(ImageFilter.GaussianBlur(6)))
    frames.append(Image.alpha_composite(frame,core).convert("RGB"))

out=Path(__file__).with_name("hbm-signal-loop.gif")
frames[0].save(out,save_all=True,append_images=frames[1:],duration=48,loop=0,optimize=True)
with Image.open(out) as result:
    assert result.n_frames>30
    print(result.size,result.n_frames)
