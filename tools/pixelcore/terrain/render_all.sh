#!/bin/bash
# render_all.sh WORKDIR PORT OUTDIR [key ...] — stitch every map's terrain frame (../stitch.sh) into OUTDIR/<key>.png
set -e
D=$1; PORT=$2; OUT=$3; shift 3
HERE=$(cd "$(dirname "$0")" && pwd)
KEYS=${@:-$(cd $D/maps && ls *.json | grep -v -e '^plan-' -e '^brief-' | sed 's/.json$//')}
mkdir -p $OUT
for k in $KEYS; do
  W=$(python3 -c "import json;print(json.load(open('$D/maps/$k.json'))['width'])")
  rm -f $D/shots/tile-*.png
  EXTRA="map=$k" bash $HERE/../stitch.sh $D $PORT $W $OUT/$k.png >/dev/null
  echo "$k done"
done
