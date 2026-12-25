"""PARLAK logosu: Sora (SIL Open Font License) harfleri + çizgisiz, iki renkli A. Çıktı build.py içindeki MARK'a yapıştırılır.
Çalıştır: python3 yazi.py sora-latin-wght-normal.woff2"""
import sys
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
def a_harfi(x,h,w=760,t=168):
    a=w/2;ic=t*1.12;n=lambda v:f'{v:.0f}'
    return f'M{n(x)} 0L{n(x+a-ic/2)} {n(-h)}H{n(x+a+ic/2)}L{n(x+a)} {n(-h*.66)}L{n(x+ic)} 0z',f'M{n(x+w)} 0L{n(x+a+ic/2)} {n(-h)}L{n(x+a)} {n(-h*.66)}L{n(x+w-ic)} 0z',w
def logo(font,ara=34):
    f=instantiateVariableFont(TTFont(font),{'wght':700});gs,cm=f.getGlyphSet(),f.getBestCmap();k=1000/f['head'].unitsPerEm
    b=BoundsPen(gs);gs[cm[ord('P')]].draw(TransformPen(b,(k,0,0,-k,0,0)));h,sol=-b.bounds[1],b.bounds[0];x=-sol;koyu=mavi=''
    for c in 'PARLAK':
        if c=='A':
            d,m,w=a_harfi(x,h);koyu+=d;mavi+=m;x+=w+ara;continue
        g=gs[cm[ord(c)]];p=SVGPathPen(gs,ntos=lambda v:str(round(v)));g.draw(TransformPen(p,(k,0,0,-k,x,0)));koyu+=p.getCommands();b=BoundsPen(gs);g.draw(TransformPen(b,(k,0,0,-k,x,0)));son=b.bounds[2];x+=g.width*k+ara
    return koyu,mavi,round(son),round(h)
if __name__=='__main__':
    k,m,w,h=logo(sys.argv[1]);print(f'<svg class="pk" viewBox="0 -{h} {w} {h}" aria-hidden="true"><path fill="currentColor" d="{k}"/><path fill="#6db0ff" d="{m}"/></svg>')
