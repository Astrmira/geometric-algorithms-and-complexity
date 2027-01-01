from fractions import Fraction as F
from itertools import combinations
import json,sys
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def gp(P):return len(set(P))==len(P) and all(det(sub(q,p),sub(r,p))!=0 for p,q,r in combinations(P,3))
def weak_circle_cells(P):
 C=set()
 for i,j,k in combinations(range(len(P)),3):
  p,q,r=P[i],P[j],P[k];a=sub(q,p);b=sub(r,p);X=(dot(q,q)-dot(p,p))/2;Y=(dot(r,r)-dot(p,p))/2;D=det(a,b);assert D
  c=((X*b[1]-a[1]*Y)/D,(a[0]*Y-X*b[0])/D);r2=dot(sub(p,c),sub(p,c));v=[dot(sub(x,c),sub(x,c))-r2 for x in P]
  if min(v)>=0:C.add((tuple(k for k,t in enumerate(v)if not t),c))
 return sorted(C)
def I_gradient(P,i,j):
 p,q=P[i],P[j];m=tuple((x+y)/2 for x,y in zip(p,q));u=tuple((x-y)/2 for x,y in zip(p,q));v=(-u[1],u[0]);L=[];U=[]
 for k,x in enumerate(P):
  if k in (i,j):continue
  X=sub(x,m);y=det(u,X);z=(dot(u,u)-dot(X,X))/y
  (L if y>0 else U).append(z)
 if L and U and max(L)==min(U):
  c=max(L);return (2*u[0]+c*v[0],2*u[1]+c*v[1]) # gradient at p
 return None
def gauss_aff(x,u):
 # value of (x^TQx-u^TQu) for normalized disk coordinates X,Y, trace Q=1.
 return ((dot(x,x)-dot(u,u))/2,(x[0]**2-x[1]**2-u[0]**2+u[1]**2)/2,x[0]*x[1]-u[0]*u[1])
def obstruction(P):
 B=None
 for a,b in combinations(range(len(P)),2):
  p,q=P[a],P[b];m=tuple((x+y)/2 for x,y in zip(p,q));u=tuple((x-y)/2 for x,y in zip(p,q));L=[];U=[]
  for k,x in enumerate(P):
   if k in (a,b):continue
   X=sub(x,m);y=det(u,X);assert y
   (L if y>0 else U).append((k,y,gauss_aff(X,u)))
  for i,y,aa in L:
   for j,z,bb in U:
    t=-z/(y-z);w=y/(y-z);c,x,y0=tuple(t*h+w*v for h,v in zip(aa,bb))
    if c>=0:continue
    den=abs(x)+abs(y0)
    R=F(1)if den==0 else min(F(1),-c/(2*den))
    assert R>0 and c+R*den<0
    if B is None or R>B[0]:B=(R,a,b,i,j,(c,x,y0))
 return B
def check(data):
 P=[tuple(map(F,p))for p in data['base']];assert gp(P);C=weak_circle_cells(P);n=len(P)
 E={e for t,c in C for e in combinations(t,2)};assert len(E)==n*(n-1)//2
 centers=data['centers'];base_controls=0
 if data['kind']=='annulus':
  assert sorted(len(t)for t,c in C)==[3,4,4,4]
  for i in centers:
   N=[I_gradient(P,i,j)for j in range(n)if j!=i];N=[x for x in N if x is not None]
   assert len(N)==2 and det(*N)!=0
   base_controls+=1
 elif data['kind']=='apex':
  i=centers[0];assert max(len(t)for t,c in C if i in t)<=3 and n-1>=5
  base_controls+=1
 count=0;minR=None;obs=[]
 for item in data['splits']:
  i,d0,delta=item;d0=tuple(map(F,d0));delta=F(delta);a=P[i];V=P[:i]+[tuple(x-delta*y for x,y in zip(a,d0)),tuple(x+delta*y for x,y in zip(a,d0))]+P[i+1:];assert gp(V)
  B=obstruction(V);assert B is not None
  R,a,b,l,r,(c,x,y)=B;minR=R if minR is None else min(minR,R)
  obs.append([str(R),a,b,l,r]);count+=1
 return {'name':data['name'],'base_sites':n,'base_controls':base_controls,'splits':count,'min_radius':str(minR),'min_radius_display':float(minR),'obstruction_summary':obs}

def circle(t):t=F(t);return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def make(name,P,kind,centers):
 cand=[(1,1),(1,2),(2,1),(1,-1),(2,-1),(1,-2),(3,1),(1,3),(-1,4),(4,-1),(5,2),(2,5)]
 S=[]
 for i in centers:
  selected=0
  for d in cand:
   if any(det(d,sub(x,P[i]))==0 for k,x in enumerate(P)if k!=i):continue
   checkall=[]
   for t in ['1/100000','1/10000000','1/1000000000']:
    delta=F(t);a=P[i];V=P[:i]+[tuple(x-delta*y for x,y in zip(a,d)),tuple(x+delta*y for x,y in zip(a,d))]+P[i+1:]
    if not gp(V):break
    checkall.append([i,list(d),t])
   if len(checkall)==3:S.extend(checkall);selected+=1
   if selected==6:break
  assert selected>=4
 return {'name':name,'kind':kind,'base':[[str(x)for x in p]for p in P],'centers':centers,'splits':S}
outer=[(F(1),F(0)),(F(-3,5),F(4,5)),(F(-3,5),F(-4,5))];P=outer+[tuple(F(1,3)*x for x in p)for p in outer]
banks=[make('annulus-all-six',P,'annulus',list(range(6)))]
for s in [6,8,10]:
 P=[circle(F(2*i+1-s,4*s))for i in range(s)]+[(F(10+s),F(1,113))]
 banks.append(make('apex-'+str(s+1),P,'apex',[s]))
for d in banks:
 r=check(d);print('CHECK',json.dumps(r,separators=(',',':')),flush=True);print('STOCK',json.dumps(d,separators=(',',':')),flush=True)
