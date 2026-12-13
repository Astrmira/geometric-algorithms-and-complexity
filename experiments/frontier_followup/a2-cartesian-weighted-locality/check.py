from itertools import combinations,product,permutations
from random import Random
from fractions import Fraction as F
from math import ceil
import json

def sq(a,b):return sum((p-q)**2 for p,q in zip(a,b))
def universe(xs,ys):
    P=list(product(xs,ys)); E=list(combinations(range(len(P)),2))
    C={(s,t):frozenset(e for e in E if s in e and sq(P[e[1] if e[0]==s else e[0]],P[t])<sq(P[s],P[t]))
       for s,t in permutations(range(len(P)),2)}
    return P,E,C
def reduce(xs,ys):
    gaps=[b-a for L in [xs,ys] for a,b in zip(L,L[1:])]
    h,H=min(gaps),max(gaps);g=F(H,h);assert g<3
    K=ceil(12/(3-g))+1
    return h,H,K,ceil(3*(K+1)*g)
def dp(xs,ys,w):
    P,E,C=universe(xs,ys); h,H,K,L=reduce(xs,ys)
    lx,ly=len(xs),len(ys);ix=lambda s:s//ly;iy=lambda s:s%ly
    assert lx>=ly
    D=[a for a in C if max(abs(p-q) for p,q in zip(P[a[0]],P[a[1]]))<=(K+1)*H]
    assert all(any(C[a]<=b for a in D) for b in C.values())
    Z={e for e in E if not w[e]}
    D=[a for a in D if not C[a]&Z]
    D=[a for a in D if not any(C[b]<C[a] or (b<a and C[b]==C[a]) for b in D)]
    masks={e:sum(1<<i for i,a in enumerate(D) if e in C[a]) for e in E}
    used=[e for e in E if masks[e]]
    assert all(max(abs(ix(s)-ix(t)),abs(iy(s)-iy(t)))<=L for s,t in used)
    S={0:0}
    for col in range(lx):
        for e in used:
            if max(ix(s) for s in e)!=col:continue
            for k,v in tuple(S.items()):
                nk=k|masks[e]
                if nk not in S or v+w[e]<S[nk]:S[nk]=v+w[e]
        cutoff=sum(1<<i for i,(s,t) in enumerate(D) if ix(s)==col-L or col==lx-1 and ix(s)>col-L)
        T={}
        for k,v in S.items():
            if k&cutoff!=cutoff:continue
            nk=k^cutoff
            if nk not in T or v<T[nk]:T[nk]=v
        S=T
    assert set(S)=={0}
    return S[0]
def brute(P,E,C,w):
    opt=None
    cm=[sum(1<<i for i,e in enumerate(E) if e in z) for z in C.values()]
    for k in range(1<<len(E)):
        if not all(k&h for h in cm):continue
        v=sum(w[e] for i,e in enumerate(E) if k&(1<<i))
        if opt is None or v<opt:opt=v
    return opt

def main():
    rng=Random(19055)
    for _ in range(40):
        xs=[0,rng.randrange(7,12)];xs.append(xs[-1]+rng.randrange(7,12))
        ys=[0,rng.randrange(7,12)]
        P,E,C=universe(xs,ys)
        w={e:F(rng.randrange(20),rng.randrange(1,7)) for e in E}
        assert dp(xs,ys,w)==brute(P,E,C,w)
    # A near-uniform truly nonseparated grid whose axis-only relaxation is
    # not faithful (as subset of actual strict navigation demands).
    X=Y=[-9,0,10];P,E,C=universe(X,Y)
    s=P.index((0,0));t=P.index((10,10))
    def edge(a,b):return tuple(sorted((a,b)))
    free={e for e in E if s not in e}
    free|={edge(s,P.index(u)) for u in ((10,-9),(-9,10),(-9,0),(0,-9))}
    axis=[b for a,b in C.items() if (P[a[0]][0]==P[a[1]][0] or P[a[0]][1]==P[a[1]][1])]
    assert all(b&free for b in axis)
    assert set(a for a,b in C.items() if not b&free)=={(s,t)}
    w={e:int(e not in free) for e in E}
    opt=dp(X,Y,w);assert opt==1
    # Near diagonal, genuinely far targets in a much larger irregular grid:
    # check paper cross-section witness and every competing candidate.
    X=[-10,0];Y=[-10,0]
    for i in range(50):X.append(X[-1]+rng.choice((10,11,23)));Y.append(Y[-1]+rng.choice((10,11,23)))
    h,H,K,L=reduce(X,Y);near=0;ax=0
    allp=list(product(X,Y));source=(0,0)
    for u,v in product(X[2:],Y[2:]):
        if max(u,v)<=(K+1)*H:continue
        if abs(u-v)>=H:ax+=1;continue
        assert min(u,v)>K*H
        a=X[2];b=Y[2];c=-X[0];d=-Y[0]
        p=(a,b)
        v0=(-F(c,2),F(b,2));v1=(F(a,2),-F(d,2))
        lo=F(a-v1[0],u-v1[0])*v+(1-F(a-v1[0],u-v1[0]))*v1[1]
        hi=F(a-v0[0],u-v0[0])*v+(1-F(a-v0[0],u-v0[0]))*v0[1]
        assert lo<=p[1]<=hi and max(map(abs,p))<=H
        for q in allp:
            if q!=source and sq(q,p)<sq(source,p):assert sq(q,(u,v))<sq(source,(u,v))
        near+=1
    print(json.dumps(dict(exhaustive_rational_weighted=40,nine_point_weighted_opt=opt,
        large_gap_ratio=str(F(H,h)),true_far_axis_certificates=ax,true_far_hull_certificates=near,large_site_count=len(allp)),sort_keys=True))
if __name__=='__main__':main()
