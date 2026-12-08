#!/bin/bash
# stitch.sh PROJECTDIR PORT WIDTH OUT  — render 480-wide tiles across the strip and join them.
# EXTRA='room=shrine&kind=plain' adds URL params for every tile (tools/pixelcore/heartwood).
set -e
D=$1; PORT=$2; WW=$3; OUT=$4; S=/root/.claude/skills/pixelcore
cd $D; export PX_PORT=$PORT
node $S/scripts/serve.mjs --port $PORT --detach >/dev/null 2>&1 || true
xs=""; x=0; while :; do xs="$xs $x"; [ $((x+480)) -ge $WW ] && break; x=$((x+400)); [ $((x+480)) -gt $WW ] && x=$((WW-480)); done
for x in $xs; do timeout 150 node $S/scripts/shot.mjs index.html --params "cam=$x,0${EXTRA:+&$EXTRA}" --out shots/tile-$x.png --view ${VIEW:-final} --timeout 120000 2>&1 | grep -E "ERROR|OK" ; done
python3 - "$D" "$WW" "$OUT" $xs <<'PY'
import sys
from PIL import Image
d,ww,out=sys.argv[1],int(sys.argv[2]),sys.argv[3]; xs=[int(v) for v in sys.argv[4:]]
canvas=Image.new('RGB',(ww,360))
for i,x in enumerate(xs):
  t=Image.open(f'{d}/shots/tile-{x}.png').convert('RGB')
  left=0 if i==0 else (xs[i-1]+480+x)//2-x   # take each tile from the midpoint of its overlap
  canvas.paste(t.crop((left,0,480,360)),(x+left,0))
canvas.save(out)
PY
echo wrote $OUT
