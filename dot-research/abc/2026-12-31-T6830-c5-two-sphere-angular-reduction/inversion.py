"""Exact transfer of a disjoint sphere stock to the unsigned concentric catalogue."""
from fractions import Fraction as F
from pathlib import Path
from shell import sphere,shell_catalogue,dot,sub
from core import catalogue
import json,random,itertools as I
D=Path(__file__).parent
def inv(P,t):
 return [tuple(x/dot(q,q)for x in q)for p in P for q in [sub(p,t)]]
def run():
 rng=random.Random(53711);parameters=[[rng.randrange(-40,41),rng.randrange(-40,41),19]for _ in range(16)]
 P=[tuple(a+b for a,b in zip(sphere(*v),(F(5*(i//8),2),0,0)))for i,v in enumerate(parameters)]
 assert len(set(P))==16
 # Unit spheres at 0 and 5/2, inversion at 2; concentric images at -2/3, radii 1/3 and 4/3.
 T0,ch,W=catalogue(P)
 Q=inv(P,(F(2),F(0),F(0)));Q=[tuple(a+b for a,b in zip(p,(F(2,3),0,0)))for p in Q]
 assert set(dot(p,p)for p in Q[:8])=={F(1,9)} and set(dot(p,p)for p in Q[8:])=={F(16,9)}
 T,R=shell_catalogue(Q);A=set(R['angular']);assert T0<=A
 # Actual strict image of every explicit original ball, including exteriors.
 npos=nneg=nzero=0;count=0
 for w in W:
  t=w['triple'];c=[F(x)for x in w['center']];r2=F(w['radius2']);v=sub(c,(F(2),0,0));cc=dot(v,v)-r2
  # Original selected iff ||x-c||²-r²<0. Inversion x=t+z/||z||² yields 1-2v·z+cc||z||²<0.
  if cc>0:npos+=1
  elif cc<0:nneg+=1
  else:nzero+=1
  for j,p in enumerate(Q):
   z=sub(p,(F(2,3),0,0));g=1-2*dot(v,z)+cc*dot(z,z);assert ((g<0)==bool(t>>j&1)) and g
   count+=1
 O=dict(parameters=parameters,original=[[str(x)for x in p]for p in P],image=[[str(x)for x in p]for p in Q],original_trace=sorted(T0),ordinary_image=sorted(T),angular_image=sorted(A),original_raw_scores=ch,transformed_ball=npos,transformed_exterior=nneg,transformed_halfspace=nzero,strict_sign_checks=count)
 print(len(T0),len(T),len(A),npos,nneg,nzero,count,flush=True)
 (D/'inversion-replay.json').write_text(json.dumps(O,indent=2,sort_keys=True))
if __name__=='__main__':run()
