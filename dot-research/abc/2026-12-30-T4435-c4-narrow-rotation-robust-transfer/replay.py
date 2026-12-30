
from fractions import Fraction as Q
from itertools import combinations,product
from math import gcd,lcm,ceil
from functools import lru_cache
from random import Random

def dot(x,y):return sum(a*b for a,b in zip(x,y))
def add(x,y):return tuple(a+b for a,b in zip(x,y))
def sub(x,y):return tuple(a-b for a,b in zip(x,y))
def mul(a,x):return tuple(a*b for b in x)
def norm2(x):return dot(x,x)
def det(u,v):return u[0]*v[1]-u[1]*v[0]
def primitive(L):
 D=lcm(*(Q(x).denominator for x in L));z=[int(Q(x)*D) for x in L]
 g=gcd(*z);assert g
 z=[x//g for x in z]
 if next(x for x in z if x)!=abs(next(x for x in z if x)):z=[-x for x in z]
 return tuple(z)
def line(p,q):
 assert p!=q
 A=q[1]-p[1];B=p[0]-q[0];C=A*p[0]+B*p[1]
 return primitive((A,B,C))
def residual(L,p):return dot(L[:2],p)-L[2]
def intersect(L,M):
 D=det(L,M)
 if not D:return None
 return Q(L[2]*M[1]-L[1]*M[2],D),Q(L[0]*M[2]-L[2]*M[0],D)
def candidates(P,L):
 C=set(P)
 for i,j in combinations(L,2):
  c=intersect(i,j)
  if c is not None:C.add(c)
 return sorted(C)
def sphere(p):
 r=norm2(p);return 2*p[0]/(1+r),2*p[1]/(1+r),(r-1)/(1+r)
def project(x):
 assert x[2]<1
 return x[0]/(1-x[2]),x[1]/(1-x[2])
def score(x,c,n,a,b):
 z=sub(x,c);N=dot(z,n)**2/norm2(n)
 return (norm2(z)-N)/(a*a)+N/(b*b)
def maskline(L,p):return sum((residual(li,p)==0)<<i for i,li in enumerate(L))
def maskell(E,x):
 ans=0
 for i,(n,c,a,b) in enumerate(E):
  val=score(x,c,n,a,b)
  if val<=1:ans|=1<<i
 return ans
def weak_tau(m,masks):
 masks=set(masks)-{0}
 masks=tuple(a for a in sorted(masks,key=int.bit_count,reverse=True) if not any(a!=b and a&b==a for b in masks))
 allbits=(1<<m)-1
 S=allbits;upper=0
 while S:
  a=max(masks,key=lambda a:(S&a).bit_count());S&=~a;upper+=1
 nodes=0
 @lru_cache(None)
 def yes(S,k):
  nonlocal nodes;nodes+=1
  if not S:return True
  if not k:return False
  gains=set(S&a for a in masks)-{0}
  sizes=sorted((a.bit_count() for a in gains),reverse=True)
  if sum(sizes[:k])<S.bit_count():return False
  opts=None
  for i in range(m):
   if not (S>>i&1):continue
   a=[a for a in gains if a>>i&1]
   a.sort(key=int.bit_count,reverse=True)
   good=[]
   for a0 in a:
    if not any(a0&b==a0 for b in good):good.append(a0)
   if opts is None or len(good)<len(opts):opts=good
  return any(yes(S&~a,k-1) for a in opts)
 lower=(m+max(a.bit_count() for a in masks)-1)//max(a.bit_count() for a in masks)
 for k in range(lower,upper+1):
  if yes(allbits,k):return k,nodes
 raise AssertionError("greedy upper failed")

def basebank(k,d):
 rng=Random(913+12*d+k);G=list(product(range(1,k+1),repeat=d))
 specs=[]
 for bits in product([False,True],repeat=d):
  if not any(bits):continue
  st=[i for i,b in enumerate(bits) if not b]
  for vals in product(range(1,k+1),repeat=len(st)):
   fixed=dict(zip(st,vals));specs.append([tuple(j if b else fixed[i] for i,b in enumerate(bits)) for j in range(1,k+1)])
 for it in range(1000):
  V=[(rng.randint(-150,150),rng.randint(-150,150)) for _ in range(d)]
  def proj(x):return tuple(sum(x[i]*V[i][j] for i in range(d)) for j in range(2))
  P=[proj(x) for x in G]
  if len(set(P))!=len(P):continue
  L=[line(proj(s[0]),proj(s[-1])) for s in specs]
  if len(set(L))!=len(L):continue
  if not all(sum(residual(li,p)==0 for p in P)==k for li in L):continue
  C=candidates(P,L);ps=set(P)
  if any(maskline(L,c).bit_count()>2 and c not in ps for c in C):continue
  return [tuple(map(Q,p)) for p in P],L,V
 raise Exception("no generic test projection")

def nerve_circuit(L,S,B):
 # Return a nonzero integer inconsistent certificate if selected lines
 # are inconsistent; otherwise return None. Only pairs/triples needed.
 for i,j in combinations(S,2):
  U,V=L[i],L[j]
  if det(U,V)==0:
   assert U!=V
   k=0 if U[0] else 1
   lam=(V[k],-U[k])
   if lam[0]*U[2]+lam[1]*V[2]:
    assert lam[0]*U[0]+lam[1]*V[0]==0 and lam[0]*U[1]+lam[1]*V[1]==0
    return tuple(zip((i,j),lam))
 for i,j,k in combinations(S,3):
  U,V,W=L[i],L[j],L[k]
  lam=(det(V,W),det(W,U),det(U,V))
  if lam[0]*U[2]+lam[1]*V[2]+lam[2]*W[2]:
   assert all(sum(v*L[r][h] for r,v in zip((i,j,k),lam))==0 for h in range(2))
   return tuple(zip((i,j,k),lam))
 return None

def cross3(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def proscore(x,c,e,a,b):
 u=sub(x,c);t=dot(u,e)**2/norm2(e)
 return t/a**2+(norm2(u)-t)/b**2
def promask(E,x):return sum((proscore(x,c,e,a,b)<=1)<<i for i,(n,c,e,a,b) in enumerate(E))

rng=Random(89123)
banks=stockhits=stocknon=liftcontrols=orientation=certs=weakcontrols=0
for k,m,xi,ang in ((3,2,Q(1,2),Q(1,64)),(3,3,Q(1,16),Q(1,1024)),(4,2,Q(1,128),Q(1,65536))):
 P,L,_=basebank(k,m)
 # An invertible rational shear prevents vertical directions. Flatten
 # y by a single rational scale; exact incidences/concurrence preserved.
 c=next(c for c in range(len(L)+1) if all(B-c*A for A,B,C in L))
 Msl=max(abs(Q(A,B-c*A)) for A,B,C in L)
 flat=ang/(10*(1+Msl))
 def T(p):return p[0]+c*p[1],flat*p[1]
 P1=[T(p) for p in P];L1=[line(*[T(p) for p in P if residual(li,p)==0][::max(1,k-1)]) for li in L]
 for p,p1 in zip(P,P1):assert maskline(L,p)==maskline(L1,p1)
 C=candidates(P1,L1)
 M=max(1,ceil(max(sum(map(abs,p)) for p in C)));B=max(abs(v) for li in L1 for v in li);D=lcm(*(v.denominator for p in P1 for v in p))
 lam=xi/(10**6*B**3*D*M*M);eta=lam*M;a=Q(1,4);b=128*eta**2/xi
 assert 2*B*b/lam<1/Q(D) and 12*B**3*b/lam<1
 E=[]
 for li in L1:
  A0,B0,C0=li
  j=next(j for j,p in enumerate(P1) if residual(li,p)==0)
  u=sphere(mul(lam,P1[j]));n=(Q(A0),Q(B0),lam*C0);e=(Q(B0),Q(-A0),Q(0))
  if e[0]<0:e=mul(-1,e)
  assert e[0]>0 and e[2]==0 and abs(e[1]/e[0])<ang/10
  assert dot(n,e)==0 and dot(n,u)==lam*C0 and norm2(u)==1
  E.append((n,u,e,a,b));orientation+=1
 for p in P1:
  x=sphere(mul(lam,p));assert norm2(x)==1
  M0=maskline(L1,p)
  for i,(n,u,e,a,b) in enumerate(E):
   val=proscore(x,u,e,a,b)
   if M0>>i&1:assert val<xi*xi;stockhits+=1
   else:assert val>1;stocknon+=1
 masks=[]
 for p in C:
  x=sphere(mul(lam,p));M0=maskline(L1,p);assert promask(E,x)==M0
  for i,(n,u,e,a,b) in enumerate(E):
   if M0>>i&1:
    v=sub(x,u);t=dot(v,e)**2/norm2(e)
    assert norm2(v)-t<=9*eta**4
    assert proscore(x,u,e,a,b)<xi*xi
    liftcontrols+=1
  masks.append(M0)
 for sz in (2,3):
  for J in combinations(range(len(L1)),sz):
   C0=nerve_circuit(L1,J,B)
   mask=sum(1<<i for i in J);assert (C0 is None)==any(M0&mask==mask for M0 in masks)
   if C0:
    assert (2*B*b/lam)*sum(abs(t) for i,t in C0)<1
    certs+=1
 for p in C[::max(1,len(C)//25)]:
  x=sphere(mul(lam,p));mask=maskline(L1,p)
  if not mask:continue
  i=next(j for j in range(len(L1)) if mask>>j&1)
  for h in (Q(-1),Q(1)):
   w=add(x,mul(h*b/(8*B),E[i][0]));mask=promask(E,w);J=[j for j in range(len(L1)) if mask>>j&1]
   if J:
    pr=mul(1/lam,project(w))
    assert all(abs(residual(L1[j],pr))<=2*B*b/lam for j in J)
    assert nerve_circuit(L1,J,B) is None
   weakcontrols+=1
 print("true horizontal-only rotations bank",k,m,"angle max slope bound",ang,"inner scale",xi,"actual lines",len(L1))
 banks+=1
print("banks",banks,"exact horizontal angular constraints",orientation,"strict shrunken label hits",stockhits,"strict exterior labels",stocknon,"strict shrunken common witnesses",liftcontrols)
print("exact incompatible circuits",certs,"actual weak-point masks",weakcontrols)
print("PASS arbitrarily narrow single-axis rotation and prescribed inner margin transfer")
