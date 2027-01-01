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

if __name__=='__main__':
 from pathlib import Path
 from hashlib import sha256
 base=Path(__file__).resolve().parent;M=json.loads((base/'manifest.json').read_text());r=[]
 for e in M['files']:
  raw=(base/e['file']).read_bytes();assert len(raw)==e['bytes'] and sha256(raw).hexdigest()==e['sha256'],e['file']
 for e in M['stocks']:
  z=check(json.loads((base/e).read_text()));r.append(z);print('CHECK',json.dumps(z,separators=(',',':')),flush=True)
 assert r==M['results'];print('EXACT PASS',len(r),'stocks')
