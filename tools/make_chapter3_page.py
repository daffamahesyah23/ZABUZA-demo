#!/usr/bin/env python3
"""Writes dist/bab3/index.html, the Chapter III page on Pages, from dist/index.html.

The page loads the same modules and assets from the parent folder; data-edition="chapter3" makes a new journey begin on
the royal road with Chapters I-II behind it, and keeps its own save slots (progression.js, edition.js).
  python3 tools/make_chapter3_page.py           write it
  python3 tools/make_chapter3_page.py --check   exit 1 if it is out of date
"""
import re,sys
from pathlib import Path
DIST=Path(__file__).resolve().parents[1]/'dist'
def build():
    html=(DIST/'index.html').read_text(encoding='utf-8')
    html=html.replace('<html lang="en">','<html lang="en" data-edition="chapter3">',1)
    html=re.sub(r'(href|src)="(?!https?:|#|/|\.\./|data:)([^"]+)"',r'\1="../\2"',html)
    html=html.replace('<title>ZABUZA</title>','<title>ZABUZA · Chapter III</title>',1)
    html=html.replace('<span>CHAPTER I</span>','<span>CHAPTER III</span>',1)
    for need in ('data-edition="chapter3"','src="../main.js"','href="../style.css"','<span>CHAPTER III</span>'):
        assert need in html,need
    return html
if __name__=='__main__':
    out=DIST/'bab3'/'index.html';html=build()
    if '--check' in sys.argv:
        ok=out.is_file() and out.read_text(encoding='utf-8')==html
        print('bab3/index.html is current' if ok else 'bab3/index.html is out of date: run tools/make_chapter3_page.py');sys.exit(0 if ok else 1)
    out.parent.mkdir(exist_ok=True);out.write_text(html,encoding='utf-8');print('wrote',out.relative_to(DIST.parent))
