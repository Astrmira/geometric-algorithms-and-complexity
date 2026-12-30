#!/usr/bin/env python3
"""Exact full 49-request replay, no numerical solver or optimization."""
from pathlib import Path
from fractions import Fraction as F
from itertools import product
import json
def check(cert,negative):
 a=[list(map(int,x.split())) for x in cert.splitlines()]
 D,=a[0];P=a[1:22];rows=a[22:]
 assert D==10**9 and len(P)==21 and len(set(map(tuple,P)))==21
 req=set(product(range(7),repeat=2)); good=set();blocked=set()
 mn=None;signs=0
 robust={1:None,10:None,100:None,1000:None,10000:None,100000:None}
 for i,j,*c,r in rows:
  assert len(c)==3 and r>0 and (i,j) in req-good
  I={i,7+j,14+4*(i+j)%7};good.add((i,j))
  for k,p in enumerate(P):
   d2=sum((x-y)**2 for x,y in zip(p,c))
   s=(r-d2) if k in I else (d2-r)
   assert s>0
   signs+=1;mn=s if mn is None else min(mn,s)
   # integer-coordinate perturbation h gives physical coordinate h/D
   for h in robust:
    v=s-2*h*sum(abs(x-y) for x,y in zip(p,c))-3*h*h
    robust[h]=v if robust[h] is None else min(robust[h],v)
 negslacks=[];count=0
 for l in negative.splitlines():
  i,j,*ent=l.split();i=int(i);j=int(j)
  assert (i,j) in req-good-blocked and len(ent)==12
  I={i,7+j,14+4*(i+j)%7};v=[F(0)]*3;k=F(0);wtotal=F(0)
  for a,b,w in zip(ent[::3],ent[1::3],ent[2::3]):
   a=int(a);b=int(b);w=F(w)
   assert a in I and b not in I and 0<=b<21 and w>0
   for z in range(3):v[z]+=w*(P[a][z]-P[b][z])
   k+=w*(sum(x*x for x in P[a])-sum(x*x for x in P[b]))
   wtotal+=w;count+=1
  assert v==[0,0,0] and k>0 and wtotal==1
  negslacks.append(str(k));blocked.add((i,j))
 assert len(good)==47 and signs==987 and len(blocked)==2 and good|blocked==req
 return dict(positive=len(good),signs=signs,min_integer_power_slack=str(mn),negative=sorted(blocked),farkas_terms=count,farkas_contradictions=negslacks,robust_integer_coordinate_margins={k:str(v) for k,v in robust.items()})
if __name__=="__main__":
 root=Path(__file__).resolve().parent
 out={name:check((root/f"cert-{name}.txt").read_text(),(root/f"negative-{name}.txt").read_text()) for name in ["A","B"]}
 print(json.dumps(out,indent=2,sort_keys=True))
