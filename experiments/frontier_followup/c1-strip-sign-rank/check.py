from fractions import Fraction as F
from itertools import combinations
P=((0,0),(0,1),(1,0),(1,1),(1,2),(2,1))
S=tuple(map(F,('-3','-3/2','-3/4','1/2')))
traces={}
for s in S:
 Z=[x+s*y for x,y in P]
 assert len(set(Z))==6
 J=sorted(range(6),key=Z.__getitem__)
 u=[Z[j]for j in J]
 cnt=set()
 for a in range(7):
  for b in range(a,7):
   if a==b:
    lo,hi=u[0]-2,u[0]-1
   else:
    lo=(u[a-1]+u[a])/2 if a>0 else u[a]-1
    hi=(u[b-1]+u[b])/2 if b<6 else u[b-1]+1
   assert lo<hi and all(z not in (lo,hi)for z in Z)
   mask=sum(1<<i for i,z in enumerate(Z)if lo<z<hi)
   assert mask==sum(1<<i for i in J[a:b])
   traces.setdefault(mask,(s,lo,hi))
   cnt.add(mask)
 assert len(cnt)==22
 print(f's={s} order=' + ''.join(map(str,J)) + f' traces={len(cnt)}')
assert all(a in traces or a^63 in traces for a in range(32))
for a in range(32):
 b=a if a in traces else a^63
 s,lo,hi=traces[b]
 print(f'class {a:02} mask {b:02} slope {s} interval ({lo},{hi})')
print(f'union traces={len(traces)} complement classes=32')
