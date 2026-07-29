#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Contrôle FAMILLE des bandeaux (hero page interne + footer) : profil de teinte le long
de la course, texte + overlays fixes masqués. Critère : aucune teinte < 350°.
Plus l'audit COMPLET de l'or : pixel réel derrière chaque élément or du site, ratio, <4,5 signalé."""
import sys, io, math
from PIL import Image

def lum(rgb):
    def f(c):
        c/=255.0;return c/12.92 if c<=0.03928 else ((c+0.055)/1.055)**2.4
    return 0.2126*f(rgb[0])+0.7152*f(rgb[1])+0.0722*f(rgb[2])
def contrast(a,b):
    la,lb=lum(a),lum(b);H,D=max(la,lb),min(la,lb);return (H+0.05)/(D+0.05)
def over(fg,a,bg):return tuple(fg[i]*a+bg[i]*(1-a) for i in range(3))
def hue(rgb):
    r,g,b=[x/255 for x in rgb[:3]];mx,mn=max(r,g,b),min(r,g,b);d=mx-mn
    if d==0:return 0.0
    if mx==r:h=((g-b)/d)%6
    elif mx==g:h=(b-r)/d+2
    else:h=(r-g)/d+4
    return h*60
def prgb(s):
    import re;s=s.strip()
    if s.startswith('#'):
        s=s.lstrip('#');
        if len(s)==3:s=''.join(c*2 for c in s)
        return tuple(int(s[i:i+2],16) for i in (0,2,4))+(1.0,)
    m=re.match(r'rgba?\(([^)]+)\)',s);p=[x for x in re.split(r'[,\s/]+',m.group(1)) if x]
    return tuple(float(p[i]) for i in range(3))+((float(p[3]) if len(p)>3 else 1.0),)
def hx(t):return '#%02x%02x%02x'%(int(t[0]),int(t[1]),int(t[2]))

base='http://localhost:5199'
from playwright.sync_api import sync_playwright
HIDE_FIXED="()=>{for(const e of document.querySelectorAll('*')){const p=getComputedStyle(e).position;if(p==='fixed'||p==='sticky')e.style.visibility='hidden';}}"
HIDE_TXT="*,*::before,*::after{color:transparent!important;text-shadow:none!important;}"
# or = couleur calculée dont la teinte est ~ doré (35-55°) et clair
def is_gold(rgb):
    h=hue(rgb);return 30<=h<=60 and lum(rgb)>0.15

HERO_PAGES=['/arythmies','/arythmies/fibrillation-atriale','/traitements/ablation-catheter',
            '/cardio-check-up','/prevention','/faq','/blog','/mentions-legales']
GOLD_PAGES=['/','/dr-sana-amraoui','/arythmies','/arythmies/fibrillation-atriale',
            '/traitements/ablation-catheter','/cardio-check-up','/prevention',
            '/montres-connectees-telesuivi','/faq','/blog','/blog/qu-est-ce-qu-un-holter-ecg','/mentions-legales']

def main():
    from playwright.sync_api import sync_playwright
    minhue=999; rows=[]; goldrows=[]; goldfail=[]
    with sync_playwright() as p:
        b=p.chromium.launch();ctx=b.new_context(viewport={'width':1440,'height':900},device_scale_factor=1);pg=ctx.new_page()
        # ---- BANDEAUX : hero interne (course diagonale, évite le halo or top-right) + footer ----
        print("=== BANDEAUX — profil de teinte (texte+overlays masqués). Critère : teinte ≥ 350° ===")
        print(f"  {'page':32} {'position':10} {'hex':8} {'teinte':>7}")
        for route in HERO_PAGES:
            pg.goto(base+route,wait_until='networkidle');pg.wait_for_timeout(500)
            hero=pg.evaluate("()=>{const s=document.querySelector('section');const r=s.getBoundingClientRect();return {top:Math.max(r.top,0),h:Math.min(r.height,900)};}")
            pg.evaluate(HIDE_FIXED);pg.add_style_tag(content=HIDE_TXT);pg.wait_for_timeout(120)
            im=Image.open(io.BytesIO(pg.screenshot())).convert('RGB');px=im.load()
            for i,pos in enumerate([0,25,50,75,100]):
                # course diagonale : x 8→55 %, y sur la hauteur du hero (évite radial or x88%)
                x=int(1440*(0.08+0.47*pos/100));y=int(hero['top']+hero['h']*(0.12+0.76*pos/100))
                x=min(x,im.size[0]-1);y=min(y,im.size[1]-1);c=px[x,y];h=hue(c);minhue=min(minhue,h)
                print(f"  {route[:32]:32} {str(pos)+'%':10} {hx(c):8} {h:6.1f}°{'  ❌<350' if h<350 else ''}")
        # footer (profil vertical, une page suffit — bandeau partagé)
        pg.goto(base+'/faq',wait_until='networkidle');pg.wait_for_timeout(500)
        foot=pg.evaluate("()=>{const f=document.querySelector('footer');f.scrollIntoView();const r=f.getBoundingClientRect();return {top:r.top,h:r.height};}")
        pg.wait_for_timeout(300);pg.evaluate(HIDE_FIXED);pg.add_style_tag(content=HIDE_TXT);pg.wait_for_timeout(120)
        im=Image.open(io.BytesIO(pg.screenshot())).convert('RGB');px=im.load()
        for pos in [0,25,50,75,100]:
            x=int(1440*0.5);y=int(foot['top']+foot['h']*(0.05+0.9*pos/100));y=min(max(y,0),im.size[1]-1)
            c=px[x,y];h=hue(c);minhue=min(minhue,h)
            print(f"  {'footer (/faq)':32} {str(pos)+'%':10} {hx(c):8} {h:6.1f}°{'  ❌<350' if h<350 else ''}")
        print(f"\n  → TEINTE MINIMALE sur tous les bandeaux : {minhue:.1f}°  {'✅ ≥350' if minhue>=350 else '❌ <350'}")

        # ---- OR : pixel réel derrière chaque élément or ----
        print("\n=== OR — pixel réel derrière chaque élément or (overlays masqués). Aucun < 4,5 ===")
        print(f"  {'page':26} {'texte':26} {'fond':8} {'ratio':>6}")
        seen=set()
        for route in GOLD_PAGES:
            pg.goto(base+route,wait_until='networkidle');pg.wait_for_timeout(500)
            golds=pg.evaluate("""()=>{const out=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;const s=new Set();
              while((n=w.nextNode())){const t=(n.textContent||'').trim();if(t.length<2)continue;const el=n.parentElement;if(!el||s.has(el))continue;
                const cs=getComputedStyle(el);const m=cs.color.match(/\d+/g);if(!m)continue;const r=+m[0],g=+m[1],bl=+m[2];
                const mx=Math.max(r,g,bl),mn=Math.min(r,g,bl);let h=0;const d=mx-mn;if(d){if(mx==r)h=((g-bl)/d)%6;else if(mx==g)h=(bl-r)/d+2;else h=(r-g)/d+4;}h*=60;if(h<0)h+=360;
                const L=0.2126*r/255+0.7152*g/255+0.0722*bl/255;
                if(h>=30&&h<=60&&L>0.15){let fx=false;for(let p=el;p;p=p.parentElement){const ps=getComputedStyle(p).position;if(ps==='fixed'||ps==='sticky'){fx=true;break;}}
                  const rc=el.getBoundingClientRect();if(rc.width<2||rc.height<2)continue;s.add(el);
                  out.push({txt:t.slice(0,24),color:cs.color,x:Math.round(rc.left+rc.width/2),y:Math.round(rc.top+rc.height/2),fx});}}
              return out;}""")
            pg.evaluate(HIDE_FIXED);pg.add_style_tag(content=HIDE_TXT);pg.wait_for_timeout(120)
            im=Image.open(io.BytesIO(pg.screenshot())).convert('RGB');px=im.load()
            for gd in golds:
                if gd['fx']:continue
                key=(gd['txt'],route)
                if key in seen:continue
                seen.add(key)
                x,y=min(gd['x'],im.size[0]-1),min(max(gd['y'],0),im.size[1]-1)
                bg=px[x,y];col=prgb(gd['color']);eff=over(col[:3],col[3],bg);r=contrast(eff,bg)
                mark='❌' if r<4.5 else ('⚠' if r<4.725 else '')
                goldrows.append((route,gd['txt'],hx(bg),r,mark))
                if r<4.5:goldfail.append((route,gd['txt'],hx(bg),r))
        for route,txt,bg,r,mark in goldrows:
            print(f"  {route[:26]:26} {txt[:26]:26} {bg:8} {r:5.2f} {mark}")
        print(f"\n  → OR : {len(goldrows)} éléments mesurés · {len(goldfail)} sous 4,5")
        b.close()
    return 1 if (minhue<350 or goldfail) else 0

if __name__=='__main__':
    sys.exit(main())
