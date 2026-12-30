from pathlib import Path
from itertools import product,combinations
from fractions import Fraction as F
from math import prod
ns={};exec(Path(__file__).with_name('replay.py').read_text().split('\nfor d,N,b,ks in ')[0],ns)
H,X,B,R=ns['basis'](3)
for name,P in [('quadratic',[p for p,c in R]),('affine',[H,X[0],ns['add'](X[2],H),X[1]])]:
    for j in range(1,len(P)+1):
        W={}
        for terms in product(*(list(p.items()) for p in P[:j])):
            e=[k for k,c in terms];c=[c for k,c in terms]
            v=prod(e[b]-e[a] for a,b in combinations(range(j),2))
            if not v:continue
            k=sum(e)-j*(j-1)//2;W[k]=W.get(k,0)+v*prod(c)
        W={k:v for k,v in W.items() if v};e=min(W);lead=W[e]
        tail=sum(F(abs(v),abs(lead))*F(1,10)**(k-e) for k,v in W.items() if k>e)
        assert tail<1
        print(f'{name} prefix={j} lead_degree={e} lead={lead} exact tail ratio <= {tail} < 1 PASS')
print('Both complete ECT spaces certified on (0,1/10). Explicit six-core guarded d=3 stock lies in this interval; all K-subsets therefore physically feasible, not only tested designated ones.')
