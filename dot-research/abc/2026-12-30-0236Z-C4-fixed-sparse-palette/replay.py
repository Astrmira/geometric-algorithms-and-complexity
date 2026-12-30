
from fractions import Fraction as F
from itertools import combinations
import math
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(a,t):return tuple(t*x for x in a)
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def cs(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
def circle(N):
 W=set()
 for j in range(-N,N+1):
    u=cs(F(j,N));W.add(u);W.add(mul(u,-1))
 return sorted(W)
def cluster(center_t,lat_t,N):
 c,s=cs(center_t);C=(c,s,F(0));A=(-s,c,F(0));B=(F(0),F(0),F(1))
 e,f=cs(lat_t);W=circle(N)
 W=[add(mul(A,p),mul(B,q)) for p,q in W]
 U=[add(mul(C,e),mul(w,f)) for w in W];V=[add(C,w) for w in W]
 assert all(dot(u,u)==1 for u in U) and all(dot(v,v)==2 for v in V)
 return U,V
def q(u,p):return dot(p,p)+dot(u,p)**2
def radius(lo,hi):
 assert 0<lo<hi
 D=10**13;r=F(math.isqrt((lo*D*D)//1)+1,D);assert lo<r*r<hi
 return r
U0,V0=cluster(F(1,10),F(1,10000),3);U1,V1=cluster(F(1,20),F(1,100000),10)
north=(F(1),F(0),F(0));S=U0+U1+[north];assert len(set(S))==len(S)
assert len(U0)==12 and len(U1)==40
for i,(U,V,eps) in enumerate([(U0,V0,F(1,10**6)),(U1,V1,F(1,10**8))]):
 O=[u for u in S if u not in U]
 M=q(U[0],V[0]);assert all(q(u,v)==M for u,v in zip(U,V))
 M2=max(q(u,v) for j,u in enumerate(U) for l,v in enumerate(V) if j!=l)
 lo,hi=(1+eps)**2/M,1/M2;rt=radius(lo,hi)
 Mg=max(q(u,v) for u in U for v in O);gl,gh=(1+eps)**2/2,1/Mg;rg=radius(gl,gh)
 P=[mul(v,sg*rt) for v in V for sg in (-1,1)]+[mul(v,sg*rg) for v in O for sg in (-1,1)]
 assert len(set(P))==len(P)
 checks=0
 for j,u in enumerate(U):
    for l,p in enumerate(P):
       if l//2==j:continue
       assert q(u,p)<1;checks+=1
    own=mul(sub(P[2*j+1],P[2*j]),F(1,2));assert q(u,own)>(1+eps)**2
 for j,u in enumerate(O):
    k=2*len(U)+2*j;own=mul(sub(P[k+1],P[k]),F(1,2));assert q(u,own)>(1+eps)**2
 print("same actual palette",len(S),"scale",eps,"target axes",len(U),"outside guards",len(O),"stock n",len(P),"other-site checks",checks)
 print(" target rho² interval",lo,hi,"rho",rt,"own/other slack",rt*rt*M-(1+eps)**2,1-rt*rt*M2)
 print(" guard rho² interval",gl,gh,"rho",rg,"own/target slack",2*rg*rg-(1+eps)**2,1-rg*rg*Mg)

