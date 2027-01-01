from fractions import Fraction as F
from itertools import combinations
import json,sys,math
def sub(a,b):return (a[0]-b[0],a[1]-b[1])
def cross(a,b,c):
 x,y=sub(b,a),sub(c,a);return x[0]*y[1]-x[1]*y[0]
def hull(P):
 P=sorted(P);R=[]
 for seq in [P,P[::-1]]:
  a=[]
  for p in seq:
   while len(a)>=2 and cross(a[-2],a[-1],p)<=0:a.pop()
   a.append(p)
  R.extend(a[:-1])
 return R
def check(d):
 C=[tuple(map(F,p))for p in d['centers']];assert all(x*x+y*y==1 for x,y in C)
 eps=F(d['eps']);P=[];lab=[]
 for i,((x,y),H)in enumerate(zip(C,d['heights'])):
  k=len(H)
  for j,h in enumerate(H):
   t=2*j+1-k
   P.append((x-eps*t*y+eps*eps*h*x,y+eps*t*x+eps*eps*h*y));lab.append(i)
 N=len(P);full=list(P)
 if d.get('apex'):full.append(tuple(map(F,d['apex'])))
 D=math.lcm(*(x.denominator for p in full for x in p));full=[tuple(int(x*D)for x in p)for p in full];P=full[:N]
 assert len(set(full))==len(full)
 gpcount=orient=0;O={}
 for i,j,k in combinations(range(len(full)),3):
  sign=cross(full[i],full[j],full[k]);assert sign;gpcount+=1;O[i,j,k]=1 if sign>0 else -1
  if k<N and not(lab[i]==lab[j]==lab[k]):
   assert sign>0,('orientation',i,j,k);orient+=1
 def o(i,j,k):
  p=[i,j,k];a=sum(p[x]>p[y]for x in range(3)for y in range(x+1,3));return O[tuple(sorted(p))]*(-1 if a%2 else 1)
 def crosses(a,b):
  i,j=a;k,l=b
  return o(i,j,k)*o(i,j,l)<0 and o(k,l,i)*o(k,l,j)<0
 E=[(i,j)for i,j in combinations(range(N),2)if lab[i]!=lab[j]];checks=positive=0
 for a,b in combinations(E,2):
  if len(set(a+b))<4:continue
  i,j=a;k,l=b
  expected=(i<k<j<l)or(k<i<l<j);got=crosses(a,b);assert got==expected
  checks+=1;positive+=got
 n=[len(x)for x in d['heights']];M=max(n);k=min(N//2,N-M)
 # Keep 2k points with no group exceeding k.
 V=list(range(N));big=n.index(M)
 if M>k:
  remove=M-k;Z=[i for i in V if lab[i]==big][:remove];V=[i for i in V if i not in Z]
 if len(V)>2*k:
  V=V[:2*k]  # remaining excess at most one; cluster bounds stay <=k
 assert len(V)==2*k and all(sum(lab[i]==j for i in V)<=k for j in range(len(n)))
 W=[(V[i],V[i+k])for i in range(k)];assert all(lab[i]!=lab[j]for i,j in W)and all(crosses(a,b)for a,b in combinations(W,2))
 return {'name':d['name'],'circle_sites':N,'total_sites':len(full),'hull':len(hull(full)),'largest_cluster':M,'matching':k,'orientation_checks':orient,'intercross_checks':checks,'intercross_positive':positive,'gp_triples':gpcount}

import random
C=[(F(1),F(0)),(F(3,5),F(4,5)),(F(-3,5),F(4,5)),(F(-1),F(0)),(F(-3,5),F(-4,5)),(F(3,5),F(-4,5))]
def circle(t):t=F(t);return((1-t*t)/(1+t*t),2*t/(1+t*t))
A=[circle(F(2*i-5,20))for i in range(6)]
rng=random.Random(20270101)
def make(name,C,K,eps,apex=False):
 for it in range(100):
  # Random second-order radial bumps deliberately nonconvex within some clusters.
  H=[[rng.randrange(-100,101)for _ in range(k)]for k in K]
  d={'name':name,'centers':[[str(x),str(y)]for x,y in C],'heights':H,'eps':eps}
  if apex:d['apex']=['20','1/113']
  try:r=check(d);return d,r
  except AssertionError:continue
 raise RuntimeError(name)
B=[([2,2,2,2,2,2],False),([3,2,1,4,2,1],False),([9,1,1,1,1,1],False),([5,4,3,2,2,1],False),([12,2,2,2,2,2],False),([4,4,4,4,4,4],False),([3,3,2,2,2,2],True),([10,1,1,1,1,1],True)]
for i,(K,apex)in enumerate(B):
 for e in ['1/100000','1/10000000']:
  d,r=make('tangent-block-'+str(i)+'-'+e.split('/')[1],A if apex else C,K,e,apex)
  print('CHECK',json.dumps(r,separators=(',',':')),flush=True);print('STOCK',json.dumps(d,separators=(',',':')),flush=True)
