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
 if len(P)<=1:return P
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
from fractions import Fraction as F
def resid(P,Z,i,j):
 x0,x1=P[i][0],P[j][0];A,B=[],[]
 for k,(x,y) in enumerate(P):
  if k in (i,j):continue
  s=F(x-x0,x1-x0);t=(x-x0)*(x-x1)
  r=tuple((z-((1-s)*a+s*b))/t for z,a,b in zip(Z[k],Z[i],Z[j]))
  (A if t>0 else B).append((k,r))
 return A,B
def in_origin(Q):
 Q=convex(Q)
 if len(Q)==1:return Q[0]==(0,0)
 if len(Q)==2:return cr(Q[0],Q[1])==0 and dot(Q[0],Q[1])<=0
 return all(cr((b[0]-a[0],b[1]-a[1]),(-a[0],-a[1]))>=0 for a,b in zip(Q,Q[1:]+Q[:1]))
def disjoint(A,B):
 HA=convex([x for k,x in A]);HB=convex([x for k,x in B])
 return not in_origin([(a[0]-b[0],a[1]-b[1]) for a in HA for b in HB])
def exact_residual_bank(n,seed):
 R=random.Random(seed);xx=sorted(R.sample(range(-10*n,10*n),n));P=[(x,x*x) for x in xx]
 while True:
  A=[R.randrange(-100000,100001) for _ in P];B=[R.randrange(-100000,100001) for _ in P]
  H=[(1,x,y,a,b) for (x,y),a,b in zip(P,A,B)]
  if any(not det([H[i] for i in f]) for f in combinations(range(n),5)):continue
  S=set();ok=True
  for f in combinations(range(n),4):
   rows=[(1,)+P[i] for i in f]
   lam=tuple((-1)**j*det([list(r) for i,r in enumerate(rows) if i!=j]) for j in range(4))
   v=(sum(lam[j]*A[i] for j,i in enumerate(f)),sum(lam[j]*B[i] for j,i in enumerate(f)))
   if v==(0,0) or unoriented(v) in S:ok=False;break
   S.add(unoriented(v))
  if ok:break
 Z=list(zip(A,B));Fspec=getfacets(H);facets={f for w,f in Fspec}
 # Independent literal crossing-pair inventory from actual four-dimensional facets.
 diag_expected={}
 for w,f in Fspec:
  i,j,k,l=f
  for d in ((i,k),(j,l)):
   diag_expected.setdefault(d,set()).add((w,f))
 got=Counter()
 for i,j in combinations(range(n),2):
  if j==i+1 or (i,j)==(0,n-1):continue
  X,Y=resid(P,Z,i,j)
  sep=disjoint(X,Y)
  C['exact_residual_diagonal_tests']+=1
  assert sep==((i,j) in diag_expected)
  if not sep:continue
  V=[((a[0]-b[0],a[1]-b[1]),k,l) for k,a in X for l,b in Y]
  D=convex([v for v,k,l in V])
  cand=set()
  for vx,vy in D:
   assert vx or vy
   for s in (-1,1):
    w=unorm(introw((s*vy,-s*vx)))
    if any(dot(w,h)<0 for h in D):continue
    ties=[(k,l) for h,k,l in V if dot(w,h)==0]
    assert len(ties)==1
    f=tuple(sorted((i,j)+ties[0]));cand.add((w,f));C['exact_endpoint_strictness_controls']+=len(V)
  assert len(cand)==2 and cand==diag_expected[i,j]
  for w,f in cand:got[f]+=1
  C['exact_residual_endpoint_pair_matches']+=2
 assert set(got)==facets and all(x==2 for x in got.values())
 C['exact_all_facet_residual_inventory_matches']+=1
for n in range(5,12):
 for j in range(5):exact_residual_bank(n,681000+100*n+j)
def contain_disk(Z,r2):
 H=convex(Z)
 if len(H)<3:return False
 for a,b in zip(H,H[1:]+H[:1]):
  e=(b[0]-a[0],b[1]-a[1]);d=cr(e,(-a[0],-a[1]))
  if d<=0 or d*d<r2*dot(e,e):return False
 return True
def guard_audit(Z,s,name):
 n=len(Z);P=[(i,i*i) for i in range(n)];I=[]
 for i in range(0,n-2*s,2*s+1):
  l=Z[i:i+s];r=Z[i+s+1:i+2*s+1];z=Z[i+s]
  if dot(z,z)>F(1,16) or not contain_disk(l,F(9,16)) or not contain_disk(r,F(9,16)):continue
  I.append(i+s);C['literal_guard_disk_containments']+=2
 for i,j in combinations(I,2):
  X,Y=resid(P,Z,i,j);assert not disjoint(X,Y)
  C['guaranteed_nonedge_full_residual_controls']+=1
 C['guard_banks']+=1;C['guard_selected_independent_vertices']+=len(I);C['guard_total_vertices']+=n
 print('guards',name,n,len(I),flush=True)
R=random.Random(41229)
def noise(u):
 return tuple(F(x)+F(R.randrange(-10,11),1000) for x in u)
triang=[(2,0),(-1,2),(-1,-2)]
for j in range(4):
 Z=[]
 for i in range(20):
  Z.extend([noise(u) for u in triang]+[noise((0,0))]+[noise(u) for u in triang])
 guard_audit(Z,3,'deterministic')
for j in range(25):
 Z=[noise(R.choice(triang+[(0,0)])) for _ in range(17*30)]
 guard_audit(Z,8,'iid')
print(json.dumps(C,separators=(',',':')),flush=True)
