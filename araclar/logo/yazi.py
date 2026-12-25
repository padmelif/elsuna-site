"""PARLAK yazısını Source Serif 4 (SIL Open Font License) harflerinden çizime çevirir; sitede ayrıca yazı tipi yüklenmez."""
import sys
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
f=instantiateVariableFont(TTFont(sys.argv[1]),{'wght':600},inplace=False); gs,cm=f.getGlyphSet(),f.getBestCmap(); u=f['head'].unitsPerEm
def ciz(m,ara=.09):
    x=0;p=SVGPathPen(gs,ntos=lambda v:str(round(v)));b=BoundsPen(gs)
    for c in m:
        g=gs[cm[ord(c)]]
        for q in(p,b):g.draw(TransformPen(q,(1000/u,0,0,-1000/u,x,0)))
        x+=g.width*1000/u+ara*1000
    return p.getCommands(),[round(v) for v in b.bounds]
for m in('PARLAK','P'):print(m,*ciz(m),sep='|')
