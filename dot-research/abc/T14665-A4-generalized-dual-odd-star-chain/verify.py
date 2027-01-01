import json
from math import gcd
from fractions import Fraction as F
from itertools import combinations
from collections import defaultdict,Counter
from functools import cmp_to_key
from pathlib import Path
def norm(X,Y,D):
 if D<0:X,Y,D=-X,-Y,-D
 g=gcd(gcd(abs(X),abs(Y)),D)
 return X//g,Y//g,D//g
def det(a,b,c):
 x,y,z=a;u,v,w=b;r,s,t=c
 return x*(v*t-w*s)-y*(u*t-w*r)+z*(u*s-v*r)
def line(a,b):
 x,y,z=a;u,v,w=b
 return y*w-z*v,z*u-x*w,x*v-y*u
def meet(p,q):
 a,b,c=p;u,v,w=q
 return norm(b*w-c*v,c*u-a*w,a*v-b*u)
def direction(a,b):
 return b[0]*a[2]-a[0]*b[2],b[1]*a[2]-a[1]*b[2]
def half(v):return 0 if v[1]>0 or (v[1]==0 and v[0]>0) else 1
def polarcmp(a,b):
 h,k=half(a),half(b)
 if h!=k:return -1 if h<k else 1
 c=a[0]*b[1]-a[1]*b[0]
 return -1 if c>0 else 1 if c<0 else 0
def graph(P):
 n=len(P);ch={(i,j):{P[i],P[j]} for i,j in combinations(range(n),2)}
 crossinfo={}
 for i,j,k,l in combinations(range(n),4):
  q=meet(line(P[i],P[k]),line(P[j],P[l]))
  crossinfo.setdefault(q,[]).append((i,j,k,l))
  ch[i,k].add(q);ch[j,l].add(q)
 G=defaultdict(set)
 for (i,j),S in ch.items():
  axis=0 if P[i][0]*P[j][2]!=P[j][0]*P[i][2] else 1
  path=sorted(S,key=lambda q:F(q[axis],q[2]))
  for a,b in zip(path,path[1:]):G[a].add(b);G[b].add(a)
 order={p:sorted(S,key=cmp_to_key(lambda a,b:polarcmp(direction(p,a),direction(p,b)))) for p,S in G.items()}
 seen=set();faces=[];outside=0
 for p,S in order.items():
  for q in S:
   if (p,q) in seen:continue
   a,b=p,q;C=[]
   while (a,b) not in seen:
    seen.add((a,b));C.append(a)
    N=order[b];r=N[(N.index(a)-1)%len(N)]
    a,b=b,r
   assert (a,b)==(p,q)
   if det(C[0],C[1],C[2])>0:
    assert all(det(C[i-1],C[i],C[(i+1)%len(C)])>0 for i in range(len(C)))
    faces.append(C)
   else:outside+=1
 assert outside==1
 return G,order,faces,crossinfo
def mass(Z,C):
 return sum((w for Q,w in Z if all(det(a,b,Q)>0 for a,b in zip(C,C[1:]+C[:1]))),F(0))
def edge(i,j,n):return (i-j)%n in (1,n-1)

from math import lcm

from math import lcm
import random
rng=random.Random(761943)
def center(C):
 x=sum((F(p[0],p[2]) for p in C),F(0))/len(C)
 y=sum((F(p[1],p[2]) for p in C),F(0))/len(C)
 d=lcm(x.denominator,y.denominator);return norm(int(x*d),int(y*d),d)
def inside(T,q):return all(det(a,b,q)>0 for a,b in zip(T,T[1:]+T[:1]))
def bank(P,cert=None):
 n=len(P);assert all(det(*T)>0 for T in combinations(P,3))
 _,_,C,X=graph(P);Q=[center(c) for c in C]
 V=list(combinations(range(n),2));iv={p:j for j,p in enumerate(V)}
 def chain(E):
  z=[0]*len(V)
  for a,b in E:z[iv[min(a,b),max(a,b)]]+=1 if a<b else -1
  return tuple(z)
 def star(S):
  d=(len(S)-1)//2
  return [(a,S[(i+d)%len(S)]) for i,a in enumerate(S)]
 def coeff(Z,i,j):return Z[iv[min(i,j),max(i,j)]]*(1 if i<j else -1)
 def winding(E,q):
  z=0
  for i,j in E:
   a,b=P[i],P[j]
   up=a[1]*q[2]<=q[1]*a[2] and q[1]*b[2]<b[1]*q[2]
   down=b[1]*q[2]<=q[1]*b[2] and q[1]*a[2]<a[1]*q[2]
   if up and det(a,b,q)>0:z+=1
   if down and det(a,b,q)<0:z-=1
  return z
 def sig(q):
  hit=[]
  for i in range(n):
   T=[j for j in range(n) if i not in (j,(j+1)%n) and inside([P[r] for r in sorted((i,j,(j+1)%n))],q)]
   assert len(T)==1;hit.append(T[0])
  return tuple(hit)
 S0=[sig(q) for q in Q]
 S=[tuple(sorted(set(v))) for v in S0]
 assert len(set(S))==len(Q)
 D=dict(zip(S,range(len(Q))))
 boundary=chain([(i,(i+1)%n) for i in range(n)])
 Z=[];checks=0;windchecks=0;stats=Counter();maxw=0
 core=[all(det(P[i-1],P[(i+1)%n],q)>0 for i in range(n)) for q in Q] if n>=4 else [False]*len(Q)
 for r,T in enumerate(S):
  d=(len(T)-1)//2;assert d>=1 and len(T)%2
  E=star(T);z=chain(E);Z.append(z)
  for j in range(n):
   for t in range(1,n):
    i=(j+t)%n
    v=int(t<n-1 and S0[r][(i+1)%n]==j)-int(t>1 and S0[r][i]==j)
    assert coeff(z,j,i)==v
    checks+=1
  if not core[r]:assert d==1
  if core[r]:assert all((a-b)%n not in (1,n-1) for a,b in E)
  for q in Q:
   w=winding(E,q);assert 0<=w<=d
   maxw=max(maxw,w);windchecks+=1
  stats[d]+=1
 # Integer unimodular basis of adjacent-pair peripheral triangle chains,
 # corresponding to fundamental cycles in path 0..n-1.
 basis=[]
 for b in range(1,n-1):
  for a in range(b):
   T=(a,b,b+1);assert T in D and not core[D[T]]
   basis.append(T)
 assert len(basis)==(n-1)*(n-2)//2
 for i in range(n):
  for j in range(i+2,n):
   E=[(l,l+1) for l in range(i,j)]+[(j,i)]
   u=chain(E);L=[chain(star((i,l,l+1))) for l in range(i+1,j)]
   assert u==tuple(map(sum,zip(*L)))
 # The A4 second-step target is exactly subtraction of all dual ears.
 stepchecks=0
 if n>=5:
  E2=[(i,(i+2)%n) for i in range(n)];step=chain(E2)
  Ears=[chain(star(tuple(sorted(((i-1)%n,i,(i+1)%n))))) for i in range(n)]
  assert all(tuple(sorted(((i-1)%n,i,(i+1)%n))) in D for i in range(n))
  assert tuple(2*x-y for x,y in zip(boundary,map(sum,zip(*Ears))))==step
  assert all(0<=winding(E2,q)<=2 for q in Q)
  stepchecks=len(Q)
 # Independently verify an exact known A4 fractional measure and an actual
 # integer double pebble set in each of the two archived literal stocks.
 proper=0
 if cert:
  assert n in (12,13)
  if n==13:Vw=[(norm(*q),F(w)) for q,w in cert['cert']]
  else:
   Cq=[q for q,b in zip(Q,core) if b]
   Vw=[(Cq[j],F(w)) for j,w in cert['cell_weights']]
  assert all(all(det(P[i-1],P[(i+1)%n],q)>0 for i in range(n)) for q,w in Vw)
  cw=[F(0)]*len(V)
  for q,w in Vw:
   E=star(tuple(sorted(set(sig(q)))))
   for i,x in enumerate(chain(E)):cw[i]+=w*x
  assert tuple(cw)==step
  I=[(sorted(Q)[j],F(w)) for j,w in cert['integer_witness']]
  cw=[F(0)]*len(V)
  for q,w in I:
   for i,x in enumerate(chain(star(tuple(sorted(set(sig(q))))))):cw[i]+=w*x
  assert tuple(cw)==tuple(2*x for x in boundary)
  proper=2
 return {'n':n,'cells':len(Q),'star_derivative_checks':checks,'winding_checks':windchecks,'basis_size':len(basis),'max_winding_observed':maxw,
 'size_hist':dict(stats),'step2_winding_checks':stepchecks,'literal_weighted_chain_tests':proper,'max_cross_multiplicity':max(map(len,X.values()),default=0)}
D=json.loads(Path(__file__).with_name("certificate.json").read_text())
out=[bank([(*p,1) for p in X['points']],X) for X in D['stocks']]
for n in range(3,13):
 for j in range(2):
  xs=sorted(rng.sample(range(1,100000),n));out.append(bank([(x,x*x,1) for x in xs]))
for a in [ [(3,0),(2,2),(0,3),(-2,2)],[(5,0),(4,3),(3,4),(0,5),(-3,4),(-4,3)],[(5,0),(3,4),(0,5)] ]:
 out.append(bank([(*p,1) for p in a]+[(-x,-y,1) for x,y in a]))
print(json.dumps({'stocks':len(out),'banks':out,'totals':{k:sum(v[k] for v in out) for k in ['cells','star_derivative_checks','winding_checks','basis_size','literal_weighted_chain_tests']},'step2_winding_checks':sum(v['step2_winding_checks'] for v in out)},sort_keys=True))
