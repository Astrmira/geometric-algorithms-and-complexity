from fractions import Fraction as F
from itertools import product
from random import Random
import json

def sq(a,b):return sum((p-q)**2 for p,q in zip(a,b))
def hit(u,t):return sq(u,t)<sq((0,0),t)
def lower(H):
    a=1+F(1,H);N=H-2;T=N*H;q=a-F(1,T);r=H-a
    X=[-r,-1,0]+[a+j*H for j in range(N)]+[T]
    Y=[-q,0]+[i*H for i in range(1,N+1)]
    gaps=[v-u for A in (X,Y) for u,v in zip(A,A[1:])]
    assert min(gaps)==1 and max(gaps)==H
    spokes=[(a,-q),(-r,H),(-1,0),(0,-q)]
    P=list(product(X,Y));S=(0,0)
    assert [t for t in P if t!=S and not any(hit(u,t) for u in spokes)]==[(T,T)]
    assert all(sq(u,S)>1 for u in P if u not in (S,(-1,0)))
    assert T==H*H-2*H
    return len(P),T
def upper():
    rr=Random(60217)
    X=[-8,0];Y=[-2,0]
    for i in range(54):
        X.append(X[-1]+rr.randrange(2,12));Y.append(Y[-1]+rr.randrange(2,12))
    gaps=[v-u for A in (X,Y) for u,v in zip(A,A[1:])]
    h,H=min(gaps),max(gaps);R=F(H*H,h)+2*H
    P=list(product(X,Y));a=X[2];b=Y[2]
    near=[]
    for x,y in product(X[2:],Y[2:]):
        if max(x,y)<=R:continue
        if x-y>=a:w=(a,0)
        elif y-x>=b:w=(0,b)
        else:w=(a,b)
        near.append(((x,y),w))
    rr.shuffle(near)
    selected=near[:80]+[v for v in near if v[1]==(a,b)][:60]
    assert selected and any(v[1]==(a,b) for v in selected)
    for t,w in selected:
        for u in P:
            if hit(u,w):assert hit(u,t)
    return len(selected),sum(w==(a,b) for t,w in selected),str(F(H,h))
hi,n,ratio=upper()
print(json.dumps(dict(upper_far_complete_candidate_tests=hi,upper_nearest_corner_tests=n,upper_Gamma=ratio,
   lower_exact_H_cases={j:lower(j) for j in (5,11,16,27,47)}),sort_keys=True))
