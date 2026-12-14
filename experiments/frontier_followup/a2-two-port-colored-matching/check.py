from itertools import product
from functools import lru_cache
from random import Random
from fractions import Fraction as F
R=Random(88481)
MOD=1_000_003
def pf(A):
 A=[row[:] for row in A];n=len(A);r=1
 for i in range(0,n,2):
  j=next((j for j in range(i+1,n) if A[i][j]),None)
  if j is None:return 0
  if j!=i+1:
   A[i+1],A[j]=A[j],A[i+1]
   for row in A:row[i+1],row[j]=row[j],row[i+1]
   r=-r
  s=A[i][i+1];r=r*s%MOD;u=pow(s,-1,MOD)
  for a in range(i+2,n):
   for b in range(a+1,n):
    A[a][b]=(A[a][b]-(A[i][a]*A[i+1][b]-A[i][b]*A[i+1][a])*u)%MOD
    A[b][a]=(-A[a][b])%MOD
 return r%MOD
@lru_cache(None)
def basis(n):
 out=[]
 for i in range(n):
  p=[1];den=1
  for x in range(n):
   if x==i:continue
   q=[0]*(len(p)+1)
   for j,a in enumerate(p):q[j]=(q[j]-x*a)%MOD;q[j+1]=(q[j+1]+a)%MOD
   p=q;den=den*(i-x)%MOD
  out.append([c*pow(den,-1,MOD)%MOD for c in p])
 return out
def interp(v,j):
 return sum(a*b[j] for a,b in zip(v,basis(len(v))))%MOD
def algebra(n,edges,r,bound):
 W=n//2
 # Omit weight evaluations beyond declared polynomial degree.
 P=[(a,b,c,d,R.randrange(1,MOD)) for a,b,c,d in edges]
 C=[]
 for x in range(bound+1):
  evalz=[]
  for z in range(W+1):
   num=0
   for S in range(1<<r):
    A=[[0]*n for a in range(n)]
    for a,b,c,d,rho in P:
     if d>=0 and not (S>>d)&1:continue
     f=(rho*pow(x,c,MOD)*(z if d>=0 else 1))%MOD
     A[a][b]=(A[a][b]+f)%MOD;A[b][a]=(A[b][a]-f)%MOD
    num+=(-1)**(r-S.bit_count())*pf(A)
   evalz.append(num%MOD)
  C.append(interp(evalz,r))
 return {u for u in range(bound+1) if interp(C,u)}
def case(n,r,twos):
 sing={v:R.randrange(4) for v in range(n)}
 pairs={(v,w):R.randrange(4) for v,w in product(range(n),repeat=2) if v<w and R.randrange(2)}
 menus=[[(tuple(sorted(R.sample(range(n),2 if twos else R.randrange(3)))),R.randrange(4)) for _ in range(4)] for j in range(r)]
 extra=0 if twos else 2*r
 edges=[(v,w,price,-1) for (v,w),price in pairs.items()]
 edges.extend((v,v+n,price,-1) for v,price in sing.items())
 edges.extend((v+n,w+n,0,-1) for v,w in product(range(n),repeat=2) if v<w)
 for j,tab in enumerate(menus):
  if not twos:edges.append((2*n+2*j,2*n+2*j+1,0,-1))
  for S,w in tab:
   if len(S)==2:a,b=S
   elif len(S)==1:a,b=S[0],n+S[0]
   else:a,b=2*n+2*j,2*n+2*j+1
   edges.append((a,b,w,j))
 @lru_cache(None)
 def ordinary(S):
  if not S:return {0}
  v=min(S);T=S-{v}
  got={sing[v]+w for w in ordinary(T)}
  for y in T:
   x,y0=sorted((v,y))
   if (x,y0) in pairs:got|={pairs[x,y0]+w for w in ordinary(T-{y})}
  return got
 ref=set()
 for C in product(*menus):
  D=[v for S,_ in C for v in S]
  if len(set(D))==len(D):
   ref|={sum(w for _,w in C)+o for o in ordinary(frozenset(set(range(n))-set(D)))}
 out=algebra(2*n+extra,edges,r,(n+r)*3)
 assert ref==out
for t in range(64):
 case(4,2,t%2==0)
print(64,'exact weighted bivariate Pfaffian matching sets versus actual option enumeration')
a=0
for _ in range(800):
 W=[F(R.randrange(2000),R.randrange(1,1000)) for i in range(R.randrange(1,40))]
 opt=sum(W)
 if not opt:continue
 eps=F(1,5); Z=opt*F(3,2); s=eps*Z/(2*len(W))
 up=sum(-((-w)//s) for w in W)
 assert opt<=s*up<=(1+eps)*opt
 a+=1
print(a,'exact physical-price rounding inequalities')
