#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Audit OR complet : pixel réel derrière CHAQUE élément or du site (or-clair #c9a96e ET
gold-deep/or-patine #7a5d28), ratio WCAG. Échantillonnage sur capture PLEINE PAGE aux
coordonnées ABSOLUES (les éléments sous le pli sont mesurés correctement), overlays fixes
et texte masqués. Aucun < 4,5. Signale <4,5 et FRAGILE (<5 % de marge)."""
import sys, io
from PIL import Image
from rouge_routes import ROUTES

def lum(rgb):
    def f(c):
        c/=255.0;return c/12.92 if c<=0.03928 else ((c+0.055)/1.055)**2.4
    return 0.2126*f(rgb[0])+0.7152*f(rgb[1])+0.0722*f(rgb[2])
def contrast(a,b):
    la,lb=lum(a),lum(b);H,D=max(la,lb),min(la,lb);return (H+0.05)/(D+0.05)
def over(fg,a,bg):return tuple(fg[i]*a+bg[i]*(1-a) for i in range(3))
def prgb(s):
    import re;s=s.strip()
    m=re.match(r'rgba?\(([^)]+)\)',s);p=[x for x in re.split(r'[,\s/]+',m.group(1)) if x]
    return tuple(float(p[i]) for i in range(3))+((float(p[3]) if len(p)>3 else 1.0),)
def hx(t):return '#%02x%02x%02x'%(int(t[0]),int(t[1]),int(t[2]))

base='http://localhost:5199'
# or = hue 32-52°, saturation ≥ 0.30 (exclut offwhite/craie ~0.03) — capture #c9a96e ET #7a5d28
JS="""()=>{const out=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;const s=new Set();
 while((n=w.nextNode())){const t=(n.textContent||'').trim();if(t.length<2)continue;const el=n.parentElement;if(!el||s.has(el))continue;
  const cs=getComputedStyle(el);const m=cs.color.match(/[\\d.]+/g);if(!m)continue;const r=+m[0],g=+m[1],b=+m[2];
  const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;const sat=mx>0?d/mx:0;let h=0;
  if(d){if(mx==r)h=((g-b)/d)%6;else if(mx==g)h=(b-r)/d+2;else h=(r-g)/d+4;}h*=60;if(h<0)h+=360;
  if(h>=32&&h<=52&&sat>=0.30){let fx=false,cls='';for(let p=el;p;p=p.parentElement){const ps=getComputedStyle(p).position;if(ps==='fixed'||ps==='sticky'){fx=true;break;}}
   const rc=el.getBoundingClientRect();if(rc.width<2||rc.height<2)continue;s.add(el);cls=(el.className||'').toString();
   out.push({txt:t.slice(0,26),color:cs.color,ax:Math.round(rc.left+rc.width/2+scrollX),ay:Math.round(rc.top+rc.height/2+scrollY),fx,cls:cls.slice(0,40),fs:parseFloat(cs.fontSize)});}}
 return out;}"""
from playwright.sync_api import sync_playwright
rows=[];fails=[];fragile=[];seen=set()
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_context(viewport={'width':1440,'height':900},device_scale_factor=1,reduced_motion='reduce').new_page()
    for route in ROUTES:
        pg.goto(base+route,wait_until='networkidle');pg.wait_for_timeout(500)
        golds=pg.evaluate(JS)
        pg.evaluate("()=>{for(const e of document.querySelectorAll('*')){const p=getComputedStyle(e).position;if(p==='fixed'||p==='sticky')e.style.display='none';}}")
        pg.add_style_tag(content="*,*::before,*::after{color:transparent!important;text-shadow:none!important;}");pg.wait_for_timeout(120)
        im=Image.open(io.BytesIO(pg.screenshot(full_page=True))).convert('RGB');px=im.load();W,H=im.size
        for gd in golds:
            if gd['fx']:continue
            key=(route,gd['txt'],gd['ax'],gd['ay'])
            if key in seen:continue
            seen.add(key)
            x,y=gd['ax'],gd['ay']
            if not(0<=x<W and 0<=y<H):continue
            bg=px[x,y];col=prgb(gd['color']);eff=over(col[:3],col[3],bg);r=contrast(eff,bg)
            large=gd['fs']>=24
            thr=3.0 if large else 4.5
            mark='❌' if r<thr else ('⚠' if r<thr*1.05 else '')
            rec=(route,gd['txt'],hx(col[:3]),hx(bg),r,thr,mark)
            rows.append(rec)
            if r<thr:fails.append(rec)
            elif r<thr*1.05:fragile.append(rec)
    b.close()
print(f"=== AUDIT OR — {len(rows)} éléments or mesurés (pixel réel, pleine page) ===")
print(f"  {'page':30} {'texte':27} {'or':8} {'fond':8} {'ratio':>6} {'seuil':>5}")
for route,txt,orc,bg,r,thr,mark in rows:
    print(f"  {route[:30]:30} {txt[:27]:27} {orc:8} {bg:8} {r:5.2f} {thr:5.1f} {mark}")
print(f"\n  → {len(fails)} sous seuil · {len(fragile)} FRAGILE (<5 %)")
if fails:
    print("  ÉCHECS :")
    for route,txt,orc,bg,r,thr,mark in fails:print(f"    ❌ [{route}] « {txt} » or={orc} fond={bg} = {r:.2f} < {thr}")
if fragile:
    print("  FRAGILES :")
    for route,txt,orc,bg,r,thr,mark in fragile:print(f"    ⚠ [{route}] « {txt} » fond={bg} = {r:.2f} (seuil {thr})")
sys.exit(1 if fails else 0)
