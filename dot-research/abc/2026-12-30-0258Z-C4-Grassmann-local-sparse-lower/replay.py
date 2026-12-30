
from fractions import Fraction as F
from itertools import product
import math
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(a,t):return tuple(x*t for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sphere(n):
 W=[]
 for t in product((F(0),F(1,5),F(2,5)),repeat=n-1):
    d=1+dot(t,t);v=((1-dot(t,t))/d,)+tuple(2*x/d for x in t)
    assert dot(v,v)==1 and v[0]>0
    W.append(v)
 return W
def test(k,l):
 A=[u+(F(0),)*l for u in sphere(k)];B=[(F(0),)*k+w for w in sphere(l)]
 pairs=list(product(A,B));m=len(pairs);assert m==3**(k+l-2)
 t=F(1,20000);co=(1-t*t)/(1+t*t);si=2*t/(1+t*t);eps=F(1,10**7);assert (2*si)**2<eps
 E=[add(mul(u,co),mul(w,si)) for u,w in pairs]
 V=[add(u,w) for u,w in pairs]
 assert len(set(V))==m and len(set(E))==m
 def proj(j,v):
    u,w=pairs[j];e=E[j];p0=v[:k]+(F(0),)*l
    return add(sub(p0,mul(u,dot(u,v))),mul(e,dot(e,v)))
 M=2+1+2*co*si;O=F(0);checks=0
 for i,(u,w) in enumerate(pairs):
    v=V[i];assert dot(v,v)==2
    for j,(a,b) in enumerate(pairs):
       A0=dot(a,u);B0=dot(b,w);P=proj(j,v);proj2=dot(P,P)
       assert proj2==1-A0*A0+(co*A0+si*B0)**2
       q=2+proj2
       if i==j:assert q==M
       else:O=max(O,q);checks+=1
 lo=(1+eps)**2/M;hi=1/O;assert lo<hi
 D=10**12;r=F(math.isqrt((lo*D*D)//1)+1,D);assert lo<r*r<hi
 # Actual sites +/-r V_i; all other sites strictly fit at the omitted U_j.
 for i in range(m):
    own=mul(V[i],r);P=proj(i,own)
    assert dot(own,own)+dot(P,P)>(1+eps)**2
    for j in range(m):
       if j==i:continue
       p=mul(V[j],r);P=proj(i,p)
       assert dot(p,p)+dot(P,P)<1
 print('k,l,d',k,l,k+l,'actual subspaces',m,'sites',2*m,'sqrt-eps packing=1','other exact checks',checks)
 print(' M',M,'other',O,'gap',M-O,'radius² interval',lo,hi,'rho',r)
 print(' strict own/other margins',r*r*M-(1+eps)**2,1-r*r*O)
for k,l in [(2,2),(2,3),(3,3)]:test(k,l)

