"""Chapter II creature atlases: the root-themed monsters of Everwold (the user's 2026-12-07 brief).

  thornhound  a hound of braided roots, thorns down its spine, moss at the neck (the forest's `wolf`)
  sporemoth   a bark-winged moth with branching antennae that sheds glowing spores (the forest's `wisp`)
  rootling    a walking stump on a tangle of root feet, a twig crown and an ember-lit face (`bark`)

Same frame format as the Chapter I creatures: 80x56 cells, feet at (39, 51), facing right, rows
idle 8 / walk 8 / attack 8 / hurt 4 / defeat 8 (actors.js CREATURE). Drawn after the pixelcore method:
silhouettes that read at 1x, material ramps lit from the upper left, a one-pixel ink edge outside the
shape, clusters of two pixels or more, whole-pixel motion in held steps.

  python3 tools/paint_chapter2_creatures.py --preview OUT.png   # contact sheet, nothing written
  python3 tools/paint_chapter2_creatures.py --write             # dist/assets/enemies/<kind>.png
"""
from PIL import Image, ImageDraw
from math import sin, cos, pi, hypot
from pathlib import Path
import sys
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'dist'/'assets'/'enemies'
CW,CH,AX,AY=80,56,39,51
ROWS=dict(idle=8,walk=8,attack=8,hurt=4,defeat=8)
INK=(26,20,16,255)
def hexc(h,a=255):h=h.lstrip('#');return (int(h[0:2],16),int(h[2:4],16),int(h[4:6],16),a)
BARK=[hexc(c) for c in ['#2b1d14','#4a3322','#6b4a30','#8c6844','#b08a5c']]
ROOT_=[hexc(c) for c in ['#2e2218','#523b28','#7a5a3c','#a07b52','#c49a6a']]
MOSS=[hexc(c) for c in ['#2c4220','#46652e','#6c8f40','#9cb85a']]
WING=[hexc(c) for c in ['#4a3826','#76603e','#a48a5a','#cdb47e','#ecdcae']]
THORN=hexc('#1e1612');EMBER=[hexc('#e08a2a'),hexc('#ffcf5a'),hexc('#fff2b0')]
LIGHT=(-.4,-.92)

class Canvas:
    def __init__(s):s.im=Image.new('RGBA',(CW,CH));s.px=s.im.load()
    def put(s,x,y,c):
        x,y=int(round(x)),int(round(y))
        if 0<=x<CW and 0<=y<CH:s.px[x,y]=c
    def at(s,x,y):return s.px[x,y] if 0<=x<CW and 0<=y<CH else (0,0,0,0)
    # A lit ellipse: each pixel picks a ramp step from its surface direction against the key light.
    def ellipse(s,cx,cy,rx,ry,ramp,bias=0):
        for y in range(int(cy-ry-1),int(cy+ry+2)):
            for x in range(int(cx-rx-1),int(cx+rx+2)):
                u,v=(x+.5-cx)/rx,(y+.5-cy)/ry
                if u*u+v*v>1:continue
                k=-(u*LIGHT[0]+v*LIGHT[1])*.9+bias
                s.put(x,y,ramp[max(0,min(len(ramp)-1,int(round((k*.5+.5)*(len(ramp)-1)))))])
    def poly(s,points,ramp,bias=0):
        mask=Image.new('L',(CW,CH));ImageDraw.Draw(mask).polygon([(AX+x,AY+y) for x,y in points],fill=255)
        bb=mask.getbbox()
        if not bb:return
        m=mask.load();cy=(bb[1]+bb[3])/2;h=max(1,(bb[3]-bb[1])/2);cx=(bb[0]+bb[2])/2;w=max(1,(bb[2]-bb[0])/2)
        for y in range(bb[1],bb[3]):
            for x in range(bb[0],bb[2]):
                if m[x,y]:
                    k=-((x-cx)/w*LIGHT[0]+(y-cy)/h*LIGHT[1])*.8+bias
                    s.px[x,y]=ramp[max(0,min(len(ramp)-1,int(round((k*.5+.5)*(len(ramp)-1)))))]
    # A limb or root: a run of discs whose radius tapers from `w0` to `w1`, lit along its top.
    def limb(s,pts,w0,w1,ramp):
        segs=list(zip(pts,pts[1:]));total=sum(hypot(b[0]-a[0],b[1]-a[1]) for a,b in segs) or 1;done=0
        for a,b in segs:
            L=hypot(b[0]-a[0],b[1]-a[1]);n=max(1,int(L*2))
            for i in range(n+1):
                t=i/n;x=a[0]+(b[0]-a[0])*t;y=a[1]+(b[1]-a[1])*t;r=w0+(w1-w0)*(done+L*t)/total
                for dy in range(-2,3):
                    for dx in range(-2,3):
                        if dx*dx+dy*dy<=r*r+.2:
                            top=dy<0 or (dy==0 and dx<0)
                            s.put(AX+x+dx,AY+y+dy,ramp[min(len(ramp)-1,2 if top else 1)] if r>.9 else ramp[2])
            done+=L
    def dot(s,x,y,c,w=1,h=1):
        for j in range(h):
            for i in range(w):s.put(AX+x+i,AY+y+j,c)
    def outline(s):
        src=s.im.copy();p=src.load()
        for y in range(CH):
            for x in range(CW):
                if p[x,y][3]==0 and any(0<=x+dx<CW and 0<=y+dy<CH and p[x+dx,y+dy][3]>0 and p[x+dx,y+dy]!=INK for dx,dy in ((1,0),(-1,0),(0,1),(0,-1))):s.px[x,y]=INK
    def fade(s,k,drop=0):
        for y in range(CH):
            for x in range(CW):
                r,g,b,a=s.px[x,y]
                if a:s.px[x,y]=(r,g,b,int(a*k))
    def shift(s,dx,dy):
        im=Image.new('RGBA',(CW,CH));im.alpha_composite(s.im,(dx,dy));s.im=im;s.px=im.load()

def ell(c,cx,cy,rx,ry,ramp,bias=0):c.ellipse(AX+cx,AY+cy,rx,ry,ramp,bias)

def thornhound(row,f,n):
    c=Canvas();ph=2*pi*f/n
    bob=0;lean=0;jaw=0;crouch=0;bristle=0;legs=[0,0,0,0];tail=sin(ph)*2
    if row=='idle':bob=1 if f in (3,4,5) else 0
    if row=='walk':
        s=sin(ph);legs=[s*4,-s*4,-s*4,s*4];bob=1 if abs(s)>.6 else 0
    if row=='attack':
        crouch=[1,2,3,0,0,0,1,0][f];lean=[0,-1,-2,4,7,6,3,1][f];jaw=[0,0,1,3,3,2,1,0][f];bristle=1 if 2<=f<=5 else 0
        legs=[-2*(f>=3),3*(f>=3),-2*(f>=3),3*(f>=3)]
    if row=='hurt':lean=[-2,-3,-2,-1][f];bob=1;jaw=1
    fall=0
    if row=='defeat':fall=[0,1,3,5,6,7,7,7][f];lean=[-1,-2,-2,-2,-2,-2,-2,-2][f]
    by=-13+bob+crouch+fall;bx=lean
    # Far legs first, in the shade ramp; then the body, near legs and head.
    hips=[(bx+9,by+3),(bx-8,by+3)]
    for i,(hx,hy) in enumerate(hips):
        sw=legs[2+i] if row!='defeat' else 4
        foot=(hx+sw-1,-1 if fall<5 else hy+4);knee=(hx+sw*.5+1,(hy+foot[1])/2)
        c.limb([(hx,hy),knee,foot],1.4,.9,ROOT_[:3])
    # Tail: a whip of root ending in a leaf.
    tx,ty=bx-14,by-2;c.limb([(tx+2,ty),(tx-4,ty-3+tail),(tx-9,ty-6+tail)],1.4,.8,ROOT_)
    c.dot(tx-11,ty-8+int(tail),MOSS[2],3,2);c.dot(tx-10,ty-8+int(tail),MOSS[3],1,1)
    ell(c,bx,by,14,6,BARK)
    # Braided strands along the flank and moss on the back.
    for k in range(-11,12,4):c.dot(bx+k,by+1+(k//4)%2,BARK[1],3,1);c.dot(bx+k+1,by-2,BARK[3],2,1)
    ell(c,bx-2,by-5,8,2.2,MOSS,.2);c.dot(bx-6,by-6,MOSS[3],2,1)
    # Thorns along the spine, longer when it bristles.
    for i,k in enumerate(range(-10,10,4)):
        h=3+bristle*2+(i%2);c.dot(bx+k,by-6-h+1,THORN,1,h);c.dot(bx+k+1,by-6-h+2,BARK[2],1,1)
    for i,(hx,hy) in enumerate(hips):
        sw=legs[i] if row!='defeat' else -3
        foot=(hx+sw+1,-1 if fall<5 else hy+4);knee=(hx+sw*.5+2,(hy+foot[1])/2)
        c.limb([(hx,hy),knee,foot],1.9,1.1,ROOT_)
        if fall<5:c.dot(foot[0]-1,-1,ROOT_[1],4,1);c.dot(foot[0]+2,-2,ROOT_[2],1,1)
    # Head: a wedge of bark with a moss collar, ember eye and a hinged jaw.
    hx,hy=bx+15,by-4-(1 if row=='attack' and 3<=f<=5 else 0)
    ell(c,hx-3,hy+2,5,4,MOSS,.1)
    c.poly([(hx-4,hy-4),(hx+3,hy-6),(hx+9,hy-2),(hx+10,hy+1),(hx+2,hy+2),(hx-4,hy+2)],BARK)
    c.poly([(hx-1,hy-5),(hx+1,hy-9),(hx+3,hy-5)],BARK,.3)
    c.poly([(hx,hy+2),(hx+9,hy+1+jaw),(hx+8,hy+3+jaw),(hx,hy+4)],BARK,-.3)
    if jaw>1:c.dot(hx+3,hy+2,THORN,5,jaw-1);c.dot(hx+4,hy+2,EMBER[2],1,1);c.dot(hx+7,hy+2,EMBER[2],1,1)
    eye=EMBER[1] if row!='defeat' or f<4 else BARK[1]
    if row=='hurt':c.dot(hx+3,hy-2,EMBER[0],2,1)
    else:c.dot(hx+3,hy-3,eye,2,2);c.dot(hx+3,hy-3,EMBER[2],1,1)
    c.outline()
    if row=='defeat' and f>=4:
        c.fade([1,1,1,1,.8,.55,.3,.12][f])
        for i in range(f*2):c.put(AX-12+((i*7)%26)+bx,AY-2-((i*5)%4),ROOT_[2])
    return c.im

def sporemoth(row,f,n):
    c=Canvas();ph=2*pi*f/n
    # flap: 1 = wings raised high, 0 = level, -1 = swept below the body (the downstroke).
    flap=[1,.6,0,-.7,-1,-.4,.3,.8][f] if row in ('idle','walk') else 0
    y0=-26+[0,1,1,0,-1,-1,0,0][f%8];x0=0;tilt=0
    if row=='attack':x0=[0,-1,-2,2,5,6,4,1][f];y0=-26+[0,-1,-2,2,5,6,3,1][f];flap=[1,1,1,-1,-1,-.6,0,.6][f];tilt=1 if 3<=f<=5 else 0
    if row=='hurt':x0=[-2,-3,-2,-1][f];flap=[-.4,.8,-.4,.4][f]
    if row=='defeat':y0=-26+[0,3,7,12,17,21,23,24][f];flap=[.6,-1,.6,-1,.2,-.4,-.5,-.5][f];x0=[0,1,0,-1,0,1,1,1][f]
    def wing(dx,ramp,bias,mark):
        # Forewing: a broad blade from the thorax, its tip swinging with the flap; hindwing tucked behind.
        rx=x0+dx;ry=y0-1;span=15*(.3+.7*abs(flap));up=1 if flap>=0 else -1
        lean=int(3*(1-abs(flap)))
        tipx=rx-3-lean;tipy=ry-up*span
        fore=[(rx+3,ry),(rx+5,ry-up*4),(rx+4,tipy+up*2),(rx+1,tipy),(tipx-5,tipy+up*2),(tipx-7,tipy+up*5),(rx-4,ry)]
        hind=[(rx,ry+1),(rx-8,ry+1),(rx-11,ry+4),(rx-9,ry+8),(rx-4,ry+7),(rx-1,ry+4)]
        c.poly(hind,ramp,bias-.25);c.poly(fore,ramp,bias)
        if mark:
            # Bark bands across the forewing and an ember eye-spot near its tip.
            for k in (.35,.6):
                bx=rx+(tipx-rx)*k;by=ry+(tipy-ry)*k
                c.dot(int(bx)-1,int(by),WING[0],3,1)
            ex=int(rx+(tipx-rx)*.5);ey=int(ry+(tipy-ry)*.62)
            c.dot(ex,ey,EMBER[0],2,2);c.dot(ex,ey,EMBER[1],1,1)
    wing(2,WING[:3],-.3,False)
    # Furry body angled down to the tail, a round head and branching root antennae.
    for i in range(6):c.dot(x0-1-i,y0+i//2,ROOT_[2] if i%2 else ROOT_[1],3,2)
    ell(c,x0+1,y0,2.5,2.5,ROOT_,.15)
    ell(c,x0+4+tilt,y0-2,2,2,ROOT_,.25)
    c.dot(x0+5+tilt,y0-2,EMBER[1],1,1)
    c.limb([(x0+5+tilt,y0-4),(x0+7+tilt,y0-8),(x0+10+tilt,y0-10)],.8,.6,ROOT_)
    c.dot(x0+8+tilt,y0-10,ROOT_[3],1,1);c.dot(x0+6+tilt,y0-8,ROOT_[3],1,1)
    for i in range(3):c.dot(x0+1+i*2-2,y0+2,ROOT_[1],1,2+(i%2))
    wing(0,WING,0,True)
    c.outline()
    # Spores drift down from the wings: whole-pixel motes on a held fall.
    if row in ('idle','walk','attack'):
        for i in range(3 if row!='attack' else 6):
            k=(f+i*3)%8;sx=x0-6+((i*5)%9);sy=y0+5+k*2
            c.put(AX+sx,AY+sy,EMBER[1] if k<4 else EMBER[0])
    if row=='defeat' and f>=5:c.fade([1,1,1,1,1,.7,.4,.15][f])
    return c.im

def rootling(row,f,n):
    c=Canvas();ph=2*pi*f/n
    sway=0;bob=0;arm=0;lean=0;fall=0;step=[0,0,0]
    if row=='idle':sway=1 if f in (2,3,4) else 0;bob=1 if f in (3,4) else 0
    if row=='walk':s=sin(ph);step=[s*3,-s*3,s*2];bob=1 if abs(s)>.6 else 0;sway=int(round(s))
    if row=='attack':arm=[0,1,2,3,4,4,2,1][f];lean=[0,-1,-2,-1,3,4,2,0][f]
    if row=='hurt':lean=[-2,-3,-2,-1][f];bob=1
    if row=='defeat':fall=f
    bx=lean+sway;by=-12+bob
    # Root feet: a tangle of tendrils that shuffle as it walks.
    for i,dx in enumerate((-5,0,5)):
        st=step[i];c.limb([(bx+dx*.6,by+6),(bx+dx+st*.5,by+10),(bx+dx+st+(2 if dx>=0 else -2),-1)],1.6,.8,ROOT_)
        c.dot(bx+dx+st-1,-1,ROOT_[1],3,1)
    # Far arm behind the stump.
    c.limb([(bx-6,by-4),(bx-10,by+1),(bx-11,by+5)],1.4,.9,ROOT_[:3])
    # Stump body: a bark cylinder with vertical ridges, a cut top ring and moss on the shoulder.
    c.poly([(bx-7,by+7),(bx-8,by-6),(bx-6,by-11),(bx+6,by-11),(bx+8,by-6),(bx+7,by+7)],BARK)
    for k in (-5,-2,2,5):c.dot(bx+k,by-9,BARK[1],1,13 if k%2 else 12)
    c.dot(bx-5,by-11,BARK[4],10,1);c.dot(bx-4,by-12,hexc('#d9c39a'),8,1);c.dot(bx-2,by-12,BARK[3],4,1)
    ell(c,bx-6,by-9,2.5,1.5,MOSS,.2)
    # Face: two ember eyes deep in the bark and a split for a mouth.
    lit=EMBER[1] if not (row=='defeat' and f>=3) else BARK[1]
    if row=='hurt':c.dot(bx-2,by-5,EMBER[0],2,1);c.dot(bx+2,by-5,EMBER[0],2,1)
    else:c.dot(bx-3,by-7,THORN,3,3);c.dot(bx+1,by-7,THORN,3,3);c.dot(bx-2,by-6,lit,1,1);c.dot(bx+2,by-6,lit,1,1);c.dot(bx-2,by-7,EMBER[2],1,1) if lit==EMBER[1] else None
    c.dot(bx-2,by-2,THORN,5,1);c.dot(bx-1,by-1,THORN,2,1)
    # Twig crown and a single new leaf.
    for tx,h in ((-4,4),(-1,6),(3,5),(6,3)):c.limb([(bx+tx,by-12),(bx+tx+(1 if tx>0 else -1),by-12-h+sway)],.8,.6,ROOT_)
    c.dot(bx-2,by-19+sway,MOSS[2],3,2);c.dot(bx-1,by-19+sway,MOSS[3],1,1)
    # Near arm: a gnarled root that rises and slams forward.
    a=arm/4;sx,sy=bx+6,by-4
    if arm<=3:c.limb([(sx,sy),(sx+3+2*a,sy+2-10*a),(sx+5+3*a,sy+7-16*a)],1.7,1.0,ROOT_)
    else:
        c.limb([(sx,sy),(sx+7,sy+3),(sx+14,by+10)],1.7,1.0,ROOT_)
        for i in range(4):c.dot(sx+12+i*2-3,-2-(i%2),ROOT_[3] if i%2 else MOSS[2],2,1)
    c.outline()
    if row=='defeat':
        im=c.im.rotate([0,4,10,18,28,40,52,62][f],resample=Image.Resampling.NEAREST,center=(AX-6,AY))
        c.im=im;c.px=im.load();c.fade([1,1,1,1,.85,.6,.35,.12][f])
    return c.im

PAINTERS=dict(thornhound=thornhound,sporemoth=sporemoth,rootling=rootling)
def atlas(kind):
    sheet=Image.new('RGBA',(CW*8,CH*5))
    for r,(name,n) in enumerate(ROWS.items()):
        for f in range(n):sheet.alpha_composite(PAINTERS[kind](name,f,n),(f*CW,r*CH))
    return sheet
def preview(path):
    sheets=[atlas(k) for k in PAINTERS]
    out=Image.new('RGBA',(CW*8,CH*5*3),(58,74,56,255))
    for i,s in enumerate(sheets):out.alpha_composite(s,(0,i*CH*5))
    out.resize((out.width*2,out.height*2),Image.Resampling.NEAREST).save(path)
if __name__=='__main__':
    if '--preview' in sys.argv:preview(sys.argv[sys.argv.index('--preview')+1])
    elif '--write' in sys.argv:
        for k in PAINTERS:atlas(k).save(OUT/(k+'.png'),optimize=True)
    else:print(__doc__)
