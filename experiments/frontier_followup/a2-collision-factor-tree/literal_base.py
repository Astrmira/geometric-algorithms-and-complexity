from fractions import Fraction as F
from itertools import product,combinations
X=(-400,F(-799,2),0,2,4,40,140,180); Y=(-1,0,500)
V=list(product(X,Y))
F4=[
 ((0,0),(-400,500),(2,500),(-400,0)),
 ((0,0),(140,0),(140,500),(40,0)),
 ((2,0),(F(-799,2),500),(4,500),(F(-799,2),0)),
 ((2,0),(140,-1),(140,500),(40,-1))]
F8=[(a,b,t) for s,u,p,q in F4 for a,b,t in ((s,u,p),(u,s,q))]
def paid(s,u,t):
 ds=lambda a:sum((i-j)**2 for i,j in zip(t,a))
 return ds(u)<ds(s)
def allowed(s,u):
 return all(not((a==s and b!=u and paid(s,u,t)) or (a==u and b!=s and paid(u,s,t))) for a,b,t in F8)
E=[(s,u) for s,u in combinations(V,2) if allowed(s,u)]
for s,u,t in F8:
 assert allowed(s,u) and [z for z in V if z!=s and allowed(s,z) and paid(s,z,t)]==[u]
for s,t in product(V,repeat=2):
 if s!=t:assert any(u!=s and allowed(s,u) and paid(s,u,t) for u in V)
exc=set()
for x in X:
 for q in (-1,1):
  D=sorted(q*(u-x) for u in X if q*(u-x)>0)
  if not D:continue
  a=D[0]; opposite=min((q*(x-u) for u in X if q*(x-u)>0),default=2000)
  for b,c in ((500,1),(1,500)):
   if a>c and opposite<b and any(0<2*a*d-d*d-c*c<=2*b*c for d in D):
    exc.add((x,q,b))
assert exc=={(0,1,500),(2,-1,500),(2,1,500),(4,-1,500)}
for s,pt,st in ((0,2,140),(2,4,140)):
 assert 2<=pt-s<2+250 and 2<=st-s<2+250
assert len(E)==216
print(len(V),'sites;',len(E),'zero-price edges cover',len(V)*(len(V)-1),'strict demands')
print(8,'uniquely forced payer roles and',len({u[0] for u in exc}),'exactly exceptional middle columns')
