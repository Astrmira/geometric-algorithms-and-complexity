from check import Q9,one,P14,P03,cross,words,W
from itertools import combinations
from collections import Counter
from functools import lru_cache
from math import comb
idx={w:i for i,w in enumerate(W)}
def canon(S):
 # Map each full coordinate symbol by order of its first appearance. Every
 # grouping is an actual independent digit relabeling at all five layers.
 D=[{}for _ in range(3)];v=[]
 for s in S:
  w=W[s%27]
  for d,k in zip(D,w):d.setdefault(k,len(d))
  v.append(27*(s//27)+idx[tuple(d[k]for d,k in zip(D,w))])
 return tuple(sorted(v))
F=[tuple(i for i in words if (W[i][1:] if side==0 else W[i][:2])==f)for side in range(2)for f in sorted({W[i][1:] if side==0 else W[i][:2]for i in words})]
def side_types(forced,opp,left):
 ans=[]
 for f in F[0 if left else 9:9 if left else 18]:
  charge=lambda i:sum((P03(i,j)if left else P14(j,i))for j in opp)
  need=set(f)&forced
  ans.append((len(need),sum(map(charge,need)),tuple(sorted(charge(i)for i in f if i not in need))))
 return tuple(sorted(ans))
@lru_cache(None)
def poly(types,k,D):
 results={(0,0):1}
 for nf,bf,free in types:
  g=Counter()
  for s in range(len(free)+1):
   for C in combinations(free,s):g[nf+s,bf+sum(C)+max(0,nf+s-1)]+=1
  p=Counter()
  for (a,b),q in results.items():
   for (u,v),r in g.items():
    if a+u<=k and b+v<=D:p[a+u,b+v]+=q*r
  results=p
 return results
allcounts=[]
for m in range(1,5):
 C=Counter(canon(S)for S in combinations(range(54),m));e=9-m
 assert sum(C.values())==comb(54,m)
 totals=Counter(); raw=comb(54,m)*comb(54-m,e-m)
 for s,c in C.items():
  I={x for x in s if x<27};J={x-27 for x in s if x>=27}
  ac=m-len({(W[i][0],W[i][2])for i in I|J})
  X=sum(cross(a,b)for a in I for b in J)
  Ltype=side_types(I,J,True);Rtype=side_types(J,I,False)
  for target in range(550,554):
   D=(2*m-1-2*(target-550)-ac)//2-X
   if D<0:continue
   L=poly(Ltype,e,D);R=poly(Rtype,e,D)
   tot=sum(q*r for (a,b),q in L.items()for (v,u),r in R.items()if a+v==e and b+u<=D)
   totals[target]+=c*tot
 row=tuple(totals[x]for x in range(550,554));allcounts.append(row)
 if m==1:assert row==(one(),0,0,0)
 print(m,len(C),row,raw,flush=True)
print('sum exact label filters (550,551,552,553):',tuple(map(sum,zip(*allcounts))))
