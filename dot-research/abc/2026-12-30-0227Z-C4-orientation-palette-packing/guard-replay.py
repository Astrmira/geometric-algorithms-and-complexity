from itertools import combinations_with_replacement
from fractions import Fraction
import json
res=[]
for d,L in [(3,24),(4,24),(5,30),(6,36)]:
 count=0
 for asc in combinations_with_replacement(range(L),d-1):
  v=asc[::-1]; den=L*L+sum((x+1)**2 for x in v); s=L
  good=5*s*s>=3*den
  for k,x in enumerate(v,2):
   s+=x; good |= 5*s*s>=3*k*den
  assert good,(d,L,v)
  count+=1
 res.append({'dimension':d,'L':L,'cells':count})
assert Fraction(13,20)*(1+Fraction(3,5))>Fraction(101,100)**2
assert Fraction(13,20)*(1+Fraction(1,2))<1
print(json.dumps(res,indent=2))
