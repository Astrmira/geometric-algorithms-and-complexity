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
for trial in range(5):
    us=[F(x) for x in [-2,-1,0,F(1,2),2,4]][:4+trial%3]
    n=len(us);bs=list(range(1,5+trial%2));m=len(bs)
    AA=[{b:F(rng.randrange(-4,5)) for b in bs} for _ in us]
    BB=[{b:F(rng.randrange(-4,5)) for b in bs} for _ in us]
    S={(i,j):(1+us[i]*us[j])/(us[j]-us[i]) for i in range(n) for j in range(n) if i!=j}
    assert all(s==-S[j,i] for (i,j),s in S.items())
    E={(i,j):bank_edges(bs,AA[i],BB[i],s) for (i,j),s in S.items()}
    C['directed_lower_edges']+=sum(len(e) for e in E.values())
    theta_bound=F(1)
    for (i,j),es in E.items():
        for a,b,res in es:
            for x,d in res:
                deviation=(b-a)*BB[i][x]-(b-x)*BB[i][a]-(x-a)*BB[i][b]
                if deviation:theta_bound=min(theta_bound,d/(2*abs(deviation)))
    for q in range(2,20):
        h=F(1,10**q);r1=2*h/(1+h*h);r2=(1-h*h)/(1+h*h)
        theta=r1*r1/(4*r2*r2+r1*r1)
        if theta<theta_bound:break
    assert r1*r1+r2*r2==1 and theta<theta_bound
    K=(4*r2*r2+r1*r1)/(2*r1*r2)
    G=[geom(r1,r2,u) for u in us]
    for i,j in combinations(range(n),2):
        a,ap,*_=G[i];b,bp,*_=G[j];M=[list(a)+[F(1)],list(ap)+[F(0)],list(b)+[F(1)],list(bp)+[F(0)]]
        assert rank(M)==4
        C['limiting_rank4_pairs']+=1
    for (i,j),es in E.items():
        for a,b,res in es:
            for x,d in res:
                deviation=(b-a)*BB[i][x]-(b-x)*BB[i][a]-(x-a)*BB[i][b]
                assert d-theta*deviation>0
                C['theta_perturbed_strict_edges']+=1
    I=list(product(range(n),bs));index={k:j for j,k in enumerate(I)}
    tets=[]
    for i,j in combinations(range(n),2):
        for a,b,_ in E[i,j]:
            for c,d,_ in E[j,i]:
                tet=tuple(index[k] for k in [(i,a),(i,b),(j,c),(j,d)])
                tets.append(tet)
    assert tets
    for L in [10**k for k in range(2,20)]:
        eps=F(1,L);P=[]
        for i,b in I:
            v,vp,vpp,w1,w2=G[i];Y=-BB[i][b]/K;Z=AA[i][b]/(2*K)
            w=add(sc(vp,eps*b/2),sc(add(sc(add(vpp,sc(v,dot(vp,vp))),F(b*b,4)),sc(add(sc(w1,Y),sc(w2,Z)),F(1,2))),eps*eps))
            assert dot(v,w)==0
            s=dot(w,w);p=sc(add(sc(v,1-s),sc(w,2)),1/(1+s))
            assert dot(p,p)==1
            P.append(p)
        assert len(P)==len(set(P))
        D=[introw(list(p)+[F(1)]) for p in P]
        ok=True;sides=0
        for tet in tets:
            T=[D[i] for i in tet];sg=None
            for j,p in enumerate(D):
                if j in tet:continue
                dd=det(T+[p]);sign=(dd>0)-(dd<0)
                if not sign or sg is not None and sign!=sg:ok=False;break
                sg=sign;sides+=1
            if not ok:break
        if ok:
            C['families']+=1;C['points']+=len(P);C['verified_tetrahedra']+=len(tets);C['strict_side_determinants']+=sides
            C['max_epsilon_log10']=max(C['max_epsilon_log10'],len(str(L))-1);break
    else:raise AssertionError(trial)
print(json.dumps(dict(C),indent=2))
