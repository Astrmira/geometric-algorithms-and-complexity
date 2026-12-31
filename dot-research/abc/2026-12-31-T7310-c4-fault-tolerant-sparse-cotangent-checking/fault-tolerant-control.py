from fractions import Fraction as F
from itertools import combinations
import random
T=F(5,2);q=T/2;k=F(3,4)
def param(t):return q+k*(1-t*t)/(1+t*t),2*k*t/(1+t*t)
def intersection(P,a,b):
 c,d=P[a];e,f=P[b];assert c!=e
 x=(d-f)/(c-e);y=c*x-d;z=T*x-y
 return x,y,z
def ray(x):return (F(1),-x)
def cot(a,b):
 x,y=a;u,v=b;D=x*v-y*u;assert D
 return (x*u+y*v)/D
def legal(A,B):
 return cot(ray(A[1]),ray(B[1]))+cot(ray(A[2]),ray(B[2]))==T*cot(ray(A[0]),ray(B[0]))
def line(A,B):
 x,y,_=A;u,v,_=B;c=(y-v)/(x-u);b=c*x-y
 return c,b
def circle(P):
 c,b=P;return (c-q)**2+b*b==k*k
def bank(v):
 d=F(1,10**5);E=list(combinations(range(v),2))
 for j in range(20):
  t=[F(1,3)+d*2**i for i in range(v)]
  if max(t)>=1:d/=10;continue
  P=[param(x) for x in t];A={e:intersection(P,*e) for e in E};S=sorted(A.values())
  if all(S[i][l]<S[i+1][l] for i in range(len(S)-1) for l in (0,1,2)):
   assert all(circle(u) for u in P);return A,d
  d/=10
 raise AssertionError('finite generic order control failed')
def sparse_pairs(m):
 assert m>=4;E=list(combinations(range(4),2));n=m-4
 if n==1:E.extend((i,4) for i in range(3))
 elif n>=2:
  E.extend((i,j) for i in (0,1) for j in range(4,m))
  E.extend((j,j+1) for j in range(4,m-1,2))
  if n%2:E.append((m-2,m-1))
 assert len(E)+m==3*(m+1)-5+((m-4)+1)//2
 return E
def common(P):
 if len(P)<2:return False
 c,b=line(P[0],P[1]);return circle((c,b)) and all(y==c*x-b for x,y,z in P)
def reverse(P,Z):
 # Each actual legal line has at least two labels; give points with fewer
 # than two such lines private dummy vertices.
 m=len(P);S=[set() for p in P]
 for i,j in Z:
  l=line(P[i],P[j]);assert circle(l)
  a=('line',str(l[0]),str(l[1]));S[i].add(a);S[j].add(a)
 E=[]
 for i,U in enumerate(S):
  assert len(U)<=2
  while len(U)<2:U.add(('private',i,len(U)))
  E.append(frozenset(U))
 assert len(set(E))==m
 assert {(i,j) for i,j in combinations(range(m),2) if E[i]&E[j]}==Z
 return E

# Any ordered label can be the off-line exception with any two chosen
# successful contacts; first-order pair sums enforce the specified rank.
rng=random.Random(991740);stocks=0;checks=0;failed=0;bounds=0
for m in range(4,31):
 for f in sorted({0,(m-4)//2,m-4}):
  assert 0<=f<=m-4
  L=(f+3)*m;U=(f+3)*(2*m-f-4)//2
  assert (L+1)//2<=U<=m*(m-1)//2;bounds+=1
  for it in range(3):
   v=rng.randrange(m);other=[i for i in range(m) if i!=v]
   d=rng.randrange(min(m-1,f+2)+1);N=set(rng.sample(other,d))
   good=list(sorted(N))[:2]
   while len(good)<2:good.append(next(i for i in other if i not in good))
   w={i:F(j+1) for j,i in enumerate(other)};target=F(2*v+1,2)
   # v=0 means target=1/2; v=m-1 means target=m-1/2.
   center=w[good[0]]+w[good[1]]-target
   assert center.denominator==2 and center not in w.values()
   d0=F(1,100000)
   for h in range(20):
    tv=[F(1,3)+d0*center]+[F(1,3)+d0*w[i] for i in other]
    if not all(0<t<1 for t in tv):d0/=10;continue
    P0=[param(t) for t in tv];ix={i:j+1 for j,i in enumerate(other)}
    P=[intersection(P0,ix[good[0]],ix[good[1]]) if i==v else intersection(P0,0,ix[i]) for i in range(m)]
    if all(P[i][l]<P[i+1][l] for i in range(m-1) for l in (0,1,2)):break
    d0/=10
   else:raise AssertionError('ordered sharp exception failed')
   Z={(i,j) for i,j in combinations(range(m),2) if legal(P[i],P[j])};checks+=m*(m-1)//2
   assert Z=={(i,j) for i,j in combinations(range(m),2) if v not in (i,j) or (j if i==v else i) in good}
   assert not common(P)
   H={(i,j) for i,j in combinations(range(m),2) if (v in (i,j) and (j if i==v else i) in N) or (v not in(i,j) and rng.randrange(2))}
   fail=len(H-Z);assert fail<=f;failed+=fail;stocks+=1
print('ordered low-degree failure constructions',stocks,'literal pair identities',checks,'tested failures',failed,'fault-budget cardinal bound controls',bounds,'PASS')
