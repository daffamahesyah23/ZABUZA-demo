"""Chapter III creature atlases: what guards and haunts the Engine beneath Puspakencana (CHAPTER_III.md §3).

  lilywarden      a marble-and-brass construct with a lily-bud helm, a maroon tabard and a kite shield bearing the
                  gold lily; Crescent Break breaks the shield (combat.js `warden`)
  lilywardenbare  the same construct once its shield is broken: a splintered rim on the arm, the lily-staff in both hands
  ashshade        what is left of a death that was thrown away: a hunched shape of ash that crawls along the channels,
                  ember cracks through it and flakes lifting off its back (combat.js `shade`)
  roadboar        a wild boar of the royal road (celeng): a bristled ridge down the back, a grey snout disk, ivory
                  tusks; it backs off, paws and charges in a straight line (combat.js `boar`)

Same frame format as the Chapter I–II creatures: 80x56 cells, feet at (39, 51), facing right, rows
idle 8 / walk 8 / attack 8 / hurt 4 / defeat 8 (actors.js CREATURE). The painting helpers are Chapter II's
(tools/paint_chapter2_creatures.py): lit ellipses and polygons, tapered limbs, a one-pixel ink edge.

  python3 tools/paint_chapter3_creatures.py --preview OUT.png   # contact sheet, nothing written
  python3 tools/paint_chapter3_creatures.py --write             # dist/assets/enemies/<kind>.png
"""
import sys
from math import sin, pi
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from paint_chapter2_creatures import Canvas, ell, hexc, CW, CH, AX, AY, ROWS, INK, OUT, EMBER
from PIL import Image

MARBLE=[hexc(c) for c in ['#6e6a62','#9c968a','#c8c0b0','#e6dfd0','#f8f4ea']]
BRASS=[hexc(c) for c in ['#4a3414','#7a5a24','#a8843a','#d0aa52','#f0d488']]
MAROON=[hexc(c) for c in ['#3a1016','#5a1c22','#7a2a30','#9a3a3e']]
ASH=[hexc(c) for c in ['#141214','#26232a','#3a363c','#5a5458','#8a8486']]
GOLD=hexc('#e8c45a');GLOW=hexc('#fff0b0')
BOAR=[hexc(c) for c in ['#1c1612','#342a22','#4e4034','#6c5a48','#8e7a62']]
SNOUT=[hexc(c) for c in ['#4a3a36','#7a625a','#a08880']]
TUSK=[hexc('#c8bca0'),hexc('#f2ead6')]

def lily(c,x,y,col,hi):
    # a 5x6 lily: a centre petal, two curled side petals, a band and a foot
    c.dot(x+2,y,col,1,4);c.dot(x+1,y+1,col,3,1);c.dot(x,y+2,col,1,2);c.dot(x+4,y+2,col,1,2);c.dot(x,y+4,col,5,1);c.dot(x+1,y+5,col,3,1);c.dot(x+2,y,hi,1,1)

def warden(row,f,n,bare=False):
    c=Canvas();ph=2*pi*f/n
    bob=0;lean=0;step=0;arm=0;shield=0;fall=0
    if row=='idle':bob=1 if f in (2,3,4,5) else 0
    if row=='walk':s=sin(ph);step=s*3;bob=1 if abs(s)>.7 else 0
    if row=='attack':
        # wind back, then drive forward: a shield bash, or a staff sweep once the shield is gone
        lean=[0,-1,-2,-2,3,5,3,1][f];arm=[0,1,2,3,4,4,2,1][f];shield=[0,-1,-1,-2,4,6,3,1][f]
    if row=='hurt':lean=[-2,-3,-2,-1][f];bob=1
    if row=='defeat':fall=f
    bx=lean;by=-26+bob
    # legs: brass greaves with marble knees, stepping stiffly
    for i,(dx,sw) in enumerate(((-3,-step),(3,step))):
        ramp=BRASS[:3] if i==0 else BRASS
        c.limb([(bx+dx,by+12),(bx+dx+sw*.4,by+19),(bx+dx+sw,-1)],1.8,1.4,ramp)
        c.dot(bx+dx+sw-2,-1,BRASS[1],5,1);ell(c,bx+dx+sw*.4,by+19,1.6,1.6,MARBLE,.2)
    # back arm: holds the lily-staff (its head behind the helm while the shield is up)
    sx,sy=bx-5,by+3
    if not bare:
        c.limb([(sx,sy),(sx-3,sy+5),(sx-2,sy+9)],1.6,1.2,MARBLE[:4])
        c.limb([(sx-2,sy+12),(sx-2,by-10)],.9,.9,BRASS);lily(c,int(sx-4),int(by-16),GOLD,GLOW)
    # body: a marble barrel chest with a brass collar and a maroon tabard with the lily
    c.poly([(bx-7,by+12),(bx-8,by+2),(bx-6,by-3),(bx+6,by-3),(bx+8,by+2),(bx+7,by+12)],MARBLE)
    c.dot(bx-6,by-3,BRASS[3],13,2);c.dot(bx-5,by-2,BRASS[4],6,1)
    c.poly([(bx-4,by+1),(bx+4,by+1),(bx+5,by+16),(bx,by+18),(bx-5,by+16)],MAROON,.1)
    lily(c,int(bx-2),int(by+5),GOLD,GLOW)
    c.dot(bx-7,by+11,BRASS[2],15,1)
    # helm: a closed lily bud of white petals edged in gold, a slit that glows
    hy=by-4
    c.poly([(bx-5,hy),(bx-6,hy-6),(bx-3,hy-12),(bx,hy-15),(bx+3,hy-12),(bx+6,hy-6),(bx+5,hy)],MARBLE,.2)
    c.dot(bx-1,hy-14,BRASS[3],2,3);c.dot(bx-4,hy-9,BRASS[2],1,5);c.dot(bx+4,hy-9,BRASS[2],1,5)
    eye=GLOW if row!='defeat' or f<4 else MARBLE[1]
    if row=='hurt':c.dot(bx,hy-6,EMBER[0],5,1)
    else:c.dot(bx-1,hy-7,INK,6,2);c.dot(bx,hy-7,eye,4,1)
    # front arm and the shield, or the staff in both hands once the shield is broken
    fx,fy=bx+6,by+2
    if not bare:
        c.limb([(fx,fy),(fx+3,fy+4),(fx+5+shield*.3,fy+6)],1.7,1.3,MARBLE)
        x0=int(fx+2+shield);y0=int(fy-5)
        c.poly([(x0,y0),(x0+8,y0),(x0+8,y0+11),(x0+4,y0+17),(x0,y0+11)],MAROON,.15)
        c.dot(x0,y0,BRASS[3],9,1);c.dot(x0+8,y0,BRASS[2],1,11);c.dot(x0,y0,BRASS[3],1,11)
        lily(c,x0+2,y0+3,GOLD,GLOW)
        if row=='attack' and 4<=f<=5:c.dot(x0+9,y0+2,GLOW,1,10)
    else:
        # the shield's broken rim still strapped to the arm; the staff swept round in both hands
        c.limb([(fx,fy),(fx+3,fy+4),(fx+4,fy+6)],1.7,1.3,MARBLE)
        c.dot(int(fx+3),int(fy+2),MAROON[1],3,5);c.dot(int(fx+3),int(fy+2),BRASS[2],1,5);c.dot(int(fx+5),int(fy+6),MAROON[2],2,2)
        a=arm/4;hx,hy2=fx+4,fy+5
        tip=(hx+6+10*a,hy2-14+16*a)
        c.limb([(hx-4,hy2+2),(hx,hy2),tip],.9,.9,BRASS)
        lily(c,int(tip[0]-2),int(tip[1]-6),GOLD,GLOW)
        if row=='attack' and 4<=f<=5:
            for k in range(6):c.dot(int(tip[0]-k*2),int(tip[1]+2+k),GLOW,2,1)
    c.outline()
    if row=='defeat':
        im=c.im.rotate([0,3,8,16,26,38,52,64][f],resample=Image.Resampling.NEAREST,center=(AX-6,AY))
        c.im=im;c.px=im.load();c.fade([1,1,1,1,.85,.6,.35,.12][f])
        for i in range(f):c.put(AX-10+((i*9)%22),AY-2-((i*3)%5),MARBLE[3] if i%2 else BRASS[3])
    return c.im

def shade(row,f,n):
    c=Canvas();ph=2*pi*f/n
    crawl=0;lean=0;reach=0;rise=0;fall=0
    if row=='idle':rise=1 if f in (3,4,5) else 0
    if row=='walk':crawl=sin(ph)
    if row=='attack':lean=[0,-2,-3,-2,4,7,5,2][f];reach=[0,0,1,2,5,7,4,1][f];rise=[0,1,2,3,1,0,0,0][f]
    if row=='hurt':lean=[-3,-4,-2,-1][f]
    if row=='defeat':fall=f
    bx=lean;by=-7-rise
    # hind legs, folded, smoke-thin
    c.limb([(bx-8,by+2),(bx-12,by+4-crawl),(bx-10,-1)],1.4,.8,ASH[:3])
    c.limb([(bx-5,by+2),(bx-7,by+5+crawl),(bx-4,-1)],1.5,.9,ASH[1:4])
    # a long hunched back of ash, the spine showing, ember cracks running through it
    ell(c,bx-4,by-1,10,5,ASH,.05);ell(c,bx+3,by-3,6,4,ASH,.15)
    for k,(x,y) in enumerate(((-9,-2),(-5,-4),(-1,-5),(3,-6))):c.dot(bx+x,by+y,ASH[4],2,1)
    glowk=[0,1,2,1,0,1,2,1][f%8] if row!='defeat' else 0
    for x,y,w in ((-7,0,3),(-2,-1,2),(1,1,3),(-4,2,2)):c.dot(bx+x,by+y,EMBER[min(2,glowk)] if (x+f)%3 else EMBER[0],w,1)
    # head low and forward: no face but two pale holes and a jaw of ash
    hx,hy=bx+9,by-2+(1 if row=='walk' and crawl>0 else 0)
    ell(c,hx,hy,4,3.2,ASH,.1);c.dot(hx-1,hy-1,hexc('#dcd6c8'),2,1);c.dot(hx+2,hy-1,hexc('#dcd6c8'),1,1);c.dot(hx,hy+2,ASH[0],4,1)
    # front arms: long and thin, reaching; a claw of ash at the end
    c.limb([(bx+5,by+1),(bx+8+reach*.6,by+4),(bx+11+reach,-1)],1.3,.8,ASH[1:])
    c.limb([(bx+3,by+1),(bx+5-crawl*2,by+4),(bx+7-crawl*2,-1)],1.3,.8,ASH)
    if reach>3:
        for k in range(3):c.dot(bx+12+reach+k,-2-k,ASH[3],1,1)
    c.outline()
    # flakes lifting off its back on a held rise: whole pixels, never a boil
    if row!='defeat':
        for i in range(4):k=(f+i*2)%8;c.put(AX+bx-8+i*4,AY+by-7-k,ASH[3] if k<5 else ASH[2])
    if row=='defeat':
        c.fade([1,.9,.75,.6,.45,.3,.18,.08][f])
        for i in range(f*3):c.put(AX+bx-10+((i*7)%22),AY+by-4-((i*5)%(4+f*2)),ASH[3 if i%2 else 4])
    return c.im

def boar(row,f,n):
    c=Canvas();ph=2*pi*f/n
    bob=0;lean=0;head=0;legs=[0,0,0,0];paw=0;fall=0;tail=[0,1,0,-1][f%4]
    if row=='idle':bob=1 if f in (2,3,4) else 0;head=1 if f in (5,6) else 0
    if row=='walk':
        k=sin(ph);legs=[k*3,-k*3,-k*3,k*3];bob=1 if abs(k)>.7 else 0
    if row=='attack':
        # a paw at the ground, head down, then the charge with the tusks thrown up
        lean=[-1,-2,-2,3,6,7,5,2][f];head=[1,2,3,3,2,-1,-2,0][f];paw=[0,2,-1,0,0,0,0,0][f];bob=[0,1,1,0,0,0,0,0][f]
        legs=[0,0,0,0] if f<3 else [4,-3,-3,4] if f%2 else [-3,4,4,-3]
    if row=='hurt':lean=[-3,-4,-2,-1][f];head=-1
    if row=='defeat':fall=[0,1,2,4,5,6,6,6][f];lean=-1
    bx=lean;by=-12+bob+fall
    # far legs, darker; short and thick, with a split hoof
    for i,hx in enumerate((bx+8,bx-8)):
        sw=legs[2+i];fy=-1 if fall<4 else by+5
        c.limb([(hx,by+3),(hx+sw*.5,by+7),(hx+sw,fy)],2.0,1.4,BOAR[:3]);c.dot(round(hx+sw)-1,fy,BOAR[0],3,1)
    # a short tail with a tuft
    c.limb([(bx-13,by-2),(bx-16,by-1+tail),(bx-17,by+2+tail)],1.0,.6,BOAR[1:4]);c.dot(bx-18,by+2+tail,BOAR[0],2,2)
    # the body: a deep barrel, heavier at the shoulder, a bristled ridge down the back
    c.poly([(bx-15,by-1),(bx-13,by-5),(bx-6,by-7),(bx+3,by-9),(bx+10,by-8),(bx+14,by-4),(bx+14,by+4),(bx+8,by+7),(bx-6,by+7),(bx-13,by+5)],BOAR,.08)
    # the ridge: a crest of bristles that rises over the shoulder and stands up when it charges
    up=1 if row=='attack' and 2<=f<=5 else 0
    for i,x in enumerate(range(-12,11,2)):
        top=by-6-round(3*sin(pi*(x+12)/24))+(1 if x<-6 else 0)
        h=2+(i%2)+up+(1 if -2<x<8 else 0)
        c.dot(bx+x,top-h+1,BOAR[0],1,h);c.dot(bx+x+1,top-h+2+(i%2),BOAR[3] if i%3 else BOAR[2],1,1)
    # coarse hair: short dark strokes on the flank, a lighter belly line
    for x,y in ((-8,-2),(-4,0),(0,-3),(-6,3),(2,1),(5,-4)):c.dot(bx+x,by+y,BOAR[1],2,1)
    c.dot(bx-9,by+5,BOAR[3],12,1)
    # near legs
    for i,hx in enumerate((bx+10,bx-6)):
        sw=legs[i]+(paw if i==0 else 0);fy=-1-(abs(paw) if i==0 else 0) if fall<4 else by+5
        c.limb([(hx,by+3),(hx+sw*.5,by+7),(hx+sw,fy)],2.2,1.5,BOAR[1:]);c.dot(round(hx+sw)-1,fy,BOAR[0],3,1)
    # the head: a long wedge down to the snout disk, a small ear, a red-brown eye, tusks curling up
    hx,hy=bx+15,by-1+head
    c.poly([(hx-8,hy-6),(hx-1,hy-5),(hx+6,hy-1),(hx+9,hy+2),(hx+8,hy+5),(hx,hy+5),(hx-8,hy+4)],BOAR,.15)
    c.poly([(hx-6,hy-6),(hx-4,hy-11),(hx-2,hy-6)],BOAR[1:],.2)
    c.dot(hx+8,hy+1,SNOUT[1],2,4);c.dot(hx+9,hy+2,SNOUT[0],1,1);c.dot(hx+8,hy+1,SNOUT[2],1,1)
    c.dot(hx-1,hy-3,hexc('#7a2a1a'),2,1);c.dot(hx-1,hy-3,hexc('#d8a070'),1,1)
    up=1 if row=='attack' and f in (4,5) else 0
    c.dot(hx+5,hy+3-up,TUSK[0],2,1);c.dot(hx+6,hy+1-up,TUSK[1],1,2);c.dot(hx+7,hy-up,TUSK[1],1,1)
    c.outline()
    if row=='attack' and f in (0,1,2):
        # dust kicked by the pawing hoof
        for i in range(f+2):c.put(AX+bx+12+i*2-f,AY-2-(i%2)-f%2,MARBLE[2])
    if row=='walk' and f in (0,4):c.put(AX+bx-10,AY-1,MARBLE[1])
    if row=='defeat':
        c.fade([1,1,.9,.75,.6,.42,.25,.1][f])
    return c.im

PAINTERS=dict(lilywarden=lambda r,f,n:warden(r,f,n),lilywardenbare=lambda r,f,n:warden(r,f,n,True),ashshade=shade,roadboar=boar)
def atlas(kind):
    sheet=Image.new('RGBA',(CW*8,CH*5))
    for r,(name,n) in enumerate(ROWS.items()):
        for f in range(n):sheet.alpha_composite(PAINTERS[kind](name,f,n),(f*CW,r*CH))
    return sheet
def preview(path):
    sheets=[atlas(k) for k in PAINTERS]
    out=Image.new('RGBA',(CW*8,CH*5*len(sheets)),(40,52,60,255))
    for i,s in enumerate(sheets):out.alpha_composite(s,(0,i*CH*5))
    out.resize((out.width*2,out.height*2),Image.Resampling.NEAREST).save(path)
if __name__=='__main__':
    if '--preview' in sys.argv:preview(sys.argv[sys.argv.index('--preview')+1])
    elif '--write' in sys.argv:
        for k in PAINTERS:atlas(k).save(OUT/(k+'.png'),optimize=True)
    else:print(__doc__)
