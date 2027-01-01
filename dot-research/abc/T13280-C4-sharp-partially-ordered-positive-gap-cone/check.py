#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations as Cmb
from functools import lru_cache
import json,sys
from pathlib import Path

@lru_cache(None)
def prefix_ratio_rows(prefix):
 rem=tuple(i for i in range(7)if i not in prefix);H=[];mask=0
 for k in prefix:
  mask|=1<<k;H.append(mask)
 for u in range(1,1<<len(rem)):
  h=mask
  for j,k in enumerate(rem):
   if u>>j&1:h|=1<<k
  H.append(h)
 # no empty H needed; all nonzero threshold sets allowed.
 I=[(i,j,((1<<j)-1)^((1<<i)-1))for i,j in Cmb(range(8),2)]
 counts={x:[(x&h).bit_count()for h in H]for i,j,x in I};out=[]
 for i,j,a in I:
  ca=counts[a]
  for k,l,b in I:
   if (i,j)==(k,l):continue
   cb=counts[b]
   if any(x==0 and y>0 for x,y in zip(ca,cb)):continue
   v=max(F(y,x)for x,y in zip(ca,cb)if x)
   assert v>0
   out.append((i,j,k,l,v))
 return tuple(out)

def control(stocks):
 checks=sharp=unbounded=0
 for rec in stocks:
  P=[tuple(map(F,x))for x in rec['P']]
  for ax in (0,1):
   O=tuple(sorted(range(8),key=lambda i:P[i][ax]));g=[P[b][ax]-P[a][ax]for a,b in zip(O,O[1:])];assert min(g)>0;rank=tuple(sorted(range(7),key=lambda i:-g[i]))
   for d in range(1,8):
    p=rank[:d];R=prefix_ratio_rows(p);ss={(a,b,c,e):v for a,b,c,e,v in R};H=[];mask=0
    for k in p:mask|=1<<k;H.append(mask)
    rem=[i for i in range(7)if i not in p]
    for u in range(1,1<<len(rem)):
     h=mask
     for j,k in enumerate(rem):
      if u>>j&1:h|=1<<k
     H.append(h)
    for a,b in Cmb(range(8),2):
     A=((1<<b)-1)^((1<<a)-1);sa=sum(g[a:b],F(0))
     for c,e in Cmb(range(8),2):
      if (a,b)==(c,e):continue
      B=((1<<e)-1)^((1<<c)-1);sb=sum(g[c:e],F(0));t=ss.get((a,b,c,e))
      if t is None:
       assert any((A&h).bit_count()==0 and (B&h).bit_count()>0 for h in H);unbounded+=1
      else:
       assert sb/sa<=t
       h=next(h for h in H if (A&h).bit_count()>0 and F((B&h).bit_count(),(A&h).bit_count())==t)
       u0=(A&h).bit_count();v0=(B&h).bit_count();eps=F(1,1000);rr=F(v0+(e-c-v0)*eps,u0+(b-a-u0)*eps)
       assert rr<=t;sharp+=1
      checks+=1
 assert (checks,sharp,unbounded)==(42336,23061,19275)
 print('RANK RATIO CONTROL',checks,'finite sharp witnesses',sharp,'unbounded witnesses',unbounded)
if __name__=='__main__':
 if not __debug__:raise RuntimeError('assertions required')
 control(json.loads(Path(sys.argv[1]).read_text()))
