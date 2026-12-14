from itertools import product
from fractions import Fraction
seqs=[]
for a,b in ((1,2),(4,5)):
 for h in (0,1):
  g=50*h
  seq=[g]
  for slope in (50+a,-50-b,-50-a-b):
   g+=(1-2*h)*slope
   h=1-h
   seq.append(g)
   assert -60<=g<=110
  assert g==50*h
  seqs.append(seq)
N=0
for x,y,z in product(range(-2,3),repeat=3):
 P=x,y,z
 D=sum(t*t for t in P)
 if not D:continue
 Q=[Fraction(t,D) for t in P]
 for a,b in product((-1,0,1),repeat=2):
  old=a*D+x-3*y+5*z+b
  new=b*sum(t*t for t in Q)+Q[0]-3*Q[1]+5*Q[2]+a
  assert old==D*new
  N+=1
print('grid walks',seqs,'signed inversions',N)
