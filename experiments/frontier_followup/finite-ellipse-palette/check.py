import sys
from importlib.util import spec_from_file_location,module_from_spec
from pathlib import Path
from fractions import Fraction as F
from math import ceil
file=Path(sys.argv[1])/'experiments/ellipse_evidence/verify_multiscale_triangle_packing.py'
spec=spec_from_file_location('geo36x',file);m=module_from_spec(spec);spec.loader.exec_module(m)
for d in range(1,4):
 n,a,z,blocks=m.model(d)
 assert n==2**d and sum(ax%2==by%2==0 for (_,ax,by),*_ in blocks)==(d+3)*n//4
 assert z[0]==0 and all(x<y for x,y in zip(z,z[1:]))
 aspects=[F(2)**(-2*t)for t in z]
 assert len(set(aspects))==n and len({r for _ in a for r in aspects})==n
 m.check_geometry(d,True)
 print('depth',d,'actual aspect count',len(set(aspects)))
trials=0
for den in range(1,12):
 for num in range(2*den,96):
  R=F(num,den)
  for s in range(1,65):
   d=0;t=min(s,R)
   while 2**(d+1)<=t:d+=1
   if d:
    n=2**d; q=R//n; M=(d+3)*n//4
    assert n<=s and q*n<=R and q*n>=R/2 and q*M/2>=R*(d+3)/16
    assert F(q*M,1)/R<=F(M,n)
   else:assert s==1 and R/2<=ceil(R)-1<R
   trials+=1
print('Exact rational copy/amplification controls:',trials)
