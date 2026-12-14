from fractions import Fraction as F
from itertools import product,combinations
Y=(-1,0,500)
base=[
 ((0,0),(-400,500),(2,500),(-400,0)),
 ((0,0),(140,0),(140,500),(40,0)),
 ((2,0),(F(-799,2),500),(4,500),(F(-799,2),0)),
 ((2,0),(140,-1),(140,500),(40,-1)),
 ((180,0),(580,500),(178,500),(580,0)),
 ((180,0),(40,0),(40,500),(140,0))]
extra=[
 ((178,0),(F(1159,2),500),(176,500),(F(1159,2),0)),
 ((178,0),(40,-1),(40,500),(140,-1))]
def paid(s,u,t):
 dx,dy=(u[i]-s[i] for i in range(2));x,y=(t[i]-s[i] for i in range(2))
 return 2*(dx*x+dy*y)>dx*dx+dy*dy
for n in (3,4):
 X=sorted([-400,F(-799,2),0,2,4,40,140,178,180,580]+([176,F(1159,2)] if n==4 else []))
 V=list(product(X,Y)); f=base+(extra if n==4 else [])
 requirements=[(s,u,t) for a,b,c,d in f for s,u,t in ((a,b,c),(b,a,d))]
 def permit(s,u):
  return all(not((a==s and b!=u and paid(s,u,t)) or (a==u and b!=s and paid(u,s,t))) for a,b,t in requirements)
 good={s:[u for u in V if u!=s and permit(s,u)] for s in V}
 for s,u,t in requirements:assert [z for z in good[s] if paid(s,z,t)]==[u]
 for s,t in product(V,repeat=2):
  assert s==t or any(paid(s,u,t) for u in good[s])
 ex=set()
 for x,q in product(X,(-1,1)):
  D=sorted(q*(u-x) for u in X if q*(u-x)>0)
  if not D:continue
  a=D[0]; opposite=min((q*(x-u) for u in X if q*(x-u)>0),default=10000)
  for b,c in ((500,1),(1,500)):
   if a>c and opposite<b and any(0<2*a*d-d*d-c*c<=2*b*c for d in D):
    ex.add(x)
 assert ex==({0,2,4,178,180} if n==3 else {0,2,4,176,178,180})
 for j in range(n):
  s,_,p,_=f[2*j]; _,_,z,_=f[2*j+1]
  assert abs(s[0]-p[0])==2 and 2<=abs(s[0]-z[0])<252
 print(n,'live ports; k=',len(ex),'sites=',len(V),'zero edges=',sum(map(len,good.values()))//2,'strict demands=',len(V)*(len(V)-1),'unique roles=',len(requirements))
