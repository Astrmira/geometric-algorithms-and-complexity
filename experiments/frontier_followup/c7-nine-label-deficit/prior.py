from common import *
from collections import defaultdict
from itertools import combinations
weights={
 '012':(2,0,0,0),'013':(1,0,0,2),'014':(0,0,0,4),'023':(2,0,0,0),
 '024':(2,0,0,0),'034':(0,4,0,0),'123':(2,0,0,0),'124':(2,0,0,0),
 '134':(1,2,0,0),'234':(2,0,0,0)}
R=[0]*len(E); rec=[[]for _ in range(135)];hit=[[]for i in range(135)]
for i,e in enumerate(E):
 for M in (3,7):
  R[i]+=2*(bool(M>>(e[0]//27)&1)!=bool(M>>(e[1]//27)&1))
for k,g,b in hard_blocks():
 w=(4,2,4)[k]
 for e in b:R[ei[e]]+=w
 for i in {i for e in b for i in e}:
  hit[i].append((k,g,w,b))
for i,t in enumerate(T):
 a,*w=weights[''.join(str(i//27)for i in t)]
 for l,v in enumerate(t):
  p=tuple(j for j in t if j!=v); k=ei[p]
  old=a+sum(w)-w[l]; R[k]-=old
  rec[v].append((i,p,k,4-old))
assert min(R)==0
def calc(O):
 z=set(O); buckets={}; mult=set(); hb={}
 for i in z:
  for k,p,j,new in rec[i]:
   if z.isdisjoint(p):buckets[j]=buckets.get(j,0)+new
   else:mult.add(k)
  for k,g,w,b in hit[i]:hb[k,g]=(w,b)
 cusp=sum(max(0,u-R[j]) for j,u in buckets.items())
 loss=sum(w*max(0,11-sum(z.isdisjoint(e)for e in b))for w,b in hb.values())
 return 2054-8*len(z)-loss+4*len(mult)+cusp
