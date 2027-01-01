"""Exact rational hidden-only convexification and new-crossing cover replay."""
from fractions import Fraction as Q
from itertools import combinations
from math import gcd,lcm
import json
seed=49018329
checks=stocks=hidden=visible=pairs=traces=added=positive=tighter=worsened=generic_repairs=0

def rand(k):
    global seed
    seed=(1664525*seed+1013904223)&((1<<32)-1)
    return seed%k
def ck(x):
    global checks
    assert x,checks
    checks+=1
def area(a,b,c): return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def dist(a,b): return (a[0]-b[0])**2+(a[1]-b[1])**2
def proj(n):
    P=[]
    while len(P)<n:
        q=(rand(31)-15,rand(31)-15)
        if q in P or any(area(P[i],P[j],q)==0 for i,j in combinations(range(len(P)),2)): continue
        P.append(q)
    return P
def circuit(P,I): return [(-1)**k*area(*(P[j] for j in I if j!=i)) for k,i in enumerate(I)]
def ev(I,r,Z): return sum(x*Z[i] for i,x in zip(I,r))
def triangles(P,Z):
    out=[]
    for I in combinations(range(len(P)),3):
        a,b,c=[P[i] for i in I]; A=area(a,b,c)
        basis=[[area(p,b,c),area(a,p,c),area(a,b,p)] for p in P]
        if A<0: A=-A; basis=[[-x for x in B] for B in basis]
        B=0
        for j in range(len(P)):
            if j in I: continue
            f=sum(x*Z[i] for x,i in zip(basis[j],I))-A*Z[j]; ck(f!=0)
            if f>0: B|=1<<j
        out.append((I,A,basis,B))
    return out
def tr(T):
    return set(B|sum(1<<i for k,i in enumerate(I) if m>>k&1)
               for I,A,basis,B in T for m in range(8))
def mass(m,w): return sum(x for i,x in enumerate(w) if m>>i&1)
def minPair(S,w,e):
    best=min(mass(m,w) for m in S if m&e==e)
    return best,[m for m in S if m&e==e and mass(m,w)==best]
def expose(i,P,Z,T):
    t=next((t for t in T if t[3]&(1<<i)==t[3] and
               (t[3]|sum(1<<x for x in t[0]))&(1<<i)),None)
    ck(t is not None)
    I,A,basis,B=t; sg=[1 if k==i else -1 for k in I]
    cs=[sum(x*y for x,y in zip(b,sg)) for b in basis]; D=1+max(map(abs,cs))
    N=[sum(x*D*Z[k] for x,k in zip(b,I))+cs[j] for j,b in enumerate(basis)]
    den=A*D
    return [Q(x-N[i]+den*Z[i],den) for x in N]

for n in range(5,10):
    for rep in range(9):
        P=proj(n); C=[(I,circuit(P,I)) for I in combinations(range(n),4)]
        while True:
            Z=[rand(81)-40 for i in range(n)]
            if all(ev(I,r,Z)!=0 for I,r in C): break
        T=triangles(P,Z); S=tr(T)
        V=[i for i in range(n) if 1<<i in S]; H=[i for i in range(n) if 1<<i not in S]
        visible+=len(V); hidden+=len(H); stocks+=1
        L=[expose(i,P,Z,T) for i in V]; E=1
        for k,i in enumerate(V):
            for j in range(n):
                g=Z[j]-L[k][j]; ck(g==0 if i==j else g>0)
                if i!=j: E=max(E,dist(P[i],P[j])*g.denominator//g.numerator+1)
        F=[max(L[k][j]+Q(dist(P[j],P[i]),E) for k,i in enumerate(V)) for j in range(n)]
        for j in range(n): ck(F[j]<Z[j] if j in H else F[j]==Z[j])
        eta=[0]*n; base=2+8*max(abs(x) for _,r in C for x in r)
        for k,j in enumerate(H): eta[j]=base**(k+1)
        maxeta=max(eta); D=2+2*E*maxeta
        for j in H:
            g=Z[j]-F[j]; D=max(D,maxeta*g.denominator//g.numerator+2)
        for I,r in C:
            f=ev(I,r,F); e=abs(ev(I,r,eta))
            if not f: ck(e!=0); generic_repairs+=1
            else: D=max(D,e*f.denominator//abs(f.numerator)+2)
        G=[f+Q(e,D) for f,e in zip(F,eta)]; den=lcm(*(g.denominator for g in G))
        Z1=[int(g*den) for g in G]; Z0=[z*den for z in Z]
        for j in range(n): ck(Z1[j]<Z0[j] if j in H else Z1[j]==Z0[j])
        T1=triangles(P,Z1); S1=tr(T1); ck(all(1<<i in S1 for i in range(n)))
        w=[1+rand(10) for i in range(n)]; hm=sum(1<<i for i in H)
        for i,j in combinations(range(n),2):
            pairs+=1; e=(1<<i)|(1<<j); d,M=minPair(S,w,e); d1,_=minPair(S1,w,e)
            worsened+=int(d1>d)
            for m in M:
                traces+=1; exclude=((1<<n)-1)^m; GG=[]
                for u,v in combinations(range(n),2):
                    if not(exclude&(1<<u) and exclude&(1<<v)): continue
                    I=(i,j,u,v); r=circuit(P,I)
                    if r[0]*r[1]<=0 or r[0]*r[2]>=0 or r[2]*r[3]<=0: continue
                    if r[0]<0: r=[-x for x in r]
                    if ev(I,r,Z1)>0:
                        ck(ev(I,r,Z0)<0); ck(((1<<u)|(1<<v))&hm)
                        GG.append((1<<u)|(1<<v)); added+=1
                K=exclude; tau=10**9
                while True:
                    if all(a&K for a in GG): tau=min(tau,mass(K,w))
                    if K==0: break
                    K=(K-1)&exclude
                ck(d1<=d+tau); ck(tau<=mass(exclude&hm,w)); ck(mass(exclude&hm,w)<=mass(hm&~e,w))
                positive+=int(tau>0); tighter+=int(tau<mass(exclude&hm,w))
print(json.dumps(dict(checks=checks,stocks=stocks,visible=visible,hidden=hidden,pairs=pairs,
old_optimal_traces=traces,added_crossings=added,positive_cover=positive,strict_cover_savings=tighter,
worsened_pairs=worsened,generic_repairs=generic_repairs),sort_keys=True))
