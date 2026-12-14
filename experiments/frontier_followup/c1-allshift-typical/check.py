# Opposite-prefix clock integer path check, all masks on a reduced interval.
from itertools import product
n=0
for a in range(1,5):
 for path in product(((0,0),(0,1),(1,0),(1,1)),repeat=8):
  if path[0]!=(1,0):continue
  skips=sum(s for x,s in path)
  if skips>a or sum(x for x,s in path)<=2*a:continue
  z=skips;seen=set()
  for i,(x,s) in enumerate(path):
   last=z;z+=x-s
   assert z==sum(b for b,c in path[:i+1])+sum(c for b,c in path[i+1:])
   if z>last:
    assert (x,s)==(1,0)
    seen.add(z%a)
  assert len(seen)==a
  n+=1
print('accepted clock paths',n)
