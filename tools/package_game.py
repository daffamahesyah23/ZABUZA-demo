"""Bundle the static chapter as a double-clickable HTML game and a source zip."""
import argparse
import base64
import json
import mimetypes
import re
import zipfile
from pathlib import Path
from html import escape

ROOT=Path(__file__).resolve().parents[1]
DIST=ROOT/'dist'

def uri(path):
    mime=mimetypes.guess_type(path.name)[0] or 'application/octet-stream'
    return 'data:'+mime+';base64,'+base64.b64encode(path.read_bytes()).decode('ascii')

def make_offline():
    assets={str(p.relative_to(DIST)):uri(p) for p in sorted((DIST/'assets').rglob('*')) if p.is_file() and p.suffix not in ['.py','.txt']}
    modules={}
    for path in sorted(DIST.glob('*.js')):
        source=path.read_text()
        source=source.replace("new URL('./assets/backgrounds/ch2/'+key+'-'+name+'.png',import.meta.url)","globalThis.zabuzaAsset('assets/backgrounds/ch2/'+key+'-'+name+'.png')")
        source=re.sub(r"from (['\"])\./([^'\"]+)\1",r"from 'zabuza/\2'",source)
        source=source.replace("new URL(path, import.meta.url).href","globalThis.zabuzaAsset(path)")
        source=source.replace("new URL('./assets/audio/' + cue + '.ogg', import.meta.url)","globalThis.zabuzaAsset('assets/audio/'+cue+'.ogg')")
        source=source.replace("new URL('./assets/backgrounds/' + key + '.webp', import.meta.url)","globalThis.zabuzaAsset('assets/backgrounds/'+key+'.webp')")
        source=source.replace("guardian.src='assets/bosses/guardian.png'","guardian.src=globalThis.zabuzaAsset('assets/bosses/guardian.png')")
        source=source.replace("new URL('./assets/props/'+name+'-board.png',import.meta.url)","globalThis.zabuzaAsset('assets/props/'+name+'-board.png')")
        source=source.replace("new URL('./assets/backgrounds/terrain/'+key+'.png',import.meta.url)","globalThis.zabuzaAsset('assets/backgrounds/terrain/'+key+'.png')")
        source=re.sub(r"new URL\('(\./assets/[^']+)',import.meta.url\)",r"globalThis.zabuzaAsset('\1')",source)
        assert 'import.meta.url' not in source,path.name
        modules['zabuza/'+path.name]='data:text/javascript;base64,'+base64.b64encode(source.encode()).decode()
    css=(DIST/'style.css').read_text()
    css=re.sub(r'url\((assets/[^)]+)\)',lambda m:'url('+assets[m[1]]+')',css)
    html=(DIST/'index.html').read_text()
    html=re.sub(r'<link rel="preload"[^>]+>','',html)
    html=html.replace('href="favicon.svg"','href="'+uri(DIST/'favicon.svg')+'"')
    html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>')
    embedded='<script>const embedded='+json.dumps(assets,separators=(',',':'))+';globalThis.zabuzaAsset=p=>embedded[p.startsWith("./")?p.slice(2):p]</script>'
    return html.replace('<script type="module" src="main.js"></script>',embedded+'<script type="importmap">'+json.dumps({'imports':modules},separators=(',',':'))+'</script><script type="module">import "zabuza/main.js";</script>')

def package(dest):
    dest.parent.mkdir(parents=True,exist_ok=True)
    html=make_offline()
    archive=dest.with_suffix('.tmp')
    with zipfile.ZipFile(archive,'w',zipfile.ZIP_DEFLATED,compresslevel=6) as z:
        z.writestr('ZABUZA/Play ZABUZA.html',html)
        for p in sorted(ROOT.rglob('*')):
            rel=p.relative_to(ROOT)
            if not p.is_file() or any(part in {'.git','.openai','work','downloads','review','chapter2','__pycache__','art-inbox','qa'} for part in rel.parts):continue
            z.write(p,'ZABUZA/'+str(rel))
    archive.replace(dest)

if __name__=='__main__':
    cli=argparse.ArgumentParser()
    cli.add_argument('--output',type=Path,default=DIST/'downloads'/'ZABUZA.zip')
    cli.add_argument('--offline',type=Path,help='Also write a standalone game for local verification')
    args=cli.parse_args()
    package(args.output.resolve())
    if args.offline:args.offline.write_text(make_offline())
    print(args.output)
