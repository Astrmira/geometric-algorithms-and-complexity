from pathlib import Path
from fractions import Fraction as F
from hashlib import sha256
import sys,json
D=json.load(open(sys.argv[1]));P=[tuple(map(int,p))for p in D['P']];den0=int(D['D'])
T=(53,80,107); assert len(P)==135
w=json.load(open(sys.argv[2]));B=tuple(map(F,w['b']));C=tuple(map(F,w['center']));r2=F(w['radius2'])
assert all(c.denominator==1 and c.numerator%(1<<52)==0 for c in C)
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(v):
 (a,b,c),(d,e,f),(g,h,i)=v;return a*e*i+b*f*g+c*d*h-a*f*h-b*d*i-c*e*g
A0=(0,26,108,134);E=[sub(P[j],P[A0[0]])for j in A0[1:]];W=det(E);assert W!=0
O4=tuple(sum(P[i][j]for i in A0)for j in range(3))
S=[];den=[]; records=[]
for p in P:
 y=sub(p,P[A0[0]])
 q=[F(det(E[:j]+[y]+E[j+1:]),W)for j in range(3)];z=[1-sum(q)]+q
 assert all(sum(v*P[j][i]for v,j in zip(z,A0))==p[i]for i in range(3))
 d=1+dot(B,[z[i]-z[3]for i in range(3)]);assert d>0;den.append(d)
 h=tuple(F(4*x-o,4*den0) for x,o in zip(p,O4))
 S.append(tuple(x/d for x in h))
 g=tuple(z[i]-z[3] for i in range(3))
 records.append((h,g,d))
assert min(den)==F(1,2**56)
assert len(set(S))==135
score=[dot(sub(p,C),sub(p,C))for p in S];assert min(score)>0
ii=max((score[i],i)for i in range(135)if i not in T);oo=min((score[i],i)for i in T)
assert ii[0]<r2<oo[0]
assert F(3,10**39)<(oo[0]-ii[0])/ii[0]<F(4,10**39)
I=[tuple(x/a for x in sub(p,C))for p,a in zip(S,score)]
assert len(set(I))==135 and all(dot(p,p)==1/a for p,a in zip(I,score))
assert tuple(i for i,p in enumerate(I)if dot(p,p)<1/r2)==T
assert all(dot(p,p)!=1/r2 for p in I)

A=dot(C,C)-r2
def q(h,d):return dot(h,h)-2*d*dot(h,C)+A*d*d
G=[(h,g,d,q(h,d),-2*dot(h,C)+2*A*d) for h,g,d in records]
assert all(any(h[i]*C[j]!=h[j]*C[i] for i,j in ((0,1),(0,2),(1,2)))
           for h,g,d in records) # No transformed site can equal the fixed inversion center.
assert all(q(h,d)!=0 and ((q(h,d)>0)==(i in T))
           for i,(h,g,d,_,_) in enumerate(G))
def sufficient(rad):
 for h,g,d,y,k in G:
  e=rad*sum(map(abs,g))
  if d<=e or abs(y)<=e*abs(k)+abs(A)*e*e:
   return False
 return True
r=next(j for j in range(1,512) if sufficient(F(1,2**j)))
assert sufficient(F(1,2**r)) and not sufficient(F(1,2**(r-1)))
# Find a fixed binary cube corner flipping at least one response.
from itertools import product
bad=[]
for j in range(r-1,1,-1):
 for sgn in product((-1,1),repeat=3):
  eps=F(1,2**j)
  DD=[d+eps*dot(g,sgn) for h,g,d,y,k in G]
  if min(DD)<=0:continue
  qv=[q(h,dd) for (h,g,d,y,k),dd in zip(G,DD)]
  ch=[i for i,z in enumerate(qv) if z==0 or (z>0)!=(i in T)]
  if ch: bad=[j,sgn,ch];break
 if bad:break
assert bad == [67,(-1,-1,-1),[107]]
assert q(G[107][0], G[107][2] + F(1,2**67)*dot(G[107][1],(-1,-1,-1)))<0
print("largest certified dyadic cube radius 2^-%d" % r)
print("exact failing positive-denominator corner: radius exponent, signs, flipped labels",bad)
