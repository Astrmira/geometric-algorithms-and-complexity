"""Exhaust all 3x3 simple bipartite graphs and availability/mandatory patterns.
Weights are fixed, positive, nonuniform. No fitted instance selection.
An abstract finite control, not a high-girth source reduction.
"""
from itertools import product
from functools import lru_cache
from collections import Counter
W=(1,2,4,3,2,5)
score=[sum(W[i] for i in range(6) if m>>i&1) for m in range(64)]
@lru_cache(None)
def match_masks(g):
    out=set()
    def rec(u,mask):
        if u==3:
            out.add(mask);return
        rec(u+1,mask)
        for v in range(3):
            if not mask>>(3+v)&1 and g>>(3*u+v)&1:rec(u+1,mask|(1<<u)|(1<<(3+v)))
    rec(0,0)
    return out

def layer_def(g,active,mandatory,side):
    ids=range(3*side,3*side+3); other=range(3*(1-side),3*(1-side)+3)
    weights=sorted({W[i] for i in ids if mandatory>>i&1})
    last=0;ans=0
    for k in weights:
        X=sum(1<<i for i in ids if mandatory>>i&1 and W[i]>=k)
        best=0;S=X
        while True:
            N=0
            for i in ids:
                if S>>i&1:
                    for j in other:
                        e=3*i+j-3 if side==0 else 3*j+i-3
                        if active>>j&1 and g>>e&1:N|=1<<j
            best=max(best,S.bit_count()-N.bit_count())
            if S==0:break
            S=(S-1)&X
        ans+=(k-last)*best;last=k
    return ans

count=0
statuses=[]
for s in product(range(3),repeat=6):
    active=sum(1<<i for i,a in enumerate(s) if a>0)
    mandatory=sum(1<<i for i,a in enumerate(s) if a==2)
    statuses.append((active,mandatory))
for g in range(512):
    for active,mandatory in statuses:
        opts=[m for m in match_masks(g) if m&~active==0]
        opt=max(score[m&mandatory] for m in opts)
        optu=max(score[m&mandatory&7] for m in opts)
        optv=max(score[m&mandatory&56] for m in opts)
        assert opt==optu+optv,(g,active,mandatory,opt,optu,optv)
        for side,mask,part in [(0,7,optu),(1,56,optv)]:
            expect=score[mandatory&mask]-part
            assert layer_def(g,active,mandatory,side)==expect,(g,active,mandatory,side)
        count+=1
print(f"PASS: {count} actual finite graph/status controls, {2*count} weighted Hall layer identities; both-shore weighted optimum equals sum of shore optima.")
