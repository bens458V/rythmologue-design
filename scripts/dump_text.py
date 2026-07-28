#!/usr/bin/env python3
"""Dump body.innerText of every route to a folder (one .txt per route).
Usage: dump_text.py <out_dir> [--base-url http://localhost:5199]"""
import sys, os, re
from rouge_routes import ROUTES

def slug(r):
    return (r.strip('/').replace('/', '__') or 'home')

def main():
    out = sys.argv[1]
    base = 'http://localhost:5199'
    if '--base-url' in sys.argv:
        base = sys.argv[sys.argv.index('--base-url') + 1]
    os.makedirs(out, exist_ok=True)
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_context(viewport={'width': 1440, 'height': 900}).new_page()
        for r in ROUTES:
            pg.goto(base + r, wait_until='networkidle')
            pg.wait_for_timeout(500)
            # Expand every collapsible panel is unnecessary: content stays in DOM (grid 0fr).
            txt = pg.evaluate("() => document.body.innerText")
            # Normalize trailing whitespace per line so cosmetic diffs don't fire.
            txt = '\n'.join(line.rstrip() for line in txt.split('\n'))
            with open(os.path.join(out, slug(r) + '.txt'), 'w') as f:
                f.write(txt)
            print(f'  dumped {r} ({len(txt)} chars)')
        b.close()

if __name__ == '__main__':
    main()
