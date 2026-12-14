from fractions import Fraction as F
from itertools import combinations
import json,sys
R=json.load(open(sys.argv[1]));P=[tuple(map(int,p))for p in R['P']];assert len(P)==135
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def d2(a,b):return dot(sub(a,b),sub(a,b))
def det(x):
 (a,b,c),(d,e,f),(g,h,i)=x;return a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g)
anchors=(0,26,108,134);E=[sub(P[i],P[anchors[0]])for i in anchors[1:]];V=det(E);assert V
O4=tuple(sum(P[i][j]for i in anchors)for j in range(3));X=[tuple(4*x-o for x,o in zip(p,O4))for p in P]
A=[]
for p in P:
 x=sub(p,P[anchors[0]]);q=[F(det(E[:j]+[x]+E[j+1:]),V)for j in range(3)];c=[1-sum(q)]+q
 assert all(sum(a*P[i][j]for a,i in zip(c,anchors))==p[j]for j in range(3))
 A.append(tuple(c[j]-c[3]for j in range(3)))
chosen=(0,26,53,55,56,57,58,59,62,64,71,73,79,80,82,83,105,107,108,109,134)
def vertex(U):
 M=[A[i]for i in U];d=det(M)
 if not d:return None
 return tuple(det([tuple(-1 if j==k else a for j,a in enumerate(r))for r in M])/d for k in range(3))
vs=sorted({b for T in combinations(chosen,3)if (b:=vertex(T))is not None and all(1+dot(A[i],b)>=0 for i in chosen)})
assert len(vs)==36 and all(1+dot(a,b)>=0 for a in A for b in vs)

def cdata(S,T,sg):
 v=[P[i]for i in S];c=[]
 for j in range(5):
  q=v[:j]+v[j+1:];c.append((-1)**j*det([sub(b,q[0])for b in q[1:]]))
 if ((c[0]>0)!=(S[0]in T))==(sg>0):c=[-x for x in c]
 assert all(q and (q>0)==((i in T)==(sg>0))for i,q in zip(S,c))
 assert sum(c)==0 and all(sum(z*P[i][h]for i,z in zip(S,c))==0 for h in range(3))
 return tuple(q*dot(X[i],X[i])for i,q in zip(S,c))

from math import comb
A1=[sum(map(abs,a))for a in A]
def convex(T,U):
 i,j,k=U;assert i in T and j not in T and k not in T
 x=sub(P[i],P[j]);y=sub(P[k],P[j]);h=next(h for h,v in enumerate(y)if v)
 t=F(x[h],y[h]);assert 0<t<1 and all(a==t*b for a,b in zip(x,y))
def old(T,c):
 c=[F(x,c[-1])for x in c[:3]]
 d=[d2(p,c)for p in P]
 assert max(d[i]for i in T)<min(d[i]for i in range(135)if i not in T)
from math import lcm
from functools import cache
from itertools import combinations_with_replacement as cwr, permutations
@cache
def costs(q):
 return tuple(1+dot(a,q)for a in A)
@cache
def dat(T,S,sg):
 return cdata(S,T,sg)
@cache
def scale(q,i,sg):
 return costs(q)[i]+sg*A1[i]*F(1,2**200)
def valid(Q,t,s,sg):
 beta=dat(t,s,sg)
 L=[]
 for v in Q:
  z=[scale(v,i,1 if q>0 else -1)for i,q in zip(s,beta)]
  if min(z)<=0:return False
  d=lcm(*(x.denominator for x in z))
  y=[int(x*d)for x in z]
  if sum(a*prod(y[:j]+y[j+1:])for j,a in enumerate(beta))<=0:return False
  L.append(y)
 for I in cwr(range(len(L)),4):
  if I[0]==I[-1]:continue
  a,b,c,d=(L[i]for i in I)
  J=0
  for i,j,k,l,r in perms:J+=a[i]*b[j]*c[k]*d[l]*beta[r]
  if J<=0:return False
 return True
from math import prod
perms=list(permutations(range(5)))
def mean(Q):return tuple(sum(z)/len(z)for z in zip(*Q))
def children(Q):
 a,b,c=Q
 x,y,z=mean([a,b]),mean([a,c]),mean([b,c])
 return [[a,x,y],[b,x,z],[c,y,z],[x,y,z]]
def rad(q):return tuple(x*F(65535,65536)for x in q)
ctr,tree=json.load(open('RECEIPT.json'))
from itertools import product
fast=json.loads(open(sys.argv[2]).read().splitlines()[-1])
roster={tuple(a["targets"]) for a in fast["positives"]}
assert len(roster)==226
for i,j in product(range(27),repeat=2):
 a,b,c=i//9,i//3%3,i%3
 x,y,z=j//9,j//3%3,j%3
 if b==y and a!=x and c!=z:roster.add((i,54+9*x+3*b+c,108+j))
 if b==y:continue
 if a==x and c!=z:roster.add((i,27+i,108+j))
 if c==z and a!=x:roster.add((i,81+j,108+j))
assert len(roster)==550
@cache
def original(t):
 assert t in roster
 assert len(t)==len(set(t))==3 and min(t)>=0 and max(t)<135
 old(t,list(map(int,ctr[','.join(map(str,t))])))
def audit(Q,w):
 assert len(w)==4
 if not isinstance(w[0][0],int):
  return sum(audit(q,a) for q,a in zip(children(Q),w))
 t,s,u,f=w;t=tuple(t);original(t)
 assert f=='collinear' and len(s)==len(set(s))==5
 convex(t,u)
 assert valid(Q+list(map(rad,Q)),t,tuple(s),1)
 return 1
faces={p:[v for v in vs if costs(v)[p]==0]for p in chosen}
faces={p:W for p,W in faces.items() if len(W)>=3}
assert len(faces)==20 and set(map(int,tree))==set(faces)
assert all(sum(z in W for W in faces.values())==3 for z in vs)
pieces=0;fans=0
for p,Q in faces.items():
 adj={q:[v for v in Q if v in W]for q,W in faces.items()if q!=p}
 assert all(len(W)<=2 for W in adj.values())
 adj={q:W for q,W in adj.items()if len(W)==2}
 assert len(adj)==len(Q) and set(adj)==set(map(int,tree[str(p)]))
 n=sum(audit([mean(Q),*W],tree[str(p)][str(q)]) for q,W in adj.items())
 print('facet',p,'fan sectors',len(adj),'radial prisms',n,flush=True)
 pieces+=n;fans+=len(adj)
assert fans==108
print('all 20 facets; 54 edges; 36 vertices;',pieces,'radial prisms;',original.cache_info().currsize,'distinct old traces')
print('entire shell 0 < min d_i <= 1/65536 plus positive-chart tube of radius 2^-200')
