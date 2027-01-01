from fractions import Fraction as F
from itertools import combinations
import random,json,sys
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def sub(a,b):return (a[0]-b[0],a[1]-b[1])
def cross(a,b,c):return det(sub(b,a),sub(c,a))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def val(c,p):return c[0]+c[1]*p[0]+c[2]*p[1]
def clean(P):
 Q=[]
 for x in P:
  if not Q or x!=Q[-1]:Q.append(x)
 if len(Q)>1 and Q[0]==Q[-1]:Q.pop()
 while len(Q)>=3:
  Z=[x for i,x in enumerate(Q)if cross(Q[i-1],x,Q[(i+1)%len(Q)])!=0]
  if len(Z)==len(Q):break
  Q=Z
 return Q
def clip(P,c):
 R=[]
 for a,b in zip(P,P[1:]+P[:1]):
  v=val(c,a);w=val(c,b)
  if v>=0:R.append(a)
  if (v<0 and w>0)or(v>0 and w<0):
   t=v/(v-w);R.append(tuple(x+t*(y-x)for x,y in zip(a,b)))
 return clean(R)
def quad_aff(x,u):
 return ((dot(x,x)-dot(u,u))/2,(x[0]**2-x[1]**2-u[0]**2+u[1]**2)/2,x[0]*x[1]-u[0]*u[1])
def constraints(P,a,b):
 m=tuple((x+y)/2 for x,y in zip(P[a],P[b]));u=tuple((x-y)/2 for x,y in zip(P[a],P[b]))
 L=[];U=[]
 for k,x in enumerate(P):
  if k in (a,b):continue
  v=sub(x,m);y=det(u,v);assert y!=0
  q=quad_aff(v,u);(L if y>0 else U).append((y,q))
 C=[]
 for y,q in L:
  for z,r in U:
   a0=-z/(y-z);b0=y/(y-z);C.append(tuple(a0*x+b0*w for x,w in zip(q,r)))
 return L,U,C,u
def check(data):
 P=[tuple(map(F,p))for p in data['points']];n=len(P);assert len(set(P))==n and all(cross(a,b,c)!=0 for a,b,c in combinations(P,3))
 Q=[tuple(map(F,p))for p in data['metrics']];assert all(dot(z,z)<1 for z in Q)
 maxsides=totalsides=facets=tests=0
 for a,b in combinations(range(n),2):
  L,U,C,u=constraints(P,a,b);poly=[(F(-2),F(-2)),(F(2),F(-2)),(F(2),F(2)),(F(-2),F(2))]
  # Rank-one anchor perpendicular to u has X=(u_y^2-u_x^2)/||u||², Y=-2u_xu_y/||u||².
  A=((u[1]**2-u[0]**2)/dot(u,u),-2*u[0]*u[1]/dot(u,u))
  assert dot(A,A)==1 and all(val(c,A)>0 for c in C)
  for c in C:
   poly=clip(poly,c);assert len(poly)>=3
  assert len(poly)<=2*n+4 and all(cross(poly[i-1],p,poly[(i+1)%len(poly)])>0 for i,p in enumerate(poly))
  maxsides=max(maxsides,len(poly));totalsides+=len(poly);facets+=len(C)
  for z in Q:
   lo=max((-val(q,z)/y for y,q in L),default=None);hi=min((-val(q,z)/y for y,q in U),default=None)
   direct=lo is None or hi is None or lo<hi
   half=all(val(c,z)>0 for c in C)
   inside=all(cross(x,y,z)>0 for x,y in zip(poly,poly[1:]+poly[:1]))
   assert direct==half==inside,('window mismatch',a,b,z,direct,half,inside)
   tests+=1
 return {'name':data['name'],'n':n,'pairs':n*(n-1)//2,'raw_opposite_halfplanes':facets,'projected_sides':totalsides,'max_sides':maxsides,'metric_window_checks':tests}

def generate(n,seed,kind='random'):
 rng=random.Random(seed);P=[]
 while len(P)<n:
  i=len(P)
  if kind=='parabola':p=(i, i*i*1000+rng.randrange(-10,11))
  elif kind=='slender':p=(rng.randrange(-500,501),rng.randrange(-30,31))
  else:p=(rng.randrange(-1000,1001),rng.randrange(-1000,1001))
  if p in P or any(cross(a,b,p)==0 for a,b in combinations(P,2)):continue
  P.append(p)
 Q=[]
 for a,b in [(0,0)]+[(rng.randrange(-11,12),rng.randrange(-11,12))for _ in range(80)]:
  z=(F(a,12),F(b,12))
  if dot(z,z)<1 and z not in Q:Q.append(z)
  if len(Q)==24:break
 return {'name':kind+'-'+str(n)+'-'+str(seed),'points':P,'metrics':[[str(x)for x in z]for z in Q]}
for n,seed,k in [(4,1,'random'),(8,2,'random'),(12,3,'random'),(18,4,'random'),(24,5,'random'),(18,6,'slender'),(18,7,'parabola')]:
 d=generate(n,seed,k);r=check(d);print('CHECK',json.dumps(r,separators=(',',':')),flush=True);print('STOCK',json.dumps(d,separators=(',',':')),flush=True)
