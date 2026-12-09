"""The Crown (Sang Mahkota), Chapter III's boss in the Throne Hall (CHAPTER_III.md §3.7, STORY_OUTLINE.md lanjutan 14).

An unaging king, the same face as the three portraits in the Upper City (capital-art.js `portraits`): black hair to the
jaw, a pale, young, unlined face, a tall gold crown with a red stone, a maroon robe under an ivory ermine mantle with a
gold lily collar, a long maroon cape lined in ivory, and a gold lily-staff with a lit stone in its bloom. He is drawn
about twice Najwa's height (crown top 58 px over the foot line), the scale of a boss, with her chibi head-to-body
proportion stretched toward an adult's.

One atlas, cells of 112x112 px, feet at (52, 104), facing right; crown.js flips it and adds the light (aura, the chest
lily, the drain streams, the staff's glow) and every effect. Rows and frames:

  idle 8    standing tall, the cape and hem rippling on a held step, a slow breath
  glide 8   leaning into a glide: he does not walk, the hem trails behind him
  slash 8   the staff drawn back over the crown (0-3), swept down and forward (4-5, a smear of gold), recovered (6-7)
  cast 8    the staff lifted high over the crown and the free hand opened, for the register seals and the summons
  drain 6   arms opened wide and the chest thrown forward: what she gives him runs out through the conduits
  hurt 4    struck: thrown back on his heels, the head turned away
  kneel 8   the decisive blow: he folds onto one knee and leans on the staff, the crown knocked crooked
  chained 4 kneeling in the givers' shackles, the staff gone, the head bowed (the prison, palacePrison)
  fallen 4  after the decisive blow: the staff shattered, one hand on the raised knee, the other braced on the floor

Painted the pixelcore way, as the Chapter II-III creatures: lit polygons and discs (key light from the upper left), a
one-pixel ink edge outside the shape, clusters of two pixels or more, whole-pixel motion in held steps.

  python3 tools/paint_crown.py --preview OUT.png   # contact sheet at 3x on a dark ground, nothing written
  python3 tools/paint_crown.py --write             # dist/assets/bosses/crown.png
"""
from PIL import Image, ImageDraw
from math import sin, cos, pi, hypot
from pathlib import Path
import sys
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'dist'/'assets'/'bosses'/'crown.png'
CW,CH,AX,AY=112,112,52,104
ROWS=dict(idle=8,glide=8,slash=8,cast=8,drain=6,hurt=4,kneel=8,chained=4,fallen=4)
def hexc(h,a=255):h=h.lstrip('#');return (int(h[0:2],16),int(h[2:4],16),int(h[4:6],16),a)
INK=hexc('#140c0e')
SKIN=[hexc(c) for c in ['#9a6a5a','#c4a080','#d8b898','#ecd2b4','#f6e2c8']]
HAIR=[hexc(c) for c in ['#0c080a','#1a1416','#2a2028','#3e3242']]
GOLD=[hexc(c) for c in ['#4a3412','#7a5a24','#b8923e','#e0bd6a','#fff0b0']]
MAROON=[hexc(c) for c in ['#2a0a10','#4a161c','#6a2228','#8a3036','#a8484a']]
IVORY=[hexc(c) for c in ['#8f7c5c','#b8a680','#d8c8a4','#eee2c6','#fffaf0']]
LINING=[hexc(c) for c in ['#6a5a40','#9a8a66','#c4b48e','#ddd0ae']]
DARK=[hexc(c) for c in ['#141616','#1e2220','#2a2e2c','#3a3e3a']]
JEWEL=[hexc('#7a1410'),hexc('#c8302a'),hexc('#ff7a5a'),hexc('#ffd8c0')]
IRON=[hexc(c) for c in ['#1e1c1e','#3a383c','#5e5a60','#8a868c']]
LIGHT=(-.45,-.9)

def ramp_at(ramp,k):return ramp[max(0,min(len(ramp)-1,int(round((k*.5+.5)*(len(ramp)-1)))))]

class Canvas:
    def __init__(s):s.im=Image.new('RGBA',(CW,CH));s.px=s.im.load()
    def put(s,x,y,c):
        x,y=int(round(x)),int(round(y))
        if 0<=x<CW and 0<=y<CH:s.px[x,y]=c
    def dot(s,x,y,c,w=1,h=1):
        for j in range(int(h)):
            for i in range(int(w)):s.put(AX+x+i,AY+y+j,c)
    def poly(s,points,ramp,bias=0,lit=.8):
        mask=Image.new('L',(CW,CH));ImageDraw.Draw(mask).polygon([(AX+x,AY+y) for x,y in points],fill=255)
        bb=mask.getbbox()
        if not bb:return
        m=mask.load();cy=(bb[1]+bb[3])/2;h=max(1,(bb[3]-bb[1])/2);cx=(bb[0]+bb[2])/2;w=max(1,(bb[2]-bb[0])/2)
        for y in range(bb[1],bb[3]):
            for x in range(bb[0],bb[2]):
                if m[x,y]:s.px[x,y]=ramp_at(ramp,-((x-cx)/w*LIGHT[0]+(y-cy)/h*LIGHT[1])*lit+bias)
    def ellipse(s,cx,cy,rx,ry,ramp,bias=0):
        cx+=AX;cy+=AY
        for y in range(int(cy-ry-1),int(cy+ry+2)):
            for x in range(int(cx-rx-1),int(cx+rx+2)):
                u,v=(x+.5-cx)/rx,(y+.5-cy)/ry
                if u*u+v*v>1:continue
                s.put(x,y,ramp_at(ramp,-(u*LIGHT[0]+v*LIGHT[1])*.9+bias))
    # a limb: discs tapering from w0 to w1, lit along the top edge
    def limb(s,pts,w0,w1,ramp,top=2,under=1):
        segs=list(zip(pts,pts[1:]));total=sum(hypot(b[0]-a[0],b[1]-a[1]) for a,b in segs) or 1;done=0
        for a,b in segs:
            L=hypot(b[0]-a[0],b[1]-a[1]);n=max(1,int(L*2))
            for i in range(n+1):
                t=i/n;x=a[0]+(b[0]-a[0])*t;y=a[1]+(b[1]-a[1])*t;r=w0+(w1-w0)*(done+L*t)/total
                R=int(r)+1
                for dy in range(-R,R+1):
                    for dx in range(-R,R+1):
                        if dx*dx+dy*dy<=r*r+.2:
                            up=dy<0 or (dy==0 and dx<0)
                            s.put(AX+x+dx,AY+y+dy,ramp[min(len(ramp)-1,top if up else under)])
            done+=L
    def line(s,a,b,c,w=1):
        L=hypot(b[0]-a[0],b[1]-a[1]);n=max(1,int(L*2))
        for i in range(n+1):
            t=i/n;s.dot(round(a[0]+(b[0]-a[0])*t),round(a[1]+(b[1]-a[1])*t),c,w,w)
    def outline(s):
        src=s.im.copy();p=src.load()
        for y in range(CH):
            for x in range(CW):
                if p[x,y][3]==0 and any(0<=x+dx<CW and 0<=y+dy<CH and p[x+dx,y+dy][3]>0 and p[x+dx,y+dy]!=INK for dx,dy in ((1,0),(-1,0),(0,1),(0,-1))):s.px[x,y]=INK

def lily(c,x,y,big=False,lit=True):
    """The gold lily of the kingdom: a centre petal, two curled side petals, a band and a stone."""
    G=GOLD
    if big:
        c.poly([(x-1,y-9),(x+1,y-9),(x+2,y-4),(x,y-1),(x-2,y-4)],G,.2)
        c.poly([(x-2,y-3),(x-6,y-7),(x-8,y-5),(x-6,y-1),(x-2,y)],G,.1)
        c.poly([(x+2,y-3),(x+6,y-7),(x+8,y-5),(x+6,y-1),(x+2,y)],G,0)
        c.dot(x-7,y-7,G[3],2,1);c.dot(x+6,y-7,G[2],2,1)
        c.dot(x-4,y,G[1],9,2);c.dot(x-4,y,G[3],9,1);c.dot(x-1,y+2,G[2],3,2)
        c.dot(x-1,y-5,JEWEL[1],3,3);c.dot(x-1,y-5,JEWEL[2] if lit else JEWEL[1],2,1);c.dot(x,y-9,G[4],1,2)
    else:
        c.dot(x,y-4,G[3],1,4);c.dot(x-1,y-3,G[3],3,1);c.dot(x-2,y-2,G[2],1,2);c.dot(x+2,y-2,G[2],1,2);c.dot(x-2,y,G[2],5,1);c.dot(x-1,y+1,G[1],3,1);c.dot(x,y-4,G[4],1,1)

def staff(c,hand,a,length=50,grip=.62,lit=True):
    """The lily-staff held at `hand`, turned `a` radians from upright (positive leans forward)."""
    dx,dy=sin(a),-cos(a);hx,hy=hand
    top=(hx+dx*length*grip,hy+dy*length*grip);bot=(hx-dx*length*(1-grip),hy-dy*length*(1-grip))
    c.limb([bot,top],1.0,1.0,GOLD,top=3,under=1)
    # a gold ferrule at the foot and two bands under the bloom
    c.dot(round(bot[0])-1,round(bot[1])-1,GOLD[3],2,2)
    for k in (3,6):c.dot(round(top[0]-dx*k)-1,round(top[1]-dy*k),GOLD[4] if k==3 else GOLD[2],3,1)
    lily(c,round(top[0]+dx*1),round(top[1]+dy*1),True,lit)
    return top

def head(c,x,y,turn=0,bow=0,tilt=0,crown=True,crooked=0):
    """Head over the neck at (x, y = chin). `turn` looks away (hurt), `bow` lowers the eyes, `crooked` knocks the crown."""
    hy=y-13
    # hair behind: a straight black bob to the jaw, its back edge falling onto the mantle
    c.poly([(x-7,hy+1),(x-8,hy+7),(x-7,hy+13),(x-3,hy+14),(x,hy+6),(x-1,hy)],HAIR,.05)
    # face: a pale, unlined oval turned three-quarters toward the front
    c.poly([(x-3,hy+1),(x+5,hy),(x+7,hy+4),(x+7,hy+9),(x+5,hy+12),(x+1,hy+13),(x-3,hy+11)],SKIN,.4,.55)
    c.dot(x-2,hy+10,SKIN[1],3,2);c.dot(x+6,hy+5,SKIN[4],1,2)
    # ear, then the fringe swept across the brow toward the front, with a cool sheen
    c.dot(x-2,hy+6,SKIN[1],2,3);c.dot(x-1,hy+7,SKIN[0],1,1)
    c.poly([(x-6,hy-2),(x+3,hy-3),(x+8,hy),(x+8,hy+3),(x+5,hy+2),(x+2,hy+4),(x,hy+2),(x-3,hy+5),(x-6,hy+4)],HAIR,.2)
    c.dot(x-1,hy-2,HAIR[3],5,1);c.dot(x+5,hy-1,HAIR[3],2,1);c.dot(x-6,hy+5,HAIR[2],1,6)
    # the eye: level and dark with a gold glint; half shut when he bows; squeezed when struck
    ey=hy+6
    if turn:c.dot(x+2,ey,HAIR[1],3,1);c.dot(x+2,ey-1,SKIN[1],3,1)
    elif bow:c.dot(x+2,ey+bow,HAIR[1],3,1);c.dot(x+2,ey+bow-1,SKIN[1],3,1)
    else:
        c.dot(x+2,ey-1,HAIR[1],4,1);c.dot(x+2,ey,HAIR[0],3,2);c.dot(x+3,ey,GOLD[3],1,1);c.dot(x+5,ey+1,SKIN[1],1,1)
    # nose at the cheek's edge, a thin mouth that does not smile
    c.dot(x+7,ey+1,SKIN[1],1,2);c.dot(x+3,hy+10,MAROON[2] if not turn else MAROON[3],3,1)
    if turn:c.dot(x+3,hy+10,MAROON[3],3,2)
    if crown:
        cx=x+1+crooked;cy=hy-2-(1 if crooked else 0)
        # a gold crown: a deep band with a red stone, five points, the centre one a small lily
        c.poly([(cx-7,cy+1),(cx+7,cy+1-crooked//2),(cx+7,cy-3-crooked//2),(cx-7,cy-3)],GOLD,.25)
        for k,h in ((-7,3),(-4,4),(3,4),(6,3)):
            c.dot(cx+k,cy-3-h,GOLD[2],2,h);c.dot(cx+k,cy-3-h,GOLD[3],1,h);c.dot(cx+k,cy-4-h,GOLD[4],2,1)
        c.dot(cx-1,cy-8,GOLD[3],2,5);c.dot(cx-3,cy-6,GOLD[2],1,3);c.dot(cx+2,cy-6,GOLD[2],1,3);c.dot(cx-1,cy-9,GOLD[4],2,1)
        c.dot(cx-2,cy-2,JEWEL[1],4,2);c.dot(cx-2,cy-2,JEWEL[2],2,1)
        c.dot(cx-6,cy-1,GOLD[4],1,1);c.dot(cx+5,cy-1,GOLD[4],1,1)
        c.dot(cx-7,cy+1,GOLD[1],15,1)

def sleeve(c,sh,hand,ramp=MAROON,open_=False,cuffs=True):
    """A bell sleeve from the shoulder to the wrist, an ivory cuff, and the hand."""
    hx,hy=hand;mx,my=(sh[0]+hx)/2,(sh[1]+hy)/2+1.5
    c.limb([sh,(mx,my),(hx,hy)],2.4,3.0,ramp[1:],top=2,under=0)
    if cuffs:c.ellipse(hx,hy,2.4,2.4,IVORY,.2)
    c.ellipse(hx+(1 if hx>=sh[0] else -1),hy+1.5,1.9,1.9,SKIN,.25)
    if open_:
        for k in (-1,0,1):c.dot(round(hx)+k,round(hy)-2-abs(k==0),SKIN[3] if k<1 else SKIN[2],1,2)
    c.dot(round(hx),round(hy)+2,GOLD[3],1,1)

def body(c,pose):
    """One frame from a pose: lean, bob, kneel, the hem and cape ripples, the two hands, the staff and the head."""
    P=dict(lean=0,bob=0,kneel=0,hem=0,cape=0,trail=0,front=(11,-30),back=(-10,-26),open_=False,staff_a=.08,staff_hand=None,
           head=dict(),smear=None,chain=False,staff_on=True,chest=0)
    P.update(pose)
    L=P['lean'];K=P['kneel']>=.5;by=-P['bob']+(15 if K else 0)
    sx=L;sy=-38+by
    ct=P['cape'];tr=P['trail'];hem=P['hem']
    # --- the cape, behind everything: maroon outside, the ivory lining turned out along its trailing edge
    if not K:
        cape=[(sx-7,sy),(sx-13-tr*.3,sy+8),(sx-17-tr*.6+ct,sy+22),(sx-22-tr+ct*1.6,-1),(sx-9-tr*.4+ct*.5,-1),(sx-6,sy+10)]
        lin=[cape[1],cape[2],cape[3]]
    else:
        cape=[(sx-7,sy),(sx-14,sy+7),(sx-24+ct,-5),(sx-30+ct,-1),(sx-4,-1),(sx-5,sy+10)]
        lin=[cape[1],cape[2],cape[3]]
    c.poly(cape,MAROON,-.25)
    for (a,b) in zip(lin,lin[1:]):c.line((a[0]-1,a[1]),(b[0]-1,b[1]),LINING[2]);c.line(a,b,LINING[1])
    c.line((cape[3][0],-1),(cape[4][0],-1),GOLD[2])
    # --- the back arm, behind the robe
    bx,bya=P['back'];bx+=L;bya+=by
    sleeve(c,(sx-7,sy+3),(bx,bya),MAROON,P['open_'])
    # --- the robe
    if not K:
        robe=[(sx-8,sy+3),(sx+8,sy+3),(sx+8,sy+14),(L+13+hem,-1),(L-13+hem-tr,-1),(sx-8,sy+14)]
        c.poly(robe,MAROON,.08)
        c.poly([(sx,sy+6),(sx+4,sy+6),(L+7+hem,-2),(L-2+hem,-2)],IVORY,.25)
        c.line((sx,sy+6),(L-2+hem,-2),GOLD[2]);c.line((sx+4,sy+6),(L+7+hem,-2),GOLD[1])
        for k in range(sy+18,-4,5):c.dot(round(L+2+hem*.6+(k-sy)*.08),k,GOLD[3],2,1)
        c.line((L-13+hem-tr,-2),(L+13+hem,-2),GOLD[2]);c.line((L-12+hem-tr,-3),(L+12+hem,-3),GOLD[3])
        c.line((sx-5,sy+15),(L-9+hem-tr*.6,-4),MAROON[1]);c.line((sx+7,sy+15),(L+10+hem,-4),MAROON[2]);c.line((sx-2,sy+16),(L-4+hem,-4),MAROON[3])
        c.dot(L+8+hem,-1,DARK[2],4,1);c.dot(L+9+hem,-1,GOLD[2],2,1)
    else:
        # kneeling: the back knee on the floor, the front knee raised, the skirt pooled round both
        c.poly([(sx-8,sy+3),(sx+8,sy+3),(sx+9,sy+12),(L+19,-5),(L+20,-1),(L-16,-1),(sx-11,sy+13)],MAROON,.05)
        c.ellipse(L+11,-9,7,4.5,MAROON,.35)
        c.poly([(L+15,-9),(L+19,-9),(L+20,-1),(L+15,-1)],MAROON,.1)
        c.poly([(sx,sy+6),(sx+4,sy+6),(sx+7,sy+13),(sx+2,sy+13)],IVORY,.25)
        c.line((L-16,-2),(L+20,-2),GOLD[2]);c.line((L-15,-3),(L+19,-3),GOLD[3])
        c.dot(L+16,-1,DARK[2],5,1)
    # a gold sash with a lily clasp
    c.dot(sx-8,sy+13,GOLD[1],17,2);c.dot(sx-8,sy+13,GOLD[3],17,1);c.dot(sx+1,sy+12,GOLD[4],3,3);c.dot(sx+2,sy+13,JEWEL[1],1,1)
    # --- the mantle: ivory ermine across both shoulders, black tails through it, the gold lily collar
    c.poly([(sx-12,sy+3),(sx-8,sy-2),(sx+8,sy-2),(sx+12,sy+3),(sx+10,sy+9),(sx+3,sy+11),(sx-3,sy+11),(sx-11,sy+9)],IVORY,.3)
    for ex,ey in ((-8,3),(-4,7),(4,4),(8,6),(0,2),(-1,8)):c.dot(sx+ex,sy+ey,HAIR[1],1,2)
    c.dot(sx-7,sy-2,GOLD[2],15,1);c.dot(sx-3,sy-1,GOLD[3],7,1)
    lily(c,sx+1,sy+6)
    if P['chest']:c.dot(sx,sy+3,GOLD[4],3,2)
    # --- the head
    hd=dict(P['head']);head(c,sx+1+hd.pop('dx',0),sy-1+hd.pop('dy',0),**hd)
    # --- the front arm with the staff, or both wrists in the givers' shackles
    fx,fy=P['front'];fx+=L;fy+=by
    if P['chain']:
        for hx,hy in ((fx-5,fy+1),(fx,fy)):
            sleeve(c,(sx+5,sy+3),(hx,hy),MAROON,cuffs=False)
            c.dot(round(hx)-2,round(hy)-1,IRON[1],5,4);c.dot(round(hx)-2,round(hy)-1,IRON[3],5,1);c.dot(round(hx)-2,round(hy)+2,IRON[0],5,1)
        cx0,cy0=fx-2,fy+3
        for k in range(0,int(-cy0)-1,2):c.dot(round(cx0+k*.3),round(cy0+k),IRON[2 if (k//2)%2 else 3],2,2)
        rx=round(cx0-cy0*.3);c.dot(rx-3,-3,IRON[1],7,3);c.dot(rx-3,-3,IRON[3],7,1);c.dot(rx-1,-2,IRON[0],3,1)
        return
    if P['staff_on']:staff(c,P['staff_hand'] or (fx,fy),P['staff_a'])
    sleeve(c,(sx+7,sy+3),(fx,fy),MAROON)
    c.dot(round(fx)-1,round(fy)-2,GOLD[2],3,1)
    if P['smear']:
        (ox,oy),r,a0,a1=P['smear']
        for i in range(28):
            t=i/27;a=a0+(a1-a0)*t;x=ox+L+sin(a)*r;y=oy+by-cos(a)*r
            c.dot(round(x),round(y),GOLD[4] if t>.6 else GOLD[3] if t>.3 else GOLD[2],2,2)
            if t>.45:c.dot(round(ox+L+sin(a)*(r-3)),round(oy+by-cos(a)*(r-3)),GOLD[3],2,1)

def frame(row,f,n):
    c=Canvas();ph=2*pi*f/n;step=f%4
    rip=[0,1,1,0,-1,-1,0,0][f%8]
    if row=='idle':
        body(c,dict(bob=1 if f in (2,3,4,5) else 0,hem=[0,0,1,1,0,0,-1,-1][f],cape=rip,staff_a=.08))
    elif row=='glide':
        body(c,dict(lean=2,bob=[0,1,2,1,0,1,2,1][f],hem=-2+[0,1,0,-1,0,1,0,-1][f],trail=4,cape=rip-1,front=(11,-29),back=(-10,-24),staff_a=.3))
    elif row=='slash':
        # the staff drawn back over the crown, then swept down through the front, then let settle
        A=[.08,-.7,-1.5,-2.0,1.0,1.7,1.3,.5][f]
        hand=[(10,-30),(6,-38),(2,-44),(0,-46),(15,-32),(16,-26),(14,-27),(11,-29)][f]
        lean=[0,-1,-2,-3,3,5,3,1][f]
        sm=None
        if f==4:sm=((6,-36),30,-1.4,1.0)
        if f==5:sm=((8,-32),32,-.6,1.7)
        body(c,dict(lean=lean,hem=[0,0,-1,-1,2,3,2,1][f],cape=[0,1,2,2,-2,-3,-2,-1][f],front=hand,staff_a=A,smear=sm,
                    back=[(-9,-26),(-10,-28),(-11,-30),(-11,-30),(-12,-24),(-12,-22),(-11,-24),(-10,-25)][f],
                    head=dict(dx=[0,0,-1,-1,1,1,1,0][f])))
    elif row=='cast':
        k=[0,.4,.8,1,1,1,1,.6][f]
        hand=(10-2*k,-30-16*k)
        body(c,dict(lean=round(-1*k),bob=round(2*k)+(1 if f in (3,5) else 0),hem=[0,0,0,1,1,0,0,0][f],cape=rip+round(2*k),front=hand,staff_a=.08-.1*k,
                    back=(-9-3*k,-26-14*k),open_=k>.5,chest=k>.9,head=dict(dy=-round(k))))
    elif row=='drain':
        k=[.3,.7,1,1,1,.6][f]
        body(c,dict(lean=-round(2*k),bob=1,hem=[0,1,1,1,0,0][f],cape=2+rip,front=(13+4*k,-30+2*k),staff_a=.08+.6*k,
                    back=(-12-5*k,-30+1*k),open_=True,chest=True,head=dict(dy=-1,dx=-round(k))))
    elif row=='hurt':
        body(c,dict(lean=[-3,-4,-3,-1][f],bob=0,hem=[2,3,2,1][f],cape=[2,3,2,1][f],front=(7,-28),back=(-12,-22),staff_a=-.25,head=dict(turn=1 if f<3 else 0,dx=-1)))
    elif row=='kneel':
        K=[0,.2,.45,.7,1,1,1,1][f]
        if K<.5:
            body(c,dict(lean=-2,bob=-round(K*14),kneel=0,hem=2,cape=2,front=(10,-26),back=(-11,-22),staff_a=.3,head=dict(turn=1,dx=-1)))
        else:
            # leaning on the planted staff, the crown knocked askew, the head low
            body(c,dict(lean=-1+[0,0,0,0,1,1,0,0][f],bob=0,kneel=K,cape=0,front=(12,-30),staff_hand=(13,-31),staff_a=.05,back=(-10,-24),
                        head=dict(bow=1,dx=1,dy=[0,0,0,1,2,2,2,2][f],crooked=2)))
    elif row=='chained':
        body(c,dict(kneel=1,bob=-(1 if f in (1,2) else 0),cape=0,front=(12,-24),chain=True,staff_on=False,back=(-10,-24),
                    head=dict(bow=1,dy=3,dx=1,crooked=0)))
    elif row=='fallen':
        body(c,dict(kneel=1,bob=-(1 if f in (1,2) else 0),cape=0,front=(15,-18),back=(-9,-19),staff_on=False,
                    head=dict(bow=1,dy=2+(1 if f in (1,2) else 0),dx=1,crooked=2)))
    c.outline()
    return c.im

def atlas():
    sheet=Image.new('RGBA',(CW*8,CH*len(ROWS)))
    for r,(name,n) in enumerate(ROWS.items()):
        for f in range(n):sheet.alpha_composite(frame(name,f,n),(f*CW,r*CH))
    return sheet
def preview(path):
    s=atlas();out=Image.new('RGBA',s.size,(44,40,48,255));out.alpha_composite(s)
    out.resize((out.width*2,out.height*2),Image.Resampling.NEAREST).save(path)
if __name__=='__main__':
    if '--preview' in sys.argv:preview(sys.argv[sys.argv.index('--preview')+1])
    elif '--write' in sys.argv:OUT.parent.mkdir(parents=True,exist_ok=True);atlas().save(OUT,optimize=True)
    else:print(__doc__)
