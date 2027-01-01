from fractions import Fraction as F
from math import isqrt
from itertools import combinations
import json
checks=0
def ck(v):
 global checks
 checks+=1
 assert v
stats=dict(rational4_stocks=0,rational4_pair_witnesses=0,rational4_distance_checks=0,skew3_stocks=0,skew3_ordered_witnesses=0,skew3_distance_checks=0,quartic_identities=0)
for n in list(range(2,17))+[20,24,32,48,64]:
 C=n**6+n**4+n*n+1;M=64*n*(C+n**4+1);eta=F(1,4*n);ts=list(range(1,n+1));p=[];errs=[]
 for t in ts:
  R=C+t**4-F(t*t+t**4+t**6,4)
  ck(R>0);s=M*M*R;ck(s.denominator==1)
  z=F(isqrt(s.numerator),M);err=R-z*z
  ck(0<=err<=F(1,32*n));p.append((F(-t,2),F(-t*t,2),F(-t**3,2),z));errs.append(err)
 edges=set()
 for i,j in combinations(range(n),2):
  a,b=ts[i],ts[j]
  c1=-2*a*b*(a+b);c2=a*a+4*a*b+b*b;c3=-2*(a+b);c0=a*a*b*b
  for k,t in enumerate(ts):
   pol=t**4+c3*t**3+c2*t*t+c1*t+c0
   ck(pol==(t-a)**2*(t-b)**2)
   if k not in (i,j):ck(pol>=1)
   stats['quartic_identities']+=1
  for sig in (-1,1):
   x=(F(c1)+sig*eta,F(c2),F(c3),F(0))
   dist=[]
   for k,t in enumerate(ts):
    exact=sum((x[h]-p[k][h])**2 for h in range(4))
    score=sum(v*v for v in x)+C+t**4+x[0]*t+x[1]*t*t+x[2]*t**3-errs[k]
    ck(exact==score);dist.append(exact);stats['rational4_distance_checks']+=1
   o=sorted(range(n),key=lambda z:dist[z]);ck(o[:2]==([i,j] if sig>0 else [j,i]))
   ck(dist[o[0]]<dist[o[1]])
   if n>2:ck(dist[o[1]]<dist[o[2]])
   edges.add((o[1],o[0]));stats['rational4_pair_witnesses']+=1
 ck(len(edges)==n*(n-1));stats['rational4_stocks']+=1
for n in list(range(2,20))+[32,64,96,128]:
 A=n//2;B=n-A
 p=[(F(a),F(0),F(0)) for a in range(1,A+1)]+[(F(0),F(b),F(1)) for b in range(1,B+1)]
 edges=set()
 for a,b in ((a,b) for a in range(1,A+1) for b in range(1,B+1)):
  i=a-1;j=A+b-1;z=F(a*a-b*b+1,2)
  for sig in (-1,1):
   q=(F(a),F(b),z+sig*F(1,8))
   d=[sum((q[k]-v[k])**2 for k in range(3)) for v in p]
   ck(abs(d[i]-d[j])==F(1,4))
   for k in range(n):
    if k<A and k!=i:ck(d[k]-d[i]>=1)
    if k>=A and k!=j:ck(d[k]-d[j]>=1)
    stats['skew3_distance_checks']+=1
   o=sorted(range(n),key=lambda z:d[z]);ck(set(o[:2])=={i,j});ck(d[o[0]]<d[o[1]])
   edges.add((o[1],o[0]));stats['skew3_ordered_witnesses']+=1
 ck(len(edges)==2*A*B);stats['skew3_stocks']+=1
print(json.dumps(dict(stats=stats,checks=checks),sort_keys=True))
