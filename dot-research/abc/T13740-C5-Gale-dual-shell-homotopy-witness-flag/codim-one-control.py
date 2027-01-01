
import itertools as it,math,json
from collections import Counter
def compositions(n,k):
 if k==1:yield (n,);return
 for i in range(n+1):
  for P in compositions(n-i,k-1):yield (i,)+P
def cfg(r):
 n=2*r;v=tuple(range(2,n));S=sum(v);lam=(S-1,)+tuple(-x for x in v)+(1,)
 masks=[m for m in range(1,(1<<n)-1) if sum(lam[j] for j in range(n) if m>>j&1)<0]
 cnt={m:(sum(bool(m>>j&1) for j in range(r)),sum(bool(m>>j&1) for j in range(r,n))) for m in masks}
 return n,lam,masks,cnt

from functools import lru_cache
@lru_cache(None)
def homology(verts):
 verts=sorted(verts,key=lambda m:(m.bit_count(),m));F=[[(m,) for m in verts]]
 while F[-1]:
  ff=[]
  for C in F[-1]:
   m=C[-1]
   for k in verts:
    if k!=m and m&k==m:ff.append(C+(k,))
  F.append(ff)
 F.pop()
 def betti(p):
  rank=[0]*(len(F)+1)
  for d in range(1,len(F)):
   idx={f:i for i,f in enumerate(F[d-1])};base={}
   for f in F[d]:
    if p==2:
     row=sum(1<<idx[f[:j]+f[j+1:]] for j in range(len(f)))
     while row:
      q=row.bit_length()-1
      if q in base:row^=base[q]
      else:base[q]=row;break
    else:
     row={idx[f[:j]+f[j+1:]]:(1 if j%2==0 else p-1) for j in range(len(f))}
     while row:
      q=max(row);a=row[q]
      if q not in base:
       a=pow(a,-1,p);base[q]={i:a*v%p for i,v in row.items()};break
      for i,v in base[q].items():
       z=(row.get(i,0)-a*v)%p
       if z:row[i]=z
       elif i in row:del row[i]
   rank[d]=len(base)
  b=[len(F[d])-rank[d]-rank[d+1] for d in range(len(F))]
  while len(b)>1 and b[-1]==0:b.pop()
  return b
 b2,b3=betti(2),betti(3);assert b2==b3
 return b2,[len(f) for f in F]
def allh(r,L):
 n,lam,M,C=cfg(r);counts=Counter();special=[];E=0
 for a,b in it.product(compositions(r,L+1),repeat=2):
  A=[];x=y=0
  for u,v in zip(a,b):x+=u;y+=v;A.append((x,y))
  V=[]
  for m,(i,j) in C.items():
   if all((i+j>x+y or i<=x and j<=y) and (i+j<x+y or i>=x and j>=y) for x,y in A):V.append(m)
  if not V:raise Exception((a,b))
  beta,fs=homology(tuple(V));chi=sum((-1)**d*x for d,x in enumerate(beta));E+=chi;counts[tuple(beta)]+=1
  if beta!=[1]:special.append({"a":a,"b":b,"beta":beta,"verts":V,"faces":fs,"chi":chi})
 return {"r":r,"L":L,"counts":{str(k):v for k,v in counts.items()},"Euler":E,"special":special}
out=[allh(r,L) for r,L in [(3,3),(3,4)]]
print(json.dumps({"banks":out,"cache":str(homology.cache_info())},sort_keys=True))
