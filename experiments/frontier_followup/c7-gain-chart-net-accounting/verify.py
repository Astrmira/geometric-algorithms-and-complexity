from fractions import Fraction as F
import json,sys
X0=json.load(open(sys.argv[1]));P=[tuple(map(int,p))for p in X0['P']];D=int(X0['D'])
Y=json.load(open(sys.argv[2]));B=tuple(map(F,Y['b']));C=tuple(map(F,Y['center']));r2=F(Y['radius2'])
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def d2(a,b):return dot(sub(a,b),sub(a,b))
def det(v):
 (a,b,c),(d,e,f),(g,h,i)=v;return a*e*i+b*f*g+c*d*h-a*f*h-b*d*i-c*e*g
S=(0,26,108,134);E=[sub(P[i],P[S[0]])for i in S[1:]];V=det(E);assert V
O4=tuple(sum(P[i][j]for i in S)for j in range(3))
d=[];cap=[];X0=[]
for p in P:
 x=sub(p,P[S[0]]);q=[F(det(E[:j]+[x]+E[j+1:]),V)for j in range(3)];k=[1-sum(q)]+q
 assert sum(k)==1 and all(sum(c*P[i][h]for c,i in zip(k,S))==p[h]for h in range(3))
 a=tuple(k[j]-k[3]for j in range(3))
 d.append(1+dot(B,a));cap.append(sum(map(abs,a)));X0.append(tuple(F(4*x-o,4*D)for x,o in zip(p,O4)))
assert min(d)==F(1,2**56);X=[tuple(t/z for t in p)for p,z in zip(X0,d)]
from pathlib import Path
from hashlib import sha256
from itertools import combinations,product
d3=det
fast=Path(sys.argv[3]).read_bytes()
assert sha256(fast).hexdigest()=='042c8f2ab0a75a63322ed5846db0c89b2873901dea99cf0b4c09f4b94e6d9bfe'
r=json.loads(fast.decode().splitlines()[-1]);new=(53,80,107)
old={tuple(x['targets'])for x in r['positives']}
absent={tuple(x['targets'])for x in r['negative']}
for i,j in product(range(27),repeat=2):
 a,b,c=i//9,i//3%3,i%3
 x,y,z=j//9,j//3%3,j%3
 if b==y and a!=x and c!=z:old.add((i,54+9*x+3*b+c,108+j))
 if b!=y and a==x and c!=z:old.add((i,27+i,108+j))
 if b!=y and c==z and a!=x:old.add((i,81+j,108+j))
allT=old|absent
assert len(old)==550 and len(absent)==71 and len(allT)==621 and new in absent
from math import lcm
from itertools import combinations
from functools import lru_cache
def row(p):
 R=(*p,F(1),dot(p,p));M=lcm(*(a.denominator for a in R))
 return tuple(int(a*M) for a in R)
def ds(M):
 if len(M)==1:return M[0][0]
 if len(M)==3:return d3(M)
 return sum((-1)**i*r[-1]*ds([q[:-1] for j,q in enumerate(M)if j!=i]) for i,r in enumerate(M))
@lru_cache(50000)
def minor(S,J):
 return ds([[G[i][j]for j in J]for i in S])
def cert(S,T,sg):
 for J in combinations(range(4),len(S)-1):
  w=[(-1)**i*minor(S[:i]+S[i+1:],J) for i in range(len(S))]
  if not any(w):continue
  if not all(w):return False
  if ((w[0]>0)==(S[0]in T))!=(sg==1):w=[-a for a in w]
  if not all(((a>0)==(i in T))==(sg==1) for a,i in zip(w,S)):return False
  if any(sum(a*G[i][j]for i,a in zip(S,w))for j in range(4)):return False
  return sum(a*G[i][-1]for i,a in zip(S,w))>=0
 return False
def idx(s):
 assert 3<=len(s)<=5 and len(set(s))==len(s) and min(s)>=0 and max(s)<135
 return tuple(s)
def partition(a,b,n):
 U,V=[{tuple(x[0]) for x in q} for q in (a,b)]
 assert len(U)==len(a)==n and len(V)==len(b)==621-n and U|V==allT
 assert U&absent=={new}
 return U
def check(Q,t,v):
 w=[v[-1]*dot(p,p)-2*dot(v[:3],p)for p in Q]
 assert max(w[i]for i in t)<min(z for i,z in enumerate(w)if i not in t)
pos=json.load(open('generalized.json'));neg=json.load(open('pure.json'))
universe=partition(pos,neg,25)
for t,v in pos:check(X,t,v)
eps=F(1,2**76)
assert all(2*m*eps<q for m,q in zip(cap,d))
for t,l,r in neg:
 for sig,s in ((1,idx(l)),(-1,idx(r))):
  for J in combinations(range(4),len(s)-1):
   H=[[(*P[i],1)[j]for j in J]for i in s]
   w=[(-1)**i*ds(H[:i]+H[i+1:])for i in range(len(s))]
   if any(w):break
  if ((w[0]>0)==(s[0]in t))!=(sig==1):w=[-a for a in w]
  assert all(a and ((a>0)==(i in t))==(sig==1)for a,i in zip(w,s))
  assert sum(w)==0 and all(sum(a*P[i][j]for a,i in zip(w,s))==0 for j in range(3))
  beta=[a*dot(X0[i],X0[i])for a,i in zip(w,s)]
  gap=sum(a/d[i]for a,i in zip(beta,s))
  assert gap>2*eps*sum(abs(a)*cap[i]/d[i]**2 for a,i in zip(beta,s))
print('canonical chart: 25 exact generalized spherical traces, 596 paired exclusions')
dist=[d2(p,C)for p in X];assert min(dist)>0 and tuple(i for i,z in enumerate(dist)if z>r2)==new
for p,p0,z,m,q in zip(X,X0,dist,cap,d):
 U=2*max(map(abs,p0))*m*eps/q**2
 assert 2*sum(map(abs,sub(p,C)))*U+3*U**2<abs(z-r2) and z>3*U**2
print('closed parameter cube radius 2^-76: gain survives; all Mobius post-maps capped at 25')
Y=[tuple(a/r for a in sub(p,C))for p,r in zip(X,dist)]
Z=[sub(p,Y[0])for p in Y]
pos=json.load(open(sys.argv[4]));neg=json.load(open('fixed.json'))
actual=partition(pos,neg,22)
assert actual<=universe
for t,k,c in pos:check(Z,t,c+[1<<k])
G=list(map(row,Z))
for t,s in neg:assert cert(idx(s),t,1)
print('fixed inversion: exactly 22 strict ball traces, 599 exact exclusions; gains 1 losses 529')
print('additional individually feasible labels',sorted(universe-actual))
