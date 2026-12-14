from itertools import combinations
from fractions import Fraction
from pathlib import Path
import sys
sys.path.insert(0,str(Path(__file__).resolve().parent.parent/'c5-no-fixed-fifteen-extension'))
from pre import geoms,dot,cross,sub
samples=[
[(-937,-3570,498),(-3,1803,662),(352,1900,-1553),(588,-133,393),(8287,-6321,-857),(313,-2802,183)],
[(-98,-2697,-2641),(2217,386,-885),(893,-156,2297),(-3012,2466,1228),(-245,-106,-13),(-8234,6781,3608)],
]
for pts in samples:
    B,T,_,_=geoms(pts)
    assert set(combinations(range(4),3))<=T
    assert all((*p,z) in T for z in (4,5) for p in combinations(range(4),2))
    assert all(B[p] for p in combinations(range(4),2))
    o=pts[0];u,v,w=(sub(p,o) for p in pts[1:4]); C=cross(v,w),cross(w,u),cross(u,v); d=dot(u,C[0])
    counts=[]
    for p in pts[4:]:
        x=sub(p,o)
        co=[Fraction(dot(x,c),d) for c in C]
        co.insert(0,1-sum(co))
        counts.append(sum(q<0 for q in co))
    missing=[p for p in B if not B[p]]
    print('barycentric negative counts',tuple(counts),'missing exact pairs',missing,'exact triples',len(T))
