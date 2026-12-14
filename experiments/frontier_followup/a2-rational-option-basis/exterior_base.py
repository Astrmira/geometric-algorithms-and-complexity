from itertools import product,combinations,permutations
from random import Random
from fractions import Fraction as F
from functools import lru_cache
R=Random(142)
P=1000003
def elim(A):
 a=[x[:] for x in A];m=len(a);n=len(a[0]);d=1;piv=[]
 for j in range(n):
  i=len(piv);rr=next((k for k in range(i,m) if a[k][j]%P),None)
  if rr is None:continue
  if rr!=i:a[i],a[rr]=a[rr],a[i];d=-d
  u=a[i][j]%P;d=d*u%P;inv=pow(u,-1,P)
  a[i]=[x*inv%P for x in a[i]]
  for k in range(m):
   if k!=i:
    q=a[k][j]
    a[k]=[(v-q*w)%P for v,w in zip(a[k],a[i])]
  piv.append(j)
  if len(piv)==m:break
 return a,piv,d%P
def det(A):
 if not A:return 1
 a,j,d=elim(A);return d if len(j)==len(A) else 0
def wedge(a,b):
 z={}
 for s,vs in a.items():
  for t,vt in b.items():
   if s&t:continue
   v=sum((t&((1<<i)-1)).bit_count() for i in range(s.bit_length()) if s>>i&1)
   z[s|t]=(z.get(s|t,0)+(-1)**v*vs*vt)%P
 return z
def way(N,p,g,opt,x):
 B=[[sum(w*pow(x,u,P) for u,w in col)%P for col in row] for row in g]
 C,J,d=elim(B)
 if len(J)!=N-p:return 0
 T=[i for i in range(N) if i not in J]
 E=lambda j:[int(i==j) for i in range(N)]
 alpha=det(B+[E(j) for j in T])
 cols=[{} for i in range(N)]
 for s,t in enumerate(T):cols[t]={1<<s:1}
 for k,j in enumerate(J):cols[j]={1<<u:-C[k][t] for u,t in enumerate(T)}
 a={0:1}
 for menu in opt:
  one={}
  for V,w,r in menu:
   u={0:r*pow(x,w,P)%P}
   for j in V:u=wedge(u,cols[j])
   for i,c in u.items():one[i]=(one.get(i,0)+c)%P
  a=wedge(a,one)
 return alpha*a.get((1<<p)-1,0)%P
@lru_cache(None)
def basis(n):
 Z=[]
 for i in range(n):
  q=[1];d=1
  for j in range(n):
   if j==i:continue
   qq=[0]*(len(q)+1)
   for q0,a in enumerate(q):qq[q0]=(qq[q0]-j*a)%P;qq[q0+1]=(qq[q0+1]+a)%P
   q=qq;d=d*(i-j)%P
  Z.append([a*pow(d,-1,P)%P for a in q])
 return Z
n=0
for trial in range(42):
 N=9;a=3 if trial%2 else 4
 widths=(a,2);p=sum(widths)
 g=[[([(R.randrange(4),R.randrange(1,P))] if R.randrange(5) else []) for j in range(N)] for i in range(N-p)]
 O=[[(tuple(sorted(R.sample(range(N),t))),R.randrange(4),R.randrange(1,P)) for _ in range(5)] for t in widths]
 ref=set()
 for opts in product(*O):
  D=[v for S,w,t in opts for v in S]
  if len(D)!=len(set(D)):continue
  free=[j for j in range(N) if j not in D]
  for B in permutations(free):
   if all(g[i][j] for i,j in enumerate(B)):
    ref.add(sum(g[i][j][0][0] for i,j in enumerate(B))+sum(w for _,w,_ in opts))
 for x in (0,1,2,77):
  val=0
  B=[[sum(w*pow(x,u,P) for u,w in col)%P for col in row] for row in g]
  for opts in product(*O):
   D=[v for S,w,t in opts for v in S]
   V=[row[:] for row in B]+[[int(i==j) for i in range(N)] for j in D]
   z=det(V)
   for _,w,t in opts:z=z*t*pow(x,w,P)%P
   val=(val+z)%P
  assert way(N,p,g,O,x)==val
 degree=3*(N-p+len(widths));V=[way(N,p,g,O,x) for x in range(degree+1)]
 I=basis(len(V))
 got={i for i in range(len(V)) if sum(v*p0[i] for v,p0 in zip(V,I))%P}
 assert got==ref;n+=1
print(n,'exact weighted exterior completion spectra (including three/four ports),',n*4,'direct signed evaluations')
n=0
for z in range(160):
 b,c=R.randrange(1,30),R.randrange(1,30)
 W=sorted(set(R.randrange(-40,50) for _ in range(7)));Y=(-c,0,b)
 for x1,x2 in product(W,repeat=2):
  if x1==x2:continue
  dx=x2-x1
  # Upper to lower: cannot jointly pay both actual nearest middle-row demands.
  a=2*b*(b+c)>dx*dx+(b+c)**2;z0=2*c*(b+c)>dx*dx+(b+c)**2
  assert not(a and z0)
  X=abs(dx)
  A=[v-x1 for v in W if v>x1]
  if not A:continue
  q=min(A);U=[v for v in A if F(v)<q+F(b*c,q)]
  if q<=c:continue
  if dx<0:
   for y in Y:
    if any(2*(dx*v+y*b)>dx*dx+y*y for v in U):
     assert y==b and X<b
  if dx>0:
   for y in Y:
    h=sum(2*(dx*v+y*b)>dx*dx+y*y for v in U)
    if 0<h<len(U):
     assert y==0 or (y==-c and dx>c) or (y==b and dx>=b)
  n+=1
print(n,'literal strict vertical interface/P/S geometry controls')
