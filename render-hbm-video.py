from pathlib import Path
import math
import subprocess
import sys
from PIL import Image, ImageDraw, ImageFont

W, H, FPS = 960, 540, 20
BG, INK, MUTED = "#0b1221", "#edf5ff", "#a9bad2"
CYAN, GOLD, VIOLET, GREEN = "#43e3ff", "#ffc571", "#bd9cff", "#70e9ab"
FONT = "C:/Windows/Fonts/malgun.ttf"
FONTS = {n: ImageFont.truetype(FONT, n) for n in (15, 18, 21, 24, 30, 38)}
SCENES = [
    (0, 12, "GPU와 HBM이 한 패키지에", "GPU와 HBM은 인터포저 위에 나란히 배치된다."),
    (12, 25, "인터포저의 가로 배선과 전원망", "명령은 상부 배선을 따라 이동하고 전원·접지는 별도 경로를 지난다."),
    (25, 38, "HBM 스택에서 DRAM 셀로", "베이스 다이와 TSV를 지나 선택된 DRAM 계층으로 들어간다."),
    (38, 55, "쓰기 · 높은 전압 1 / 낮은 전압 0", "워드라인을 켜고 비트라인을 구동해 저장 노드 전압을 바꾼다."),
    (55, 76, "읽기 · 감지 증폭과 복원", "VDD/2 → 작은 전압 차 → 증폭 → 셀 복원 → 프리차지"),
    (76, 90, "읽은 데이터가 GPU로 돌아온다", "판별된 비트가 HBM I/O와 인터포저를 통해 GPU에 전달된다."),
]


def label(d, xy, value, size=18, color=INK, anchor=None):
    d.text(xy, value, font=FONTS[size], fill=color, anchor=anchor)


def pulse(d, points, color, phase):
    d.line(points, fill=color, width=3, joint="curve")
    distances = [math.dist(a, b) for a, b in zip(points, points[1:])]
    for back in (0, .1, .2):
        left = ((phase - back) % 1) * sum(distances)
        for a, b, length in zip(points, points[1:], distances):
            if left <= length and length:
                ratio = left / length
                x, y = (a[k] + (b[k] - a[k]) * ratio for k in (0, 1))
                d.ellipse((x-5, y-5, x+5, y+5), fill=color, outline=INK)
                break
            left -= length


def package(d, t, scene):
    separate = (9 + 5 * math.sin(t * .34)) if scene else 8 * min(1, t/5)
    zoom = 1 + (.12 * min(1, (t-25)/12) if scene == 2 else 0)
    slant = .37 + .055 * math.sin(t * .26)

    def p(x, y, z):
        return (480 + (x-340-slant*y)*zoom, 324 + (.13*x+.4*y-z-40)*zoom)

    def slab(x, y, z, w, depth, height, colors):
        a,b,c,e = [(x,y), (x+w,y), (x+w,y+depth), (x,y+depth)]
        for corners, shade in [((e,c,c,e),colors[1]), ((b,c,c,b),colors[2])]:
            d.polygon([p(*q,z+(height if i>1 else 0)) for i,q in enumerate(corners)],fill=shade,outline="#577692")
        d.polygon([p(*q,z+height) for q in [a,b,c,e]],fill=colors[0],outline="#7798b5")

    base = separate
    inter = 42 + separate*2
    rdl = inter+18
    die = rdl+20+separate
    slab(65,15,-12,620,135,14,("#254f4c","#163734","#183b38"))
    for x in range(90,660,43):
        a,b=p(x,139,1),p(x,139,base+11)
        d.line([a,b], fill=GOLD, width=8)
    slab(82,24,base+12,575,111,22,("#1c5060","#173e4f","#143245"))
    for x in range(103,640,32):
        d.line([p(x,135,base+15),p(x,135,base+23),p(x+9,135,base+23),p(x+9,135,base+32)],fill=GOLD,width=2)
    slab(102,29,inter,529,100,16,("#39516a","#253b51","#1b2c43"))
    for x in range(125,612,29):
        d.line([p(x,129,inter),p(x,129,inter+16)],fill=GOLD,width=3)
    for k in range(3):
        slab(105,30,rdl+k*4,520,99,2,("#2d627f","#1c4764","#1a3c59"))
        for y in (76, 104, 124):
            d.line([p(121,y,rdl+k*4+2),p(270,y,rdl+k*4+2),p(289,y-4,rdl+k*4+2),p(609,y-4,rdl+k*4+2)],fill="#429cbe",width=1)
    for x in range(140,605,24):
        d.line([p(x,118,rdl+11),p(x,118,die)],fill=GOLD,width=4)
    slab(120,38,die,240,82,41,("#276184","#224a6b","#183750"))
    for x in range(142,340,28):
        for y in (49,66,83):
            d.polygon([p(a,b,die+41) for a,b in [(x,y),(x+17,y),(x+17,y+9),(x,y+9)]],fill="#4792ae")
    slab(448,47,die,145,72,15,("#426483","#243b55","#22344b"))
    top = die + 19
    for i in range(5):
        z=top+i*(13+separate*.45)
        slab(448,47,z,145,72,10,("#6666a4","#413b77","#302c60"))
        for x in range(464,587,17):
            d.line([p(x,119,z),p(x,119,z+10)],fill=GOLD,width=2)
    label(d,p(177,40,die+51),"GPU",24,CYAN)
    label(d,p(482,49,z+26),"HBM DRAM",24,VIOLET)
    for text, q, dest in [
        ("RDL 배선층",p(365,128,rdl+5),(780,270)),
        ("인터포저 TSV",p(578,129,inter+8),(780,305)),
        ("기판 배선·비아",p(550,135,base+22),(780,342)),
        ("베이스 다이",p(582,118,die+7),(780,195)),
        ("HBM 내부 TSV",p(581,119,z-15),(780,145)),
    ]:
        d.line([q,(dest[0]-9,dest[1]+10)],fill="#647f9e",width=1)
        label(d,dest,text,15,MUTED)
    io=[p(300,120,die+24),p(300,120,rdl+9),p(490,120,rdl+9),p(490,120,die+11),p(490,119,z+7)]
    if scene in (1,2,5):
        pulse(d,io[::-1] if scene==5 else io,CYAN,t*.65)
    if scene==1:
        pulse(d,[p(532,137,-8),p(532,135,base+22),p(521,129,inter),p(521,129,rdl+2),p(526,119,die),p(526,119,z)],GOLD,t*.67)
        pulse(d,[p(561,119,z),p(561,119,die),p(567,129,rdl),p(567,129,inter),p(573,135,base+22),p(573,137,-8)],VIOLET,t*.67)
    if scene==2:
        x,y=p(490,119,z+7)
        radius=10+6*math.sin(t*4)
        d.ellipse((x-radius,y-radius,x+radius,y+radius),outline=GREEN,width=2)


def circuit(d, t, scene):
    writing = scene==3
    local=t-(38 if writing else 55)
    cycle=8.5 if writing else 10.5
    bit=1 if local<cycle else 0
    q=(local%cycle)/cycle
    if writing:
        stage = "WL 활성 · BL 구동" if q<.68 else "WL 닫힘 · 저장 유지"
        value = (min(1,q*2.8) if bit else 1-min(1,q*2.8))
        bl = float(bit)
        active = q<.68
    else:
        active=.18<=q<.84
        stage = ("프리차지 · VDD/2" if q<.18 or q>=.84 else
                 "전하 공유 · 미세 전압 차" if q<.40 else
                 "센스 앰프 · 0/1 판별" if q<.59 else "저장 노드 복원")
        deviation = (1 if bit else -1)
        bl = .5 if not active else .5+deviation*(.07 if q<.4 else min(.5,.07+(q-.4)*3.0))
        value = float(bit) if not active else (bit*.68 + .16 if q<.59 else bit+( (.68*bit+.16)-bit )*max(0,1-(q-.59)*5))
    label(d,(46,120),stage,24,GREEN)
    label(d,(46,153),f"저장 비트 예시   {bit}",18,MUTED)
    d.line([(135,341),(135,232),(336,232)],fill=CYAN,width=5)
    d.line([(423,232),(596,232)],fill=GREEN,width=5)
    d.line([(205,303),(379,303),(379,257)],fill=GOLD,width=4)
    d.rounded_rectangle((332,210,429,257),8,fill="#182f45",outline=GOLD if active else "#6b829d",width=2)
    d.line((341,233,420,233) if active else (341,233,399,220),fill=GREEN if active else MUTED,width=4)
    label(d,(333,180),"접근 트랜지스터",15)
    label(d,(100,203),"BL",21,CYAN)
    label(d,(201,309),"WL",18,GOLD)
    label(d,(510,199),"저장 노드",18,GREEN)
    d.line((596,232,596,273),fill=GREEN,width=4)
    for y in (273,300):
        d.line((549,y,643,y),fill=INK,width=5)
    d.line((596,300,596,339),fill=MUTED,width=3)
    label(d,(522,349),"셀 플레이트",15,MUTED)
    label(d,(517,387),"커패시터 · 절연층",18)
    marks = round(abs(value-.5)*14)
    for i in range(marks):
        x=553+i*13
        label(d,(x,269),"+" if value>.5 else "-",15,GREEN)
        label(d,(x,283),"-" if value>.5 else "+",15,VIOLET)
    if active:
        path=[(155,232),(333,232),(425,232),(596,232),(596,268)]
        if (writing and not bit) or (not writing and bool(bit)==(q<.4)):
            path.reverse()
        pulse(d,path,GREEN,t*1.15)
    d.rounded_rectangle((52,342,279,412),10,fill="#172841",outline=CYAN,width=2)
    label(d,(66,353),"쓰기 드라이버" if writing else "센스 앰프",21)
    label(d,(66,381),f"입력 {bit}" if writing else ("출력 "+str(bit) if .48<q<.84 else "BL과 기준선 비교"),15,MUTED)
    for x,val,name,col in [(748,bl,"비트라인",CYAN),(839,value,"저장 노드",GREEN)]:
        d.rounded_rectangle((x,187,x+57,353),8,fill="#18283d",outline="#4c6583")
        d.rectangle((x+5,348-156*val,x+52,348),fill=col)
        d.line((x-5,270,x+62,270),fill=INK,width=1)
        label(d,(x+28,364),name,15,INK,"mt")
    label(d,(708,262),"½",15,MUTED)


def frame(t):
    i=next(i for i,(_,end,*_) in enumerate(SCENES) if t<end)
    start,end,title,caption=SCENES[i]
    img=Image.new("RGB",(W,H),BG)
    d=ImageDraw.Draw(img)
    for x in range(20,W,26):
        for y in range(118,448,26):
            d.point((x,y),fill="#45607b")
    label(d,(39,20),"HBM  /  PACKAGE TO MEMORY CELL",15,CYAN)
    label(d,(39,46),title,38)
    label(d,(917,25),f"{int(t):02d} / 90 s",15,MUTED,"ra")
    if i in (3,4):
        circuit(d,t,i)
    else:
        package(d,t,i)
    d.rectangle((0,451,W,H),fill="#101d31")
    label(d,(39,464),caption,21)
    label(d,(39,503),"학습용 개념도 · 축척·속도·층수 단순화 · 무음",15,MUTED)
    d.rectangle((39,526,921,529),fill="#324964")
    d.rectangle((39,526,39+882*t/90,529),fill=CYAN)
    return img


if __name__ == "__main__":
    sys.path.insert(0, str(Path(sys.argv[1])))
    import imageio_ffmpeg
    out=Path(__file__).with_name("hbm-dram-flow.mp4")
    encoder=subprocess.Popen([
        imageio_ffmpeg.get_ffmpeg_exe(),"-y","-v","error","-f","rawvideo","-pixel_format","rgb24",
        "-video_size",f"{W}x{H}","-framerate",str(FPS),"-i","-","-c:v","libx264","-preset","fast",
        "-crf","20","-pix_fmt","yuv420p","-movflags","+faststart",str(out)
    ],stdin=subprocess.PIPE)
    with encoder.stdin:
        for n in range(90*FPS):
            encoder.stdin.write(frame(n/FPS).tobytes())
    if encoder.wait():
        raise SystemExit("MP4 encoding failed")
    frame(44).save(out.with_suffix(".png"))
    print(out)
