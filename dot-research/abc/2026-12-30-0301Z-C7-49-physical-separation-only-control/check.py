#!/usr/bin/env python3
from pathlib import Path
from itertools import product,combinations
from fractions import Fraction as F
import json
def check(positive,negative,separators):
 a=[list(map(int,l.split())) for l in positive.splitlines()]
 D,=a[0];P=a[1:22];rows=a[22:]
 assert D==10**10 and len(set(map(tuple,P)))==21
 T=[{i,7+j,14+4*(i+j)%7} for i,j in product(range(7),repeat=2)]
 wanted={(i,j) for i,j in combinations(range(49),2) if not T[i]&T[j]}
 S=[list(map(int,l.split())) for l in separators.splitlines()];E,=S[0]
 assert E==10**12
 got=set();ms=None
 for i,j,a,b,c,d in S[1:]:
  assert (i,j) in wanted-got;got.add((i,j))
  for k in T[i]|T[j]:
   val=a*P[k][0]+b*P[k][1]+c*P[k][2]+d*D
   v=val if k in T[i] else -val
   assert v>0;ms=v if ms is None else min(ms,v)
 assert got==wanted and len(got)==735
 good=set();bad=set();mp=None;signs=0;ft=0
 for i,j,*c,r in rows:
  q=7*i+j;assert q not in good and 0<=q<49 and len(c)==3 and r>0;good.add(q)
  for k,p in enumerate(P):
   x=r-sum((u-v)**2 for u,v in zip(p,c));v=x if k in T[q] else -x
   assert v>0;mp=v if mp is None else min(mp,v);signs+=1
 for row in negative.splitlines():
  i,j,*A=row.split();q=7*int(i)+int(j);assert q not in good|bad and 0<=q<49 and len(A)%3==0 and 0<len(A)<=12
  v=[F(0)]*3;n=F(0);w0=F(0)
  for a,b,w in zip(A[::3],A[1::3],A[2::3]):
   a=int(a);b=int(b);w=F(w);assert a in T[q] and b not in T[q] and 0<=b<21 and w>0
   for z in range(3):v[z]+=w*(P[a][z]-P[b][z])
   n+=w*(sum(x*x for x in P[a])-sum(x*x for x in P[b]));w0+=w;ft+=1
  assert v==[0,0,0] and n>0 and w0==1;bad.add(q)
 assert good|bad==set(range(49)) and len(good)==20 and len(bad)==29
 return dict(physical_disjoint_pairs=len(got),separator_signs=6*len(got),min_raw_affine_separator_margin=str(ms),actual_ball_successes=len(good),actual_ball_failures=len(bad),actual_ball_signs=signs,min_raw_power_margin=str(mp),negative_farkas_terms=ft)
if __name__=="__main__":
 root=Path(__file__).resolve().parent
 print(json.dumps(check((root/"cert.txt").read_text(),(root/"negative.txt").read_text(),(root/"physical-separators.txt").read_text()),indent=2,sort_keys=True))
