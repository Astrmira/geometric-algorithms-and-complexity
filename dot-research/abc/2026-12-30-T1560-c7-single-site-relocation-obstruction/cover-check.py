#!/usr/bin/env python3
from pathlib import Path
from fractions import Fraction as F
from collections import Counter
import json,itertools
def verify(RAYS,leaves):
 V=[tuple(map(int,v))for v in RAYS["rays"]];inside=set(RAYS["inside"])
 for j in RAYS["lists"][27]:
  a,*b,c=V[j];assert a>0
  center=[F(-x,2*a)for x in b];r2=sum(x*x for x in center)-F(c,a)
  assert r2>0
  for x in center:assert abs(x)<2 and r2<(2-abs(x))**2
 def can(v,lo,hi,d,negative):
  a,b1,b2,b3,c=v;bs=(b1,b2,b3)
  if not negative:
   # exact maximum numerator times d², convex coordinate endpoint
   x=c*d*d
   for b,l,h in zip(bs,lo,hi):x+=max(a*l*l+b*l*d,a*h*h+b*h*d)
   return x>0
  if a==0:
   x=c*d+sum(min(b*l,b*h)for b,l,h in zip(bs,lo,hi))
   return x<0
  # exact min times 4*a*d², allows interior coordinate critical point
  x=4*a*c*d*d
  for b,l,h in zip(bs,lo,hi):
   if 2*a*l<=-b*d<=2*a*h:x-=b*b*d*d
   else:x+=4*a*min(a*l*l+b*l*d,a*h*h+b*h*d)
  return x<0
 
 paths=set();vol=F(0);checks=0
 for lo,hi,d,q in leaves:
  assert d>0 and d&(d-1)==0 and 0<=q<49
  dep=d.bit_length()-1
  assert all(h-l==4 and -2*d<=l<h<=2*d and (l+2*d)%4==0 for l,h in zip(lo,hi))
  k=[(l+2*d)//4 for l in lo]
  path=tuple(sum(((k[i]>>z)&1)<<i for i in range(3))for z in reversed(range(dep)))
  assert path not in paths;paths.add(path);vol+=F(1,8**dep)
  for j in RAYS["lists"][q]:
   assert not can(V[j],lo,hi,d,q in inside);checks+=1
 assert vol==1 and all(not any(p[:i]in paths for i in range(len(p)))for p in paths)
 return dict(leaves=len(paths),relative_total_volume=str(vol),full_query_range_checks=checks,maxdepth=max(map(len,paths)))
if __name__=="__main__":
 root=Path(__file__).resolve().parent
 rays=json.loads((root/"rays-part1.json").read_text())
 rays["rays"].extend(json.loads((root/"rays-part2.json").read_text()))
 rays["rays"].extend(json.loads((root/"rays-part3.json").read_text()))
 assert len(rays["rays"])==rays["ray_count"]==516
 print(json.dumps(verify(rays,json.loads((root/"cover-leaves.json").read_text())),indent=2,sort_keys=True))
