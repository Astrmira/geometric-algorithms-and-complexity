from fractions import Fraction as F
from itertools import combinations
import math,random
from collections import Counter
rng=random.Random(219983)
def prim(a):
 d=abs(math.gcd(*a));assert d>0;return tuple(x//d for x in a)
def rank_int(A,n):
 B={}
 for u in A:
  a=list(u)
  for k in sorted(B):
   if a[k]:
    v=B[k];a=[v[k]*x-a[k]*y for x,y in zip(a,v)]
    d=abs(math.gcd(*a))
    if d>1:a=[x//d for x in a]
  k=next((i for i,z in enumerate(a)if z),None)
  if k is not None:B[k]=prim(a)
 return len(B)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cutrow(n,c):
 a,b,u,v,p,q=c;assert 0<=a<b<=n and 0<=u<v<=n and p>0 and q>0
 return tuple(q*int(a<=i<b)-p*int(u<=i<v)for i in range(n))
def rank_forms(n,P):
 R=[]
 for j,i in zip(P[1:],P):
  R.append(tuple(int(k==j)-int(k==i)for k in range(n)))
 if P:
  for j in range(n):
   if j not in P:R.append(tuple(int(k==j)-int(k==P[-1])for k in range(n)))
 return R
def generators(n,P,cuts):
 h=0;H=[];rem=[i for i in range(n)if i not in P]
 for i in P:h|=1<<i;H.append(h)
 for k in range(1,1<<len(rem)):
  v=h
  for j,i in enumerate(rem):
   if k>>j&1:v|=1<<i
  H.append(v)
 R={tuple(int(h>>i&1)for i in range(n))for h in H} if P else {tuple(int(i==j)for i in range(n))for j in range(n)}
 forms=rank_forms(n,P)
 for c in cuts:
  f=cutrow(n,c);forms.append(f);Z=[(dot(f,r),r)for r in R];good={r for t,r in Z if t<=0};pos=[(t,r)for t,r in Z if t>0];neg=[(t,r)for t,r in Z if t<0]
  for a,u in pos:
   for b,v in neg:good.add(prim(tuple(-b*x+a*y for x,y in zip(u,v))))
  def ext(r):
   A=[f for f in forms if dot(f,r)==0]
   A.extend(tuple(int(i==k)for i in range(n))for k,x in enumerate(r)if not x)
   return rank_int(A,n)==n-1
  R={r for r in good if ext(r)}
 # When no cuts, initial prefix generator set might contain nonextremes; filter for comparison.
 def ext(r):
  A=[f for f in forms if dot(f,r)==0]
  A.extend(tuple(int(i==k)for i in range(n))for k,x in enumerate(r)if not x)
  return rank_int(A,n)==n-1
 return {r for r in R if ext(r)}
def det(A):
 n=len(A)
 if n==0:return 1
 B=[list(x)for x in A];sg=1;prev=1
 for i in range(n-1):
  j=next((j for j in range(i,n)if B[j][i]),None)
  if j is None:return 0
  if j!=i:B[i],B[j]=B[j],B[i];sg=-sg
  p=B[i][i]
  for j in range(i+1,n):
   for k in range(i+1,n):
    t=p*B[j][k]-B[j][i]*B[i][k];assert t%prev==0;B[j][k]=t//prev
   B[j][i]=0
  prev=p
 return sg*B[-1][-1]
def brute(n,P,cuts):
 M=[tuple(-int(i==j)for i in range(n))for j in range(n)]+rank_forms(n,P)+[cutrow(n,c)for c in cuts]
 E=set();N=0
 for A in combinations(M,n-1):
  r=tuple((-1)**i*det([a[:i]+a[i+1:]for a in A])for i in range(n));N+=1
  if not any(r):continue
  for v in (r,tuple(-x for x in r)):
   if all(dot(f,v)<=0 for f in M):E.add(prim(v))
 return E,N
count=Counter()
for n,k in [(3,36),(4,36),(5,22),(6,10),(7,5)]:
 I=list(combinations(range(n+1),2))
 for z in range(k):
  P=list(range(n));rng.shuffle(P);P=tuple(P[:rng.randint(0,n)])
  cuts=[]
  for j in range(rng.randint(1,4)):
   a,b=rng.sample(I,2);p=rng.randint(1,5);q=rng.randint(1,5);cuts.append((*a,*b,p,q))
  R=generators(n,P,cuts);E,N=brute(n,P,cuts);assert R==E,(n,P,cuts,R,E)
  count['cones']+=1;count['active_subsets']+=N;count['rays']+=len(R);count['empty']+=not R
  if not R:continue
  R=sorted(R)
  for _ in range(9):
   w=[rng.randint(0,12)for r in R];g=tuple(sum(a*r[i]for a,r in zip(w,R))for i in range(n))
   if not any(g):continue
   for (a,b),(u,v)in [(rng.choice(I),rng.choice(I))for _ in range(8)]:
    num=[sum(r[a:b])for r in R];den=[sum(r[u:v])for r in R]
    if any(x and not y for x,y in zip(num,den))or not sum(g[u:v]):continue
    c=max(F(x,y)for x,y in zip(num,den)if y);assert F(sum(g[a:b]),sum(g[u:v]))<=c;count['ratio_checks']+=1
for _ in range(600):
 B=F(rng.randint(1,100),rng.randint(1,100));C=F(rng.randint(1,100),rng.randint(1,100));A=(B+C)*F(rng.randint(101,300),100);r=B/C
 assert A>(1+r)*C and A>(1+1/r)*B
 assert 1+C/B==1+1/r;count['exclusion_checks']+=3
print('GENERAL INTERVAL CONE EXACT MATCH',dict(count))
