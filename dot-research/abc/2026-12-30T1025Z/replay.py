from fractions import Fraction as F
from itertools import combinations,product
from math import lcm
from collections import Counter
import json,random
C=Counter()
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(M):
 M=[list(r) for r in M];n=len(M);prev=1;sgn=1
 for k in range(n-1):
  p=next((i for i in range(k,n) if M[i][k]),None)
  if p is None:return 0
  if p!=k:M[p],M[k]=M[k],M[p];sgn=-sgn
  d=M[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    a=M[i][j]*d-M[i][k]*M[k][j];assert a%prev==0;M[i][j]=a//prev
   M[i][k]=0
  prev=d
 return sgn*M[-1][-1]
def introw_d(v):
 d=lcm(*(x.denominator for x in v));return tuple(int(x*d) for x in v),d
def introw(v):return introw_d(v)[0]
def lift(P):return [introw((F(1),)+p+(dot(p,p),)) for p in P]
def norm(R):
 return tuple((-1)**j*det([r[:j]+r[j+1:] for r in R]) for j in range(len(R[0])))
def support(H,S):
 A=norm([H[i] for i in S])
 assert A[-1]
 if A[-1]<0:A=tuple(-x for x in A)
 s=set(S);vals=[dot(A,h) for h in H]
 assert all((v==0 if i in s else v>0) for i,v in enumerate(vals))
 return A
from math import gcd
from functools import cmp_to_key,lru_cache
import random
def cr(a,b):return a[0]*b[1]-a[1]*b[0]
def half(a):return int(a[1]<0 or (a[1]==0 and a[0]<0))
def cmp(a,b):
 A=half(a);B=half(b)
 if A!=B:return A-B
 d=cr(a,b);return -1 if d>0 else 1 if d<0 else 0
def unorm(a):
 g=gcd(abs(a[0]),abs(a[1]));assert g
 return tuple(x//g for x in a)
def unoriented(a):
 a=unorm(a)
 return tuple(-x for x in a) if half(a) else a
def mid(a,b):
 c=cr(a,b);assert c
 q=tuple((x+y)*(1 if c>0 else -1) for x,y in zip(a,b));assert any(q)
 return unorm(q)
def crossing(d,e):
 if len(set(d+e))<4:return False
 a,b=d;c,z=e
 return a<c<b<z or c<a<z<b
def getfacets(H):
 fs=[]
 for f in combinations(range(len(H)),4):
  A=norm([H[i] for i in f]);assert any(A)
  v=[dot(A,h) for h in H];C['literal_4d_facet_support_tests']+=len(H)
  if min(v)<0 and max(v)>0:continue
  assert sum(x==0 for x in v)==4 and all(v[i]==0 for i in f)
  if min(v)<0:A=tuple(-x for x in A)
  w=unorm(A[-2:]);fs.append((w,f))
 fs.sort(key=cmp_to_key(lambda a,b:cmp(a[0],b[0])))
 assert all(cr(a[0],b[0]) for a,b in zip(fs,fs[1:]+fs[:1]))
 return fs
def tri(P,A,B,w):
 n=len(P);HH=[(1,x,y,w[0]*a+w[1]*b) for (x,y),a,b in zip(P,A,B)]
 T=set()
 for f in combinations(range(n),3):
  N=norm([HH[i] for i in f]);assert N[-1]
  if N[-1]<0:N=tuple(-x for x in N)
  v=[dot(N,h) for h in HH];C['literal_lower_triangle_support_tests']+=n
  if min(v)<0:continue
  assert sum(x==0 for x in v)==3 and all(v[i]==0 for i in f)
  T.add(f)
 assert len(T)==n-2
 E=set(e for f in T for e in combinations(f,2))
 boundary={(i,i+1) for i in range(n-1)}|{(0,n-1)}
 assert boundary<=E
 D=E-boundary
 assert len(D)==n-3 and all(not crossing(d,e) for d,e in combinations(D,2))
 return T,D
def area2(P,t):
 a,b,c=[P[i] for i in t];return abs(cr((b[0]-a[0],b[1]-a[1]),(c[0]-a[0],c[1]-a[1])))
def gkz(P,A,B,T):
 return tuple(sum(area2(P,f)*sum(H[i] for i in f) for f in T) for H in (A,B))
def convex(P):
 P=sorted(set(P))
 def t(u,v,w):return cr((v[0]-u[0],v[1]-u[1]),(w[0]-u[0],w[1]-u[1]))
 def chain(L):
  Q=[]
  for p in L:
   while len(Q)>1 and t(Q[-2],Q[-1],p)<=0:Q.pop()
   Q.append(p)
  return Q
 return chain(P)[:-1]+chain(P[::-1])[:-1]
@lru_cache(None)
def alltri(i,j):
 if j-i<2:return ((),)
 return tuple(A+B+((i,k,j),) for k in range(i+1,j) for A in alltri(i,k) for B in alltri(k,j))
def bank(n,seed):
 R=random.Random(seed);xx=sorted(R.sample(range(-10*n,10*n),n));P=[(x,x*x) for x in xx]
 while True:
  A=[R.randrange(-100000,100001) for _ in P];B=[R.randrange(-100000,100001) for _ in P]
  H=[(1,x,y,a,b) for (x,y),a,b in zip(P,A,B)]
  if any(not det([H[i] for i in f]) for f in combinations(range(n),5)):C['nongeneric_retry']+=1;continue
  S=set();ok=True
  for f in combinations(range(n),4):
   rows=[(1,)+P[i] for i in f]
   lam=tuple((-1)**j*det([list(r) for i,r in enumerate(rows) if i!=j]) for j in range(4))
   assert all(lam)
   v=(sum(lam[j]*A[i] for j,i in enumerate(f)),sum(lam[j]*B[i] for j,i in enumerate(f)))
   if v==(0,0) or unoriented(v) in S:ok=False;break
   S.add(unoriented(v))
  if ok:break
  C['nongeneric_retry']+=1
 C['distinct_projective_circuit_controls']+=len(S)
 Fspec=getfacets(H);m=len(Fspec);assert m
 samples=[mid(a[0],b[0]) for a,b in zip(Fspec,Fspec[1:]+Fspec[:1])]
 Ts=[];Ds=[];Qs=[]
 for w in samples:
  T,D=tri(P,A,B,w);Ts.append(T);Ds.append(D);Qs.append(gkz(P,A,B,T));C['verified_generic_triangulations']+=1
 succ={};pred={};enter={};leave={}
 for k,(w,f) in enumerate(Fspec):
  D0,D1=Ds[k-1],Ds[k]
  lost=D0-D1;gained=D1-D0
  assert len(lost)==len(gained)==1 and len(Ts[k-1]-Ts[k])==len(Ts[k]-Ts[k-1])==2
  u,v=next(iter(lost)),next(iter(gained));assert crossing(u,v) and set(u+v)==set(f)
  assert u not in succ and v not in pred
  succ[u]=v;pred[v]=u;enter[v]=k;leave[u]=k
  C['exact_facet_to_flip_matches']+=1
 assert set(succ)==set(pred)==set.union(*Ds) and len(succ)==m
 for d in succ:
  i,j=enter[d],leave[d]
  assert cr(Fspec[i][0],Fspec[j][0])>0
  act=[k for k in range(m) if d in Ds[k]]
  assert set(act)=={(i+l)%m for l in range((j-i)%m)}
  C['single_angular_lifetime_controls']+=1
 unseen=set(succ);cycles=[]
 while unseen:
  u=min(unseen);cy=[u];v=succ[u]
  while v!=u:
   assert v not in cy;cy.append(v);v=succ[v]
  unseen-=set(cy);assert len(cy)>=3
  cnt=[len(set(cy)&D) for D in Ds]
  assert min(cnt)==max(cnt)>0 and 2*cnt[0]<len(cy)
  C['cycle_constant_occupancy_controls']+=len(cnt)
  C['cycle_length_'+str(len(cy))]+=1;cycles.append((len(cy),cnt[0]))
 assert sum(r for l,r in cycles)==n-3
 if n<=9:
  Q=[gkz(P,A,B,T) for T in alltri(0,n-1)];CH=convex(Q)
  assert len(CH)==m and set(CH)==set(Qs)
  for w,q in zip(samples,Qs):
   assert all(dot(w,p)>dot(w,q) for p in CH if p!=q)
   C['secondary_shadow_support_controls']+=len(CH)-1
  C['all_catalan_triangulations_checked']+=len(Q)
  C['exact_secondary_shadow_polygons']+=1
 # Coverage sample directions spaced pi/4, rotated off every facet event.
 for j in range(1,20):
  w=(j,1);W=[]
  for k in range(8):W.append(unorm(w));w=(w[0]-w[1],w[0]+w[1])
  if all(cr(a,b[0]) for a in W for b in Fspec):break
 else:raise AssertionError('coverage sample')
 covered=set()
 for w in W:covered|=tri(P,A,B,w)[1]
 for d in succ:
  a,b=Fspec[enter[d]][0],Fspec[leave[d]][0]
  if dot(a,b)<=0 or cr(a,b)>=dot(a,b):
   assert d in covered;C['angular_long_diagonal_coverage_controls']+=1
 C['banks']+=1;C['cycles']+=len(cycles)
 print(n,seed,'facets',m,'cycles',cycles,flush=True)
for n in range(5,12):
 for i in range(6):bank(n,991329+100*n+i)
print(json.dumps(C,separators=(',',':')),flush=True)
