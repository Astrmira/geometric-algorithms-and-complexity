from fractions import Fraction as F
from itertools import combinations
from random import Random
from collections import Counter
import json,math
C=Counter();rng=Random(164976)
def h(b,z):return b*b*(z-b)**2
def rem(a,c,b,z):
 return (c-a)*h(b,z)-(c-b)*h(a,z)-(b-a)*h(c,z)
def edge(B,z,i,j):
 a,c=B[i],B[j]
 return all(rem(a,c,b,z)>0 for r,b in enumerate(B) if r not in (i,j))
def edges(B,z):return [(i,j) for i,j in combinations(range(len(B)),2) if edge(B,z,i,j)]
for k in (3,5,8,12,20,40,80):
 B=[16**i for i in range(k)]
 for i,j in combinations(range(k),2):
    a,c=B[i],B[j];z=(math.isqrt(a)+math.isqrt(c))**2
    for q,b in enumerate(B):
        if q in (i,j):continue
        rr=rem(a,c,b,z)
        qu=b*b-(a+c+4*math.isqrt(a*c))*b+3*a*c
        assert rr==(c-a)*(b-a)*(b-c)*qu>0
        C['literal_secant_signs']+=1
    if j>i+1:
        b=16*a
        center=a+c+b;var=(a+c)*b+a*c
        assert center>F(c,2) and center<2*c and var<(center-F(c,2))**2 and var<(2*c-center)**2
        C['literal_window_inclusions']+=1
    C['complete_pair_witnesses']+=1
def solve(A,b):
 A=[list(map(F,r))+[F(y)] for r,y in zip(A,b)];n=len(A)
 for i in range(n):
    j=next(j for j in range(i,n) if A[j][i]);A[i],A[j]=A[j],A[i]
    z=A[i][i];A[i]=[x/z for x in A[i]]
    for j in range(n):
        if j==i:continue
        z=A[j][i];A[j]=[x-z*y for x,y in zip(A[j],A[i])]
 return [r[-1] for r in A]
def sphere(P,face):
 A=[list(P[k])+[F(1)] for k in face]
 B=[sum(z*z for z in P[k]) for k in face]
 W=solve(A,B)
 for i,p in enumerate(P):
    y=sum(z*z for z in p)-sum(a*b for a,b in zip(W,p))-W[-1]
    if i in face:assert y==0
    else:assert y>0;C['strict_sphere_power_signs']+=1
 C['exact_reciprocal_spheres']+=1
def configure(B,U,trial):
 m=len(U);pars=[]
 for i,u in enumerate(U):
    a,c=rng.sample(B,2);z=(math.isqrt(a)+math.isqrt(c))**2
    g=F(rng.choice([-1,1])*rng.randrange(1,31),rng.randrange(1,9))
    q=rng.randrange(m);beta=z-g*U[q]+rng.randrange(-2,3)
    pars.append((g,beta))
 return pars
def selection(B,U,pars,ES):
 k=len(B);m=len(U);dirs=[];keeps=[]
 for i,(alpha,beta) in enumerate(pars):
    z0=alpha*U[i]+beta
    L=[j for j in range(0,k,2) if 2*B[j]<z0]
    R=[j for j in range(0,k,2) if F(B[j],2)>z0]
    assert len(L)+len(R)>=((k+1)//2)-1
    want=(R if len(R)>len(L) else L)
    d=(1 if want is R else -1)*(1 if alpha>0 else -1)
    dirs.append(d);keeps.append(set(want))
    for j in range(m):
       if j==i or (j-i)*d>0:continue
       assert not any(a in keeps[i] and b in keeps[i] for a,b in ES[i,j]);C['one_way_controls']+=1
 d=1 if dirs.count(1)>=dirs.count(-1) else -1
 A=[i for i in range(m) if dirs[i]==d]
 total=sum(len(keeps[i]) for i in A)
 target=((m+1)//2)*((((k+1)//2)-1+1)//2)
 assert total>=target
 for i,j in combinations(A,2):
    both=any(a in keeps[i] and b in keeps[i] for a,b in ES[i,j]) and any(a in keeps[j] and b in keeps[j] for a,b in ES[j,i])
    assert not both;C['selected_macro_pairs']+=1
 C['directed_controls']+=1
 return total
for trial in range(24):
 k=4+trial%7;m=4+trial%8;B=[16**i for i in range(k)]
 U=sorted(rng.sample(range(1,100),m));U=list(map(F,U));pars=configure(B,U,trial)
 ES={(i,j):edges(B,pars[i][0]*U[j]+pars[i][1]) for i in range(m) for j in range(m) if i!=j}
 selection(B,U,pars,ES)
 C['all_kinetic_edges']+=sum(len(e) for e in ES.values())
 C['all_reciprocal_pairings']+=sum(len(ES[i,j])*len(ES[j,i]) for i,j in combinations(range(m),2))
for trial in range(12):
 k=4+trial%2;m=3+trial%3;B=[16**i for i in range(k)]
 U=sorted(rng.sample(range(1,25),m));U=list(map(F,U));pars=configure(B,U,trial)
 links={}
 for i,j in combinations(range(m),2):
    u,v=U[i],U[j];D=u*u+4*u*v+v*v;p=3*(u+v)/D;q=6/D
    # Coefficient check for macroscopic quartic.
    lin=2*u*v*(u+v)/D;const=-u*u*v*v/D
    # f=t²-p(2t³/3)+q(t⁴/6)-ell t-c
    for t in U+[F(0),F(1,7)]:
        f=t*t-p*2*t**3/3+q*t**4/6-lin*t-const
        assert f==(t-u)**2*(t-v)**2/D;C['macro_quartic_controls']+=1
    links[i,j]=(edges(B,pars[i][0]*v+pars[i][1]),edges(B,pars[j][0]*u+pars[j][1]))
 lam=F(1,2**160)
 P=[]
 for u,(alpha,beta) in zip(U,pars):
    for b in B:
        B1=(4*u*b*b-2*b*b*(beta-b)/alpha)/3
        B2=(b*b*(beta-b)**2/alpha**2-u*u*b*b+3*u*B1)/6
        for v in U:
            if v==u:continue
            D=u*u+4*u*v+v*v;p=3*(u+v)/D;q=6/D
            assert D*(b*b-p*B1+q*B2)==h(b,alpha*v+beta)/alpha**2
            C['local_affine_identity_controls']+=1
        X=u+lam*b;z1=2*u**3/3+lam*b*2*u*u+lam*lam*B1
        z2=u**4/6+lam*b*2*u**3/3+lam*lam*B2
        P.append((X,lam*lam*z1,lam*lam*z2))
 for (i,j),(E,F2) in links.items():
    for (a,b) in E:
        for (c,d) in F2:sphere(P,[i*k+a,i*k+b,j*k+c,j*k+d])
 C['actual_banks']+=1;print('actual',trial,C['exact_reciprocal_spheres'],flush=True)
print(json.dumps(C,indent=2))
