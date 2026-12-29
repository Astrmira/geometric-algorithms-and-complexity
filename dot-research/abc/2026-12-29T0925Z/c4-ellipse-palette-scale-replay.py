"""Exact rational angular-order controls for the fixed-aspect scale-spread theorem."""
from fractions import Fraction as F
import random,itertools
rng=random.Random(20261229)
def direction(t):
 # t=tan(theta/2); t in [0,+infty) covers theta in [0,pi).
 return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def weight(a,b):return (a[0]*b[1]-a[1]*b[0])**2
control=0;paths=0;edges=0
for n in range(3,31):
 for rep in range(12):
  ts=sorted({F(rng.randrange(0,20000),rng.randrange(1,500)) for _ in range(n)})
  while len(ts)<n:ts=sorted(set(ts)|{F(rng.randrange(0,20000),rng.randrange(1,500))})
  P=list(map(direction,ts));assert all(a*a+b*b==1 for a,b in P)
  W={(i,j):weight(P[i],P[j]) for i,j in itertools.combinations(range(n),2)}
  def w(i,j):return W[tuple(sorted((i,j)))]
  adj=[(i,(i+1)%n) for i in range(n)]
  for i,j in W:
   if (i,j) in adj or (j,i) in adj:continue
   first=all(w(k,k+1)<w(i,j) for k in range(i,j))
   second=all(w(k,(k+1)%n)<w(i,j) for k in list(range(j,n))+list(range(i)))
   assert first or second;paths+=1
  aw=sorted(w(i,j) for i,j in adj)
  par=list(range(n))
  def find(i):
   while par[i]!=i:i=par[i]
   return i
  chosen=[]
  for (i,j),v in sorted(W.items(),key=lambda e:e[1]):
   a,b=find(i),find(j)
   if a!=b:
    par[a]=b;chosen.append(v)
    if len(chosen)==n-1:break
  assert chosen==aw[:-1] # same full rank sequence, not just same total rational weight
  control+=1;edges+=len(W)
# Fixed two rational non-axis directions: direct SPD trace formula.
for t,u in [(F(1,3),F(5,4)),(F(0),F(2)),(F(2,5),F(100,3))]:
 for r in [F(3,2),F(2),F(13,4)]:
  a,b=direction(t);c,d=direction(u)
  S=((r*a*a+b*b/r,(r-1/r)*a*b),((r-1/r)*a*b,r*b*b+a*a/r))
  T=((r*c*c+d*d/r,(r-1/r)*c*d),((r-1/r)*c*d,r*d*d+c*c/r))
  tr=S[1][1]*T[0][0]+S[0][0]*T[1][1]-2*S[0][1]*T[0][1]
  assert tr==2+(r-1/r)**2*(a*d-b*c)**2
print(dict(palettes=control,nonneighborAlternativePaths=paths,allPairEdges=edges,rationalTraceTests=9))
