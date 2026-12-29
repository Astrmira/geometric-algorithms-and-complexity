#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations,product
from collections import Counter
from math import lcm
import random,json
rng=random.Random(90473)
C=Counter()
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sc(a,c):return tuple(c*x for x in a)
def det(A):
 A=[list(x) for x in A];n=len(A);sign=1;den=1
 for k in range(n-1):
    j=next((j for j in range(k,n) if A[j][k]),None)
    if j is None:return 0
    if j!=k:A[k],A[j]=A[j],A[k];sign=-sign
    p=A[k][k]
    for i in range(k+1,n):
        for j in range(k+1,n):
            x=p*A[i][j]-A[i][k]*A[k][j]
            assert x%den==0
            A[i][j]=x//den
        A[i][k]=0
    den=p
 return sign*A[-1][-1]
def introw(r):
    den=lcm(*[x.denominator for x in r])
    return [int(x*den) for x in r]
def rank(A):
 A=[list(x) for x in A];k=0
 for i in range(len(A[0])):
    j=next((j for j in range(k,len(A)) if A[j][i]),None)
    if j is None:continue
    A[k],A[j]=A[j],A[k];p=A[k][i];A[k]=[x/p for x in A[k]]
    for j in range(k+1,len(A)):
        if A[j][i]:
            u=A[j][i];A[j]=[a-u*b for a,b in zip(A[j],A[k])]
    k+=1
    if k==len(A):break
 return k
def bank_edges(bs,AA,BB,s):
 scores={b:F(b*b)-s*AA[b]+s*s*BB[b] for b in bs}
 E=[]
 for a,b in combinations(bs,2):
    residuals=[(x,(b-a)*scores[x]-(b-x)*scores[a]-(x-a)*scores[b]) for x in bs if x not in (a,b)]
    if all(v>0 for x,v in residuals):E.append((a,b,residuals))
 return E
def geom(r1,r2,u):
 c=(1-u*u)/(1+u*u);s=2*u/(1+u*u);c2=c*c-s*s;s2=2*c*s
 v=(r1*c,r1*s,r2*c2,r2*s2)
 vp=(-r1*s,r1*c,-2*r2*s2,2*r2*c2)
 vpp=(-r1*c,-r1*s,-4*r2*c2,-4*r2*s2)
 w1=(r2*c,r2*s,-r1*c2,-r1*s2)
 w2=(-2*r2*s,2*r2*c,r1*s2,-r1*c2)
 assert dot(v,v)==1 and dot(v,vp)==0 and dot(v,vpp)==-dot(vp,vp)
 assert dot(v,w1)==dot(v,w2)==dot(vp,w1)==dot(vp,w2)==0
 return v,vp,vpp,w1,w2

for trial in range(4):
    us=[F(x) for x in [-2,-1,0,F(1,2),2]][:4+trial%2]
    n=len(us);bs=list(range(1,5+trial%2));m=len(bs)
    S={(i,j):(1+us[i]*us[j])/(us[j]-us[i]) for i in range(n) for j in range(n) if i!=j}
    for attempt in range(1000):
        AA=[{b:F(rng.randrange(-13,14)) for b in bs} for _ in us]
        BB=[{b:F(rng.randrange(-13,14)) for b in bs} for _ in us]
        theta_bound=F(1);good=True
        for (i,j),s in S.items():
            for a,x,b in combinations(bs,3):
                d=(b-a)*(x*x-s*AA[i][x]+s*s*BB[i][x])-(b-x)*(a*a-s*AA[i][a]+s*s*BB[i][a])-(x-a)*(b*b-s*AA[i][b]+s*s*BB[i][b])
                if not d:good=False;break
                db=(b-a)*BB[i][x]-(b-x)*BB[i][a]-(x-a)*BB[i][b]
                if db:theta_bound=min(theta_bound,abs(d)/(2*abs(db)))
            if not good:break
        if good:break
    else:raise AssertionError('generic banks')
    for q in range(2,20):
        h=F(1,10**q);r1=2*h/(1+h*h);r2=(1-h*h)/(1+h*h)
        theta=r1*r1/(4*r2*r2+r1*r1)
        if theta<theta_bound:break
    K=(4*r2*r2+r1*r1)/(2*r1*r2)
    E={(i,j):bank_edges(bs,{b:AA[i][b] for b in bs},BB[i],s) for (i,j),s in S.items()}
    # Verify all actual shifted triple signs agree with originals, including exterior triples.
    for (i,j),s in S.items():
        f={b:b*b-s*AA[i][b]+(s*s-theta)*BB[i][b] for b in bs}
        for a,x,b in combinations(bs,3):
            dd=(b-a)*f[x]-(b-x)*f[a]-(x-a)*f[b]
            assert dd
            C['generic_triple_checks']+=1
    G=[geom(r1,r2,u) for u in us]
    I=list(product(range(n),bs));index={k:j for j,k in enumerate(I)}
    pred=set()
    for i,j in combinations(range(n),2):
        for a,b,_ in E[i,j]:
            for c,d,_ in E[j,i]:
                tet=tuple(sorted(index[k] for k in [(i,a),(i,b),(j,c),(j,d)]))
                pred.add(tet)
    assert pred
    for power in range(3,11):
        L=10**power;eps=F(1,L);P=[]
        for i,b in I:
            v,vp,vpp,w1,w2=G[i];Y=-BB[i][b]/K;Z=AA[i][b]/(2*K)
            w=add(sc(vp,eps*b/2),sc(add(sc(add(vpp,sc(v,dot(vp,vp))),F(b*b,4)),sc(add(sc(w1,Y),sc(w2,Z)),F(1,2))),eps*eps))
            # An independent rational tangent perturbation of order eps^3.
            w=add(w,sc(add(add(sc(vp,F(rng.randrange(-20,21),7)),sc(w1,F(rng.randrange(-20,21),7))),sc(w2,F(rng.randrange(-20,21),7))),eps**3))
            assert dot(v,w)==0
            s=dot(w,w);p=sc(add(sc(v,1-s),sc(w,2)),1/(1+s))
            assert dot(p,p)==1
            P.append(p)
        assert len(P)==len(set(P))
        D=[introw(list(p)+[F(1)]) for p in P];T={};deg=False
        for ids in combinations(range(len(D)),5):
            d=det([D[i] for i in ids])
            if not d:deg=True;break
            T[ids]=(d>0)-(d<0)
        if deg:continue
        actual=set()
        for ids in combinations(range(len(D)),4):
            signs=set()
            for j in range(len(D)):
                if j in ids:continue
                sj=T[tuple(sorted(ids+(j,)))]*(-1)**sum(i>j for i in ids)
                signs.add(sj)
                if len(signs)>1:break
            if len(signs)==1:actual.add(ids)
        counts=Counter();ok=True
        for ids in actual:
            parts=Counter(I[i][0] for i in ids);pat=tuple(sorted(parts.values(),reverse=True))
            counts['pattern_'+'_'.join(map(str,pat))]+=1
            if pat not in ((4,),(2,2)):
                if any(I[i][1] not in (bs[0],bs[-1]) for i in ids if parts[I[i][0]]==1):
                    ok=False;break
            if pat==(2,2) and ids not in pred:ok=False;break
        if not ok or not pred<=actual:continue
        C.update(counts)
        C['families']+=1;C['points']+=len(P);C['nonzero_5_determinants']+=len(T)
        C['all_candidate_quadruples']+=len(list(combinations(range(len(D)),4)))
        C['predicted_2plus2_facets']+=len(pred);C['actual_facets']+=len(actual)
        C['nonextreme_cross_facets']+=sum(all(I[i][1] not in (bs[0],bs[-1]) for i in ids) and len(set(I[i][0] for i in ids))>1 for ids in actual)
        C['max_epsilon_log10']=max(C['max_epsilon_log10'],power)
        break
    else:raise AssertionError(trial)
print(json.dumps(dict(C),indent=2))
