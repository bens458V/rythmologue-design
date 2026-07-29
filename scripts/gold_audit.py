#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Audit OR + CRAIE complet, pixel réel derrière CHAQUE glyphe (méthode 29/07).

Plus JAMAIS le pixel du CENTRE d'un élément : pour chaque NŒUD DE TEXTE de la famille
OR (teinte 32-52°, saturation >= 0,30 — capture #f9d99b, #c9a96e ET #7a5d28) ou CRAIE
(neutres clairs, max(R,G,B) >= 230, saturation <= 0,15 — capture offwhite/white et leurs
opacités), on balaye ses getClientRects LIGNE PAR LIGNE sur toute leur largeur (pas de
3 px) sur la capture PLEINE PAGE aux coordonnées ABSOLUES, texte + overlays fixes masqués,
et on retient le RATIO MINIMAL avec la position du pire pixel. Le centre passait 4,87 sur
l'eyebrow du hero quand ses derniers glyphes tombaient à 3,73.
Texte translucide composé sur le pixel avant ratio. Seuil 4,5 (corps) / 3,0 (grand
>= 24px ou >= 18,66px gras). reduced_motion='reduce' obligatoire (Reveal figés).
Usage : gold_audit.py [1440|390|both]  (défaut both). Sortie 1 si échec."""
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
    m=re.match(r'rgba?\(([^)]+)\)',s)
    if not m:return None
    p=[x for x in re.split(r'[,\s/]+',m.group(1)) if x]
    return tuple(float(p[i]) for i in range(3))+((float(p[3]) if len(p)>3 else 1.0),)
def hx(t):return '#%02x%02x%02x'%(int(t[0]),int(t[1]),int(t[2]))

base='http://localhost:5199'
# Par NŒUD DE TEXTE : famille (or|craie), couleur calculée, rects de ligne ABSOLUS.
JS=r"""()=>{const out=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
 while((n=w.nextNode())){const t=(n.textContent||'').trim();if(t.length<2)continue;const el=n.parentElement;if(!el)continue;
  const cs=getComputedStyle(el);if(cs.visibility==='hidden'||cs.display==='none')continue;
  if(parseFloat(cs.opacity)===0)continue;
  const m=cs.color.match(/[\d.]+/g);if(!m)continue;const r=+m[0],g=+m[1],b=+m[2];
  const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;const sat=mx>0?d/mx:0;let h=0;
  if(d){if(mx==r)h=((g-b)/d)%6;else if(mx==g)h=(b-r)/d+2;else h=(r-g)/d+4;}h*=60;if(h<0)h+=360;
  let fam=null;
  if(h>=32&&h<=52&&sat>=0.30)fam='or';
  else if(mx>=230&&sat<=0.15)fam='craie';
  if(!fam)continue;
  let fx=false;for(let p=el;p;p=p.parentElement){const ps=getComputedStyle(p).position;if(ps==='fixed'||ps==='sticky'){fx=true;break;}}
  if(fx)continue;
  // garde de CLIPPING : un texte replié (accordéon grid 0fr + overflow hidden, pc-reveal…)
  // garde des rects mais n'est pas peint → on intersecte avec chaque ancêtre clippant
  const clip=(rc)=>{let L=rc.left,R=rc.right,T=rc.top,B=rc.bottom;
    for(let p=el;p;p=p.parentElement){const ps=getComputedStyle(p);
      if(/(hidden|clip|auto|scroll)/.test(ps.overflow+ps.overflowX+ps.overflowY)){
        const pr=p.getBoundingClientRect();L=Math.max(L,pr.left);R=Math.min(R,pr.right);T=Math.max(T,pr.top);B=Math.min(B,pr.bottom);}}
    return {L,R,T,B,ok:(R-L>=2)&&(B-T>=2)};};
  const range=document.createRange();range.selectNodeContents(n);
  const rects=[];
  for(const rc of range.getClientRects()){
    if(rc.width<2||rc.height<2)continue;
    const c=clip(rc);if(!c.ok)continue;
    rects.push({l:Math.round(c.L+scrollX),r:Math.round(c.R+scrollX),y:Math.round((c.T+c.B)/2+scrollY)});
  }
  if(!rects.length)continue;
  out.push({fam,txt:t.slice(0,26),color:cs.color,fs:parseFloat(cs.fontSize),fw:cs.fontWeight,rects});}
 return out;}"""

from playwright.sync_api import sync_playwright
arg=sys.argv[1] if len(sys.argv)>1 else 'both'
VPS=[('desktop-1440',1440,900),('mobile-390',390,844)]
if arg=='1440':VPS=VPS[:1]
elif arg=='390':VPS=VPS[1:]

total_fails=0
with sync_playwright() as p:
    b=p.chromium.launch()
    for vlab,w,h in VPS:
        pg=b.new_context(viewport={'width':w,'height':h},device_scale_factor=1,reduced_motion='reduce').new_page()
        rows=[];fails=[];fragile=[]
        for route in ROUTES:
            pg.goto(base+route,wait_until='networkidle');pg.wait_for_timeout(500)
            nodes=pg.evaluate(JS)
            pg.evaluate("()=>{for(const e of document.querySelectorAll('*')){const p=getComputedStyle(e).position;if(p==='fixed'||p==='sticky')e.style.visibility='hidden';}}")
            pg.add_style_tag(content="*,*::before,*::after{color:transparent!important;text-shadow:none!important;}")
            pg.wait_for_timeout(120)
            im=Image.open(io.BytesIO(pg.screenshot(full_page=True))).convert('RGB');px=im.load();W,H=im.size
            for nd in nodes:
                col=prgb(nd['color'])
                if not col:continue
                worst=None
                for rc in nd['rects']:
                    y=rc['y']
                    if not(0<=y<H):continue
                    for x in range(max(rc['l']+1,0),min(rc['r']-1,W),3):
                        bg=px[x,y];eff=over(col[:3],col[3],bg);r=contrast(eff,bg)
                        if worst is None or r<worst[0]:worst=(r,x,y,bg)
                if worst is None:continue
                r,x,y,bg=worst
                fw=nd['fw']
                large=nd['fs']>=24 or (nd['fs']>=18.66 and (fw in ('700','800','900','bold') or (fw.isdigit() and int(fw)>=700)))
                thr=3.0 if large else 4.5
                rec=(route,nd['fam'],nd['txt'],hx(col[:3]),hx(bg),r,thr,x,y)
                rows.append(rec)
                if r<thr:fails.append(rec)
                elif r<thr*1.05:fragile.append(rec)
        pg.close()
        total_fails+=len(fails)
        print(f"\n=== AUDIT OR+CRAIE {vlab} — {len(rows)} nœuds balayés (ratio MINIMAL par ligne) ===")
        print(f"  → {len(fails)} sous seuil · {len(fragile)} FRAGILE (<5 % de marge)")
        if fails:
            print("  ÉCHECS :")
            for route,fam,txt,c,bg,r,thr,x,y in sorted(fails,key=lambda z:z[5]):
                print(f"    ❌ [{route}] {fam} « {txt} » {c} sur {bg} = {r:.2f} < {thr} (pire pixel x={x},y={y})")
        if fragile:
            print("  FRAGILES :")
            for route,fam,txt,c,bg,r,thr,x,y in sorted(fragile,key=lambda z:z[5]):
                print(f"    ⚠ [{route}] {fam} « {txt} » {c} sur {bg} = {r:.2f} (seuil {thr}, pire pixel x={x},y={y})")
    b.close()
print(f"\nTOTAL : {total_fails} échec(s)")
sys.exit(1 if total_fails else 0)
