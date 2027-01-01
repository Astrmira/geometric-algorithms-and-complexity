import json,itertools
from pathlib import Path
from fractions import Fraction
from collections import Counter
c=json.load(open(Path(__file__).with_name('control.json')))['rounded']
P=[list(map(int,p)) for p in c['coordinates']];T=c['tetrahedra']
def det(A):
 a=[list(map(Fraction,r)) for r in A];d=Fraction(1)
 for i in range(len(a)):
  j=next((j for j in range(i,len(a)) if a[j][i]),None)
  if j is None:return 0
  if j!=i:a[i],a[j]=a[j],a[i];d=-d
  v=a[i][i];d*=v
  for j in range(i+1,len(a)):
   q=a[j][i]/v
   for k in range(i,len(a)):a[j][k]-=q*a[i][k]
 return int(d)
A=[[1]+p for p in P];B=[a+[sum(x*x for x in p)] for a,p in zip(A,P)]
assert len(P)==12 and len(T)==9 and all(len(t)==4 for t in T)
assert Counter(x for t in T for x in t)=={i:3 for i in range(12)}
assert all(len(set(t)&set(u))==1 for t,u in itertools.combinations(T,2))
n4=sum(det([A[i] for i in I])!=0 for I in itertools.combinations(range(12),4));assert n4==495
n5=sum(det([B[i] for i in I])!=0 for I in itertools.combinations(range(12),5));assert n5==792
zero=positive=0
for t in T:
 d=det([A[i] for i in t]);assert d
 for x in range(12):
  z=det([B[i] for i in t]+[B[x]])*d
  assert z==0 if x in t else z>0
  zero+=z==0;positive+=z>0
print(json.dumps(dict(owners=9,sites=12,degree=3,owner_pairs=36,all4=n4,all5=n5,included_zeros=zero,excluded_positives=positive)))
