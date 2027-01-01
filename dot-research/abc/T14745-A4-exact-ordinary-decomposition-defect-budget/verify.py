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
def inside(T,q):
 return all(det(a,b,q)>0 for a,b in zip(T,T[1:]+T[:1]))
from functools import lru_cache
def peel(P,Smap,X,k):
 n=len(P);X={T:F(w) for T,w in X.items() if w}
 B=sum(w*((len(T)-1)//2) for T,w in X.items() if len(T)>3)
 original=k;peeled=F(0);steps=0;cuts=0
 while k>0:
  @lru_cache(None)
  def find(a,b):
   if b==a+1:return ()
   for c in range(a+1,b):
    T=(a,c,b)
    if X.get(T,0)<=0:continue
    L=find(a,c);R=find(c,b)
    if L is not None and R is not None:return L+R+(T,)
   return None
  J=find(0,n-1)
  if J is None:
   phi={(i,j):int(find(i,j) is None) for i,j in combinations(range(n),2)}
   assert phi[0,n-1]==1 and all(phi[i,i+1]==0 for i in range(n-1))
   def f(a,b):return -phi[a,b] if a<b else phi[b,a]
   total=F(0)
   for T,w in X.items():
    d=(len(T)-1)//2
    z=sum(f(a,T[(i+d)%len(T)]) for i,a in enumerate(T))
    if d==1:assert z<=0
    else:assert z<=d
    total+=w*z
    cuts+=1
   assert total==k and k<=B
   break
  assert len(J)==n-2 and len(set(J))==len(J)
  # Independently check in the physical fan triangles.
  q=[Smap[T] for T in J]
  for i in range(n):
   for j in range(n):
    if i not in (j,(j+1)%n):
     T=[P[v] for v in sorted((i,j,(j+1)%n))]
     assert sum(inside(T,p) for p in q)==1
  delta=min(X[T] for T in J);assert 0<delta<=k
  for T in J:
   X[T]-=delta
   if X[T]==0:del X[T]
  peeled+=delta;k-=delta;steps+=1
 if k==0:assert not X and B==0
 assert peeled>=max(0,original-B)
 return peeled,k,B,steps,cuts
def sup(P,q):
 n=len(P)
 return tuple(i for i in range(n) if any(inside([P[v] for v in sorted((i,(i+1)%n,j))],q) for j in range(n) if j not in (i,(i+1)%n)))
def bank(P):
 n=len(P);assert all(det(*T)>0 for T in combinations(P,3))
 _,_,C,X=graph(P);Q=[center(c) for c in C]
 T=[list(t) for t in combinations(P,3)]
 Ch=list(combinations(P,2))
 def peripheral(i,j):
  a=P[i];u=P[j];v=P[(j+1)%n]
  d=(u[0]+v[0]-2*a[0],u[1]+v[1]-2*a[1]);assert a[2]==u[2]==v[2]==1
  D=1
  while True:
   q=norm(a[0]*D+d[0],a[1]*D+d[1],D)
   if inside(P,q) and all(det(u,v,q)!=0 for u,v in Ch) and all(det(u,v,a)*det(u,v,q)>0 for u,v in Ch if a not in (u,v)):
    return q
   D*=2
   assert D.bit_length()<512
 R={(i,(i+l)%n):peripheral(i,(i+l)%n) for i in range(n) for l in range(1,n-1)}
 M={s:[h for h,t in enumerate(T) if inside(t,r)] for s,r in R.items()}
 Smap={sup(P,q):q for q in Q};assert len(Smap)==len(Q)
 base=[(0,j,j+1) for j in range(1,n-1)];assert all(T in Smap for T in base)
 stats=Counter();hist=Counter()
 for q in Q:
  assert inside(P,q) and all(det(a,b,q)!=0 for a,b in Ch)
  V=[direction(q,p) for p in P]
  W=[(V[i][0],V[i][1],0,i) for i in range(n)]+[(-V[i][0],-V[i][1],1,i) for i in range(n)]
  def cmp(a,b):return polarcmp(a[:2],b[:2])
  W.sort(key=cmp_to_key(cmp))
  b=next(i for i,w in enumerate(W) if w[2]==0 and W[i-1][2]==1)
  W=W[b:]+W[:b]
  runs=[];blues=[]
  for h,w in enumerate(W):
   if w[2]==0:
    if h==0 or W[h-1][2]==1:runs.append([])
    runs[-1].append(w[3])
   else:
    if W[h-1][2]==0:blues.append([])
    blues[-1].append(w[3])
  s=len(runs);d=(s-1)//2
  assert s>=3 and s%2 and len(blues)==s
  assert all(set(runs[i])==set(blues[(i+d)%s]) for i in range(s))
  A=[0]*n;run=[0]*n;pos=[0]*n
  for i,r in enumerate(runs):
   A[r[-1]]=1
   for j,v in enumerate(r):run[v]=i;pos[v]=j
  assert sum(A)==s
  # Independently compute physical edge support by vertex triangle incidence.
  ES=[i for i in range(n) if any(inside([P[r] for r in sorted((i,(i+1)%n,j))],q) for j in range(n) if j not in (i,(i+1)%n))]
  assert len(ES)==s
  stats['edge_support_predicates']+=n*(n-2)
  # Induced s-vertex subpolygon lower bound certificate.
  I=sorted(r[0] for r in runs);P0=[P[i] for i in I]
  assert inside(P0,q)
  for i in range(s):
   count=sum(inside([P0[r] for r in sorted((i,(i+1)%s,j))],q) for j in range(s) if j not in (i,(i+1)%s))
   assert count==1
  stats['lower_triangle_predicates']+=s*(s-2)
  def Fv(i,j):
   if run[i]==run[j]:return 0 if pos[i]<pos[j] else d-A[i]
   L=(run[j]-run[i])%s
   return max(0,L-d-1)+1-A[i]
  coeff={}
  for i in range(n):
   Y=[Fv(i,(i+l)%n) for l in range(1,n)]
   assert Y[0]==0 and Y[-1]==d-A[i] and all(a<=b for a,b in zip(Y,Y[1:]))
   for l in range(1,n-1):
    w=Y[l]-Y[l-1]
    if w:coeff[i,(i+l)%n]=w
  assert sum(coeff.values())+1==d*(n-2)
  # Exact directed cap identity and strict p membership.
  for i in range(n):
   for l in range(1,n):
    j=(i+l)%n
    h=det(P[i],P[j],q)<0
    assert Fv(i,j)+(d-A[j])-Fv(j,i)==sum(A[(i+x)%n] for x in range(1,l))-h
   stats['cap_checks']+=n-1
  # Independent exact triangle membership loads, not just prefix algebra.
  L=[int(inside(t,q)) for t in T]
  for key,w in coeff.items():
   for h in M[key]:L[h]+=w
  assert all(x==d for x in L)
  stats['triangle_checks']+=len(T)
  stats['peripheral_coefficients']+=len(coeff)
  # A core target has d>1 or could have d=1 viable core; constructed points
  # other than q lie in open ears because near-vertex signs were verified.
  assert all(det(P[i-1],P[(i+1)%n],R[i,j])<0 for i,j in coeff)
  if not any(det(P[i-1],P[(i+1)%n],q)<0 for i in range(n)):
   assert all(r!=q for r in R.values())
   stats['core_targets']+=1
  hist[d]+=1
  XX=Counter()
  Target=tuple(sorted(ES));XX[Target]=1
  for (i,j),w in coeff.items():
   ST=tuple(sorted(((i-1)%n,i,j)));assert ST in Smap
   XX[ST]+=w
  for a,b in [(F(1),F(2)),(F(3,5),F(7,3))]:
   Y={T:w*a for T,w in XX.items()}
   for TT in base:Y[TT]=Y.get(TT,0)+b
   p,k,B,steps,cuts=peel(P,Smap,Y,a*d+b)
   if d==1:assert k==0 and p==a+b and B==0
   else:assert p==b and k==a*d and B==a*d
   stats['peel_runs']+=1;stats['peel_steps']+=steps;stats['cut_checks']+=cuts
 return dict(n=n,cells=len(Q),max_cross_multiplicity=max((len(v) for v in X.values()),default=0),hist=dict(hist),**stats)
D=json.loads(Path(__file__).with_name("certificate.json").read_text())
out=[bank([(*p,1) for p in X]) for X in D['stocks']]
for n in range(3,13):
 for j in range(2):
  xs=sorted(rng.sample(range(1,100000),n))
  P=[(x,x*x,1) for x in xs]
  out.append(bank(P))
# Centrally symmetric integer stocks with multiple exact concurrent diameters.
for a in [ [(3,0),(2,2),(0,3),(-2,2)],
           [(5,0),(4,3),(3,4),(0,5),(-3,4),(-4,3)],
           [(5,0),(3,4),(0,5)] ]:
 P=[(*p,1) for p in a]+[(-x,-y,1) for x,y in a];out.append(bank(P))
pr=[]
for X in D['primes']:
 P=[(*p,1) for p in X['points']];n=len(P)
 _,_,C,_=graph(P);Q=sorted(center(c) for c in C)
 Smap={sup(P,q):q for q in Q}
 k=X['degree'];Y={sup(P,Q[i]):F(w)*k for i,w in X['support']}
 p,r,B,ss,cc=peel(P,Smap,Y,F(k));assert p==0 and r==k and k<=B
 pr.append({'n':n,'degree':k,'bad_budget':str(B),'cut_checks':cc})
print(json.dumps({'primes':pr,'stocks':len(out),'banks':out,'totals':{k:sum(v.get(k,0) for v in out) for k in ['cells','edge_support_predicates','lower_triangle_predicates','cap_checks','triangle_checks','peripheral_coefficients','core_targets','peel_runs','peel_steps','cut_checks']},'multiplicity_hist':dict(sum((Counter(v['hist']) for v in out),Counter()))},sort_keys=True))
