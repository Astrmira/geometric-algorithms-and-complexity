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
def center(C):
 x=sum((F(p[0],p[2]) for p in C),F(0))/len(C)
 y=sum((F(p[1],p[2]) for p in C),F(0))/len(C)
 D=lcm(x.denominator,y.denominator);return norm(int(x*D),int(y*D),D)
def inside(T,q):return all(det(a,b,q)>0 for a,b in zip(T,T[1:]+T[:1]))
def ES(P,q):
 n=len(P);return tuple(j for j in range(n) if any(inside([P[r] for r in sorted((i,j,(j+1)%n))],q) for i in range(n) if i not in (j,(j+1)%n)))
def star(S):
 d=(len(S)-1)//2
 return [(a,S[(i+d)%len(S)]) for i,a in enumerate(S)]
def chain(E):
 X=Counter()
 for a,b in E:
  if a!=b:X[(min(a,b),max(a,b))]+=1 if a<b else -1
 return {k:v for k,v in X.items() if v}
def sumchains(L):
 X=Counter()
 for C in L:X.update(C)
 return {k:v for k,v in X.items() if v}
def cells(P):return [center(c) for c in graph(P)[2]]
def contraction(P):
 n=len(P);Q=cells(P);S=[star(ES(P,q)) for q in Q]
 stats=Counter()
 for v in range(n):
  I=[i for i in range(n) if i!=v];P0=[P[i] for i in I];m=n-1
  a=(v-1)%n;b=v
  # Reduced edge f starts at previous original vertex; both collapsed edges map to its index.
  f=I.index(a);pi={i:(f if i in (a,b) else I.index(i)) for i in range(n)}
  Q0=cells(P0);H=list(combinations(P0,2))
  def mask(p):return sum(1<<i for i,(u,w) in enumerate(H) if det(u,w,p)>0)
  M={mask(q):i for i,q in enumerate(Q0)}
  Z0=[chain(star(ES(P0,q))) for q in Q0]
  for q,E in zip(Q,S):
   z=chain([(pi[i],pi[j]) for i,j in E])
   if inside(P0,q):
    assert z==Z0[M[mask(q)]]
    stats['retained_tests']+=1
   else:
    assert not z and det(P[a],P[(v+1)%n],q)<0
    stats['deleted_tests']+=1
  t=chain([(pi[i],pi[(i+2)%n]) for i in range(n)])
  r=sumchains([chain([(i,(i+2)%m) for i in range(m)]),
    chain([((f-1)%m,f),(f,(f+1)%m),((f+1)%m,(f-1)%m)])])
  assert t==r
  stats['target_contractions']+=1
 return dict(n=n,cells=len(Q),**stats)
def hall(D):
 P=[(*p,1) for p in D['points']];n=len(P);m=n-1
 Q=cells(P);P0=P[1:];Q0=cells(P0);H=list(combinations(P0,2))
 def mask(p):return sum(1<<i for i,(u,w) in enumerate(H) if det(u,w,p)>0)
 M={mask(q):i for i,q in enumerate(Q0)}
 K0=[i for i,q in enumerate(Q0) if all(det(P0[j-1],P0[(j+1)%m],q)>0 for j in range(m))]
 B=[i for i,q in enumerate(Q0) if det(P0[-2],P0[0],q)<0 and det(P0[-1],P0[1],q)<0]
 assert B==[D['B']]
 L=defaultdict(dict)
 for i,q in enumerate(Q):
  if not all(det(P[j-1],P[(j+1)%n],q)>0 for j in range(n)):continue
  assert inside(P0,q)
  j=M[mask(q)]
  if j not in K0+B:continue
  R=[r for r in range(2,n-2) if inside([P[0],P[r],P[r+1]],q)]
  assert len(R)==1;L[j].setdefault(R[0],i)
 assert all(L[j] and len(L[j])==max(L[j])-min(L[j])+1 for j in K0+B)
 def checkcarve(P,Q,I):
  n=len(P)
  assert len(I)==n-4
  assert all(all(det(P[j-1],P[(j+1)%n],Q[i])>0 for j in range(n)) for i in I)
  for J in combinations(range(n),3):
   T=[P[j] for j in J]
   e=sum((a-b)%n in (1,n-1) for a,b in combinations(J,2))
   assert sum(inside(T,Q[i]) for i in I)==2-e
 checkcarve(P0,Q0,D['old_bad']);checkcarve(P0,Q0,D['old_good'])
 assert all(set(L[i])=={3} for i in D['old_bad'])
 W=[L[i][r] for i,r in D['good_assignment']]
 checkcarve(P,Q,W)
 return {'n':n,'old_cells':len(Q0),'new_cells':len(Q),'old_core_cells':len(K0),
 'fibers':{j:sorted(v) for j,v in L.items()},'bad_old':D['old_bad'],'bad_Hall_supply':2,'bad_Hall_demand':1,'good_full_cells':W}
D=json.loads(Path(__file__).with_name("certificate.json").read_text())
out=[contraction([(*p,1) for p in X]) for X in D['stocks']]
print(json.dumps({'contractions':out,'hall':hall(D)},sort_keys=True))
