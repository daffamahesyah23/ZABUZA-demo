"""Chapter II and III NPC atlases: Fatih, Nada, Bayu, Abiyan, the Everwold trader (CHAPTER_II_REVISION.md §4), the
Heartwood gathering, Sendang's Mbok Sekar, Gendis and Pak Wiryo (CHAPTER_III.md A4), and Puspakencana's gate guard,
Pak Tarno the carter, Ki Harsa, Bu Ratna and Tabib Wisesa (A5).

The user's 2026-12-07 revision: Fatih is a young man of Arunika; the travelling merchant in the caping who
waits at the Everwold cave is a separate, unnamed NPC (`trader` in code; `merchant` is a Chapter I alias for Raihan).

Same frame format, anchor, outline ink, limb construction and shading steps as the Chapter I cast in
tools/paint_actors.py (whose parts are imported, not copied), but each NPC has his or her own head, hair,
garments, silhouette and accessory.

  python3 tools/paint_chapter2_npcs.py --preview OUT.png    # contact sheet only, nothing written to dist
  python3 tools/paint_chapter2_npcs.py --write              # atlases + their portrait columns
  python3 tools/paint_chapter2_npcs.py --write --only ilham,sari   # just these (the others stay as they are)
"""
from PIL import Image
from math import sin, cos, pi
from pathlib import Path
import sys
sys.path.insert(0,str(Path(__file__).resolve().parent))
import paint_actors as pa
from paint_actors import Painter, legs, blade, NAJWA, DAFFA, CW, CH, AX, AY, STATES
ROOT=Path(__file__).resolve().parents[1]
CHAR=ROOT/'dist'/'assets'/'characters'
PEOPLE=['najwa','daffa','healer','edrin','girl','villager','mina','rani','suri','fatih','nada','bayu','abiyan','trader','harun','ilham','sari','danu','nisa','sekar','gendis','wiryo','guard','tarno','harsa','ratna','wisesa','pranata','karta','sumi','ayu','darto','lastri','jaka','sastro','ningrum','bagus','kinan']

# Palettes keep the Chapter I key names so legs() and blade() read them unchanged.
TRADER=DAFFA|dict(ink='#2a2422',dark='#241f21',hair='#332b2b',mid='#463a37',light='#5c4c45',glint='#76625a',
 skinDark='#9c6447',skin='#c98a62',skinLight='#dfa679',
 coat='#3f6e6a',coatDark='#2b4c4c',trim='#c4975a',ivory='#d9b45e',ivoryMid='#b48c3f',ivoryDark='#8a6a33',
 lower='#5f5b40',lowDark='#45432f',lowLight='#7a7553',boot='#6b4a32',bootLight='#8e6a48')
NADA=NAJWA|dict(ink='#2e2629',dark='#6f6a70',hair='#9b979b',mid='#bcb8b7',light='#dad5cf',glint='#efe9df',
 skinDark='#a8735a',skin='#cf9b7c',skinLight='#e3b693',
 coat='#8a6b7a',coatDark='#5e4856',trim='#c9b089',ivory='#e6d8bb',ivoryMid='#c9b899',ivoryDark='#a3927a',
 lower='#6e4c35',lowDark='#4d3527',lowLight='#8d6745',boot='#5a4134',bootLight='#7a5c48')
BAYU=DAFFA|dict(ink='#272224',dark='#3c393b',hair='#57534f',mid='#726c66',light='#8f8780',glint='#aca39a',
 skinDark='#93593f',skin='#bf7f5a',skinLight='#d69a70',
 coat='#46464a',coatDark='#313136',trim='#6b6a6c',ivory='#5a5a5e',ivoryMid='#4a4a4f',ivoryDark='#3a3a3e',
 lower='#4b3a30',lowDark='#352922',lowLight='#65503f',boot='#2c2421',bootLight='#4b3c33')
ABIYAN=NAJWA|dict(ink='#241f22',dark='#1c191d',hair='#2a262b',mid='#3b353b',light='#514850',glint='#6a5f66',
 skinDark='#a86a4c',skin='#d39770',skinLight='#e8b48a',
 coat='#cfc3a3',coatDark='#a19476',trim='#8f8266',ivory='#e2d8bc',ivoryMid='#c2b597',ivoryDark='#9b8f75',
 lower='#6b5540',lowDark='#4b3b2d',lowLight='#856c52',boot='#b9805f',bootLight='#d39770')
# Fatih: a young man of Arunika. Black hair, an indigo work shirt with the sleeves rolled, a red-check
# cloth knotted at the waist, dark trousers and sandals; a woven sling bag across the chest.
FATIH=DAFFA|dict(ink='#221d20',dark='#16141a',hair='#232028',mid='#35303a',light='#4a4350',glint='#625a68',
 skinDark='#a0654a',skin='#cc8d66',skinLight='#e0a97f',
 coat='#3f5578',coatDark='#2b3b57',trim='#c9b48a',ivory='#d8ccae',ivoryMid='#b8ab8d',ivoryDark='#8f8469',
 lower='#3d3631',lowDark='#2b2623',lowLight='#544a42',boot='#7a5236',bootLight='#9a6c4a')
# Harun (2026-12-08): an old man of Arunika who keeps visiting the Heartwood gate for the friend who never came
# back. Black peci, white hair at the temples and a thin white goatee, a faded olive field jacket over a brown
# shirt, a checked sarong, and the same careful stoop as Nada.
HARUN=DAFFA|dict(ink='#262124',dark='#8e8a86',hair='#c9c4bc',mid='#ddd8cf',light='#efebe3',glint='#faf7f0',
 skinDark='#956048',skin='#c08360',skinLight='#d69c76',
 coat='#6a6b4a',coatDark='#4a4b33',trim='#8c8c64',ivory='#8a6a4c',ivoryMid='#6e533b',ivoryDark='#523e2c',
 lower='#4f4a5e',lowDark='#383447',lowLight='#6a6479',boot='#5a4134',bootLight='#7a5c48')
# The gathering at the Heartwood gate (2026-12-08). Ilham: a travelling cloth merchant bound for Teluknaga, a rust
# shirt, a green iket headcloth, khaki trousers and a batik bundle on his back. Sari: a village mother in a dusty-rose
# kerudung and a green kebaya over a sarong, a basket on her arm. Danu: a farmer in a red-brown iket, a faded blue
# shirt and rolled trousers, a hoe over his shoulder. Nisa: a small girl in a yellow dress with two braids.
ILHAM=DAFFA|dict(ink='#251f1f',dark='#1d1a1c',hair='#2b2526',mid='#3f3636',light='#564a49',glint='#6e605d',
 skinDark='#9e6244',skin='#c7875f',skinLight='#dca277',
 coat='#9a5530',coatDark='#6e3a22',trim='#c9a066',ivory='#d8c49a',ivoryMid='#b9a37a',ivoryDark='#907e5c',
 lower='#8c7b58',lowDark='#665a40',lowLight='#a8976f',boot='#4e3a2c',bootLight='#6e5442')
SARI=NAJWA|dict(ink='#2a2226',dark='#8a5a62',hair='#b5787f',mid='#cf959a',light='#e4b4b5',glint='#f1d2cf',
 skinDark='#a8694b',skin='#d29571',skinLight='#e6b18a',
 coat='#5d7d4f',coatDark='#405a37',trim='#c9b089',ivory='#e6d8bb',ivoryMid='#c9b899',ivoryDark='#a3927a',
 lower='#5a3d52',lowDark='#3f2a3a',lowLight='#76526c',boot='#5a4134',bootLight='#7a5c48')
DANU=DAFFA|dict(ink='#252022',dark='#1c191b',hair='#2a2527',mid='#3d3537',light='#54494a',glint='#6c5f5f',
 skinDark='#8f5536',skin='#b97650',skinLight='#cf9068',
 coat='#5a7690',coatDark='#3f546b',trim='#8ea3b4',ivory='#ddd2b8',ivoryMid='#bdb194',ivoryDark='#968b72',
 lower='#4d4337',lowDark='#363027',lowLight='#665a4a',boot='#b97650',bootLight='#cf9068')
NISA=NAJWA|dict(ink='#241f22',dark='#1e1a1d',hair='#2c272b',mid='#3e373c',light='#544a50',glint='#6c6168',
 skinDark='#ab6c4d',skin='#d69a73',skinLight='#ebb78c',
 coat='#d9b14a',coatDark='#a9852f',trim='#8f7330',ivory='#e9dcc0',ivoryMid='#cdbf9f',ivoryDark='#a59779',
 lower='#d9b14a',lowDark='#a9852f',lowLight='#ecca6c',boot='#9a5b45',bootLight='#bd7a60')
# Chapter III, Sendang (CHAPTER_III.md A4). Mbok Sekar: the village jamu healer, black hair gone grey at the front in a
# low bun with a jasmine sprig, a brown striped lurik kebaya, a soga-brown batik sarong and a bamboo bakul of jamu bottles
# carried on her back in a cream selendang. Gendis: a girl of about nine with a short bob, a faded teal dress, and the
# first grey ash marks of the Ashening on her right forearm and cheek; she holds that arm close. Pak Wiryo: the keeper of
# the waystation, an old relay-post coat in navy with brass buttons, a brown iket, a moustache, a leather letter satchel.
SEKAR=NAJWA|dict(ink='#2a2224',dark='#2a2629',hair='#4a4448',mid='#8a8488',light='#b8b2b2',glint='#d8d2cf',
 skinDark='#9e6447',skin='#c88a64',skinLight='#dca47c',
 coat='#7a5a3a',coatDark='#55402a',trim='#a8865a',ivory='#d9c9a6',ivoryMid='#b9a886',ivoryDark='#94856a',
 lower='#6e4a2c',lowDark='#4c331f',lowLight='#8e6540',boot='#5a4134',bootLight='#7a5c48')
GENDIS=NAJWA|dict(ink='#231e21',dark='#1d1a1d',hair='#2b262a',mid='#3e373c',light='#554a50',glint='#6e6168',
 skinDark='#a9694a',skin='#d49770',skinLight='#e8b38a',
 coat='#4f8a80',coatDark='#386359',trim='#8ab3a6',ivory='#e6dcc2',ivoryMid='#c8bc9f',ivoryDark='#a0957b',
 lower='#4f8a80',lowDark='#386359',lowLight='#6fa89b',boot='#8a5a42',bootLight='#ad7458')
WIRYO=DAFFA|dict(ink='#241f22',dark='#1e1b1e',hair='#2c2729',mid='#3f3739',light='#564b4c',glint='#6e6060',
 skinDark='#97603f',skin='#c3825c',skinLight='#d89c74',
 coat='#33405e',coatDark='#232c45',trim='#c9a45c',ivory='#d8ccae',ivoryMid='#b8ab8d',ivoryDark='#8f8469',
 lower='#4a4038',lowDark='#342d28',lowLight='#62564b',boot='#3c2c22',bootLight='#5a4434')
# Chapter III, Puspakencana (A5). The gate guard: a maroon tabard with the gold lily over grey mail, a steel cap with a
# brass finial, a spear. Pak Tarno: the carter, a sun-dark older man in a caping, an indigo lurik shirt with rolled
# sleeves, a white towel round the neck, black trousers rolled to the shin. Ki Harsa: an old gentleman of the upper city,
# white hair and a short white beard, a batik blangkon, a cream beskap with gold buttons, a brown jarik, a cane. Bu Ratna:
# a fruit seller, hair in a bun with a red hibiscus, a coral kebaya over a batik sarong, a ripe mango in her hand.
# Tabib Wisesa: the healer of the Hall of Healing, a long white robe with a gold lily band, a white peci, brass spectacles
# and a neat grey goatee.
GUARD=DAFFA|dict(ink='#211d20',dark='#1c1a1e',hair='#2a2629',mid='#3b3538',light='#514a4c',glint='#6a6062',
 skinDark='#9a6446',skin='#c78a62',skinLight='#dca47a',
 coat='#7a2a30',coatDark='#521c22',trim='#c9a45c',ivory='#9ea2a6',ivoryMid='#7c8086',ivoryDark='#5c6066',
 lower='#3a3a42',lowDark='#26262c',lowLight='#50505a',boot='#2e2622',bootLight='#4a3c34')
TARNO=DAFFA|dict(ink='#221d1d',dark='#1c1918',hair='#2a2524',mid='#3d3534',light='#544848',glint='#6c5e5c',
 skinDark='#84513a',skin='#a96c4c',skinLight='#c08260',
 coat='#3a4a6e',coatDark='#28344e',trim='#5a6a8e',ivory='#e8e2d2',ivoryMid='#c8c0ae',ivoryDark='#a0988a',
 lower='#2a2828',lowDark='#1c1a1a',lowLight='#3e3a3a',boot='#84513a',bootLight='#a96c4c')
HARSA=DAFFA|dict(ink='#262124',dark='#8e8a86',hair='#d4d0c8',mid='#e2ded6',light='#f2eee6',glint='#fbf8f2',
 skinDark='#9a6448',skin='#c48862',skinLight='#d9a078',
 coat='#d8ccae',coatDark='#b4a686',trim='#c9a45c',ivory='#eee6d2',ivoryMid='#cfc4ac',ivoryDark='#a89c84',
 lower='#6a4a2e',lowDark='#4a321e',lowLight='#8a6440',boot='#3a2a22',bootLight='#5a4434')
RATNA=NAJWA|dict(ink='#2a2224',dark='#1e1a1c',hair='#2c2628',mid='#40383a',light='#584c4e',glint='#706264',
 skinDark='#a0664a',skin='#cc8e68',skinLight='#e0a880',
 coat='#d0705a',coatDark='#a4523f',trim='#f0b090',ivory='#efe4cc',ivoryMid='#d4c6a8',ivoryDark='#ac9e82',
 lower='#4a3a5a',lowDark='#322640',lowLight='#665678',boot='#6a4a36',bootLight='#8a644a')
WISESA=DAFFA|dict(ink='#221e20',dark='#1e1b1d',hair='#2e2a2c',mid='#5a5658',light='#848082',glint='#a8a4a4',
 skinDark='#96603f',skin='#c2845e',skinLight='#d89c74',
 coat='#ece6da',coatDark='#c8c0b0',trim='#c9a45c',ivory='#f4f0e6',ivoryMid='#d8d0c0',ivoryDark='#b0a898',
 lower='#e2dccf',lowDark='#bcb4a4',lowLight='#f2eee4',boot='#5a4434',bootLight='#7a5c48')
# Juru Tulis Pranata: the old archivist of the Royal Archive. Thin and a little stooped; white hair combed round a bald crown,
# half-moon spectacles, a quill behind the ear, a long slate-green archive coat with a gold lily pin, a ledger under the arm.
PRANATA=DAFFA|dict(ink='#1f1e22',dark='#9a968e',hair='#d8d4cc',mid='#e6e2da',light='#f4f0e8',glint='#fbf8f2',
 skinDark='#9e6a4c',skin='#c88f68',skinLight='#dca67e',
 coat='#4a5a4c',coatDark='#344236',trim='#c9a45c',ivory='#e8e0cc',ivoryMid='#c8bea6',ivoryDark='#a09680',
 lower='#2e2c30',lowDark='#1e1c20',lowLight='#424046',boot='#2a2220',bootLight='#46383a')
# Chapter I, Teluknaga (2026-12-09): three villagers the Ashening has already reached, besides Suri. Pak Karta: a river
# fisherman, grizzled hair under a faded red iket, a washed-out green shirt with rolled sleeves, brown trousers rolled to
# the shin, both forearms gone ash-grey. Mak Sumi: an old woman with a white bun, a faded brown kebaya and a dark sarong,
# ash on her cheek and the back of her hand; she sits on her doorstep. Ayu: a young woman with a long black braid, an
# indigo kebaya and a batik sarong, the grey climbing her front arm past the elbow; she holds that arm close.
KARTA=DAFFA|dict(ink='#241f21',dark='#3a3634',hair='#5e5852',mid='#7a736c',light='#968e86',glint='#b0a79e',
 skinDark='#8c5638',skin='#b47250',skinLight='#cb8b66',
 coat='#6a8064',coatDark='#4a5c46',trim='#8ea086',ivory='#dcd2b8',ivoryMid='#bcb196',ivoryDark='#968b72',
 lower='#6a5038',lowDark='#4a3828',lowLight='#86684a',boot='#b47250',bootLight='#cb8b66')
SUMI=NAJWA|dict(ink='#2a2427',dark='#8a8682',hair='#c8c4bc',mid='#dcd8d0',light='#ece8e0',glint='#f6f3ec',
 skinDark='#a06a50',skin='#c89272',skinLight='#ddac8a',
 coat='#7a5e48',coatDark='#56402f',trim='#a88a6a',ivory='#e2d6bc',ivoryMid='#c4b79c',ivoryDark='#9c907a',
 lower='#3e3440',lowDark='#2a232c',lowLight='#564a58',boot='#5a4134',bootLight='#7a5c48')
AYU=NAJWA|dict(ink='#241f22',dark='#1c191c',hair='#2a2529',mid='#3c3539',light='#52484e',glint='#6a5e64',
 skinDark='#a8694a',skin='#d1936c',skinLight='#e6af86',
 coat='#3e4e7a',coatDark='#2a3656',trim='#c9b089',ivory='#e6d8bb',ivoryMid='#c9b899',ivoryDark='#a3927a',
 lower='#6e4a34',lowDark='#4c3324',lowLight='#8e6545',boot='#5a4134',bootLight='#7a5c48')
# Chapter III revision (2026-12-09): the townsfolk of Puspakencana, optional people who make the gate and the Upper
# City busy. At the gate, three carters stuck in the jam in front of Pak Tarno: Pak Darto, a heavy-set carter with a
# shaved head and a rolled white towel round the brow, a rust shirt; Mbak Lastri, a sage kerudung and a mustard kebaya
# over a dark sarong; Jaka, a young carter with tousled black hair and a teal shirt. In the Upper City: Pak Sastro, a
# cloth merchant in a black peci and a maroon shirt; Bu Ningrum, a lady in a lilac kebaya with a gold hair pin; Mas
# Bagus, a young clerk in an indigo beskap and a black blangkon; Kinan, a city girl in a clean yellow dress, a red bow.
DARTO=DAFFA|dict(ink='#241f21',dark='#1e1a1c',hair='#2c2628',mid='#3e3638',light='#554a4c',glint='#6c6062',
 skinDark='#8a5438',skin='#b06e4e',skinLight='#c88866',
 coat='#9a4e2e',coatDark='#6e3620',trim='#c07a4e',ivory='#e8e2d2',ivoryMid='#c8c0ae',ivoryDark='#a0988a',
 lower='#4a3e34',lowDark='#322a24',lowLight='#625244',boot='#8a5438',bootLight='#b06e4e')
LASTRI=NAJWA|dict(ink='#262224',dark='#4e6250',hair='#6e8a70',mid='#8ea88e',light='#b0c6ae',glint='#d0e0cc',
 skinDark='#a06648',skin='#cc8e68',skinLight='#e0a880',
 coat='#c49a3a',coatDark='#94722a',trim='#e0c070',ivory='#efe4cc',ivoryMid='#d4c6a8',ivoryDark='#ac9e82',
 lower='#3a3044',lowDark='#262030',lowLight='#52465e',boot='#6a4a36',bootLight='#8a644a')
JAKA=DAFFA|dict(ink='#211d20',dark='#161418',hair='#221f24',mid='#332e35',light='#48414a',glint='#5e5560',
 skinDark='#93593c',skin='#bd7c56',skinLight='#d2946c',
 coat='#3e7a78',coatDark='#2a5654',trim='#62a09c',ivory='#d8ccae',ivoryMid='#b8ab8d',ivoryDark='#8f8469',
 lower='#3a3a40',lowDark='#26262c',lowLight='#50505a',boot='#93593c',bootLight='#bd7c56')
SASTRO=DAFFA|dict(ink='#221e20',dark='#1c191b',hair='#2a2628',mid='#3c3537',light='#524a4c',glint='#6a6062',
 skinDark='#97603f',skin='#c3825c',skinLight='#d89c74',
 coat='#7a2a34',coatDark='#541c24',trim='#c9a45c',ivory='#e8dcc0',ivoryMid='#c8bc9f',ivoryDark='#a0957b',
 lower='#5a4630',lowDark='#3e3020',lowLight='#76603f',boot='#3a2a22',bootLight='#5a4434')
NINGRUM=NAJWA|dict(ink='#2a2224',dark='#1e1a1c',hair='#2c2628',mid='#40383a',light='#584c4e',glint='#706264',
 skinDark='#a8704f',skin='#d29a72',skinLight='#e6b48a',
 coat='#9a7ab0',coatDark='#735a88',trim='#c9a8d8',ivory='#f2ead6',ivoryMid='#d8ccb0',ivoryDark='#b0a488',
 lower='#5a3a2a',lowDark='#3e281c',lowLight='#7a523a',boot='#6a4a36',bootLight='#8a644a')
BAGUS=DAFFA|dict(ink='#211d20',dark='#18161a',hair='#242026',mid='#363038',light='#4c444e',glint='#645a66',
 skinDark='#9a6446',skin='#c68a62',skinLight='#dba47a',
 coat='#2e3a6a',coatDark='#1e284c',trim='#c9a45c',ivory='#eee6d2',ivoryMid='#cfc4ac',ivoryDark='#a89c84',
 lower='#4e3a2a',lowDark='#36281c',lowLight='#6a523a',boot='#2a2220',bootLight='#46383a')
KINAN=NAJWA|dict(ink='#231e21',dark='#1d1a1d',hair='#2b262a',mid='#3e373c',light='#554a50',glint='#6e6168',
 skinDark='#ad6e4e',skin='#d89b74',skinLight='#ecb68e',
 coat='#e0b840',coatDark='#b08e2c',trim='#f4d878',ivory='#f4ecd8',ivoryMid='#d8ccb0',ivoryDark='#b0a488',
 lower='#e0b840',lowDark='#b08e2c',lowLight='#f0cc60',boot='#8a3a30',bootLight='#ad5448')
ASH=('#9a9692','#7c7874')
PALETTES=dict(darto=DARTO,lastri=LASTRI,jaka=JAKA,sastro=SASTRO,ningrum=NINGRUM,bagus=BAGUS,kinan=KINAN,karta=KARTA,sumi=SUMI,ayu=AYU,pranata=PRANATA,guard=GUARD,tarno=TARNO,harsa=HARSA,ratna=RATNA,wisesa=WISESA,sekar=SEKAR,gendis=GENDIS,wiryo=WIRYO,fatih=FATIH,nada=NADA,bayu=BAYU,abiyan=ABIYAN,trader=TRADER,harun=HARUN,ilham=ILHAM,sari=SARI,danu=DANU,nisa=NISA)
CHILD=('abiyan','nisa','gendis','kinan')
# The townsfolk wear the garments, hands and gait of an older NPC (each has its own palette and head).
STYLE=dict(darto='karta',lastri='ayu',jaka='karta',sastro='tarno',ningrum='ratna',bagus='harsa',kinan='gendis')

def sleeve_arm(p,c,shoulder,elbow,hand,far,upper,fore=None):
    """An arm whose sleeve colour can stop at the elbow (rolled sleeves) or run to the wrist."""
    sx,sy=shoulder;ex,ey=elbow;hx,hy=hand
    p.line(c['ink'],(sx,sy),(ex,ey),(hx,hy),w=5)
    up=upper[1] if far else upper[0]
    p.line(up,(sx,sy),(ex,ey),w=4)
    lo=fore if fore else upper
    p.line(lo[1] if far else lo[0],(ex,ey),(hx,hy),w=3 if fore else 4)
    p.ellipse(c['skinDark'],hx-1,hy-1,hx+1,hy+1)
    p.line(c['skin'],(hx-1,hy-1),(hx,hy))

def face(p,c,blink,speak,kind):
    P,L,E,R,D=p.poly,p.line,p.ellipse,p.rect,p.pixel
    P(c['skinDark'],(-7,-32),(-3,-35),(4,-35),(8,-31),(7,-28),(8,-25),(6,-24),(6,-22),(2,-20),(-2,-21),(-5,-24),(-7,-25))
    P(c['skin'],(-6,-31),(-3,-34),(4,-34),(7,-31),(6,-28),(7,-25),(5,-25),(5,-23),(2,-22),(-2,-22),(-4,-24),(-4,-27),(-6,-27))
    P(c['skinLight'],(1,-32),(5,-32),(6,-30),(6,-27),(4,-27),(4,-24),(1,-23),(-1,-24),(-1,-29))
    D(c['skinLight'],7,-25);E(c['skin'],-7,-28,-4,-25);D(c['skinDark'],-5,-26)
    ink=c['ink'];eyeX=2
    if kind in CHILD:
        # A child's eyes sit a touch lower and rounder.
        if blink:L(ink,(eyeX,-25),(eyeX+1,-25))
        else:R(ink,eyeX,-27,eyeX+1,-25);D('#f7dbb0',eyeX,-27);D(c['mid'],eyeX+1,-25)
        L(ink,(6,-27),(6,-26))
    else:
        if blink:L(ink,(eyeX,-26),(eyeX+1,-26))
        else:R(ink,eyeX,-28,eyeX+1,-26);D(c['hair'] if kind!='nada' else '#4a3c3a',eyeX+1,-26);D('#f7dbb0',eyeX,-28)
        L(ink,(6,-28),(6,-27))
    D(c['skinDark'],4,-23)
    if speak:R('#965c4b',3,-23,4,-22)

def trader_head(p,c):
    P,L,D=p.poly,p.line,p.pixel
    # Short black hair at the nape and temple under a wide woven caping.
    P(c['dark'],(-8,-32),(-9,-29),(-8,-25),(-6,-24),(-5,-27),(-4,-31),(0,-32),(4,-32),(6,-30),(7,-31),(6,-33),(-6,-34))
    P(c['hair'],(-7,-31),(-8,-28),(-6,-26),(-5,-29),(-3,-31))
    L(c['skinDark'],(1,-22),(4,-21),(6,-22));D(c['skinDark'],5,-24);D(c['skinDark'],2,-23)  # stubble
    L(c['ink'],(1,-29),(3,-29))  # brow
    P('#4b3b26',(-16,-32),(-2,-43),(1,-43),(14,-33),(13,-31),(-15,-30))
    P('#9a7c49',(-14,-32),(-2,-42),(0,-42),(12,-33),(-1,-34))
    P('#c3a36a',(-1,-41),(1,-41),(11,-33),(4,-34),(0,-35))
    L('#e0c88f',(0,-40),(3,-38),(6,-36))
    L('#7d6238',(-11,-33),(-6,-37));L('#7d6238',(-7,-34),(-3,-38))
    L('#7a3c2c',(-8,-33),(-2,-35),(5,-35),(9,-33));D('#b25a3f',-2,-35)
    L('#5e4a2e',(-15,-31),(13,-32))

def nada_head(p,c):
    P,L,E,D=p.poly,p.line,p.ellipse,p.pixel
    # Silver hair drawn back from an open forehead into a low bun; one loose strand.
    P(c['dark'],(-9,-31),(-8,-36),(-5,-38),(0,-39),(4,-38),(7,-36),(8,-33),(5,-34),(1,-34),(-2,-33),(-4,-31),(-5,-28),(-7,-26),(-9,-27))
    P(c['hair'],(-8,-31),(-7,-35),(-4,-37),(0,-38),(3,-37),(6,-35),(3,-35),(-1,-35),(-4,-33),(-6,-29),(-8,-28))
    L(c['mid'],(-6,-35),(-3,-36),(1,-37),(4,-36));L(c['light'],(-4,-36),(0,-37))
    E(c['ink'],-14,-34,-6,-27);E(c['dark'],-13,-33,-7,-28);E(c['hair'],-12,-33,-8,-29);L(c['mid'],(-11,-32),(-9,-32));D(c['light'],-10,-32)
    L('#c79a52',(-8,-31),(-12,-35))  # a brass hairpin
    L(c['skinDark'],(4,-30),(6,-30));D(c['skinDark'],7,-27);D(c['skinDark'],1,-24)  # age lines
    D('#d9b46a',-5,-24)

def bayu_head(p,c):
    P,L,D=p.poly,p.line,p.pixel
    # Close-cropped grey hair, heavy brow, full beard; an old scar through the brow.
    P(c['dark'],(-8,-31),(-7,-35),(-4,-37),(1,-38),(5,-37),(7,-35),(7,-33),(4,-34),(0,-34),(-3,-33),(-5,-31),(-6,-28),(-8,-28))
    P(c['hair'],(-7,-32),(-6,-35),(-3,-36),(1,-37),(4,-36),(5,-35),(1,-35),(-3,-34),(-5,-31))
    L(c['mid'],(-5,-35),(-1,-36),(2,-36))
    L(c['ink'],(1,-29),(4,-29),w=1);L(c['ink'],(6,-29),(7,-29))
    P(c['dark'],(-5,-25),(-2,-24),(1,-25),(6,-25),(8,-24),(7,-21),(4,-18),(0,-17),(-3,-19),(-5,-22))
    P(c['hair'],(-4,-24),(-1,-23),(2,-24),(6,-24),(6,-22),(4,-19),(0,-18),(-2,-20))
    L(c['mid'],(0,-21),(3,-21),(5,-22));D(c['light'],2,-20)
    L('#3a2a26',(3,-23),(5,-23))  # mouth line in the beard
    L('#d9a184',(3,-31),(4,-28))   # scar

def abiyan_head(p,c):
    P,L,D=p.poly,p.line,p.pixel
    # Thick black mop, a fringe cut straight across, and a cowlick that never lies flat.
    P(c['dark'],(-10,-31),(-9,-36),(-6,-39),(-1,-40),(4,-40),(7,-38),(9,-35),(9,-31),(7,-30),(6,-32),(4,-30),(2,-31),(0,-29),(-2,-31),(-4,-29),(-5,-26),(-7,-25),(-9,-27))
    P(c['hair'],(-9,-31),(-8,-35),(-5,-38),(-1,-39),(4,-39),(7,-36),(8,-33),(6,-33),(4,-32),(2,-33),(0,-31),(-3,-32),(-5,-29),(-7,-28))
    L(c['mid'],(-7,-35),(-4,-37),(0,-38),(3,-37));L(c['light'],(-5,-36),(-2,-37))
    P(c['dark'],(-2,-39),(-3,-43),(-1,-42),(0,-44),(1,-41),(2,-40))
    D(c['mid'],-1,-42)
    D('#e29a86',5,-24);D('#e29a86',6,-24)  # rosy cheek

def fatih_head(p,c):
    P,L,D=p.poly,p.line,p.pixel
    # Thick black hair, short at the nape, a fringe swept to the front; clean-shaven and bright-eyed.
    P(c['dark'],(-9,-30),(-9,-35),(-6,-38),(-1,-39),(4,-39),(7,-37),(9,-34),(9,-31),(7,-31),(5,-33),(3,-31),(0,-32),(-3,-31),(-5,-28),(-6,-26),(-8,-26))
    P(c['hair'],(-8,-31),(-8,-35),(-5,-37),(-1,-38),(4,-38),(7,-36),(8,-33),(6,-33),(4,-34),(1,-33),(-2,-32),(-4,-30),(-6,-28))
    P(c['dark'],(4,-38),(9,-36),(10,-33),(8,-32),(7,-34))
    L(c['mid'],(-6,-35),(-3,-37),(1,-37),(4,-36));L(c['light'],(-3,-36),(0,-37));D(c['glint'],-1,-37)
    L(c['ink'],(1,-29),(3,-30))  # brow
    # A thin red headband under the fringe.
    L('#9a3b2e',(-8,-31),(-3,-33),(2,-33),(7,-32));D('#c45a42',-1,-33)

def harun_head(p,c):
    P,L,D=p.poly,p.line,p.pixel
    # White hair only at the temples and nape under a black peci; a thin white goatee; deep lines by the eye.
    P(c['dark'],(-9,-30),(-9,-33),(-7,-34),(-6,-29),(-7,-26),(-9,-27))
    P(c['hair'],(-8,-30),(-8,-33),(-7,-33),(-6,-29),(-8,-28))
    P(c['dark'],(6,-31),(8,-32),(8,-29),(6,-29));D(c['hair'],7,-31)
    P('#141216',(-8,-33),(-8,-38),(-5,-40),(2,-40),(6,-39),(8,-37),(8,-33))
    P('#24212a',(-7,-34),(-7,-37),(-5,-39),(2,-39),(5,-38),(7,-36),(7,-34))
    L('#3a3642',(-6,-38),(4,-38));L('#0c0b0e',(-8,-33),(8,-33))
    L(c['ink'],(1,-29),(3,-29))  # brow
    L(c['skinDark'],(4,-30),(6,-30));D(c['skinDark'],7,-27);D(c['skinDark'],2,-25)  # age lines
    P(c['dark'],(1,-23),(5,-23),(4,-19),(2,-19));P(c['hair'],(2,-23),(4,-23),(3,-20));D(c['light'],3,-22)
    L(c['mid'],(1,-24),(5,-24))  # moustache

def ilham_head(p,c):
    P,L,D=p.poly,p.line,p.pixel
    # Short black hair under a folded green iket with a gold edge and the knot at the back; a thin moustache.
    P(c['dark'],(-8,-31),(-9,-28),(-7,-25),(-5,-27),(-5,-31))
    P(c['hair'],(-7,-30),(-8,-28),(-6,-27),(-6,-30))
    P('#1f3a2c',(-9,-31),(-8,-36),(-4,-38),(2,-38),(6,-37),(8,-34),(8,-31),(3,-32),(-3,-32))
    P('#2f5a43',(-8,-32),(-7,-35),(-4,-37),(2,-37),(5,-36),(7,-33),(3,-33),(-3,-33))
    L('#c9a45c',(-8,-32),(-3,-33),(3,-33),(8,-32));L('#4f7d5f',(-5,-36),(1,-36))
    P('#1f3a2c',(-12,-35),(-8,-36),(-8,-32),(-11,-31));P('#2f5a43',(-11,-34),(-9,-35),(-9,-33))
    L(c['ink'],(1,-29),(3,-29))  # brow
    L(c['hair'],(2,-23),(5,-23))  # moustache

def sari_head(p,c):
    P,L,D=p.poly,p.line,p.pixel
    # A dusty-rose kerudung framing the face, falling over the shoulders, a small brooch under the chin.
    P(c['ink'],(-10,-29),(-9,-35),(-6,-39),(0,-40),(5,-39),(8,-36),(9,-32),(8,-29),(7,-31),(5,-34),(0,-35),(-4,-33),(-6,-29),(-6,-25),(-4,-22),(0,-20),(4,-20),(6,-18),(-2,-17),(-8,-18),(-11,-22))
    P(c['dark'],(-9,-29),(-8,-35),(-5,-38),(0,-39),(5,-38),(7,-35),(8,-32),(6,-32),(4,-35),(0,-36),(-5,-34),(-7,-29),(-7,-24),(-4,-20),(2,-19),(-2,-18),(-8,-19),(-10,-23))
    P(c['hair'],(-8,-30),(-7,-35),(-4,-37),(0,-38),(4,-37),(6,-34),(4,-34),(0,-35),(-5,-33),(-7,-29),(-7,-24),(-5,-21),(-8,-21),(-9,-25))
    L(c['mid'],(-6,-35),(-3,-37),(1,-37));L(c['light'],(-4,-36),(-1,-37));L(c['mid'],(-8,-27),(-8,-23))
    D('#d9b46a',1,-19);D('#f0d58e',2,-19)

def danu_head(p,c):
    P,L,D=p.poly,p.line,p.pixel
    # A red-brown iket tied tight round the head, the knot's two ends up at the back; stubble and a sun-worn face.
    P(c['dark'],(-8,-31),(-9,-27),(-7,-25),(-5,-27),(-5,-31))
    P('#4e2a20',(-9,-31),(-8,-36),(-4,-38),(2,-38),(6,-37),(8,-34),(8,-31),(2,-32),(-4,-32))
    P('#7d4130',(-8,-32),(-7,-35),(-4,-37),(2,-37),(5,-36),(7,-33),(2,-33),(-4,-33))
    for x in (-5,-1,3):D('#b0704f',x,-35)
    L('#a95a40',(-6,-36),(-1,-37))
    P('#4e2a20',(-9,-35),(-13,-38),(-12,-35),(-9,-33));P('#7d4130',(-9,-34),(-12,-37),(-11,-35))
    L(c['ink'],(1,-29),(4,-29))  # brow
    D(c['skinDark'],2,-22);D(c['skinDark'],4,-22);D(c['skinDark'],3,-21);D(c['skinDark'],5,-23)  # stubble

def nisa_head(p,c):
    P,L,D=p.poly,p.line,p.pixel
    # Black hair parted in the middle, a fringe, and two short braids tied with yellow ribbon.
    P(c['dark'],(-9,-30),(-9,-35),(-6,-39),(-1,-40),(4,-39),(7,-37),(8,-34),(8,-31),(6,-32),(4,-33),(1,-32),(-2,-33),(-5,-30),(-6,-27),(-8,-27))
    P(c['hair'],(-8,-31),(-8,-35),(-5,-38),(-1,-39),(3,-38),(6,-36),(7,-33),(4,-34),(1,-33),(-3,-34),(-5,-31),(-7,-29))
    L(c['mid'],(-6,-36),(-3,-38),(1,-38));L(c['light'],(-4,-37),(-1,-38))
    for x0 in (-9,):
        P(c['ink'],(x0-1,-29),(x0+2,-29),(x0+2,-20),(x0,-19),(x0-1,-21));P(c['dark'],(x0,-28),(x0+1,-28),(x0+1,-21),(x0,-21))
        D(c['mid'],x0,-26);D(c['mid'],x0+1,-23);D('#ecca6c',x0,-20);D('#ecca6c',x0+1,-20)
    P(c['ink'],(6,-31),(9,-31),(9,-23),(7,-22),(6,-24));P(c['dark'],(7,-30),(8,-30),(8,-24),(7,-24));D('#ecca6c',7,-23);D('#ecca6c',8,-23)
    D('#e29a86',5,-24);D('#e29a86',6,-24)  # rosy cheek

def sekar_head(p,c):
    P,L,E,D=p.poly,p.line,p.ellipse,p.pixel
    # Black hair drawn back into a low bun, grey at the front; a jasmine sprig in the bun; smile lines.
    P(c['dark'],(-9,-31),(-8,-36),(-5,-38),(0,-39),(4,-38),(7,-36),(8,-33),(5,-34),(1,-34),(-2,-33),(-4,-31),(-5,-28),(-7,-26),(-9,-27))
    P(c['hair'],(-8,-31),(-7,-35),(-4,-37),(0,-38),(3,-37),(6,-35),(3,-35),(-1,-35),(-4,-33),(-6,-29),(-8,-28))
    L(c['mid'],(-2,-37),(2,-37),(5,-35));L(c['light'],(0,-37),(3,-36))  # the grey at the front
    E(c['ink'],-15,-33,-7,-26);E(c['dark'],-14,-32,-8,-27);E(c['hair'],-13,-32,-9,-28);D(c['mid'],-11,-31)
    D('#f4f0e2',-14,-33);D('#f4f0e2',-13,-34);D('#f4f0e2',-12,-33);D('#d9c45e',-13,-33);L('#5f8a3e',(-12,-33),(-10,-32))
    L(c['skinDark'],(4,-30),(6,-30));D(c['skinDark'],7,-26);D(c['skinDark'],5,-22)  # smile lines

def gendis_head(p,c):
    P,L,D=p.poly,p.line,p.pixel
    # A short black bob cut straight at the jaw, a fringe, a jasmine clip; one grey ash fleck high on the cheek.
    P(c['dark'],(-10,-29),(-9,-35),(-6,-39),(-1,-40),(4,-39),(7,-37),(9,-34),(9,-29),(8,-27),(7,-30),(5,-32),(2,-31),(-1,-32),(-4,-31),(-6,-27),(-7,-23),(-10,-24))
    P(c['hair'],(-9,-29),(-8,-35),(-5,-38),(-1,-39),(4,-38),(7,-36),(8,-33),(7,-31),(5,-33),(2,-32),(-2,-33),(-5,-31),(-7,-27),(-8,-25))
    L(c['mid'],(-6,-36),(-3,-38),(1,-38),(4,-37));L(c['light'],(-4,-37),(-1,-38))
    D('#f4f0e2',-6,-36);D('#f4f0e2',-5,-37);D('#e8d46a',-5,-36)
    D('#9a9692',-3,-26);D('#bdb8b0',-2,-26);D('#7c7874',-3,-25);D('#9a9692',-2,-24)  # the first ash marks, by the ear

def wiryo_head(p,c):
    P,L,D=p.poly,p.line,p.pixel
    # A brown batik iket folded flat on top with the knot at the back; short hair at the nape; a full moustache.
    P(c['dark'],(-8,-31),(-9,-28),(-7,-25),(-5,-27),(-5,-31))
    P(c['hair'],(-7,-30),(-8,-28),(-6,-27),(-6,-30))
    P('#3e2a1c',(-9,-31),(-9,-36),(-5,-38),(2,-38),(6,-37),(8,-34),(8,-31),(3,-32),(-3,-32))
    P('#6a4a2e',(-8,-32),(-8,-35),(-5,-37),(2,-37),(5,-36),(7,-33),(3,-33),(-3,-33))
    for x,y in ((-6,-35),(-2,-36),(2,-35),(5,-34)):D('#c9a45c',x,y)
    L('#8a6440',(-6,-36),(0,-37))
    P('#3e2a1c',(-9,-35),(-13,-36),(-13,-32),(-9,-32));P('#6a4a2e',(-10,-34),(-12,-35),(-12,-33))
    L(c['ink'],(1,-29),(3,-29))  # brow
    P(c['hair'],(1,-24),(6,-24),(6,-23),(4,-22),(2,-23));L(c['mid'],(2,-24),(5,-24))  # moustache

def guard_head(p,c):
    P,L,D=p.poly,p.line,p.pixel
    # Short dark hair at the nape under a round steel cap with a brim, a brass lily finial and a leather chin strap.
    P(c['dark'],(-8,-31),(-9,-28),(-7,-25),(-5,-27),(-5,-31));P(c['hair'],(-7,-30),(-8,-28),(-6,-27))
    P(c['ink'],(-10,-31),(-9,-36),(-6,-39),(0,-40),(5,-39),(8,-36),(9,-31))
    P('#6c7076',(-9,-32),(-8,-36),(-5,-38),(0,-39),(5,-38),(7,-36),(8,-32))
    P('#9ea2a8',(-2,-38),(3,-38),(6,-36),(6,-33),(2,-35),(-1,-36));L('#c8ccd0',(0,-38),(3,-37))
    L(c['ink'],(-11,-31),(10,-31));L('#8a8e94',(-10,-32),(9,-32))
    D('#c9a45c',0,-41);D('#c9a45c',-1,-42);D('#c9a45c',1,-42);D('#e0bd6a',0,-43);D('#8a6a34',0,-40)
    L('#4a3020',(5,-30),(6,-23))
    L(c['ink'],(1,-29),(3,-29))  # brow

def tarno_head(p,c):
    P,L,D=p.poly,p.line,p.pixel
    # Grey-flecked hair under a wide caping with a faded cloth band; a sun-creased face and a thin moustache.
    P(c['dark'],(-8,-32),(-9,-29),(-8,-25),(-6,-24),(-5,-27),(-4,-31));P(c['hair'],(-7,-31),(-8,-28),(-6,-26),(-5,-29));D('#8a8480',-7,-29)
    P('#4b3b26',(-17,-32),(-2,-43),(1,-43),(15,-33),(14,-31),(-16,-30))
    P('#a8884e',(-15,-32),(-2,-42),(0,-42),(13,-33),(-1,-34))
    P('#caa86e',(-1,-41),(1,-41),(12,-33),(4,-34),(0,-35));L('#e2cc94',(0,-40),(4,-37))
    L('#7d6238',(-12,-33),(-6,-37));L('#7d6238',(-7,-34),(-3,-39))
    L('#3a4a6e',(-9,-33),(-2,-35),(5,-35),(10,-33))
    L('#5e4a2e',(-16,-31),(14,-32))
    L(c['ink'],(1,-29),(3,-29))
    L(c['skinDark'],(4,-30),(6,-30));D(c['skinDark'],7,-27)
    L(c['hair'],(2,-23),(5,-23));D(c['mid'],4,-23)

def harsa_head(p,c):
    P,L,D=p.poly,p.line,p.pixel
    # White hair at the temples under a brown batik blangkon with its knot at the back; a short white beard.
    P(c['dark'],(-9,-30),(-9,-33),(-7,-34),(-6,-29),(-7,-26),(-9,-27));P(c['hair'],(-8,-30),(-8,-33),(-7,-33),(-6,-29),(-8,-28))
    P('#2e2018',(-9,-32),(-9,-37),(-6,-40),(1,-40),(6,-39),(8,-36),(8,-32))
    P('#5a3e26',(-8,-33),(-8,-37),(-5,-39),(1,-39),(5,-38),(7,-35),(7,-33))
    for x,y in ((-6,-37),(-2,-38),(2,-37),(5,-35),(-4,-35),(0,-35)):D('#c9a45c',x,y)
    L('#7a5636',(-6,-38),(3,-38))
    P('#2e2018',(-9,-35),(-13,-35),(-14,-32),(-11,-31),(-9,-32));P('#5a3e26',(-10,-34),(-12,-34),(-12,-32),(-10,-33))
    L(c['ink'],(1,-29),(3,-29))
    L(c['skinDark'],(4,-30),(6,-30));D(c['skinDark'],7,-27)
    P(c['dark'],(0,-24),(6,-24),(5,-19),(1,-19),(-1,-21));P(c['hair'],(1,-23),(5,-23),(4,-20),(2,-20));D(c['light'],3,-21)
    L(c['mid'],(1,-24),(5,-24))

def ratna_head(p,c):
    P,L,E,D=p.poly,p.line,p.ellipse,p.pixel
    # Black hair drawn back into a high round bun with a red hibiscus; a gold stud earring.
    P(c['dark'],(-9,-31),(-8,-36),(-5,-38),(0,-39),(4,-38),(7,-36),(8,-33),(5,-34),(1,-34),(-2,-33),(-4,-31),(-5,-28),(-7,-26),(-9,-27))
    P(c['hair'],(-8,-31),(-7,-35),(-4,-37),(0,-38),(3,-37),(6,-35),(3,-35),(-1,-35),(-4,-33),(-6,-29),(-8,-28))
    L(c['mid'],(-3,-37),(2,-37));L(c['light'],(-1,-37),(1,-37))
    E(c['ink'],-13,-41,-5,-34);E(c['dark'],-12,-40,-6,-35);E(c['hair'],-11,-40,-7,-36);D(c['mid'],-9,-39)
    for x,y in ((-6,-37),(-5,-38),(-4,-37),(-5,-36)):D('#c8303a',x,y)
    D('#f0e070',-5,-37);D('#8a1c24',-6,-36)
    D('#e0bd6a',-4,-25)

def wisesa_head(p,c):
    P,L,D=p.poly,p.line,p.pixel
    # Neat black hair greying at the temple under a white peci with a gold band; round brass spectacles.
    P(c['dark'],(-9,-30),(-9,-33),(-7,-34),(-6,-29),(-7,-26),(-9,-27));P(c['hair'],(-8,-30),(-8,-33),(-6,-29));D(c['light'],-7,-30);D(c['light'],-8,-31)
    P('#a8a090',(-8,-33),(-8,-38),(-5,-40),(2,-40),(6,-39),(8,-37),(8,-33))
    P('#f2eee4',(-7,-34),(-7,-37),(-5,-39),(2,-39),(5,-38),(7,-36),(7,-34))
    L('#c9a45c',(-8,-34),(8,-34));L('#e0bd6a',(-6,-34),(2,-34));L('#ffffff',(-4,-38),(3,-38))
    L(c['ink'],(1,-30),(3,-30))
    L('#b08a3a',(1,-29),(4,-29));L('#b08a3a',(5,-28),(7,-28))  # thin brass spectacle rim and arm
    P(c['mid'],(2,-22),(4,-22),(3,-19));D(c['light'],3,-21)  # a neat grey goatee

def pranata_head(p,c):
    P,L,D=p.poly,p.line,p.pixel
    # A bald crown with a neat rim of white hair, half-moon spectacles low on the nose, a quill tucked behind the ear.
    P(c['ink'],(-8,-30),(-8,-34),(-5,-37),(0,-38),(5,-37),(8,-34),(8,-31))
    P(c['skinDark'],(-7,-31),(-7,-34),(-5,-36),(0,-37),(5,-36),(7,-34),(7,-31))
    P(c['skin'],(-5,-32),(-5,-34),(-3,-35),(2,-36),(5,-35),(6,-33),(6,-31))
    L(c['skinLight'],(0,-35),(3,-35));D('#f0c098',1,-34)
    P(c['dark'],(-8,-27),(-8,-32),(-6,-33),(-5,-29),(-6,-26));L(c['hair'],(-7,-32),(-7,-28));D(c['light'],-6,-31)
    L('#c8bea6',(-7,-33),(-11,-38));L('#f2ecdc',(-6,-34),(-10,-39));D('#2a2224',-6,-33)  # the quill
    L(c['hair'],(1,-30),(3,-30))  # white brow
    L('#b08a3a',(1,-27),(4,-27));D('#dfe9e4',2,-28);D('#cfe0dc',3,-28);L('#b08a3a',(5,-28),(7,-29))  # half-moon spectacles

def karta_head(p,c):
    P,L,D=p.poly,p.line,p.pixel
    # Short grizzled hair under a faded red iket tied flat round the head, the knot's ends at the back; grey stubble.
    P(c['dark'],(-9,-30),(-9,-35),(-6,-38),(0,-39),(5,-38),(8,-35),(8,-31),(4,-33),(-2,-33),(-5,-30),(-7,-26),(-9,-27))
    P(c['hair'],(-8,-30),(-8,-35),(-5,-37),(0,-38),(4,-37),(7,-34),(3,-34),(-2,-34),(-5,-31),(-7,-28))
    D(c['light'],-3,-36);D(c['light'],2,-36);D(c['mid'],-6,-33)
    L('#7a2c28',(-9,-33),(8,-33),w=2);L('#a8473b',(-8,-33),(7,-33));D('#c9a45c',-3,-33);D('#c9a45c',3,-33)
    P('#7a2c28',(-9,-33),(-13,-31),(-12,-29),(-9,-31));D('#a8473b',-11,-31)
    L(c['ink'],(1,-29),(3,-29))
    L(c['skinDark'],(4,-30),(6,-30));D(c['skinDark'],7,-27)
    for x,y in ((2,-22),(4,-22),(5,-23),(3,-21)):D(c['mid'],x,y)  # stubble

def sumi_head(p,c):
    P,L,E,D=p.poly,p.line,p.ellipse,p.pixel
    # White hair drawn back into a small low bun; a grey ash patch spreading over the cheekbone.
    P(c['dark'],(-9,-31),(-8,-36),(-5,-38),(0,-39),(4,-38),(7,-36),(8,-33),(5,-34),(1,-34),(-2,-33),(-4,-31),(-5,-28),(-7,-26),(-9,-27))
    P(c['hair'],(-8,-31),(-7,-35),(-4,-37),(0,-38),(3,-37),(6,-35),(3,-35),(-1,-35),(-4,-33),(-6,-29),(-8,-28))
    L(c['mid'],(-5,-36),(-1,-37),(3,-36));L(c['light'],(-3,-37),(0,-37))
    E(c['ink'],-13,-32,-7,-26);E(c['dark'],-12,-31,-8,-27);E(c['hair'],-11,-31,-9,-28)
    L(c['skinDark'],(4,-30),(6,-30));D(c['skinDark'],7,-27);D(c['skinDark'],1,-24)
    D('#9a9692',5,-26);D('#bdb8b0',6,-26);D('#7c7874',5,-25);D('#9a9692',6,-25);D('#bdb8b0',4,-25)  # the Ashening on her cheek

def ayu_head(p,c):
    P,L,D=p.poly,p.line,p.pixel
    # Black hair parted at the middle, drawn back into one long braid over the far shoulder.
    P(c['dark'],(-9,-30),(-9,-35),(-6,-38),(0,-39),(5,-38),(8,-35),(8,-31),(5,-33),(1,-34),(-3,-33),(-5,-30),(-7,-25),(-9,-26))
    P(c['hair'],(-8,-30),(-8,-35),(-5,-37),(0,-38),(4,-37),(7,-34),(4,-34),(0,-35),(-3,-34),(-5,-31),(-7,-27))
    L(c['mid'],(-4,-36),(0,-37),(3,-36));L(c['light'],(-2,-37),(1,-37))
    for i,y in enumerate(range(-27,-15,2)):D(c['ink'],-9+(i%2),y);D(c['hair'],-8-(i%2),y);D(c['mid'],-8-(i%2),y+1)
    D('#c8303a',-9,-15);D('#c8303a',-8,-15)  # a red thread tying the braid
    D('#e0bd6a',-4,-25)

def darto_head(p,c):
    P,L,D=p.poly,p.line,p.pixel
    # A shaved head, a rolled white towel tied round the brow, its knot at the back; a broad face, stubble.
    P(c['ink'],(-9,-30),(-9,-34),(-6,-37),(0,-38),(5,-37),(8,-34),(8,-31))
    P(c['skinDark'],(-8,-31),(-8,-34),(-5,-36),(0,-37),(5,-36),(7,-34),(7,-31))
    P(c['skin'],(-5,-32),(-5,-34),(-3,-35),(2,-36),(5,-35),(6,-33),(6,-31))
    for x,y in ((-6,-34),(-3,-36),(1,-36),(4,-35)):D(c['mid'],x,y)
    L('#bdb6a6',(-9,-33),(8,-33),w=2);L('#f2ece0',(-8,-33),(7,-33));D('#d8d0c0',-2,-32)
    P('#bdb6a6',(-9,-33),(-13,-34),(-12,-31),(-9,-31));D('#f2ece0',-11,-33)
    L(c['ink'],(1,-29),(3,-29))
    L(c['skinDark'],(4,-30),(6,-30));D(c['skinDark'],7,-27)
    for x,y in ((2,-22),(4,-22),(5,-23),(3,-21),(1,-23)):D(c['mid'],x,y)

def lastri_head(p,c):
    sari_head(p,c)
    D=p.pixel;D('#c9a45c',1,-19);D('#e0bd6a',2,-19)

def jaka_head(p,c):
    P,L,D=p.poly,p.line,p.pixel
    # Tousled black hair, a cowlick standing up at the crown and a fringe pushed to one side.
    P(c['ink'],(-10,-30),(-10,-35),(-7,-39),(-2,-41),(3,-40),(7,-38),(9,-34),(9,-30),(7,-31),(5,-33),(1,-33),(-3,-32),(-5,-29),(-7,-26),(-9,-26))
    P(c['dark'],(-9,-30),(-9,-35),(-6,-38),(-2,-40),(3,-39),(6,-37),(8,-33),(6,-32),(4,-34),(0,-34),(-4,-33),(-6,-29),(-8,-27))
    P(c['hair'],(-7,-33),(-6,-37),(-2,-39),(2,-38),(5,-36),(3,-35),(-1,-36),(-4,-34))
    L(c['mid'],(-4,-37),(0,-38));D(c['light'],-2,-38)
    P(c['dark'],(-3,-40),(-1,-44),(1,-41));P(c['dark'],(1,-40),(4,-43),(4,-40));D(c['hair'],0,-42);D(c['hair'],3,-41)
    P(c['dark'],(2,-34),(7,-33),(8,-30),(5,-31));D(c['hair'],5,-32)
    L(c['ink'],(1,-29),(3,-29))

def sastro_head(p,c):
    P,L,D=p.poly,p.line,p.pixel
    # Black hair under a black velvet peci, a little gold thread at its edge; a full moustache.
    P(c['dark'],(-9,-30),(-9,-33),(-7,-34),(-6,-29),(-7,-26),(-9,-27));P(c['hair'],(-8,-30),(-8,-33),(-6,-29))
    P('#121012',(-8,-33),(-8,-38),(-5,-40),(2,-40),(6,-39),(8,-37),(8,-33))
    P('#262228',(-7,-34),(-7,-37),(-5,-39),(2,-39),(5,-38),(7,-36),(7,-34))
    L('#3a343c',(-4,-38),(3,-38));L('#8a6a34',(-8,-34),(8,-34))
    L(c['ink'],(1,-29),(3,-29))
    P(c['hair'],(1,-24),(6,-24),(6,-23),(4,-22),(2,-23));L(c['mid'],(2,-24),(5,-24))

def ningrum_head(p,c):
    P,L,E,D=p.poly,p.line,p.ellipse,p.pixel
    # Black hair drawn back into a high sanggul with a gold pin; small gold earrings.
    P(c['dark'],(-9,-31),(-8,-36),(-5,-38),(0,-39),(4,-38),(7,-36),(8,-33),(5,-34),(1,-34),(-2,-33),(-4,-31),(-5,-28),(-7,-26),(-9,-27))
    P(c['hair'],(-8,-31),(-7,-35),(-4,-37),(0,-38),(3,-37),(6,-35),(3,-35),(-1,-35),(-4,-33),(-6,-29),(-8,-28))
    L(c['mid'],(-3,-37),(2,-37));L(c['light'],(-1,-37),(1,-37))
    E(c['ink'],-14,-38,-6,-30);E(c['dark'],-13,-37,-7,-31);E(c['hair'],-12,-37,-8,-32);D(c['mid'],-10,-36)
    L('#c9a45c',(-14,-37),(-8,-33));D('#f0d58e',-14,-38);D('#e0bd6a',-13,-37)
    D('#e0bd6a',-4,-25)

def bagus_head(p,c):
    P,L,D=p.poly,p.line,p.pixel
    # Neat black hair at the temples under a black-and-indigo batik blangkon, its knot (mondolan) at the back.
    P(c['dark'],(-9,-30),(-9,-33),(-7,-34),(-6,-29),(-7,-26),(-9,-27));P(c['hair'],(-8,-30),(-8,-33),(-6,-29))
    P('#121018',(-9,-32),(-9,-37),(-6,-40),(1,-40),(6,-39),(8,-36),(8,-32))
    P('#24304e',(-8,-33),(-8,-37),(-5,-39),(1,-39),(5,-38),(7,-35),(7,-33))
    for x,y in ((-6,-37),(-2,-38),(2,-37),(5,-35),(-4,-35),(0,-35)):D('#8a9ac8',x,y)
    P('#121018',(-9,-35),(-13,-35),(-14,-32),(-11,-31),(-9,-32));P('#24304e',(-10,-34),(-12,-34),(-12,-32),(-10,-33))
    L(c['ink'],(1,-29),(3,-29))

def kinan_head(p,c):
    P,L,D=p.poly,p.line,p.pixel
    # Black hair in two bunches tied with red bows, a straight fringe.
    P(c['dark'],(-9,-30),(-9,-35),(-6,-39),(-1,-40),(4,-39),(7,-37),(8,-34),(8,-31),(6,-32),(4,-33),(1,-32),(-2,-33),(-5,-30),(-6,-27),(-8,-27))
    P(c['hair'],(-8,-31),(-8,-35),(-5,-38),(-1,-39),(3,-38),(6,-36),(7,-33),(4,-34),(1,-33),(-3,-34),(-5,-31),(-7,-29))
    L(c['mid'],(-6,-36),(-3,-38),(1,-38));L(c['light'],(-4,-37),(-1,-38))
    P(c['ink'],(-13,-35),(-9,-36),(-9,-30),(-12,-29));P(c['dark'],(-12,-34),(-10,-35),(-10,-31),(-12,-30));D(c['mid'],-11,-33)
    for x,y in ((-10,-37),(-9,-38),(-11,-38),(-10,-36)):D('#c8303a',x,y)
    D('#e8606a',-10,-37)
    D('#e29a86',5,-24);D('#e29a86',6,-24)

HEADS=dict(darto=darto_head,lastri=lastri_head,jaka=jaka_head,sastro=sastro_head,ningrum=ningrum_head,bagus=bagus_head,kinan=kinan_head,karta=karta_head,sumi=sumi_head,ayu=ayu_head,pranata=pranata_head,guard=guard_head,tarno=tarno_head,harsa=harsa_head,ratna=ratna_head,wisesa=wisesa_head,sekar=sekar_head,gendis=gendis_head,wiryo=wiryo_head,trader=trader_head,fatih=fatih_head,nada=nada_head,bayu=bayu_head,abiyan=abiyan_head,harun=harun_head,ilham=ilham_head,sari=sari_head,danu=danu_head,nisa=nisa_head)

def npc(kind,state,f,n,portrait_scale=False):
    p=Painter();c=PALETTES[kind];own=kind;kind=STYLE.get(kind,kind)
    phase=2*pi*f/n;walk=state in ['walk','run'];run=state=='run';sit=state=='sit';attack=state in ['light','heavy']
    phaseSin=sin(phase);breath=1 if f in [4,5,6] and state in ['idle','talk','guard','sit'] else 0
    bob=breath if not walk else int(abs(phaseSin)>.57)*(-1 if run else 1)
    lean=1 if run else 0
    if state=='land':bob=[0,3,2,0][f]
    if state=='jump':bob=[2,0,-1,-1][f]
    if state=='fall':bob=-1
    if sit:bob=7+breath
    if state=='hurt':lean=[-2,-3,-2,-1][f];bob=1
    if attack:lean=([-1,-2,0,2,3,2,1,0] if state=='light' else [-2,-3,-3,-2,1,3,4,3,2,0])[f];bob=1 if abs(lean)>1 else 0
    if state=='guard':bob=2+breath
    cower=state=='cower'
    # Cowering: squatting low behind his pack, head down, hands over the hat, trembling a pixel.
    if cower:bob=6;lean=f%2
    if state=='dodge':bob=[1,2,3,4,4,3,2,1][f];lean=[1,2,3,4,4,3,2,1][f]
    if state=='defeat':bob=[0,1,3,5,8,10,12,12][f];lean=[-1,-2,-2,-3,-4,-5,-6,-6][f]
    stoop=1 if own in ('nada','harun','harsa','pranata','sumi') else 0
    if own in ('nada','harun','harsa') and walk:bob=int(abs(phaseSin)>.7)  # a slower, shorter step
    def gait(side):
        base=-3 if side==1 else 3;v=phaseSin*side
        if walk:
            span=(6 if run else 4)*(.6 if own in ('nada','harun','harsa') else 1)
            ax=base+v*span;ay=-max(0,cos(phase)*side)*(4 if run else 2)
            kx=base+v*span*.7+max(0,cos(phase)*side)*2;ky=-5+bob
        elif sit:ax=base+6;ay=-.5;kx=base+6;ky=-4
        elif cower:ax=base+(1 if side==1 else -1);ay=0;kx=base+6;ky=-7
        elif state in ['jump','fall','dodge']:
            ax=base+(4 if side==1 else -4);ay=(-3 if side==1 else -1) if state=='fall' else (-4 if side==1 else -2)
            kx=base+(5 if side==1 else -2);ky=-6+bob*.3
        else:
            spread=2 if state in ['heavy','light','guard','hurt'] else 0
            if kind=='bayu':spread+=1  # a wide, planted stance
            ax=base-side*spread;ay=0;kx=(base+ax)/2+int(bob>1);ky=-5+bob*.6
        return ((base,-11+bob),(kx,ky),(ax,ay))
    for side in [-1,1]:
        hip,knee,ankle=gait(side);legs(p,c,hip,ankle,knee,side==-1,kind in CHILD)
    p.shift=(lean+stoop,bob)
    opp=-phaseSin*(4 if run else 2)*(.6 if own in ('nada','harun','harsa') else 1) if walk else 0
    # The trader's rattan pack rides behind everything on the body.
    if kind=='trader':
        p.poly(c['ink'],(-14,-27),(-5,-27),(-4,-10),(-13,-10),(-15,-14))
        p.poly('#7a5a34',(-13,-26),(-6,-26),(-5,-11),(-12,-11),(-14,-15))
        p.poly('#a47c49',(-12,-25),(-8,-25),(-7,-12),(-11,-12),(-13,-15))
        for y in (-22,-18,-14):p.line('#5e4427',(-13,y),(-6,y))
        p.line('#c39a5d',(-11,-24),(-11,-13))
        p.poly(c['ink'],(-16,-31),(-3,-31),(-3,-26),(-16,-26))
        p.poly('#4f6d5f',(-15,-30),(-4,-30),(-4,-27),(-15,-27));p.line('#7c9a83',(-15,-29),(-4,-29));p.line('#344b42',(-10,-30),(-10,-27))
    # Mbok Sekar's bakul: a bamboo basket of jamu bottles on her back, slung in a cream selendang.
    if kind=='sekar':
        p.poly(c['ink'],(-15,-27),(-5,-28),(-4,-12),(-6,-9),(-13,-9),(-15,-13))
        p.poly('#8a6a3a',(-14,-26),(-6,-27),(-5,-12),(-7,-10),(-12,-10),(-14,-13))
        p.poly('#b08c50',(-12,-25),(-8,-26),(-7,-13),(-11,-12),(-13,-14))
        for y in (-22,-18,-14):p.line('#6a4f2a',(-14,y),(-5,y))
        # a cream cloth tied over the basket's mouth, a sheaf of herbs and a bottle neck poking out at the back
        p.poly(c['ink'],(-16,-29),(-4,-30),(-4,-26),(-16,-25));p.poly('#d9c9a6',(-15,-28),(-5,-29),(-5,-27),(-15,-26));p.line('#eee2c6',(-14,-28),(-7,-28))
        p.line('#5f8a3e',(-15,-29),(-17,-33));p.pixel('#86b052',-17,-33);p.pixel('#86b052',-16,-32);p.rect(c['ink'],-14,-32,-13,-29);p.pixel('#a85a3a',-14,-31);p.pixel('#c97a5a',-13,-31)
    # Ilham's cloth bundle: batik wrapped round his wares, knotted over the shoulder.
    if kind=='ilham':
        p.poly(c['ink'],(-15,-26),(-11,-30),(-5,-30),(-3,-26),(-3,-13),(-6,-10),(-13,-10),(-16,-14))
        p.poly('#3b4f6e',(-14,-25),(-11,-29),(-6,-29),(-4,-25),(-4,-14),(-7,-11),(-12,-11),(-15,-14))
        p.poly('#566f94',(-12,-26),(-8,-28),(-6,-25),(-6,-15),(-9,-13),(-12,-15))
        for x,y in ((-12,-22),(-9,-19),(-12,-16),(-7,-23),(-6,-17),(-10,-25)):p.pixel('#d3b26a',x,y)
        p.poly('#3b4f6e',(-6,-30),(-2,-27),(0,-24),(-2,-24),(-5,-27));p.pixel('#566f94',-3,-26)
    # Back arm.
    back=dict(trader=((c['ivoryMid'],c['ivoryDark']),None),fatih=((c['coat'],c['coatDark']),(c['skin'],c['skinDark'])),nada=((c['coat'],c['coatDark']),None),
              bayu=((c['coat'],c['coatDark']),(c['skin'],c['skinDark'])),abiyan=((c['coat'],c['coatDark']),(c['skin'],c['skinDark'])),harun=((c['coat'],c['coatDark']),(c['skin'],c['skinDark'])),
              ilham=((c['coat'],c['coatDark']),None),sari=((c['coat'],c['coatDark']),None),danu=((c['coat'],c['coatDark']),(c['skin'],c['skinDark'])),nisa=((c['coat'],c['coatDark']),(c['skin'],c['skinDark'])),
              sekar=((c['coat'],c['coatDark']),None),gendis=((c['coat'],c['coatDark']),(c['skin'],c['skinDark'])),wiryo=((c['coat'],c['coatDark']),None),
              guard=((c['ivoryMid'],c['ivoryDark']),None),tarno=((c['coat'],c['coatDark']),(c['skin'],c['skinDark'])),harsa=((c['coat'],c['coatDark']),None),ratna=((c['coat'],c['coatDark']),None),wisesa=((c['coat'],c['coatDark']),None),pranata=((c['coat'],c['coatDark']),None),
              karta=((c['coat'],c['coatDark']),ASH),sumi=((c['coat'],c['coatDark']),None),ayu=((c['coat'],c['coatDark']),None))[kind]
    if own!=kind and back[1] is ASH:back=(back[0],None)  # the townsfolk are well: no Ashening
    sleeve_arm(p,c,(4,-20),(6-opp,-16) if not cower else (8,-15),(5-opp,-12) if not cower else (7,-10),True,*back)
    # Torso, by character.
    if kind=='bayu':
        p.poly(c['ink'],(-7,-23),(0,-24),(5,-23),(7,-21),(7,-16),(6,-12),(7,-10),(5,-9),(-6,-9),(-7,-11),(-7,-16),(-8,-20))
        p.poly(c['coatDark'],(-6,-21),(-2,-23),(3,-23),(5,-21),(6,-17),(5,-10),(-5,-10),(-6,-13))
        p.poly(c['coat'],(-4,-21),(-1,-23),(3,-22),(5,-19),(5,-13),(3,-10),(-4,-11))
        # Leather apron with a neck strap and a pocket.
        p.poly('#3d2a20',(-3,-19),(5,-19),(6,-12),(6,-3),(-4,-3),(-4,-12))
        p.poly('#6e4a31',(-2,-18),(4,-18),(5,-12),(5,-4),(-3,-4),(-3,-12))
        p.poly('#8e623f',(0,-18),(4,-18),(4,-12),(4,-5),(1,-5),(1,-12))
        p.line('#a8784c',(1,-17),(1,-6))
        p.line('#3d2a20',(-2,-19),(-1,-22));p.line('#3d2a20',(4,-19),(4,-22))
        p.rect('#5a3c28',-1,-11,2,-8);p.line('#c4a06a',(-1,-11),(2,-11))
        # Faded royal kerchief at the throat.
        p.poly('#6e2c28',(-2,-23),(4,-23),(3,-21),(1,-19),(-1,-21));p.pixel('#a8473b',1,-22);p.pixel('#c9a45c',1,-21)
    else:
        p.poly(c['ink'],(-5,-22),(0,-23),(4,-22),(6,-20),(6,-16),(5,-12),(6,-10),(4,-9),(-5,-9),(-6,-11),(-5,-16),(-6,-19))
        p.poly(c['coatDark'],(-5,-20),(-2,-22),(2,-22),(4,-20),(5,-17),(4,-10),(-4,-10),(-5,-12))
        p.poly(c['coat'],(-3,-20),(-1,-22),(3,-21),(4,-18),(4,-12),(2,-10),(-3,-11))
    if kind=='fatih':
        # Open collar over a cream undershirt, a red-check cloth knotted at the waist, the sling bag's strap.
        p.poly(c['ivoryMid'],(0,-22),(2,-22),(3,-20),(1,-18));p.pixel(c['ivory'],1,-21)
        p.line('#7e2f27',(-5,-12),(5,-12),w=2);p.line('#b04a3a',(-4,-12),(4,-12))
        for x in (-3,0,3):p.pixel('#e2c79a',x,-12)
        p.poly('#7e2f27',(3,-12),(5,-12),(5,-8),(3,-9));p.pixel('#b04a3a',4,-11)
        p.line('#5a4026',(4,-22),(0,-17),(-4,-13),w=2);p.line('#8d6a44',(3,-22),(-1,-17))
        p.poly(c['ink'],(-8,-14),(-3,-14),(-2,-9),(-8,-9));p.poly('#8d6a44',(-7,-13),(-3,-13),(-3,-10),(-7,-10));p.line('#b48c5c',(-7,-12),(-4,-12))
    if kind=='trader':
        # Mustard shirt under a teal sleeveless vest, knotted sash, pack strap.
        p.poly(c['ivoryMid'],(-1,-21),(2,-22),(4,-20),(4,-12),(1,-12),(0,-17))
        p.poly(c['ivory'],(1,-21),(3,-20),(3,-14),(2,-13),(1,-16))
        p.line('#7a3f2e',(-5,-12),(5,-12),w=2);p.line('#a65a3d',(-4,-12),(4,-12));p.line('#7a3f2e',(3,-11),(4,-8))
        p.line('#4a3420',(-4,-22),(-1,-17),(0,-13),w=2)
    if kind=='nada':
        # Kebaya with a cream front, a long batik sarong and a teal shawl over the shoulder.
        p.poly(c['ivoryMid'],(0,-21),(2,-22),(4,-20),(3,-13),(1,-13))
        p.poly(c['ivory'],(1,-21),(3,-20),(2,-15),(1,-16))
        p.pixel('#c79a52',1,-18);p.pixel('#c79a52',1,-15)
        p.poly(c['ink'],(-6,-13),(5,-13),(6,-6),(6,0),(-6,0),(-7,-6))
        p.poly(c['lowDark'],(-5,-12),(4,-12),(5,-6),(5,-1),(-5,-1),(-6,-6))
        p.poly(c['lower'],(-3,-12),(4,-12),(4,-6),(4,-2),(-2,-2),(-3,-6))
        for x,y in ((-4,-9),(-1,-7),(2,-10),(3,-4),(-3,-4),(0,-3)):p.pixel('#c9a45c',x,y)
        p.line(c['lowLight'],(1,-12),(2,-2))
        p.poly('#2f4f4f',(-6,-21),(-3,-22),(-1,-20),(-5,-13),(-7,-14),(-7,-18))
        p.poly('#4f7a74',(-5,-21),(-3,-21),(-2,-20),(-5,-15),(-6,-16))
        p.line('#7da59b',(-4,-20),(-5,-17))
    if kind=='harun':
        # A brown shirt under the open olive field jacket, two flap pockets, and a checked sarong to the shins.
        p.poly(c['ivoryMid'],(-1,-21),(2,-22),(3,-20),(2,-12),(0,-12));p.line(c['ivory'],(1,-21),(1,-13))
        p.line(c['coatDark'],(-1,-21),(-1,-12));p.line(c['coatDark'],(3,-20),(3,-12))
        p.rect(c['coatDark'],-4,-18,-2,-16);p.line(c['trim'],(-4,-18),(-2,-18))
        p.poly(c['ink'],(-6,-12),(5,-12),(6,-5),(5,-3),(-5,-3),(-7,-5))
        p.poly(c['lowDark'],(-5,-11),(4,-11),(5,-5),(4,-4),(-4,-4),(-6,-5))
        for x in (-4,-1,2):p.line(c['lower'],(x,-11),(x,-4))
        for y in (-9,-6):p.line(c['lowLight'],(-5,y),(4,y))
    if kind=='ilham':
        # A long rust shirt with a cream placket, a dark sash and a coin pouch.
        p.poly(c['ivoryMid'],(0,-22),(2,-22),(2,-12),(0,-12));p.line(c['ivory'],(1,-21),(1,-13))
        p.poly(c['ink'],(-6,-12),(5,-12),(6,-7),(-6,-7));p.poly(c['coatDark'],(-5,-11),(5,-11),(5,-8),(-5,-8));p.line(c['coat'],(-3,-10),(4,-10))
        p.line('#2f2a26',(-5,-12),(5,-12),w=2);p.line('#4a423a',(-4,-12),(4,-12))
        p.rect('#6b4a2c',3,-11,5,-8);p.pixel('#c9a45c',4,-10)
    if kind=='sari':
        # Kebaya over a long purple batik sarong; the shawl end of the kerudung on the chest.
        p.poly(c['ivoryMid'],(0,-21),(2,-22),(3,-19),(2,-15),(1,-15));p.pixel(c['ivory'],1,-20)
        p.poly(c['ink'],(-6,-13),(5,-13),(6,-6),(6,0),(-6,0),(-7,-6))
        p.poly(c['lowDark'],(-5,-12),(4,-12),(5,-6),(5,-1),(-5,-1),(-6,-6))
        p.poly(c['lower'],(-3,-12),(4,-12),(4,-6),(4,-2),(-2,-2),(-3,-6))
        for x,y in ((-4,-9),(-1,-6),(2,-10),(3,-4),(-3,-3),(1,-3)):p.pixel('#d6b36a',x,y)
        p.line(c['lowLight'],(1,-12),(2,-2))
    if kind=='danu':
        # A faded blue shirt open over a white singlet, sleeves rolled, trousers rolled to the shin.
        p.poly(c['ivory'],(-1,-22),(2,-22),(3,-14),(-1,-14));p.line(c['ivoryMid'],(-1,-21),(-1,-15))
        p.line(c['coatDark'],(-2,-22),(-2,-11));p.line(c['coatDark'],(3,-21),(3,-11))
        p.rect(c['coatDark'],-5,-18,-3,-16)
        p.line('#3a2f25',(-5,-11),(5,-11),w=2)
    if kind=='nisa':
        # A yellow dress to the knee with a white collar.
        p.poly(c['ink'],(-6,-14),(6,-14),(8,-5),(6,-4),(-6,-4),(-8,-5))
        p.poly(c['coatDark'],(-5,-14),(5,-14),(7,-5),(-7,-5))
        p.poly(c['coat'],(-3,-14),(4,-14),(5,-6),(-3,-6))
        p.line(c['lowLight'],(1,-13),(3,-6))
        p.line(c['ivory'],(-2,-22),(3,-22));p.pixel(c['ivoryMid'],0,-21)
    if kind=='sekar':
        # Striped lurik kebaya with a cream front, the selendang across the chest, a long batik sarong.
        for y in (-20,-17,-14):p.line(c['coatDark'],(-4,y),(4,y))
        p.poly(c['ivoryMid'],(0,-21),(2,-22),(3,-19),(2,-14),(1,-14));p.pixel(c['ivory'],1,-20)
        p.line('#cfc0a0',(4,-22),(0,-17),(-5,-13),w=2);p.line('#eee2c6',(3,-22),(-1,-17))
        p.poly(c['ink'],(-6,-13),(5,-13),(6,-6),(6,0),(-6,0),(-7,-6))
        p.poly(c['lowDark'],(-5,-12),(4,-12),(5,-6),(5,-1),(-5,-1),(-6,-6))
        p.poly(c['lower'],(-3,-12),(4,-12),(4,-6),(4,-2),(-2,-2),(-3,-6))
        for x,y in ((-4,-9),(-1,-6),(2,-10),(3,-4),(-3,-3),(1,-3),(0,-9)):p.pixel('#d9b46a',x,y)
        p.line(c['lowLight'],(1,-12),(2,-2))
    if kind=='gendis':
        # A faded teal dress to the knee with a cream collar.
        p.poly(c['ink'],(-6,-14),(6,-14),(8,-5),(6,-4),(-6,-4),(-8,-5))
        p.poly(c['coatDark'],(-5,-14),(5,-14),(7,-5),(-7,-5))
        p.poly(c['coat'],(-3,-14),(4,-14),(5,-6),(-3,-6))
        p.line(c['lowLight'],(1,-13),(3,-6));p.pixel(c['trim'],-1,-9);p.pixel(c['trim'],3,-11)
        p.line(c['ivory'],(-2,-22),(3,-22));p.pixel(c['ivoryMid'],0,-21)
    if kind=='wiryo':
        # The relay-post coat: navy, a brass button row, a high collar; the letter satchel on a strap.
        p.line(c['coatDark'],(1,-22),(1,-10));[p.pixel('#e0bd6a',2,y) for y in (-20,-17,-14,-11)]
        p.line(c['trim'],(-2,-22),(3,-22))
        p.line('#4a3020',(4,-22),(0,-17),(-4,-13),w=2);p.line('#7a5432',(3,-22),(-1,-17))
        p.poly(c['ink'],(-9,-15),(-2,-15),(-2,-8),(-9,-8));p.poly('#6e4a2c',(-8,-14),(-3,-14),(-3,-9),(-8,-9));p.line('#94683e',(-8,-13),(-3,-13))
        p.pixel('#eee2c6',-6,-15);p.pixel('#eee2c6',-5,-15);p.pixel('#c9a45c',-6,-12)
    if kind=='guard':
        # The tabard over grey mail: the lily in gold on the chest, a belt with a brass buckle, the tabard's skirt over the greaves.
        p.line(c['ivoryMid'],(-5,-21),(-3,-22));p.line(c['ivory'],(4,-21),(5,-20))
        p.pixel(c['trim'],1,-20);p.pixel(c['trim'],0,-19);p.pixel(c['trim'],1,-19);p.pixel(c['trim'],2,-19);p.pixel(c['trim'],1,-18);p.pixel(c['trim'],1,-17);p.pixel('#e0bd6a',1,-20)
        p.poly(c['ink'],(-5,-12),(5,-12),(5,-5),(-5,-5));p.poly(c['coatDark'],(-4,-11),(4,-11),(4,-6),(-4,-6));p.poly(c['coat'],(-2,-11),(3,-11),(3,-6),(-2,-6))
        p.line(c['trim'],(-4,-6),(4,-6))
        p.line('#2e2218',(-5,-12),(5,-12),w=2);p.rect('#c9a45c',0,-13,1,-12)
    if kind=='tarno':
        # Indigo lurik stripes, rolled sleeves, a white towel round the neck, a rope belt.
        for y in (-20,-17,-14):p.line(c['trim'],(-4,y),(4,y))
        p.poly(c['ivory'],(-4,-23),(4,-23),(5,-21),(2,-19),(1,-21),(-2,-21));p.line(c['ivoryMid'],(2,-21),(3,-16));p.line(c['ivory'],(1,-21),(2,-17))
        p.line('#8a6a40',(-5,-11),(5,-11));p.line('#b08a58',(-4,-11),(3,-11))
    if kind=='harsa':
        # The closed beskap, cut away at the front, gold buttons; the batik jarik wrapped to the shins.
        p.line(c['coatDark'],(0,-22),(3,-14))
        for y in (-20,-18,-16):p.pixel('#e0bd6a',2,y)
        p.poly(c['ink'],(-6,-13),(5,-13),(6,-5),(5,-3),(-5,-3),(-7,-5))
        p.poly(c['lowDark'],(-5,-12),(4,-12),(5,-5),(4,-4),(-4,-4),(-6,-5))
        p.poly(c['lower'],(-3,-12),(4,-12),(4,-5),(-2,-4))
        for x,y in ((-4,-9),(-1,-7),(2,-10),(3,-5),(-3,-5),(0,-10)):p.pixel('#c9a45c',x,y)
        p.line(c['lowLight'],(2,-12),(3,-4))
    if kind=='ratna':
        # Coral kebaya with a cream front and brooch, a purple batik sarong.
        p.poly(c['ivoryMid'],(0,-21),(2,-22),(3,-19),(2,-14),(1,-14));p.pixel(c['ivory'],1,-20);p.pixel('#e0bd6a',1,-19)
        p.poly(c['ink'],(-6,-13),(5,-13),(6,-6),(6,0),(-6,0),(-7,-6))
        p.poly(c['lowDark'],(-5,-12),(4,-12),(5,-6),(5,-1),(-5,-1),(-6,-6))
        p.poly(c['lower'],(-3,-12),(4,-12),(4,-6),(4,-2),(-2,-2),(-3,-6))
        for x,y in ((-4,-9),(-1,-6),(2,-10),(3,-4),(-3,-3),(1,-3),(0,-9)):p.pixel('#e0b070',x,y)
        p.line(c['lowLight'],(1,-12),(2,-2))
    if kind=='wisesa':
        # The healer's long white robe, the gold lily band down the front, a narrow cord belt.
        p.poly(c['ink'],(-6,-13),(5,-13),(6,-6),(6,-1),(-6,-1),(-7,-6))
        p.poly(c['coatDark'],(-5,-12),(4,-12),(5,-6),(5,-2),(-5,-2),(-6,-6))
        p.poly(c['coat'],(-3,-12),(4,-12),(4,-6),(4,-3),(-2,-3),(-3,-6))
        p.line(c['trim'],(1,-22),(1,-3));p.line('#e0bd6a',(2,-22),(2,-3))
        for y in (-18,-9):p.pixel('#8a6a34',1,y);p.pixel('#e0bd6a',0,y);p.pixel('#e0bd6a',2,y)
        p.line('#b0a080',(-5,-13),(5,-13))
    if kind=='pranata':
        # The long archive coat to the shins over dark trousers, a row of cloth buttons, a gold lily pin at the breast.
        p.poly(c['ink'],(-6,-13),(5,-13),(6,-5),(5,-3),(-5,-3),(-7,-5))
        p.poly(c['coatDark'],(-5,-12),(4,-12),(5,-5),(4,-4),(-4,-4),(-6,-5))
        p.poly(c['coat'],(-3,-12),(4,-12),(4,-5),(-2,-4))
        p.line(c['coatDark'],(1,-22),(1,-4));[p.pixel('#24302a',2,y) for y in (-20,-17,-14,-11,-8)]
        p.line(c['ivoryMid'],(-1,-22),(2,-22))
        p.pixel(c['trim'],-2,-19);p.pixel('#e0bd6a',-2,-20);p.pixel(c['trim'],-3,-19);p.pixel(c['trim'],-1,-19)
    if kind=='karta':
        # A washed-out green shirt open at the throat, sleeves rolled, a rope belt, brown trousers rolled to the shin.
        p.poly(c['ivoryMid'],(0,-22),(2,-22),(3,-20),(1,-18));p.pixel(c['ivory'],1,-21)
        p.line(c['coatDark'],(1,-19),(1,-11));p.rect(c['coatDark'],-4,-18,-2,-16)
        p.line('#5e4a2e',(-5,-11),(5,-11),w=2);p.line('#8a7048',(-4,-11),(4,-11));p.line('#8a7048',(3,-10),(4,-8))
    if kind in ('sumi','ayu'):
        # Kebaya with a cream front, a long sarong to the ankle.
        p.poly(c['ivoryMid'],(0,-21),(2,-22),(4,-20),(3,-13),(1,-13))
        p.poly(c['ivory'],(1,-21),(3,-20),(2,-15),(1,-16))
        p.pixel(c['trim'],1,-18);p.pixel(c['trim'],1,-15)
        p.poly(c['ink'],(-6,-13),(5,-13),(6,-6),(6,0),(-6,0),(-7,-6))
        p.poly(c['lowDark'],(-5,-12),(4,-12),(5,-6),(5,-1),(-5,-1),(-6,-6))
        p.poly(c['lower'],(-3,-12),(4,-12),(4,-6),(4,-2),(-2,-2),(-3,-6))
        for x,y in ((-4,-9),(-1,-6),(2,-10),(3,-4),(-3,-3),(1,-3)):p.pixel('#c9a45c' if kind=='ayu' else '#8a7a68',x,y)
        p.line(c['lowLight'],(1,-12),(2,-2))
        if kind=='sumi':p.poly('#4a3a30',(-6,-21),(-3,-22),(-1,-20),(-5,-13),(-7,-14),(-7,-18));p.line('#6e5a4a',(-4,-20),(-5,-17))  # a worn shawl
    if kind=='abiyan':
        # An oversized cream shirt with a patched elbow and knee-length shorts.
        p.poly(c['ink'],(-6,-14),(6,-14),(7,-8),(6,-6),(-6,-6),(-7,-8))
        p.poly(c['coatDark'],(-5,-14),(5,-14),(6,-8),(5,-7),(-5,-7),(-6,-8))
        p.poly(c['coat'],(-3,-14),(4,-14),(5,-9),(3,-8),(-3,-8))
        p.poly(c['lowDark'],(-5,-8),(5,-8),(5,-5),(-5,-5));p.line(c['lower'],(-3,-7),(4,-7))
        p.poly('#8d6f52',(-3,-19),(-1,-19),(-1,-17),(-3,-17))
        p.line(c['ivory'],(-1,-21),(2,-21))
    # Front hand pose.
    hx,hy=-3-opp,-12;ex,ey=-5-opp*.65,-16
    if state in ['idle','talk']:
        if kind=='trader':hx,hy=-1,-21;ex,ey=-6,-17   # holds his pack strap
        if kind=='fatih':hx,hy=-3,-12;ex,ey=-5,-16
        if kind=='nada':hx,hy=4,-12;ex,ey=-1,-15        # rests on the cane
        if kind=='bayu':hx,hy=-4,-11;ex,ey=-6,-16
        if kind=='abiyan':hx,hy=-2,-12;ex,ey=-5,-16
        if kind=='harun':hx,hy=-2,-12;ex,ey=-5,-15
        if kind=='ilham':hx,hy=-1,-20;ex,ey=-6,-17   # holds the bundle's knot
        if kind=='sari':hx,hy=-5,-13;ex,ey=-6,-17    # basket on the forearm
        if kind=='danu':hx,hy=-2,-23;ex,ey=-7,-19    # steadies the hoe on his shoulder
        if kind=='nisa':hx,hy=-3,-12;ex,ey=-5,-16
        if kind=='sekar':hx,hy=1,-15;ex,ey=-5,-15     # hands folded at the waist
        if kind=='gendis':hx,hy=1,-17;ex,ey=-4,-15    # holds her marked arm close
        if kind=='wiryo':hx,hy=-3,-14;ex,ey=-6,-17    # a hand on the satchel
        if kind=='guard':hx,hy=8,-14;ex,ey=3,-17      # grips the spear upright, out in front
        if kind=='tarno':hx,hy=-1,-12;ex,ey=-5,-15
        if kind=='ratna':hx,hy=2,-16;ex,ey=-4,-15     # holds out a mango
        if kind=='wisesa':hx,hy=1,-15;ex,ey=-5,-15    # hands folded at the waist
        if kind=='pranata':hx,hy=-4,-11;ex,ey=-6,-16  # the register carried at the hip
        if kind=='karta':hx,hy=-2,-13;ex,ey=-5,-16    # grey hands held loose, a little away from the body
        if kind=='sumi':hx,hy=1,-14;ex,ey=-4,-15      # the marked hand in her lap
        if kind=='ayu':hx,hy=1,-17;ex,ey=-4,-15       # holds her grey arm close
        if own=='lastri':hx,hy=1,-15;ex,ey=-5,-15     # hands folded at the waist
        if own=='kinan':hx,hy=-3,-12;ex,ey=-5,-16
    if own in ('nada','harun','harsa') and walk:hx,hy=4-opp*.3,-12;ex,ey=-1-opp*.3,-15
    if kind=='guard' and walk:hx,hy=8,-14;ex,ey=3,-17
    if sit:hx,hy=3,-10;ex,ey=-4,-12
    if cower:hx,hy=5,-10;ex,ey=1,-15
    if attack and kind=='bayu':
        # Bayu demonstrates with a forge hammer, never a sword.
        k=f/(n-1);hx,hy=-3+10*k,-22+10*k;ex,ey=hx-4,hy+4
        p.line(c['ink'],(hx,hy),(hx+3,hy-7),w=3);p.line('#8a6a48',(hx,hy),(hx+3,hy-7))
        p.rect('#4a4a4e',hx+1,hy-10,hx+6,hy-7);p.line('#7c7c80',(hx+1,hy-10),(hx+6,hy-10))
    if own in ('nada','harsa') and not attack and state not in ['jump','fall','dodge','defeat','hurt']:
        # Walking cane from the front hand to the ground.
        p.line(c['ink'],(hx+2,hy-1),(hx+4,0-bob),w=3);p.line('#7a5638',(hx+2,hy-1),(hx+4,-1-bob));p.line('#9c7450',(hx+1,hy-1),(hx+3,hy-1))
    hp=p.shift
    p.shift=(lean+stoop+(2 if cower else 0),bob+stoop+(4 if cower else 0))
    face(p,c,cower or state in ['idle','talk','sit','guard'] and f==7,state=='talk' and f%4 in (1,2),kind)
    HEADS[own](p,c)
    p.shift=hp
    front=dict(trader=((c['ivory'],c['ivoryMid']),None),fatih=((c['coat'],c['coatDark']),(c['skin'],c['skinDark'])),nada=((c['coat'],c['coatDark']),None),
               bayu=((c['coat'],c['coatDark']),(c['skin'],c['skinDark'])),abiyan=((c['coat'],c['coatDark']),(c['skin'],c['skinDark'])),harun=((c['coat'],c['coatDark']),(c['skin'],c['skinDark'])),
               ilham=((c['coat'],c['coatDark']),None),sari=((c['coat'],c['coatDark']),None),danu=((c['coat'],c['coatDark']),(c['skin'],c['skinDark'])),nisa=((c['coat'],c['coatDark']),(c['skin'],c['skinDark'])),
               sekar=((c['coat'],c['coatDark']),None),gendis=((c['coat'],c['coatDark']),(c['skin'],c['skinDark'])),wiryo=((c['coat'],c['coatDark']),None),
               guard=((c['ivory'],c['ivoryMid']),None),tarno=((c['coat'],c['coatDark']),(c['skin'],c['skinDark'])),harsa=((c['coat'],c['coatDark']),None),ratna=((c['coat'],c['coatDark']),None),wisesa=((c['coat'],c['coatDark']),None),pranata=((c['coat'],c['coatDark']),None),
               karta=((c['coat'],c['coatDark']),ASH),sumi=((c['coat'],c['coatDark']),None),ayu=((c['coat'],c['coatDark']),ASH))[kind]
    if own!=kind and front[1] is ASH:front=(front[0],None)
    calm=state in ['idle','talk','walk']
    if kind=='danu' and calm:
        # The hoe rides on his shoulder, blade behind him.
        p.line(c['ink'],(hx+1,hy+2),(-11,-31),w=3);p.line('#8a6a48',(hx+1,hy+2),(-11,-31))
        p.poly(c['ink'],(-14,-34),(-9,-32),(-10,-26),(-14,-27));p.poly('#6e6e72',(-13,-33),(-10,-32),(-11,-27),(-13,-28))
    if kind=='guard' and state not in ['jump','fall','dodge','defeat','hurt']:
        # The spear: an ash shaft from the ground to above the cap, a steel leaf head, a maroon tassel.
        sx=hx+1;p.line(c['ink'],(sx,-1-bob),(sx,-50),w=3);p.line('#8a6a48',(sx,-2-bob),(sx,-49));p.line('#a8845c',(sx,-30),(sx,-46))
        p.poly(c['ink'],(sx-2,-50),(sx,-57),(sx+2,-50),(sx,-48));p.poly('#b8bcc2',(sx-1,-50),(sx,-55),(sx+1,-50));p.pixel('#e8ecf0',sx,-54)
        p.pixel('#7a2a30',sx-1,-48);p.pixel('#7a2a30',sx-1,-47);p.pixel('#a8473b',sx-2,-46)
    sleeve_arm(p,c,(-4,-20),(ex,ey),(hx,hy),False,*front)
    if kind=='pranata' and calm:
        # A slim register bound in maroon, a gold lily on its spine, carried against the hip.
        p.poly(c['ink'],(hx-3,hy-5),(hx+2,hy-5),(hx+2,hy+3),(hx-3,hy+3));p.poly('#6a1e26',(hx-2,hy-4),(hx+1,hy-4),(hx+1,hy+2),(hx-2,hy+2))
        p.line('#e8e0cc',(hx+1,hy-4),(hx+1,hy+1));p.pixel('#e0bd6a',hx-1,hy-2);p.pixel('#c9a45c',hx-1,hy-1)
        p.pixel(c['skin'],hx,hy-1);p.pixel(c['skin'],hx-1,hy)
    if kind=='ratna' and calm:
        p.ellipse(c['ink'],hx-2,hy-4,hx+2,hy);p.ellipse('#e8a030',hx-1,hy-3,hx+1,hy-1);p.pixel('#f8d060',hx-1,hy-3);p.pixel('#7a9a30',hx,hy-5)
    if kind=='sari' and calm:
        # A woven basket hung on the forearm, greens poking out.
        p.poly(c['ink'],(-10,-15),(-2,-15),(-3,-8),(-9,-8));p.poly('#9a7442',(-9,-14),(-3,-14),(-4,-9),(-8,-9))
        p.line('#c39a5d',(-8,-12),(-4,-12));p.line('#7a5a34',(-8,-10),(-4,-10))
        p.line('#5f8a3e',(-8,-16),(-6,-15));p.pixel('#86b052',-5,-16);p.pixel('#b04a3a',-7,-16)
    if kind=='nada':
        # Two fingers lost to the Ashening: ash-grey, flaking.
        p.pixel('#8c8a88',hx+1,hy);p.pixel('#b3b0aa',hx+1,hy-1);p.pixel('#6f6d6c',hx+2,hy)
    if own=='gendis':
        # The Ashening's first marks on her forearm: grey patches, a fleck lifting off like ash.
        mx,my=ex+(hx-ex)*.5,ey+(hy-ey)*.5;p.pixel('#9a9692',mx,my);p.pixel('#bdb8b0',mx+1,my);p.pixel('#7c7874',mx,my+1)
        if state in ['idle','talk'] and f in (2,3,4):p.pixel('#c8c4bc',mx+1,my-2-(f-2))
    # Arunika (2026-12-09): the Ashening picks at random along 7-B, so the valley has it too, not only Nada.
    if own=='fatih':
        # A grey band round the wrist, half hidden by the hand.
        p.pixel('#9a9692',hx,hy-2);p.pixel('#7c7874',hx+1,hy-2);p.pixel('#bdb8b0',hx,hy-3)
    if own=='bayu':
        # Two fingertips gone grey from the forge hand.
        p.pixel('#8c8a88',hx+1,hy);p.pixel('#b3b0aa',hx,hy+1);p.pixel('#6f6d6c',hx+1,hy+1)
    if own=='danu':
        # A grey patch on the forearm under the hoe, a fleck lifting off like ash.
        mx,my=ex+(hx-ex)*.55,ey+(hy-ey)*.55;p.pixel('#9a9692',mx,my);p.pixel('#bdb8b0',mx+1,my);p.pixel('#7c7874',mx,my+1);p.pixel('#9a9692',mx+1,my+1)
        if state in ['idle','talk'] and f in (4,5,6):p.pixel('#c8c4bc',mx+1,my-2-(f-4))
    if own=='sari':
        # The back of the hand under the basket gone grey.
        p.pixel('#9a9692',hx,hy);p.pixel('#bdb8b0',hx+1,hy-1);p.pixel('#7c7874',hx-1,hy)
    if own=='karta':
        # Both forearms ash-grey to past the wrist; flakes lift off now and then.
        p.pixel('#bdb8b0',hx,hy-1);p.pixel('#6f6d6c',hx+1,hy)
        if state in ['idle','talk'] and f in (3,4,5):p.pixel('#c8c4bc',hx+1,hy-3-(f-3))
    if kind=='sumi':
        # The back of her hand gone grey.
        p.pixel('#9a9692',hx,hy);p.pixel('#bdb8b0',hx+1,hy-1);p.pixel('#7c7874',hx-1,hy)
    if own=='ayu':
        # The grey has climbed past the elbow: a patch on the upper arm, a fleck lifting off like ash.
        mx,my=ex+(-4-ex)*.4,ey+(-20-ey)*.4;p.pixel('#9a9692',mx,my);p.pixel('#bdb8b0',mx+1,my);p.pixel('#7c7874',mx,my+1)
        if state in ['idle','talk'] and f in (1,2,3):p.pixel('#c8c4bc',hx+1,hy-2-(f-1))
    if kind=='abiyan':
        p.pixel('#5f8a3e',ex+(hx-ex)*.8,ey+(hy-ey)*.8);p.pixel('#86b052',ex+(hx-ex)*.8+1,ey+(hy-ey)*.8)  # grass bracelet
    if kind=='bayu' and state in ['idle','talk']:
        # A hammer hangs from the apron belt.
        p.line(c['ink'],(-6,-12),(-8,-4),w=3);p.line('#8a6a48',(-6,-12),(-8,-5));p.rect('#4a4a4e',-10,-4,-6,-2)
    if state=='dodge' and 1<=f<=6:
        angle=[0,-10,-29,-51,-57,-40,-17,0][f]
        im=p.im.rotate(angle,resample=Image.Resampling.NEAREST,center=(AX,AY-13),expand=False)
        bb=im.getbbox();out=Image.new('RGBA',im.size);out.alpha_composite(im,(0,AY-bb[3]+1));p.im=out
    if state=='defeat' and f>=4:
        angle=[0,0,0,0,18,40,65,83][f]
        im=p.im.rotate(angle,resample=Image.Resampling.NEAREST,center=(AX,AY-8),expand=False)
        bb=im.getbbox();out=Image.new('RGBA',im.size);out.alpha_composite(im,(0,AY-bb[3]+1));p.im=out
    if kind in CHILD and not portrait_scale:
        # Same child scale as Suri in Chapter I.
        bb=p.im.getbbox();part=p.im.crop(bb)
        part=part.resize((round(part.width*.78),round(part.height*.78)),Image.Resampling.NEAREST)
        out=Image.new('RGBA',p.im.size);out.alpha_composite(part,(AX-part.width//2,AY-part.height+1));p.im=out
    if kind=='bayu' and not portrait_scale:
        # A head taller than Daffa: a big man who used to wear armour.
        bb=p.im.getbbox();part=p.im.crop(bb)
        part=part.resize((round(part.width*1.06),round(part.height*1.08)),Image.Resampling.NEAREST)
        out=Image.new('RGBA',p.im.size);out.alpha_composite(part,(AX-part.width//2+1,AY-part.height+1));p.im=out
    return p.im

def portrait(kind,blinking=False):
    sprite=npc(kind,'talk',7 if blinking else 0,8,portrait_scale=True)
    top={'trader':-45,'abiyan':-44,'nisa':-44,'gendis':-44,'wiryo':-43,'guard':-44,'tarno':-45,'fatih':-43,'ilham':-43,'sari':-43,'danu':-43}.get(kind,-42);left=-14 if kind=='trader' else -13
    return sprite.crop((AX+left,AY+top,AX+left+25,AY+top+25))

# The trader alone has a fifteenth row: cowering while creatures hold the Everwold road (actors.js `cower`).
EXTRA=dict(trader=dict(cower=4))
def atlas(kind):
    rows=dict(STATES)|EXTRA.get(kind,{})
    sheet=Image.new('RGBA',(CW*max(rows.values()),CH*len(rows)))
    for row,(name,n) in enumerate(rows.items()):
        for f in range(n):sheet.alpha_composite(npc(kind,name,f,n),(f*CW,row*CH))
    return sheet

def preview(path):
    kinds=[k for k in PALETTES if not ONLY or k in ONLY]
    old={k:Image.open(CHAR/(k+'.png')) for k in [*kinds,'najwa','daffa'] if (CHAR/(k+'.png')).exists()}
    cell=lambda im,row,f:im.crop((f*CW,row*CH,(f+1)*CW,(row+1)*CH))
    W,H=(len(kinds)+2)*64,3*58+40
    out=Image.new('RGBA',(W+20,H),'#3a4240')
    # Row 1: the leads as the reference, then the new NPCs (idle); row 2: walk; row 3: the old NPCs.
    cols=['najwa','daffa',*kinds]
    for i,k in enumerate(cols):
        x=10+i*64-8
        if k in PALETTES:
            a=npc(k,'idle',0,8);b=npc(k,'walk',2,8);t=npc(k,'talk',1,8)
        else:
            a=cell(old[k],0,0);b=cell(old[k],1,2);t=cell(old[k],7,1)
        out.alpha_composite(a,(x,0));out.alpha_composite(b,(x,58))
        if k in PALETTES and k in old:out.alpha_composite(cell(old[k],0,0),(x,116))
    out=out.resize((out.width*4,out.height*4),Image.Resampling.NEAREST)
    # Portraits strip below, at 4x.
    strip=Image.new('RGBA',(out.width,25*4+16),'#2a302f')
    for i,k in enumerate(kinds):
        im=portrait(k).resize((100,100),Image.Resampling.NEAREST);strip.alpha_composite(im,(16+(i+2)*256,8))
    full=Image.new('RGBA',(out.width,out.height+strip.height));full.alpha_composite(out,(0,0));full.alpha_composite(strip,(0,out.height))
    full.save(path)

ONLY=[]
def write():
    for k in PALETTES:
        if ONLY and k not in ONLY:continue
        atlas(k).save(CHAR/(k+'.png'),optimize=True)
    sheet=Image.open(CHAR/'portraits.png').convert('RGBA')
    if sheet.width<len(PEOPLE)*25:
        wide=Image.new('RGBA',(len(PEOPLE)*25,sheet.height));wide.alpha_composite(sheet,(0,0));sheet=wide
    for k in PALETTES:
        if ONLY and k not in ONLY:continue
        col=PEOPLE.index(k)*25
        for row,blink in ((0,False),(25,True)):
            sheet.paste((0,0,0,0),(col,row,col+25,row+25));sheet.alpha_composite(portrait(k,blink),(col,row))
    sheet.save(CHAR/'portraits.png',optimize=True)

if __name__=='__main__':
    if '--only' in sys.argv:ONLY[:]=sys.argv[sys.argv.index('--only')+1].split(',')
    if '--preview' in sys.argv:preview(sys.argv[sys.argv.index('--preview')+1])
    elif '--write' in sys.argv:write()
    else:print(__doc__)
