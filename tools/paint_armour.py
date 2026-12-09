"""Chapter III (the user's 2026-12-09 revision): in the Hall of Healing Najwa and Daffa put on the armour of the two
guards Daffa knocked out. Their heads stay their own (no guard helmet); only the clothes change. This recolours the
leads' approved atlases garment by garment (the body, head, hair and skin pixels are untouched), so the proportions,
frames and anchors are exactly the originals.

  python3 tools/paint_armour.py            # writes najwa-guard.png, najwa-ancient-guard.png, daffa-guard.png
"""
from pathlib import Path
from PIL import Image
CHAR=Path(__file__).resolve().parents[1]/'dist'/'assets'/'characters'
# the guard's colours (paint_chapter2_npcs.py GUARD): a maroon tunic belted in black with a gold buckle, a grey mail
# sash and shoulder plates, dark boots. The user (2026-12-09) asked for the disguise to look like that uniform.
TABARD=['#521c22','#7a2a30','#9a3a3e','#b04a4c'];MAIL=['#3a3a42','#5c6066','#6c7076','#8a8e94','#9ea2a6'];GOLD=['#8a6a34','#c9a45c'];BOOT=['#2e2622','#4a3c34'];BELT='#211d20'
NAJWA={  # cream blouse → maroon tunic; the strap → the guard's grey mail sash; the skirt → the tunic's maroon skirt; boots
 '#efe1b9':TABARD[3],'#e6d8ad':TABARD[2],'#d5c49f':TABARD[1],'#ae9978':TABARD[0],'#a38c69':MAIL[4],'#6e4c38':MAIL[3],
 '#454745':TABARD[1],'#333537':TABARD[0],'#626057':TABARD[2],'#513d32':BOOT[0],'#766043':BOOT[1]}
NAJWA_TOP={'#efe1b9','#e6d8ad','#d5c49f','#ae9978','#a38c69','#6e4c38'};NAJWA_LOW={'#454745','#333537','#626057'}
DAFFA={  # brown jacket → maroon tunic; cream top → a grey mail breastplate; trousers stay dark; boots darker
 '#ac8665':TABARD[2],'#866953':TABARD[1],'#584739':TABARD[0],'#53423a':TABARD[0],
 '#efe1b9':MAIL[4],'#d5c49f':MAIL[3],'#b59a70':MAIL[2],'#bda67b':MAIL[3],'#332d2c':BOOT[0]}
DAFFA_TOP={'#ac8665','#866953','#584739','#53423a','#efe1b9','#d5c49f','#b59a70','#bda67b'};DAFFA_LOW={'#302f34','#414044'}
hx=lambda k:tuple(int(k[i:i+2],16) for i in (1,3,5))
SKIN={'#e7ae88','#b67457','#f4cf9f','#cc8063'}
def recolour(src,dst,table,top,low,hem=False,skirt=0):
    im=Image.open(CHAR/src).convert('RGBA');px=im.load();src_px=im.copy().load();m={hx(k):hx(v) for k,v in table.items()}
    top={hx(k) for k in top};low={hx(k) for k in low}
    for y in range(im.height):
        for x in range(im.width):
            p=px[x,y]
            if p[3] and p[:3] in m:px[x,y]=(*m[p[:3]],p[3])
    # the belt: where the tunic meets the skirt or trousers, the first lower row turns black; a gold buckle at its middle
    for cy in range(0,im.height,56):
        for cx in range(0,im.width,80):
            belt=[]
            for y in range(cy+1,cy+56):
                for x in range(cx,cx+80):
                    a,b=src_px[x,y-1],src_px[x,y]
                    if b[3] and a[3] and b[:3] in low and a[:3] in top:belt.append((x,y))
            for x,y in belt:px[x,y]=(*hx(BELT),255)
            # Daffa's tunic hangs below the belt like the guard's: over the top of his trousers, in every column, the belt,
            # a few rows of maroon, then gold at the hem
            for x in range(cx,cx+80) if skirt else ():
                ys=[y for y in range(cy+1,cy+56) if src_px[x,y][3] and src_px[x,y][:3] in low]
                if not ys:continue
                y0=min(ys)
                for k in range(skirt+2):
                    y=y0+k
                    if y<cy+56 and src_px[x,y][3] and src_px[x,y][:3] in low:px[x,y]=(*hx(BELT if k==0 else TABARD[1] if k<=skirt else GOLD[1]),255)
            if belt:
                rows={}
                for x,y in belt:rows.setdefault(y,[]).append(x)
                y,xs=max(rows.items(),key=lambda r:len(r[1]))
                if len(xs)>=4:xs.sort();px[xs[len(xs)//2],y]=(*hx(GOLD[1]),255)
            if not hem:continue
            # Najwa's skirt becomes the tunic's skirt: a gold band at its hem, and dark hose where her knees showed
            skin={hx(k) for k in SKIN}
            for x in range(cx,cx+80):
                ys=[y for y in range(cy,cy+56) if src_px[x,y][3] and src_px[x,y][:3] in low]
                if not ys:continue
                last=max(ys);px[x,last]=(*hx(GOLD[1]),255)
                for y in range(last+1,cy+56):
                    if src_px[x,y][3] and src_px[x,y][:3] in skin:px[x,y]=(*hx(BOOT[1]),255)
    im.save(CHAR/dst,optimize=True)
if __name__=='__main__':
    recolour('najwa.png','najwa-guard.png',NAJWA,NAJWA_TOP,NAJWA_LOW,True);recolour('najwa-ancient.png','najwa-ancient-guard.png',NAJWA,NAJWA_TOP,NAJWA_LOW,True);recolour('daffa.png','daffa-guard.png',DAFFA,DAFFA_TOP,DAFFA_LOW,skirt=3)
