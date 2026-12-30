
from fractions import Fraction as F
from itertools import combinations
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(a,s):return tuple(s*x for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm(a):return dot(a,a)
def mean(V,L):return tuple(sum(l*v[j] for l,v in zip(L,V)) for j in range(len(V[0])))
def Q(u,p):return norm(p)+3*dot(u,p)**2
def tangent(k):
 if k==1:v=[F(1)]
 else:
    t=F(1,2*k);den=1+(k-1)*t*t
    v=[(1-(k-1)*t*t)/den]+[2*t/den]*(k-1)
 assert all(a>0 for a in v) and norm(v)==1
 W=[tuple(F(i==j) for i in range(k)) for j in range(k)]+[tuple(-a for a in v)]
 L=[a/(1+sum(v)) for a in v]+[1/(1+sum(v))]
 assert sum(L)==1 and min(L)>0 and mean(W,L)==(F(0),)*k
 return W,L,v
def check(d):
 k=d-1;W,WL,v=tangent(k)
 U=[(F(a),F(b))+(F(0),)*(d-2) for a,b in [(1,0),(0,1),(F(3,5),F(4,5)),(F(4,5),F(3,5)),(F(-3,5),F(4,5))]]
 assert all(norm(u)==1 for u in U) and all(abs(dot(a,b))<1 for a,b in combinations(U,2))
 A=[]
 for u in U:
    basis=[u,(-u[1],u[0])+(F(0),)*(d-2)]+[tuple(F(i==j) for i in range(d)) for j in range(2,d)]
    assert all(norm(v)==1 for v in basis) and all(dot(a,b)==0 for a,b in combinations(basis,2))
    A.append(basis)
 # Make angles rational, adaptively reduce until cross-metric strict.
 t=F(1,100)
 while True:
    co=(1-t*t)/(1+t*t);si=2*t/(1+t*t)
    Z=[(F(1),)+(F(0),)*k]+[(-co,)+mul(w,si) for w in W]
    L=[co/(1+co)]+[l/(1+co) for l in WL]
    assert sum(L)==1 and min(L)>0 and mean(Z,L)==(F(0),)*d and all(norm(z)==1 for z in Z)
    def back(i,z):
       B=A[i];zz=(z[0]/2,)+z[1:]
       return tuple(sum(w*bb[j] for w,bb in zip(zz,B)) for j in range(d))
    G=[[back(i,z) for z in Z] for i in range(len(U))]
    if all(Q(U[i],p)<1 for j,V in enumerate(G) for i in range(len(U)) if i!=j for p in V):break
    t/=2
 P=[p for V in G for p in V];N=len(P);assert N==(d+1)*len(U) and len(set(P))==N
 for i,u in enumerate(U):
    assert all(Q(u,p)==1 for p in G[i]) and mean(G[i],L)==(F(0),)*d
 del_witness=[];maxpower=F(0)
 for i,u in enumerate(U):
    for j in range(d+1):
       if j==0:sep=(-F(1),)+(F(0),)*k
       else:
          widx=j-1
          if widx==k:tan=(F(1),)*k
          else:tan=tuple(-(1+sum(v[l] for l in range(k) if l!=widx))/v[widx] if l==widx else F(1) for l in range(k))
          sep=(si/2,)+tan
       assert all(dot(sep,z)>0 for l,z in enumerate(Z) if l!=j)
       step=F(1,100)
       while True:
          c=back(i,mul(sep,step));power=max(Q(u,sub(p,c)) for h,p in enumerate(P) if h!=i*(d+1)+j)
          if power<1:break
          step/=2
       maxpower=max(maxpower,power);del_witness.append((i,j,c))
 assert maxpower<1
 lam=F(1,100)
 while (1+lam)**2*maxpower>=1:lam/=2
 r=1+lam;eps=lam/2;PP=[mul(p,r) for p in P]
 assert r>1+eps and len(set(PP))==N
 for i,j,c in del_witness:
    assert all(Q(U[i],sub(p,mul(c,r)))<1 for h,p in enumerate(PP) if h!=i*(d+1)+j)
 # Full stock weighted-average power >=r^2 for each own group, any translation.
 for i,u in enumerate(U):
    V=PP[i*(d+1):(i+1)*(d+1)]
    assert mean(V,L)==(F(0),)*d and all(Q(u,p)==r*r for p in V)
 print("d",d,"actual axes",len(U),"stock",N,"epsilon",eps,"own obstruction slack",r*r-(1+eps)**2,"deletion strict min slack",1-r*r*maxpower,"deletion witnesses",len(del_witness))
for d in range(2,7):check(d)

