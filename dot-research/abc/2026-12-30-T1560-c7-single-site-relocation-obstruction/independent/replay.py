from itertools import combinations
from math import gcd
import json
from functools import reduce
raw=[list(map(int,l.split())) for l in open('cert.txt') if l.strip()]
P=raw[1:22]
want={3,13,15}
L=[[1,*p,sum(x*x for x in p)] for p in P]
def det(m):
 a=[r[:] for r in m]; n=len(a); sign=1; old=1
 for k in range(n-1):
  if a[k][k]==0:
   j=next((i for i in range(k+1,n) if a[i][k]),None)
   if j is None:return 0
   a[k],a[j]=a[j],a[k]; sign=-sign
  piv=a[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    z=a[i][j]*piv-a[i][k]*a[k][j]
    assert z%old==0
    a[i][j]=z//old
  for i in range(k+1,n):a[i][k]=0
  old=piv
 return sign*a[-1][-1]
D={S:det([L[i] for i in S]) for S in combinations(range(21),5)}
Slist=[]; inside={}; cnt=0; first=None
for S in combinations(range(21),6):
 if not want.intersection(S):continue
 cnt+=1
 w=[(-1)**i*D[S[:i]+S[i+1:]] for i in range(6)]
 if not all(w):continue
 if all((x>0)==(s in want) for s,x in zip(S,w)) or all((x<0)==(s in want) for s,x in zip(S,w)):
  if next(x for s,x in zip(S,w) if s in want)<0:w=[-x for x in w]
  assert all(sum(w[i]*L[S[i]][j] for i in range(6))==0 for j in range(5))
  Slist.append(set(S)); ik=','.join(map(str,sorted(want.intersection(S)))); inside[ik]=inside.get(ik,0)+1
  if S==(0,1,2,5,13,15):first=[str(x//reduce(gcd,map(abs,w))) for x in w]
I=set.intersection(*Slist)
out={'six_sets':cnt,'certificates':len(Slist),'insider_counts':inside,'intersection':sorted(I),'primitive_certificate':first}
outs=set(range(21))-want
hits=[]
for k in range(5):
 for Z in combinations(sorted(outs),k):
  if all(set(Z)&S for S in Slist):hits.append(list(Z))
 if hits:break
C=[-205044848,250650659,420971285]; R=459000000000000000
d=[sum((p[i]-C[i])**2 for i in range(3)) for p in P]
win=max(d[i] for i in [3,13]); lose=min(d[i] for i in range(21) if i not in want)
assert win<R<lose
out['outsider_only_minimum_hits']=hits;out['omitted_c1_ball']={'largest_wanted':win,'smallest_unwanted':lose,'center':C,'radius_squared':R};
print(json.dumps(out,indent=2))
