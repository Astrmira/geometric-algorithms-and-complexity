from fractions import Fraction as F
from guard import guards,inside,actual_pair,bounds,sq
import json
Cp=[[F(0),F(0),F(0)]];H=[[F(x)for x in a]for a in [(1,1,1),(1,-1,-1),(-1,1,-1),(-1,-1,1)]];A,q=guards(Cp,H);assert len(A)==4
assert all(sq(v)==r2 for v,r2 in A);v,r2=A[0];assert r2==F(27,4);results=[]
for k in (F(0),F(1,1000),F(1999,1000),F(2),F(2001,1000),F(3)):
 y=[k*x for x in v]
 if y==Cp[0]:continue
 t=inside(y,A);u=actual_pair(Cp,H,y);assert t==u==(k<2);results.append({'factor':str(k),'y':[str(x)for x in y],'strict_pair':t})
# All four open guard balls tangent to p itself; the circumradial extreme y=2v is not reachable.
assert all(not inside([2*x for x in w],A)for w,s in A)
print(json.dumps({'vertices':len(A),'radius2_each':str(r2),'sharp_radial_threshold_squared':str(4*r2),'boundary_checks':results,'all_radial_boundary_excluded':True},indent=2,sort_keys=True))
