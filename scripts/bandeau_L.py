#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Profil TEINTE + LUMINOSITÉ des bandeaux (heros internes + footer + cartes sombres + CTA),
5 points de course, desktop 1440, texte + overlays fixes masqués.
Critères : teinte ≥ 350° ET L ∈ [7,0 % ; 12,0 %] (sur la famille rouge ; ink hors famille signalé)."""
import io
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
def hx(t):return '#%02x%02x%02x'%(int(t[0]),int(t[1]),int(t[2]))
base='http://localhost:5199'
from playwright.sync_api import sync_playwright
HF="()=>{for(const e of document.querySelectorAll('*')){const p=getComputedStyle(e).position;if(p==='fixed'||p==='sticky')e.style.display='none';}}"
HT="*,*::before,*::after{color:transparent!important;text-shadow:none!important;}"
HERO=['/arythmies','/arythmies/fibrillation-atriale','/traitements/ablation-catheter','/traitements/pacemaker','/cardio-check-up','/faq']
def band(px,im,box,diag=True):
    out=[]
    for pos in [0,25,50,75,100]:
        if diag:
            x=int(box['l']+(box['r']-box['l'])*(0.08+0.47*pos/100));y=int(box['t']+(box['b']-box['t'])*(0.12+0.76*pos/100))
        else:
            x=int(box['l']+(box['r']-box['l'])*0.5);y=int(box['t']+(box['b']-box['t'])*(0.05+0.9*pos/100))
        x=min(max(x,0),im.size[0]-1);y=min(max(y,0),im.size[1]-1);c=px[x,y];out.append((pos,c,hue(c),lum(c)*100))
    return out
rows=[]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_context(viewport={'width':1440,'height':900},device_scale_factor=1,reduced_motion='reduce').new_page()
    # heros internes
    for route in HERO:
        pg.goto(base+route,wait_until='networkidle');pg.wait_for_timeout(500)
        h=pg.evaluate("()=>{const s=document.querySelector('section');const r=s.getBoundingClientRect();return {l:0,r:1440,t:Math.max(r.top,0),b:Math.min(r.bottom,900)};}")
        pg.evaluate(HF);pg.add_style_tag(content=HT);pg.wait_for_timeout(120)
        im=Image.open(io.BytesIO(pg.screenshot())).convert('RGB');px=im.load()
        for pos,c,hu,L in band(px,im,h):rows.append((route+' (hero)',pos,c,hu,L))
    # footer + carte sombre CTA final + carte "Avant la maladie", sur home (pleine page)
    pg.goto(base+'/',wait_until='networkidle');pg.wait_for_timeout(500)
    boxes=pg.evaluate("""()=>{
      const g=(sel,f)=>{const e=[...document.querySelectorAll(sel)].filter(f)[0];if(!e)return null;const r=e.getBoundingClientRect();return {l:Math.round(r.left),r:Math.round(r.right),t:Math.round(r.top+scrollY),b:Math.round(r.bottom+scrollY)};};
      return {cta:g('section',e=>e.className.includes('bandeau-rouge')),
              carte:g('div',e=>e.className.includes('from-encre')&&(e.textContent||'').includes('Avant la maladie')),
              footer:(()=>{const f=document.querySelector('footer');const r=f.getBoundingClientRect();return {l:Math.round(r.left),r:Math.round(r.right),t:Math.round(r.top+scrollY),b:Math.round(r.bottom+scrollY)};})()};
    }""")
    pg.evaluate(HF);pg.add_style_tag(content=HT);pg.wait_for_timeout(120)
    im=Image.open(io.BytesIO(pg.screenshot(full_page=True))).convert('RGB');px=im.load()
    for name,bx,diag in [('footer',boxes['footer'],False),('CTA final Home (bandeau)',boxes['cta'],True),('carte sombre from-encre',boxes['carte'],True)]:
        if not bx:continue
        for pos,c,hu,L in band(px,im,bx,diag):rows.append((name,pos,c,hu,L))
    b.close()
print("=== BANDEAUX — teinte + luminosité (texte+overlays masqués). Critère : teinte ≥350°, L ∈ [7,0;12,0] ===")
print(f"  {'page/élément':34} {'pos':>4} {'hex':8} {'teinte':>7} {'L%':>6}  verdict")
badhue=[];badL=[]
for name,pos,c,hu,L in rows:
    vh='' if hu>=350 else ' TEINTE<350'
    vl='' if 7.0<=L<=12.0 else (' L<7' if L<7.0 else ' L>12')
    if vh:badhue.append((name,pos,hu))
    if vl and 'from-encre' not in name:badL.append((name,pos,L,vl))  # ink des cartes = hors famille
    print(f"  {name[:34]:34} {str(pos)+'%':>4} {hx(c):8} {hu:6.1f}° {L:5.1f}% {vh}{vl}")
print(f"\n  → teinte : {'✅ toutes ≥350' if not badhue else '❌ '+str(badhue)}")
print(f"  → luminosité famille rouge : {'✅ toutes ∈[7,0;12,0]' if not badL else '⚠ '+str(badL)}")
print("  (note : la carte sombre `from-encre → to-encre-nuit` descend vers ink #2c1810 = --c-nuit,")
print("   brun-noir HORS famille bordeaux (mission §2 : ne pas toucher) → son extrémité basse L<4 est attendue.)")
