#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Profil TEINTE + LUMINOSITÉ des bandeaux (heros internes + footer + bandeau CTA),
5 points de course, DESKTOP 1440 ET MOBILE 390 (étendu 29/07), capture pleine page,
texte + overlays fixes + SVG décoratifs masqués.

CRITÈRES 29/07 (règle « or partout ») : les bandeaux portent du texte or #f9d99b →
  - teinte >= 350° en CHAQUE point ;
  - AUCUN point au-dessus de L 9,6 % (= #8b4045, extrémité claire de --rouge-bandeau,
    or 5,29). Tolérance +0,6 pt pour le grain screen 5 % des heros/CTA (le pixel grainé
    le plus clair reste >= 4,9 d'or) ;
  - à chaque point on affiche aussi le ratio de l'or --or-sur-rouge sur le pixel mesuré.
La carte sombre from-encre n'est PAS un bandeau (dégradé vers ink documenté) : couverte
par gold_audit/rouge_audit, pas ici."""
import sys, io
from PIL import Image

def lum(rgb):
    def f(c):
        c/=255.0;return c/12.92 if c<=0.03928 else ((c+0.055)/1.055)**2.4
    return 0.2126*f(rgb[0])+0.7152*f(rgb[1])+0.0722*f(rgb[2])
def hue(rgb):
    r,g,b=[x/255 for x in rgb[:3]];mx,mn=max(r,g,b),min(r,g,b);d=mx-mn
    if d==0:return 0.0
    if mx==r:h=((g-b)/d)%6
    elif mx==g:h=(b-r)/d+2
    else:h=(r-g)/d+4
    return h*60
def contrast(a,b):
    la,lb=lum(a),lum(b);H,D=max(la,lb),min(la,lb);return (H+0.05)/(D+0.05)
def hx(t):return '#%02x%02x%02x'%(int(t[0]),int(t[1]),int(t[2]))

GOLD=(249,217,155)          # --or-sur-rouge
L_MAX=9.6+0.6               # plafond règle 29/07 + grain screen
base='http://localhost:5199'
from playwright.sync_api import sync_playwright
HF="()=>{for(const e of document.querySelectorAll('*')){const p=getComputedStyle(e).position;if(p==='fixed'||p==='sticky')e.style.visibility='hidden';}}"
HT="*,*::before,*::after{color:transparent!important;text-shadow:none!important;} svg{visibility:hidden!important;}"
HERO=['/arythmies','/arythmies/fibrillation-atriale','/traitements/ablation-catheter','/traitements/pacemaker','/cardio-check-up','/faq']
BOXJS="""()=>{
  const abs=(e)=>{const r=e.getBoundingClientRect();return {l:Math.round(r.left),r:Math.round(r.right),t:Math.round(r.top+scrollY),b:Math.round(r.bottom+scrollY)};};
  const out={};
  const s=document.querySelector('section');if(s)out.hero=abs(s);
  const f=document.querySelector('footer');if(f)out.footer=abs(f);
  const cta=[...document.querySelectorAll('section')].find(e=>(e.className||'').toString().includes('bandeau-rouge'));if(cta)out.cta=abs(cta);
  return out;
}"""
def band(px,W,H,box,diag=True):
    """Un point d'échantillonnage peut tomber sur un ÉLÉMENT ENFANT posé sur le bandeau
    (bouton bg-craie du CTA, carte, QR) : ce n'est pas le fond. Si le pixel est clair
    (L > 30), on cherche un pixel de bandeau à proximité (offsets x) avant d'abandonner."""
    out=[]
    for pos in [0,25,50,75,100]:
        if diag:
            x=int(box['l']+(box['r']-box['l'])*(0.08+0.47*pos/100));y=int(box['t']+(box['b']-box['t'])*(0.12+0.76*pos/100))
        else:
            x=int((box['l']+box['r'])*0.5);y=int(box['t']+(box['b']-box['t'])*(0.05+0.9*pos/100))
        x=min(max(x,0),W-1);y=min(max(y,0),H-1);c=px[x,y]
        if lum(c)*100>30:
            for dx in (-80,-50,-25,25,50,80,-120,120):
                xx=min(max(x+dx,box['l']),min(box['r'],W-1))
                cc=px[xx,y]
                if lum(cc)*100<=30:
                    x,c=xx,cc;break
        out.append((pos,c,hue(c),lum(c)*100))
    return out

rows=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for vlab,w,h in [('desktop-1440',1440,900),('mobile-390',390,844)]:
        pg=b.new_context(viewport={'width':w,'height':h},device_scale_factor=1,reduced_motion='reduce').new_page()
        def snap(route,names):
            pg.goto(base+route,wait_until='networkidle');pg.wait_for_timeout(600)
            boxes=pg.evaluate(BOXJS)
            pg.evaluate(HF);pg.add_style_tag(content=HT);pg.wait_for_timeout(150)
            im=Image.open(io.BytesIO(pg.screenshot(full_page=True))).convert('RGB');px=im.load();W,H=im.size
            for key,label,diag in names:
                bx=boxes.get(key)
                if not bx:continue
                for pos,c,hu,L in band(px,W,H,bx,diag):rows.append((vlab,label,pos,c,hu,L))
        for route in HERO:
            snap(route,[('hero',route+' (hero)',True)])
        snap('/',[('footer','footer (home)',False),('cta','CTA final home',True)])
        pg.close()
    b.close()

print(f"=== BANDEAUX 1440 + 390 — critères : teinte >= 350° ; L <= 9,6 (+0,6 grain) ; or affiché ===")
print(f"  {'vp':13} {'bandeau':34} {'pos':>4} {'hex':8} {'teinte':>7} {'L%':>6} {'or':>5}  verdict")
bad=[]
for vlab,name,pos,c,hu,L in rows:
    r=contrast(GOLD,c)
    v=[]
    if hu<350:v.append('TEINTE<350')
    if L>L_MAX:v.append(f'L>{L_MAX}')
    if v:bad.append((vlab,name,pos,hu,L,v))
    print(f"  {vlab:13} {name[:34]:34} {str(pos)+'%':>4} {hx(c):8} {hu:6.1f}° {L:5.1f}% {r:5.2f}  {'❌ '+' '.join(v) if v else '✅'}")
print(f"\n  → {'✅ tous les points conformes' if not bad else '❌ '+str(len(bad))+' point(s) hors critère : '+str(bad)}")
sys.exit(1 if bad else 0)
