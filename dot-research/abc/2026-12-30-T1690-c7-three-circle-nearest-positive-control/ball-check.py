# !/usr/bin/env python3
from pathlib import Path
import json
D=json.loads((Path(__file__).resolve().parent/"cert.json").read_text())
from fractions import Fraction as F
import itertools,math,json
P=[tuple(F(x)for x in g[str(i)])for g in D["physical"]for i in range(7)]
assert len(set(P))==21
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(A):
 a=[list(x)for x in A];n=len(a);d=1;s=1
 for i in range(n-1):
  k=next((k for k in range(i,n)if a[k][i]),None)
  if k is None:return 0
  if k!=i:a[k],a[i]=a[i],a[k];s=-s
  p=a[i][i]
  for j in range(i+1,n):
   for k in range(i+1,n):
    x=a[j][k]*p-a[j][i]*a[i][k];assert x%d==0;a[j][k]=x//d
  d=p
 return s*a[-1][-1]
def primitive(v):
 D=math.lcm(*[x.denominator for x in v]);w=[int(x*D)for x in v];g=math.gcd(*w);return tuple(x//g for x in w)
R=[primitive((dot(p,p),*p,F(1)))for p in P]+[(1,0,0,0,0)]
Q=[{i,7+j,14+(-i-j)%7}for i,j in itertools.product(range(7),repeat=2)];masks=[sum(1<<k for k in q)for q in Q]
rays=[set()for _ in Q];count=0;deg=0
for I in itertools.combinations(range(22),4):
 count+=1;B=[R[i]for i in I]
 w=tuple((-1)**j*det([[r[k]for k in range(5)if k!=j]for r in B])for j in range(5))
 if not any(w):deg+=1;continue
 g=math.gcd(*w);w=tuple(x//g for x in w)
 if w[0]<0:w=tuple(-x for x in w)
 for v in ([w]if w[0]else[w,tuple(-x for x in w)]):
  S=[dot(v,r)for r in R[:-1]];pm=sum(1<<i for i,x in enumerate(S)if x>0);nm=sum(1<<i for i,x in enumerate(S)if x<0)
  for q,m in enumerate(masks):
   if not(pm&m or nm&~m):rays[q].add(v)
good=[];bad=[];wit=[]
for q,L in enumerate(rays):
 v=tuple(sum(x[k]for x in L)for k in range(5))
 S=[dot(v,r)for r in R[:-1]]
 strict=v[0]>0 and all(x<0 if i in Q[q]else x>0 for i,x in enumerate(S))
 if strict:
  good.append(q);wit.append([q,list(map(str,v))])
 else:bad.append(q)
print(json.dumps(dict(quadruples=count,degenerate=deg,good=good,bad=bad,good_count=len(good),ray_counts=list(map(len,rays)),witnesses=wit),separators=(',',':')))
