"""Chapter III (the user's 2026-12-09 revision): in the Hall of Healing Najwa and Daffa put on the uniforms of the two
guards Daffa knocked out. Their heads stay their own (no guard helmet); the clothes are the palace guard's exactly, as
the user asked ("persis kayak baju guard"): the guard atlas (paint_chapter2_npcs.py GUARD) is read for its layout.

  torso   maroon tunic #7a2a30, its back edge #521c22, a wide grey mail sash #9ea2a6 from the back shoulder down to the
          front hip, a grey pauldron #7c8086 on the back shoulder
  waist   a two-row dark belt #2e2218 with a 2x2 gold buckle #c9a45c
  skirt   four rows of tunic, a gold band, a black edge
  legs    dark hose and boots #2e2622 with #4a3c34 highlights

Only the clothes are repainted. Hair, face, hands and the sword keep the approved atlases' pixels, so the proportions,
frames and anchors are exactly the originals.

  python3 tools/paint_armour.py            # writes najwa-guard.png, najwa-ancient-guard.png, daffa-guard.png
"""
from pathlib import Path
from PIL import Image
CHAR=Path(__file__).resolve().parents[1]/'dist'/'assets'/'characters'
hx=lambda k:tuple(int(k[i:i+2],16) for i in (1,3,5))
TUNIC,BACK,SASH,PAULDRON,BELT,GOLD,EDGE,LEG,LEGLIT=map(hx,['#7a2a30','#521c22','#9ea2a6','#7c8086','#2e2218','#c9a45c','#211d20','#2e2622','#4a3c34'])
# which of each lead's colours are the upper garment, the lower garment, bare legs and shoes
NAJWA=dict(top={'#efe1b9','#e6d8ad','#d5c49f','#ae9978','#a38c69','#6e4c38'},low={'#454745','#333537','#626057'},
 skin={'#e7ae88','#b67457','#f4cf9f','#cc8063'},shoe={'#513d32','#766043'})
DAFFA=dict(top={'#ac8665','#866953','#584739','#53423a','#efe1b9','#d5c49f','#b59a70','#bda67b'},low={'#302f34','#414044'},
 skin=set(),shoe={'#332d2c'})
def paint(src,dst,kit):
    im=Image.open(CHAR/src).convert('RGBA');px=im.load();o=im.copy().load()
    top,low,skin,shoe=({hx(c) for c in kit[k]} for k in ('top','low','skin','shoe'))
    is_=lambda x,y,group:o[x,y][3] and o[x,y][:3] in group
    for cy in range(0,im.height,56):
        for cx in range(0,im.width,80):
            T=[(x,y) for y in range(cy,cy+56) for x in range(cx,cx+80) if is_(x,y,top)]
            L=[(x,y) for y in range(cy,cy+56) for x in range(cx,cx+80) if is_(x,y,low)]
            if not T or not L:continue
            waist=min(y for x,y in L);ty=min(y for x,y in T);lx=min(x for x,y in T);rx=max(x for x,y in T)
            # the tunic, darker along its back edge, the sash across it and the pauldron on the back shoulder
            line=lambda x:ty+1+(x-lx)*(waist-2-ty)/max(1,rx-lx)
            for x,y in T:
                c=TUNIC
                if x<=lx+1:c=BACK
                if abs(y-line(x))<=1.5:c=SASH
                if y<=ty+1 and x<=lx+2:c=PAULDRON
                px[x,y]=(*c,255)
            # below the waist: belt, skirt, gold band, black edge, then dark legs
            for x,y in L:
                k=y-waist;px[x,y]=(*(BELT if k<2 else TUNIC if k<6 else GOLD if k==6 else EDGE if k==7 else LEG),255)
                if 2<=k<6 and not is_(x-1,y,low):px[x,y]=(*BACK,255)
            belt=sorted(x for x,y in L if y==waist)
            if len(belt)>=4:
                bx=belt[len(belt)//2]
                for dx in (0,1):
                    for dy in (0,1):
                        if is_(bx+dx,waist+dy,low):px[bx+dx,waist+dy]=(*GOLD,255)
            # anything below the skirt that was bare leg or shoe becomes the guard's hose and boots
            for y in range(waist+2,cy+56):
                for x in range(cx,cx+80):
                    if is_(x,y,skin):px[x,y]=(*LEG,255)
                    elif is_(x,y,shoe):px[x,y]=(*(LEGLIT if o[x,y][:3]==hx('#766043') else LEG),255)
    im.save(CHAR/dst,optimize=True)
if __name__=='__main__':
    paint('najwa.png','najwa-guard.png',NAJWA);paint('najwa-ancient.png','najwa-ancient-guard.png',NAJWA);paint('daffa.png','daffa-guard.png',DAFFA)
