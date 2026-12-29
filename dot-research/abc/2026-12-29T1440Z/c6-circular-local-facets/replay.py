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


rng=random.Random(171131)
def solve(A,b):
 A=[list(map(F,row))+[F(y)] for row,y in zip(A,b)];n=len(A)
 for k in range(n):
    j=next(j for j in range(k,n) if A[j][k]);A[k],A[j]=A[j],A[k]
    h=A[k][k];A[k]=[a/h for a in A[k]]
    for j in range(n):
        if j==k:continue
        h=A[j][k];A[j]=[a-h*b for a,b in zip(A[j],A[k])]
 return tuple(row[-1] for row in A)

def local_facets(bs,Y,Z):
 R=[(1,b,Y[b],Z[b],b*b) for b in bs]
 if any(det([R[j] for j in ids])==0 for ids in combinations(range(len(bs)),5)):return None
 if any(det([R[j][:-1] for j in ids])==0 for ids in combinations(range(len(bs)),4)):return None
 out={}
 for ids in combinations(range(len(bs)),4):
    c=tuple((-1)**k*det([[R[j][l] for l in range(5) if l!=k] for j in ids]) for k in range(5))
    vv=[dot(c,r) for j,r in enumerate(R) if j not in ids]
    assert all(vv)
    if all(v>0 for v in vv):out[tuple(bs[j] for j in ids)]=c
    elif all(v<0 for v in vv):out[tuple(bs[j] for j in ids)]=sc(c,-1)
 return out

def cone(G,i,c,M):
 _,u,p,q,beta=c
 v,vp,vpp,w1,w2=G[i]
 n=solve([vp,w1,w2,sc(vpp,F(1,2))],[0,F(p,M),F(q,M),beta])
 return [dot(n,add(G[j][0],sc(v,-1))) for j in range(len(G)) if j!=i]

def all_facets(P):
 D=[introw(list(p)+[F(1)]) for p in P];T={}
 for ids in combinations(range(len(D)),5):
    d=det([D[i] for i in ids])
    if not d:return None,None
    T[ids]=(d>0)-(d<0)
 actual=set()
 for ids in combinations(range(len(D)),4):
    signs=set()
    for j in range(len(D)):
        if j in ids:continue
        sj=T[tuple(sorted(ids+(j,)))]*(-1)**sum(i>j for i in ids)
        signs.add(sj)
        if len(signs)>1:break
    if len(signs)==1:actual.add(ids)
 return actual,len(T)

for trial in range(4):
 us=[F(x) for x in [-2,-1,0,F(1,2)]][:3+trial%2];n=len(us);bs=list(range(1,7))
 r1,r2=[(F(3,5),F(4,5)),(F(5,13),F(12,13))][trial%2]
 G=[geom(r1,r2,u) for u in us]
 banks=[]
 for i in range(n):
    for attempt in range(1000):
        Y={b:rng.randrange(-15,16) for b in bs};Z={b:rng.randrange(-15,16) for b in bs}
        L=local_facets(bs,Y,Z)
        if L is not None and all(all(cone(G,i,c,1)) for c in L.values()):break
    else:raise AssertionError('banks')
    banks.append((Y,Z,L))
    C['local_candidates']+=len(list(combinations(bs,4)));C['local_facets']+=len(L)
    C['local_lower']+=sum(c[-1]>0 for c in L.values());C['local_upper']+=sum(c[-1]<0 for c in L.values())
 for M in [10**k for k in range(1,8)]:
    if all(all((q>0)==(c[-1]>0) for q in cone(G,i,c,M)) for i,(_,_,L) in enumerate(banks) for c in L.values()):break
 else:raise AssertionError('scale')
 C['max_scale']=max(C['max_scale'],M)
 I=list(product(range(n),bs));index={k:j for j,k in enumerate(I)}
 noise=[tuple(F(rng.randrange(-19,20),17) for k in range(3)) for _ in I]
 for scale in (1,M):
    pred=set()
    for i,(Y,Z,L) in enumerate(banks):
        for ids,c in L.items():
            v=cone(G,i,c,scale)
            assert all(v)
            C['cone_sign_checks']+=len(v)
            if all(s>0 for s in v):pred.add(tuple(index[i,b] for b in ids))
            if scale!=1:assert all((q>0)==(c[-1]>0) for q in v)
    for powr in range(3,14):
        eps=F(1,10**powr);P=[]
        for (i,b),(j0,j1,j2) in zip(I,noise):
            v,vp,vpp,w1,w2=G[i];Y,Z,L=banks[i]
            h=add(sc(add(vpp,sc(v,dot(vp,vp))),F(b*b,4)),sc(add(sc(w1,scale*Y[b]),sc(w2,scale*Z[b])),F(1,2)))
            w=add(add(sc(vp,eps*b/2),sc(h,eps*eps)),sc(add(add(sc(vp,j0),sc(w1,j1)),sc(w2,j2)),eps**3))
            assert dot(v,w)==0
            z=dot(w,w);p=sc(add(sc(v,1-z),sc(w,2)),1/(1+z))
            assert dot(p,p)==1;P.append(p)
        Fset,Ndet=all_facets(P)
        if Fset is None:continue
        actual={ids for ids in Fset if len({I[j][0] for j in ids})==1}
        if pred!=actual:continue
        C['clouds']+=1;C['points']+=len(P);C['true_facets']+=len(Fset);C['full_det']+=Ndet
        C['classified_local_facets']+=len(actual);C['max_epsilon_log10']=max(C['max_epsilon_log10'],powr)
        if scale==1:C['unscaled_local_facets']+=len(actual)
        else:C['scaled_all_lower_facets']+=len(actual)
        break
    else:raise AssertionError((trial,scale,len(pred),len(actual)))
print(json.dumps(C,indent=2))
