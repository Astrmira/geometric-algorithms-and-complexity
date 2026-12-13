from fractions import Fraction as F
from itertools import product
from functools import lru_cache
cnt=0
for j in range(6,19):
 P=tuple(sorted({F(i)+F(k,8) for i in range(j) for k in (0,1,3)}))
 h=F(1);R=12*h;delta=F(1,2)
 Q=[]
 for p in P:
  if all(abs(p-q)>=h for q in Q):Q.append(p)
 C={x:[] for x in Q}
 for p in P:
  x=min(Q,key=lambda x:(abs(p-x),x));assert abs(p-x)<=h
  C[x].append(p)
 nbr={x:tuple(y for y in Q if abs(x-y)<=R and y!=x) for x in Q}
 assert max(map(len,nbr.values()))<=2*R/h
 for q in (F(i,16) for i in range(int(16*P[-1])+1)):
  proper=min(P,key=lambda x:(abs(q-x),x))
  @lru_cache(None)
  def go(x):
   global cnt
   r=abs(q-x)
   if r<=R-2*h:
    sites=[v for y in (x,*nbr[x]) for v in C[y]]
    assert proper in sites and all(v in sites for v in P if abs(v-q)==abs(proper-q))
    # For each permitted noisy upper extreme at a nearest site and
    # lower extreme at others, deterministic closed filtering keeps
    # the true ties and only candidates within the certified bound.
    for a,b in product([-delta,delta],repeat=2):
     score={v:abs(v-q)+(a if abs(v-q)==abs(proper-q) else b) for v in sites}
     U=min(score.values())+delta
     keep=[v for v in sites if score[v]-delta<=U]
     assert min(keep,key=lambda v:(abs(v-q),v))==proper
     assert max(abs(v-q) for v in keep)<=abs(proper-q)+4*delta
     cnt+=1
    return 0
   m=min(abs(v-q) for v in nbr[x]); viable=[v for v in nbr[x] if abs(v-q)<=m+2*delta]
   assert viable and all(abs(v-q)<=r-(R-4*h-2*delta) for v in viable)
   return 1+max(go(v) for v in viable)
  for x in Q:
   assert go(x)<=max(0,-((R-2*h-abs(q-x))//(R-4*h-2*delta)))
print('exact terminal interval-filter controls:',cnt)
