"""Original transparent sprite plates, authored from the two supplied visual references."""
from PIL import Image, ImageDraw
from math import sin, cos, pi, hypot
from pathlib import Path
from collections import OrderedDict
import sys
DEST=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path(__file__).resolve().parents[1]/'dist'/'assets'
WORK=Path(sys.argv[2]).resolve() if len(sys.argv)>2 else None
CW, CH, AX, AY=80,56,39,51
STATES=OrderedDict(idle=8,walk=8,run=8,jump=4,fall=4,land=4,sit=8,talk=8,hurt=4,light=8,heavy=10,guard=6,dodge=8,defeat=8)
CREATURE_STATES=OrderedDict(idle=8,walk=8,attack=8,hurt=4,defeat=8)
# Deep brown outline, five steps in hair, skin and textile ramps.
NAJWA=dict(ink='#302526', dark='#472b2c', hair='#693a34', mid='#894a3d', light='#a65d48', glint='#cc8063',
 skinDark='#b67457',skin='#e7ae88',skinLight='#f4cf9f', ivory='#efe1b9',ivoryDark='#ae9978',ivoryMid='#d5c49f',
 coat='#e6d8ad',coatDark='#a38c69', trim='#6e4c38',lower='#454745',lowDark='#333537',lowLight='#626057',
 boot='#513d32', bootLight='#766043',metal='#d0ccab', metalDark='#7b827c')
DAFFA=NAJWA|dict(ink='#292328',dark='#38282b',hair='#573333',mid='#74403a',light='#925244',glint='#ac6853',
 coat='#866953',coatDark='#584739',trim='#ac8665',lower='#414044',lowDark='#302f34',lowLight='#5a5355',boot='#332d2c',bootLight='#53423a')
HEALER=NAJWA|dict(dark='#4d4642',hair='#7a7161',mid='#988e76',light='#b5a98d',glint='#d6c5a5',
 coat='#83927a',coatDark='#4d655b',ivory='#d5c9a8',ivoryMid='#a69e84',lower='#726458',lowDark='#48433d',lowLight='#92816a',trim='#bcad88')
EDRIN=DAFFA|dict(dark='#493d38',hair='#827966',mid='#a59a84',light='#c6b799',glint='#d7c6a5',coat='#76745c',coatDark='#4e5248',trim='#b7a076',lower='#534c46')
GIRL=NAJWA|dict(coat='#c39c89',coatDark='#996f65',ivory='#d8ba9b',ivoryMid='#bb9680',lower='#846d66',lowDark='#5c4d4e',lowLight='#a18477')
VILLAGER=DAFFA|dict(coat='#8b7660',coatDark='#625347',trim='#b9a585',lower='#586356',lowDark='#39483f')
PALETTES=dict(najwa=NAJWA,daffa=DAFFA,healer=HEALER,edrin=EDRIN,girl=GIRL,villager=VILLAGER)

class Painter:
    def __init__(self,size=(CW,CH),anchor=(AX,AY)):
        self.im=Image.new('RGBA',size,(0,0,0,0)); self.d=ImageDraw.Draw(self.im); self.base=anchor; self.shift=(0,0)
    def xy(self,pts): return [(round(x+self.base[0]+self.shift[0]),round(y+self.base[1]+self.shift[1])) for x,y in pts]
    def poly(self,c,*pts): self.d.polygon(self.xy(pts),fill=c)
    def line(self,c,*pts,w=1): self.d.line(self.xy(pts),fill=c,width=w,joint='curve')
    def pixel(self,c,x,y): self.d.point(self.xy([(x,y)])[0],fill=c)
    def ellipse(self,c,x1,y1,x2,y2): self.d.ellipse(self.xy([(x1,y1),(x2,y2)]),fill=c)
    def rect(self,c,x1,y1,x2,y2): self.d.rectangle(self.xy([(x1,y1),(x2,y2)]),fill=c)

def head(p, c, female, frame, blink, speak, longhair, sway=0, adult=''):
    P,L,E,R,D=p.poly,p.line,p.ellipse,p.rect,p.pixel
    ink,dark,hair,mid,light,gleam=(c[k] for k in ['ink','dark','hair','mid','light','glint'])
    if longhair: # Long auburn fall and reverse-S curls down the back.
        P(dark,(-5,-35),(-9,-33),(-11,-28),(-10,-25),(-12+sway,-21),(-11+sway,-18),(-12+sway,-15),(-10+sway,-13),(-11+sway,-11),(-8+sway,-12),(-7,-10),(-4,-13),(-2,-20),(0,-32))
        P(hair,(-6,-34),(-9,-31),(-9,-27),(-8,-24),(-10+sway,-21),(-9+sway,-18),(-11+sway,-15),(-9+sway,-14),(-7,-16),(-6,-20),(-4,-23),(-4,-30))
        L(mid,(-7,-30),(-8,-28),(-7,-25),(-8,-23));L(mid,(-10+sway,-19),(-8+sway,-20),(-7,-22));L(mid,(-10+sway,-15),(-8,-16))
    # Ear and cheek including the jaw in its own shaded cluster.
    P(c['skinDark'],(-7,-32),(-3,-35),(4,-35),(8,-31),(7,-28),(8,-25),(6,-24),(6,-22),(2,-20),(-2,-21),(-5,-24),(-7,-25))
    P(c['skin'],(-6,-31),(-3,-34),(4,-34),(7,-31),(6,-28),(7,-25),(5,-25),(5,-23),(2,-22),(-2,-22),(-4,-24),(-4,-27),(-6,-27))
    P(c['skinLight'],(1,-32),(5,-32),(6,-30),(6,-27),(4,-27),(4,-24),(1,-23),(-1,-24),(-1,-29))
    D(c['skinLight'],7,-25)
    E(c['skin'],-7,-28,-4,-25)
    D(c['skinDark'],-5,-26)
    if female:
        # Crown, angled heavy fringe and side locks frame her face.
        P(dark,(-9,-32),(-8,-36),(-6,-38),(-3,-39),(-1,-40),(4,-40),(6,-39),(7,-38),(8,-36),(9,-34),(9,-31),(8,-30),(9,-28),(8,-25),(8,-22),(6,-21),(6,-24),(6,-28),(4,-31),(2,-28),(0,-27),(-2,-26),(-3,-28),(-5,-26),(-6,-24),(-8,-26))
        P(mid,(-9,-32),(-7,-36),(-5,-37),(-3,-39),(2,-39),(3,-38),(5,-38),(7,-36),(8,-33),(6,-32),(5,-34),(4,-32),(2,-30),(0,-30),(-2,-28),(-3,-30),(-6,-27),(-8,-29))
        P(hair,(-8,-31),(-6,-33),(-5,-32),(-3,-34),(-2,-32),(0,-34),(1,-34),(-1,-30),(-4,-27),(-5,-28),(-6,-26),(-8,-27))
        P(light,(-7,-34),(-6,-36),(-4,-37),(-3,-38),(0,-38),(-2,-36),(-3,-34),(-5,-34),(-6,-32))
        P(light,(2,-37),(4,-37),(5,-36),(3,-35),(2,-33),(1,-33))
        D(gleam,-3,-37);D(gleam,3,-36)
        # A small lock hangs in front of right shoulder.
        P(hair,(7,-31),(8,-30),(7,-27),(8,-25),(8,-22),(7,-20),(6,-21),(6,-24))
        L(mid,(7,-28),(7,-26),(8,-24))
    else:
        # Spiky, uncombed cut with the silhouette and forelock of Daffa's strip.
        P(dark,(-11,-31),(-9,-34),(-11,-34),(-7,-36),(-8,-37),(-4,-38),(-3,-40),(0,-39),(3,-41),(5,-39),(7,-39),(7,-37),(9,-36),(10,-33),(11,-32),(9,-31),(8,-29),(7,-29),(6,-27),(5,-26),(5,-30),(3,-29),(1,-28),(0,-30),(-2,-28),(-3,-29),(-4,-26),(-6,-25),(-5,-23),(-7,-24),(-8,-22),(-9,-25),(-10,-26),(-9,-28),(-11,-28))
        P(mid,(-10,-33),(-7,-35),(-8,-35),(-5,-37),(-3,-37),(-2,-39),(0,-38),(3,-40),(5,-38),(7,-38),(6,-36),(8,-36),(9,-33),(8,-32),(7,-33),(5,-30),(5,-32),(3,-31),(2,-30),(2,-32),(0,-31),(-3,-29),(-3,-31),(-5,-28),(-7,-27),(-6,-29),(-9,-28),(-8,-31))
        P(hair,(-10,-29),(-7,-32),(-6,-32),(-4,-35),(-5,-32),(-3,-33),(-4,-30),(-6,-28),(-7,-26),(-8,-25),(-8,-27))
        P(light,(-6,-35),(-4,-36),(-2,-38),(0,-38),(-2,-36),(-3,-34),(-5,-34),(-7,-32))
        P(light,(1,-37),(3,-39),(4,-38),(4,-36),(2,-34),(1,-33),(2,-36))
        D(gleam,-2,-37);D(gleam,3,-37)
    if adult=='healer':
        E(c['dark'],-12,-34,-5,-27)
        E(c['hair'],-11,-33,-7,-29)
        L(c['light'],(-10,-31),(-9,-32),(-8,-32))
    elif adult=='edrin':
        # His soft batik cap has a folded brim and a narrow woven diamond.
        P('#46463f',(-10,-33),(-8,-37),(-6,-39),(-1,-40),(3,-40),(7,-38),(9,-35),(9,-32),(4,-34),(0,-33),(-6,-31))
        P('#807458',(-9,-34),(-7,-37),(-4,-39),(2,-39),(6,-38),(7,-36),(3,-36),(-1,-35),(-6,-33))
        L('#b2986d',(-8,-33),(-3,-35),(3,-36),(7,-35))
        L('#645b48',(-5,-37),(-3,-38),(-1,-37),(-3,-36),(-5,-37))
    eyeX=2
    if blink:
        L(ink,(eyeX,-26),(eyeX+1,-26)); D(dark,6,-27)
    else:
        R(ink,eyeX,-28,eyeX+1,-26);D(c['hair'],eyeX+1,-26);D('#f7dbb0',eyeX,-28)
        L(ink,(6,-28),(6,-27))
    D(c['skinDark'],4,-23)
    if speak:R('#965c4b',3,-23,4,-22)
    if adult=='edrin':
        P(c['mid'],(-2,-24),(1,-23),(3,-24),(6,-24),(6,-22),(4,-20),(1,-19),(-1,-21))
        L(c['light'],(0,-23),(2,-22),(4,-23));D(c['glint'],2,-21)
        L('#aa9569',(-3,-28),(0,-28),(0,-26),(1,-25),(3,-25),(4,-26),(4,-28),(6,-28))
        D('#dbcfaa',1,-26)
    if adult=='healer':
        P(c['ivoryMid'],(-9,-33),(-7,-36),(-2,-38),(2,-38),(5,-37),(6,-35),(3,-36),(-1,-36),(-6,-34),(-8,-32))
        P(c['ivory'],(-7,-35),(-3,-38),(1,-38),(2,-37),(-3,-36))

def legs(p,c,hip,ankle,knee,far,skirt):
    x,y=hip;kx,ky=knee;ax,ay=ankle
    ink=c['ink'];shade=c['lowDark'] if far else c['lower'];lit=c['lower'] if far else c['lowLight']
    p.line(ink,(x,y),(kx,ky),(ax,ay-2),w=5)
    if skirt:
        p.line(c['skinDark'] if far else c['skin'],(x,y),(kx,ky),(ax,ay-3),w=3)
        p.line(c['ivoryDark'] if far else c['ivoryMid'],(ax,ay-4),(ax,ay-3),w=3)
    else:
        p.line(shade,(x,y),(kx,ky),(ax,ay-2),w=4)
        p.line(lit,(x-1,y),(kx-1,ky),(ax-1,ay-4))
    p.poly(ink,(ax-2,ay-4),(ax+1,ay-4),(ax+1,ay-2),(ax+3,ay-1),(ax+3,ay),(ax-2,ay))
    p.poly(c['boot'],(ax-1,ay-4),(ax+1,ay-4),(ax+1,ay-2),(ax+2,ay-1),(ax-1,ay-1))
    p.pixel(c['bootLight'],ax,ay-3)

def arm(p,c,shoulder,elbow,hand,far,female):
    sx,sy=shoulder;ex,ey=elbow;hx,hy=hand
    p.line(c['ink'],(sx,sy),(ex,ey),(hx,hy),w=5)
    p.line(c['coatDark'] if far else c['coat'],(sx,sy),(ex,ey),(hx,hy),w=4)
    p.line(c['ivoryDark'] if female else c['trim'],(sx-1,sy),(ex-1,ey),w=1)
    if female:
        p.line(c['ivoryMid'],(ex,ey),(hx,hy-1),w=3)
    p.ellipse(c['skinDark'],hx-1,hy-1,hx+1,hy+1)
    p.line(c['skin'],(hx-1,hy-1),(hx,hy))

def blade(p,c,hx,hy,theta,length,daffa):
    """One taper and an off-centre ridge give both protagonists their own sword."""
    dx,dy=cos(theta),sin(theta);px,py=-dy,dx
    def pt(d,n=0):return (hx+d*dx+n*px,hy+d*dy+n*py)
    tip=pt(length); start=3
    p.line('#3c3530',pt(-3),pt(3),w=3);p.line('#957449',pt(-2),pt(3))
    p.poly('#555f61',pt(start,-1.6),pt(length-3,-.8),tip,pt(length-4,1.5),pt(start,1.8))
    p.poly('#c1c7b9',pt(start,-1),pt(length-2,-.4),tip,pt(length-5,.6),pt(start,.7))
    p.line('#f0e4bb',pt(4,-1),pt(length-3,-.5))
    p.line('#715b40',pt(2,-3),pt(2,3),w=2)
    p.line('#c9ad6b',pt(2,-2),pt(2,2))
    if daffa: p.line('#bda67b',pt(2,3),pt(-2,2),pt(-2))
    p.pixel('#d3b880',*pt(-3))

def human(kind,state,f,n):
    p=Painter(); c=PALETTES[kind];female=kind in ['najwa','healer','girl'];skirts=female
    phase=2*pi*f/n; walk=state in ['walk','run'];run=state=='run';sit=state=='sit';attack=state in ['light','heavy']
    phaseSin=sin(phase); breath=1 if f in [4,5,6] and state in ['idle','talk','guard','sit'] else 0
    bob=breath if not walk else int(abs(phaseSin)>.57)*(-1 if run else 1)
    lean=1 if run else 0
    if state=='land': bob=[0,3,2,0][f]
    if state=='jump': bob=[2,0,-1,-1][f]
    if state=='fall':bob=-1
    if sit:bob=7+breath
    if state=='hurt':lean=[-2,-3,-2,-1][f];bob=1
    if attack:
        lean=([-1,-2,0,2,3,2,1,0] if state=='light' else [-2,-3,-3,-2,1,3,4,3,2,0])[f];bob=1 if abs(lean)>1 else 0
    if state=='guard':bob=2+breath
    if state=='dodge':bob=[1,2,3,4,4,3,2,1][f];lean=[1,2,3,4,4,3,2,1][f]
    if state=='defeat':bob=[0,1,3,5,8,10,12,12][f];lean=[-1,-2,-2,-3,-4,-5,-6,-6][f]
    # Calculate two individually bent legs. Front legs move on the opposite swing to front arms.
    def gait(side):
        base=-3 if side==1 else 3; v=phaseSin*side
        if walk:
            span=6 if run else 4
            ax=base+v*span; ay=-max(0,cos(phase)*side)*(4 if run else 2)
            kx=base+v*span*.7+max(0,cos(phase)*side)*2;ky=-5+bob
        elif sit:
            ax=base+6;ay=-.5; kx=base+6;ky=-4
        elif state in ['jump','fall','dodge']:
            ax=base+(4 if side==1 else -4);ay=(-3 if side==1 else -1) if state=='fall' else (-4 if side==1 else -2)
            kx=base+(5 if side==1 else -2);ky=-6+bob*.3
        else:
            spread=2 if state in ['heavy','light','guard','hurt'] else 0
            ax=base-side*spread;ay=0;kx=(base+ax)/2+int(bob>1);ky=-5+bob*.6
        return ((base,-11+bob),(kx,ky),(ax,ay))
    for side in [-1,1]:
        hip,knee,ankle=gait(side);legs(p,c,hip,ankle,knee,side==-1,skirts)
    # Back arm rides the shoulder.
    p.shift=(lean,bob)
    opp=-phaseSin*(4 if run else 2) if walk else 0
    arm(p,c,(4,-20),(6-opp,-16),(5-opp,-12),True,female)
    # Torso and two layers of garment.
    p.poly(c['ink'],(-5,-22),(0,-23),(4,-22),(6,-20),(6,-16),(5,-12),(6,-10),(4,-9),(-5,-9),(-6,-11),(-5,-16),(-6,-19))
    p.poly(c['coatDark'],(-5,-20),(-2,-22),(2,-22),(4,-20),(5,-17),(4,-10),(-4,-10),(-5,-12))
    p.poly(c['coat'],(-3,-20),(-1,-22),(3,-21),(4,-18),(4,-12),(2,-10),(-3,-11))
    p.poly(c['ivoryMid'],(0,-21),(2,-22),(4,-20),(4,-12),(1,-12),(1,-17))
    p.poly(c['ivory'],(1,-21),(3,-20),(3,-14),(2,-13),(1,-15))
    if female:
        p.poly(c['lowDark'],(-4,-12),(5,-12),(5,-10),(6,-7),(5,-6),(-6,-6),(-7,-7))
        p.poly(c['lower'],(-4,-11),(4,-11),(5,-7),(-5,-7))
        p.line(c['lowLight'],(-4,-10),(-5,-7));p.pixel(c['lowLight'],2,-8)
        p.line(c['dark'],(4,-21),(0,-17),(-4,-13),w=2);p.line(c['trim'],(3,-20),(1,-18))
        p.poly(c['boot'],(-6,-14),(-3,-14),(-2,-11),(-3,-10),(-6,-11))
    else:
        p.line(c['ink'],(0,-20),(0,-13),(-1,-10));p.line(c['trim'],(-1,-20),(-1,-17));p.line(c['trim'],(4,-19),(4,-12))
        p.rect(c['lowDark'],-3,-12,4,-11);p.pixel('#b59a70',2,-12)
    if kind=='edrin':
        p.poly('#925f40',(-3,-21),(3,-22),(5,-20),(1,-18),(-2,-19));p.line('#b88654',(-2,-20),(2,-20))
    if kind=='healer':
        p.poly('#b8b492',(0,-20),(5,-21),(5,-17),(3,-13),(2,-13),(3,-17));p.pixel('#ddc78f',3,-19)
        p.poly('#637766',(-4,-12),(4,-12),(5,-6),(4,-3),(-6,-3),(-6,-5))
        p.poly('#b3ad8d',(-2,-12),(2,-12),(3,-5),(-3,-5))
        p.line('#dad0ac',(-3,-6),(2,-6))
    # A sword has timed wind-up, impact and recovery silhouettes, distinct between characters.
    hx,hy=-3-opp,-12;ex,ey=-5-opp*.65,-16
    if sit:hx,hy=3,-10;ex,ey=-4,-12
    if state=='guard':hx,hy=4,-14;ex,ey=-1,-13
    if state in ['jump','fall','dodge']: hx,hy=(-4,-15) if state!='fall' else (-7,-16);ex,ey=-6,-18
    if attack:
        if state=='light':
            hx=[-3,-4,-1,5,8,7,4,1][f];hy=[-13,-17,-19,-18,-16,-15,-14,-13][f]
            ang=[-95,-139,-110,-63,-12,10,20,27][f]
        else:
            hx=[-1,-4,-5,-4,2,7,8,7,4,1][f];hy=[-16,-21,-23,-23,-21,-17,-12,-12,-13,-13][f]
            ang=[-90,-120,-150,-138,-95,-36,20,34,22,5][f]
        if kind=='daffa' and state=='light':ang=[-50,-36,-25,-15,-4,-2,2,9][f]
        ex,ey=hx-4,(hy-19)/2+1
        blade(p,c,hx,hy,ang*pi/180,19 if state=='heavy' else 17,kind=='daffa')
    if state=='guard':blade(p,c,hx,hy,(-65 if kind=='daffa' else -58)*pi/180,18,kind=='daffa')
    # Crown layer placed before near arm so a lifted wrist may cross hair.
    head(p,c,female,f,state in ['idle','talk','sit','guard'] and f==7,state=='talk' and f%4 in (1,2),
         kind in ['najwa','girl'],round(opp*.4),kind)
    arm(p,c,(-4,-20),(ex,ey),(hx,hy),False,female)
    if kind=='girl':
        p.pixel('#b5b4a7',hx+1,hy+1)
        p.pixel('#8e928c',hx,hy+1)
    if state=='dodge' and 1<=f<=6:
        angle=[0,-10,-29,-51,-57,-40,-17,0][f]
        im=p.im.rotate(angle,resample=Image.Resampling.NEAREST,center=(AX,AY-13),expand=False)
        bb=im.getbbox();out=Image.new('RGBA',im.size);out.alpha_composite(im,(0,AY-bb[3]+1));p.im=out
    if state=='defeat' and f>=4:
        # Rotate around the hips, then seat the silhouette on the ground.
        angle=[0,0,0,0,18,40,65,83][f]
        im=p.im.rotate(angle,resample=Image.Resampling.NEAREST,center=(AX,AY-8),expand=False)
        bb=im.getbbox()
        out=Image.new('RGBA',im.size);out.alpha_composite(im,(0,AY-bb[3]+1));p.im=out
    if kind=='girl':
        bb=p.im.getbbox(); part=p.im.crop(bb)
        part=part.resize((round(part.width*.78),round(part.height*.78)),Image.Resampling.NEAREST)
        out=Image.new('RGBA',p.im.size);out.alpha_composite(part,(AX-part.width//2,AY-part.height+1));p.im=out
    return p.im

def beast(kind,state,f,n):
    p=Painter();P,L,E,R,D=p.poly,p.line,p.ellipse,p.rect,p.pixel
    a=f*2*pi/n; step=sin(a) if state=='walk' else 0
    if kind=='slime':
        squash=(round(2*sin(a)) if state in ['idle','walk'] else [-1,-3,-4,2,4,2,0,0][f] if state=='attack' else 0)
        w=10-squash//2;h=13+squash; lift=round(-max(0,step)*4)
        p.shift=(0,lift)
        P('#375951',(-w,0),(-w-1,-3),(-w+1,-h//2),(-w+4,-h+2),(-3,-h),(1,-h-1),(5,-h+1),(w-1,-h//2),(w+1,-3),(w,0),(6,1),(-5,1))
        P('#64967a',(-w,-2),(-w+2,-h//2),(-w+5,-h+2),(0,-h),(5,-h+2),(w-1,-5),(w,-2),(5,0),(-4,0))
        P('#80b694',(-w+2,-4),(-w+3,-8),(-3,-h+2),(0,-h+1),(4,-h+2),(w-2,-6),(w-3,-4),(3,-3),(-1,-5),(-4,-3))
        L('#c5d6a8',(-5,-h+4),(-2,-h+2),(1,-h+2))
        D('#dbdfb4',-6,-h+5);D('#adcea4',-4,-6)
        L('#354b46',(0,-6),(0,-5));D('#354b46',5,-6)
        L('#536d56',(-7,-2),(-5,-1),(-3,-2));D('#6a9f79',4,-1)
        # A tiny twig is lodged in the translucent shoulder.
        L('#675c3e',(-4,-h+2),(-7,-h-2));P('#879757',(-7,-h-2),(-10,-h-3),(-10,-h-1),(-7,-h))
    elif kind=='wolf':
        ink='#363b42';shadow='#4d535a';fur='#717873';warm='#938e78';cream='#b9b199';glint='#d4c49c'
        lunge=([0,-1,-2,0,3,5,3,1][f] if state=='attack' else 0)
        bob=round(abs(step)*1.5) if state=='walk' else int(f in [4,5,6] and state=='idle');p.shift=(lunge,bob)
        # Four narrow hocks give an elongated animal silhouette.
        for x,s,far in [(-9,-1,True),(5,1,True),(-11,1,False),(7,-1,False)]:
            ax=x+round(step*s*4);ay=-bob-(2 if step*s>.50 else 0);kx=x+(-2 if x<0 else 1)
            L(ink,(x,-10),(kx,-5),(ax,ay-1),w=3);L(shadow if far else fur,(x,-10),(kx,-5),(ax,ay-1),w=2);L(ink,(ax-1,ay),(ax+2,ay))
        P(ink,(-9,-15),(-13,-14),(-17,-14),(-20,-16),(-23,-18),(-22,-14),(-24,-14),(-21,-10),(-17,-9),(-14,-10),(-10,-12))
        P(fur,(-12,-14),(-17,-13),(-20,-15),(-22,-16),(-20,-13),(-22,-13),(-19,-11),(-16,-11))
        P(ink,(-15,-9),(-14,-13),(-10,-16),(-4,-17),(1,-17),(5,-20),(6,-22),(8,-21),(9,-26),(12,-23),(13,-22),(15,-25),(16,-19),(17,-17),(18,-15),(23,-14),(22,-11),(19,-10),(17,-9),(13,-10),(10,-8),(7,-7),(4,-7),(0,-9),(-6,-9),(-10,-6),(-12,-6))
        P(shadow,(-14,-9),(-12,-13),(-8,-15),(-2,-16),(4,-17),(8,-21),(10,-23),(12,-20),(15,-22),(15,-18),(17,-15),(21,-14),(20,-12),(16,-11),(13,-12),(8,-8),(3,-9),(-3,-10),(-9,-9),(-12,-7))
        P(fur,(-13,-12),(-8,-15),(-3,-15),(3,-16),(8,-20),(11,-21),(13,-19),(15,-20),(15,-17),(18,-14),(15,-14),(12,-15),(11,-12),(8,-11),(9,-14),(6,-12),(2,-13),(-2,-12),(-6,-13),(-9,-12))
        P(warm,(4,-17),(8,-21),(9,-20),(9,-17),(6,-14),(7,-17),(3,-15))
        P(cream,(12,-17),(15,-17),(16,-15),(20,-14),(19,-13),(16,-13),(13,-14),(11,-12))
        L(cream,(-9,-15),(-5,-15),(-3,-14));L(warm,(-10,-13),(-7,-13));D(glint,14,-17);D(ink,15,-16)
        P(ink,(21,-15),(23,-14),(22,-13),(20,-13));D(glint,19,-11)
    else:
        # A rune-moth, its carved seedpod and luminous antennae interrupt the silhouette.
        hover=round(sin(a)*2); fl=abs(cos(a));p.shift=(0,-10+hover)
        ink='#3e4b49';leaf='#607967';light='#8eaa84';tip='#bbbd8d';gold='#d7b879'
        for side in [-1,1]:
            span=side*(7+fl*5); top=-6-fl*4
            P(ink,(0,-5),(span*.5,top),(span,top-2),(span+side,top),(span*.86,-4),(span*.48,-1),(span*.88,0),(span*.6,3),(span*.2,2),(0,0))
            P(leaf,(side,-4),(span*.5,top+1),(span,top),(span*.80,-5),(span*.42,-2))
            L(light,(side,-3),(span*.5,-6),(span*.7,top+1));D(tip,span*.85,top)
            P(leaf,(side,-1),(span*.6,0),(span*.5,1),(span*.2,1))
        P(ink,(-3,-5),(-1,-7),(2,-6),(3,-3),(2,0),(1,3),(-1,5),(-3,2),(-2,-1),(-4,-3))
        P('#997b52',(-2,-4),(0,-6),(2,-4),(1,-1),(0,3),(-1,1));L(gold,(0,-5),(1,-4),(0,-1));D('#e5d7a1',0,-4)
        L('#9e966f',(-2,-5),(-4,-8),(-4,-10));L('#a7a581',(1,-6),(3,-9),(5,-10));D(tip,5,-10)
    im=p.im
    if state=='hurt' and f in (0,1):
        # Warm highlight retaining silhouette and values.
        tint=Image.new('RGBA',im.size,'#d1ab7c');col=Image.blend(im,tint,.34);col.putalpha(im.getchannel('A'));im=col
    if state=='defeat':
        bb=im.getbbox();part=im.crop(bb);factor=max(.12,1-f/(n-1)*.88)
        part=part.resize((part.width, max(2,round(part.height*factor))),Image.Resampling.NEAREST)
        part.putalpha(part.getchannel('A').point(lambda v:round(v*max(0,1-(f/(n-1))**2))))
        im=Image.new('RGBA',(CW,CH));im.alpha_composite(part,(bb[0],AY-part.height+1))
    return im

def portrait(kind,blinking=False):
    # A dedicated icon of the head and shoulders uses the same patches and palette as the world actor.
    sprite=human(kind,'talk',7 if blinking else 0,8)
    box=(AX-13,AY-42,AX+12,AY-17)
    return sprite.crop(box)

def build():
    human_states=list(STATES.items());mob_states=list(CREATURE_STATES.items())
    portrait_atlas=Image.new('RGBA',(len(PALETTES)*25,50))
    contact=Image.new('RGB',(10*80,9*56),'#a2a396')
    for idx,kind in enumerate([*PALETTES,'slime','wolf','wisp']):
        people=kind in PALETTES
        group=DEST/('characters' if people else 'enemies');group.mkdir(parents=True,exist_ok=True)
        states=human_states if people else mob_states
        sheet=Image.new('RGBA',(CW*max(n for _,n in states),CH*len(states)))
        for row,(name,n) in enumerate(states):
            for f in range(n):sheet.alpha_composite((human if people else beast)(kind,name,f,n),(f*CW,row*CH))
        sheet.save(group/(kind+'.png'),optimize=True)
        if people:
            portrait_atlas.alpha_composite(portrait(kind),(idx*25,0))
            portrait_atlas.alpha_composite(portrait(kind,True),(idx*25,25))
        chosen=['idle','walk','run','jump','sit','talk','light','heavy','guard','dodge'] if people else ['idle','walk','attack','attack','hurt','defeat']
        for k,name in enumerate(chosen):
            n=dict(states)[name];frame=(n//2 if name not in ('walk','run') else 2)
            tile=(human if people else beast)(kind,name,frame,n)
            contact.paste(tile,(k*CW,idx*CH),tile)
    portrait_atlas.save(DEST/'characters'/'portraits.png',optimize=True)
    if WORK:
        WORK.mkdir(parents=True,exist_ok=True)
        contact.resize((1600,1008),Image.Resampling.NEAREST).save(WORK/'cast.png')

if __name__=='__main__':build()
