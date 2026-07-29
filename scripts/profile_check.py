#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Contrôle du profil horizontal du hero home vs la rampe de référence.
Échantillonne le fond (texte + overlays fixes masqués) à x = 2,8,15,22,30,38,46 %
sur la bande 30-70 % de hauteur (mesuré à 50 %). Table : x | cible | obtenu | teinte | dE2000.
Tolérance : dE2000 ≤ 3 ET teinte ≥ 350° sur CHAQUE point.

RUN 29/07 — deux références séparées, car la règle « aucun fond sous texte or au-dessus de
#8b4045 (L 9,6 %) » a déplacé la portion claire :
  DESKTOP : portion sombre 0-30 % validée cliente INTACTE ; l'éclaircissement démarre à
    53 % (après la colonne de texte, fin mesurée 50,3 %) → à 38 et 46 % la rampe TIENT
    #8b4045. L'ancien stop #994b50@38 % (or 4,44, échec) vit désormais à 58 %, sous la photo.
  MOBILE : cap 46/47 % supprimé (le trait vertical). Mêmes 5 stops sombres respacés sur
    0-100 % (0/27/50/73/100) → cibles interpolées aux x de contrôle."""
import sys, io, math
from PIL import Image

REF_DESKTOP = [(2,'#6a212b'),(8,'#732830'),(15,'#7a2e36'),(22,'#83373d'),(30,'#8b4045'),(38,'#8b4045'),(46,'#8b4045')]
# MOBILE : interpolation sRGB des stops #6a212b 0 / #732830 27 / #7a2e36 50 / #83373d 73 / #8b4045 100
REF_MOBILE = [(2,'#6b222b'),(8,'#6d232c'),(15,'#6f252e'),(22,'#71272f'),(30,'#742931'),(38,'#762b33'),(46,'#792d35')]
# cible à x=2 % : la rampe démarre #6a212b à 0 %, interp vers le stop suivant
def h2r(h):
    h=h.lstrip('#');return tuple(int(h[i:i+2],16) for i in (0,2,4))
def hue(rgb):
    r,g,b=[x/255 for x in rgb[:3]];mx,mn=max(r,g,b),min(r,g,b);d=mx-mn
    if d==0:return 0.0
    if mx==r:h=((g-b)/d)%6
    elif mx==g:h=(b-r)/d+2
    else:h=(r-g)/d+4
    return h*60
def _lin(c):
    c/=255.0;return c/12.92 if c<=0.04045 else ((c+0.055)/1.055)**2.4
def lab(rgb):
    r,g,b=(_lin(c) for c in rgb[:3]);x=r*.4124564+g*.3575761+b*.1804375;y=r*.2126729+g*.7151522+b*.072175;z=r*.0193339+g*.119192+b*.9503041
    xn,yn,zn=.95047,1.,1.08883
    def f(t):return t**(1/3) if t>216/24389 else (841/108)*t+4/29
    fx,fy,fz=f(x/xn),f(y/yn),f(z/zn);return (116*fy-16,500*(fx-fy),200*(fy-fz))
def de2000(r1,r2):
    l1,a1,b1=lab(r1);l2,a2,b2=lab(r2);c1=math.hypot(a1,b1);c2=math.hypot(a2,b2);cb=(c1+c2)/2
    g=0.5*(1-math.sqrt(cb**7/(cb**7+25.**7))) if cb>0 else 0
    a1p,a2p=(1+g)*a1,(1+g)*a2;c1p,c2p=math.hypot(a1p,b1),math.hypot(a2p,b2)
    h1p=math.degrees(math.atan2(b1,a1p))%360 if (a1p or b1) else 0;h2p=math.degrees(math.atan2(b2,a2p))%360 if (a2p or b2) else 0
    dlp=l2-l1;dcp=c2p-c1p
    if c1p*c2p==0:dhp=0
    elif abs(h2p-h1p)<=180:dhp=h2p-h1p
    elif h2p-h1p>180:dhp=h2p-h1p-360
    else:dhp=h2p-h1p+360
    dHp=2*math.sqrt(c1p*c2p)*math.sin(math.radians(dhp)/2);lpb=(l1+l2)/2;cpb=(c1p+c2p)/2
    if c1p*c2p==0:hpb=h1p+h2p
    elif abs(h1p-h2p)<=180:hpb=(h1p+h2p)/2
    elif h1p+h2p<360:hpb=(h1p+h2p+360)/2
    else:hpb=(h1p+h2p-360)/2
    t=1-.17*math.cos(math.radians(hpb-30))+.24*math.cos(math.radians(2*hpb))+.32*math.cos(math.radians(3*hpb+6))-.20*math.cos(math.radians(4*hpb-63))
    dth=30*math.exp(-(((hpb-275)/25)**2));rc=2*math.sqrt(cpb**7/(cpb**7+25.**7)) if cpb>0 else 0
    sl=1+(.015*(lpb-50)**2)/math.sqrt(20+(lpb-50)**2);sc=1+.045*cpb;sh=1+.015*cpb*t;rt=-math.sin(math.radians(2*dth))*rc
    return math.sqrt((dlp/sl)**2+(dcp/sc)**2+(dHp/sh)**2+rt*(dcp/sc)*(dHp/sh))
def hx(t):return '#%02x%02x%02x'%(int(t[0]),int(t[1]),int(t[2]))

base=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:5199'
from playwright.sync_api import sync_playwright
HIDE_FIXED="()=>{for(const e of document.querySelectorAll('*')){const p=getComputedStyle(e).position;if(p==='fixed'||p==='sticky')e.style.visibility='hidden';}}"
def run(vw,vh,label,region,REF):
    with sync_playwright() as p:
        b=p.chromium.launch();pg=b.new_context(viewport={'width':vw,'height':vh},device_scale_factor=1,reduced_motion='reduce').new_page()
        pg.goto(base+'/',wait_until='networkidle');pg.wait_for_timeout(600)
        box=pg.evaluate(region)
        pg.evaluate(HIDE_FIXED);pg.add_style_tag(content="*,*::before,*::after{color:transparent!important;text-shadow:none!important;}");pg.wait_for_timeout(150)
        png=pg.screenshot();im=Image.open(io.BytesIO(png)).convert('RGB');px=im.load()
        y=int(box['top']+box['h']*0.5)
        print(f"\n=== {label} — profil horizontal (y={y}, bande 30-70 %) ===")
        print(f"  {'x%':>3} | {'cible':8} | {'obtenu':8} | {'teinte':>7} | {'dE2000':>7} | verdict")
        allok=True
        for pct,ref in REF:
            x=min(int(box['left']+box['w']*pct/100),im.size[0]-1);yy=min(y,im.size[1]-1)
            got=px[x,yy];h=hue(got);de=de2000(got,h2r(ref))
            ok=de<=3 and h>=350
            allok=allok and ok
            print(f"  {pct:3d} | {ref:8} | {hx(got):8} | {h:6.0f}° | {de:7.2f} | {'✅' if ok else '❌'+(' dE>3' if de>3 else '')+(' hue<350' if h<350 else '')}")
        print(f"  → {label} : {'✅ TOUS les points passent' if allok else '❌ au moins un point sort'}")
        b.close();return allok
# desktop : hero = 1re section
DESK="()=>{const s=document.querySelector('section');const r=s.getBoundingClientRect();return {top:r.top,left:0,w:1440,h:r.height};}"
# mobile : la colonne de copie (hero-copy-mobile) porte la rampe
MOB="()=>{const c=[...document.querySelectorAll('div')].find(e=>e.className&&e.className.includes('hero-copy-mobile'));const r=c.getBoundingClientRect();return {top:r.top,left:r.left,w:390,h:r.height};}"
ok1=run(1440,900,'DESKTOP 1440',DESK,REF_DESKTOP)
ok2=run(390,844,'MOBILE 390',MOB,REF_MOBILE)
sys.exit(0 if (ok1 and ok2) else 1)
