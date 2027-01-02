from itertools import combinations_with_replacement
from math import comb
import json
def go(p,q):
 T=[tuple(reversed(x)) for x in combinations_with_replacement(range(p+1),q)]
 n=len(T);E=[[] for x in T];bad={i for i,x in enumerate(T) if (x[0]==p-1 and x[-1]>0) if p<=q}
 if p>q:bad={i for i,x in enumerate(T) if x[0]==p and x[q-2]>0 and x[q-1]==0}
 for i,x in enumerate(T):
  for j,y in enumerate(T):
   if x==y or any(a<b for a,b in zip(x,y)):continue
   d=[(u,r+1) for r,(a,b) in enumerate(zip(x,y)) for u in range(b+1,a+1)]
   uu=[u for u,r in d];vv=[r for u,r in d]
   E[i].append((j,min(uu),max(uu),min(vv),max(vv)))
 stats={'p':p,'q':q,'types':n,'deleted':len(bad),'etv_deficit':comb(p+q-2,p-1),'cap_paths':0,'cup_paths':0,'witnesses':0}
 assert len(bad)==comb(p+q-3,min(p,q)-2)<stats['etv_deficit']
 def paths(s,cap,l):
  D={}
  def f(i,z,prev,seq,covered):
   if z==0:
    if cap:
     assert len(set(r for x,y in zip(seq,seq[1:]) for r,(a,b) in enumerate(zip(T[x],T[y])) if a!=b))==q
     assert all(sum(a!=b for a,b in zip(T[x],T[y]))==1 for x,y in zip(seq,seq[1:]))
    else:
     assert all(len(set(u for r,(a,b) in enumerate(zip(T[x],T[y])) for u in range(b+1,a+1)))==1 for x,y in zip(seq,seq[1:]))
    D.setdefault(i,[]).append(covered);return
   for j,ul,uh,vl,vh in E[i]:
    mn,mx=(ul,uh) if cap else(vl,vh)
    if mn>=prev:f(j,z-1,mx,seq+[j],covered or j in bad)
  f(s,l,0,[s],s in bad)
  return D
 for s,x in enumerate(T):
  if x[0]!=p or not x[-1]:continue
  U,V=paths(s,False,p),paths(s,True,q)
  stats['cap_paths']+=sum(map(len,V.values()));stats['cup_paths']+=sum(map(len,U.values()))
  for t in set(U)&set(V):
   for a in U[t]:
    for b in V[t]:
     assert a or b
     stats['witnesses']+=1
 return stats
print(json.dumps([go(p,q) for p in range(2,6) for q in range(2,6) if p+q<=9],sort_keys=True))
