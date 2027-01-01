import sys,json,time,itertools,math
from functools import cmp_to_key
from fractions import Fraction as F
from collections import defaultdict,Counter
from core import setup,realize,orient
def line(p,q):
 x,y=p;u,v=q
 a,b,c=y-v,u-x,x*v-y*u;d=math.gcd(math.gcd(a,b),c)
 return a//d,b//d,c//d
def cross(l,m):
 a,b,c=l;d,e,f=m;X,Y,Z=b*f-c*e,c*d-a*f,a*e-b*d
 if not Z:return None
 if Z<0:X,Y,Z=-X,-Y,-Z
 g=math.gcd(math.gcd(X,Y),Z);return X//g,Y//g,Z//g
def hull_ids(S,J):
 A=sorted(J,key=lambda i:S[i])
 def chain(A):
  R=[]
  for i in A:
   while len(R)>=2 and orient(S[R[-2]],S[R[-1]],S[i])<=0:R.pop()
   R.append(i)
  return R
 return chain(A)[:-1]+chain(A[::-1])[:-1]
def cmp(a,b):
 def side(x):return 0 if x[1]>0 or x[1]==0 and x[0]>0 else 1
 s,t=side(a),side(b)
 if s!=t:return s-t
 d=a[0]*b[1]-a[1]*b[0]
 return -(d>0)+(d<0)
def enumerate_insert(H,Q,required):
 S=H+Q;n=len(S);N=n-6
 pairs=list(itertools.combinations(range(n),2));I={p:i for i,p in enumerate(pairs)}
 L=[line(S[i],S[j])for i,j in pairs]
 V=defaultdict(set)
 for i,j in itertools.combinations(range(len(L)),2):
  v=cross(L[i],L[j])
  if v is not None:V[v].update((i,j))
 def poly(J):
  mask=w=0
  for i,j in zip(J,J[1:]+J[:1]):
   bit=1<<I[min(i,j),max(i,j)];mask|=bit
   if i<j:w|=bit
  return mask,w
 hulls=[]
 for J in itertools.combinations(range(n),6):
  A=hull_ids(S,J)
  if len(A)==6:hulls.append(poly(A))
 hm,hw=poly(list(range(6)))
 def inside(m):return ((m^hw)&hm)==0
 def gate(m):
  for p in range(6,n):
   # oriented (H_h,p,new) sign; opposite of (p,H_h,new)
   # equals orient(p,new,H_h) via cyclic orientation.
   z=[bool(m>>I[h,p]&1)for h in range(6)]
   if z[0]==z[3]or sum(z)not in (2,3,4):return False
  return True
 vis=set();stat=Counter();best=-1;out=[];t0=time.monotonic()
 for (X,Y,Z),inc in V.items():
  vals=[a*X+b*Y+c*Z for a,b,c in L]
  assert set(i for i,s in enumerate(vals)if not s)==inc
  pos=sum(1<<i for i,s in enumerate(vals)if s>0)
  rays=[]
  for i in inc:
   a,b,_=L[i];d=b,-a;rays.extend((d,(-d[0],-d[1])))
  rays.sort(key=cmp_to_key(cmp))
  for u,v in zip(rays,rays[1:]+rays[:1]):
   dx,dy=u[0]+v[0],u[1]+v[1]
   assert u[0]*v[1]-u[1]*v[0]>0
   m=pos
   for i in inc:
    a,b,_=L[i];w=a*dx+b*dy;assert w
    if w>0:m|=1<<i
   if m in vis:continue
   vis.add(m);stat['cells']+=1
   if not inside(m):continue
   stat['inside']+=1
   if not gate(m):continue
   stat['gate']+=1
   if any(((m^w)&p).bit_count()==1 for p,w in hulls):continue
   stat['safe']+=1
   e=F(1)
   for (a,b,c),s in zip(L,vals):
    w=Z*(a*dx+b*dy)
    if s and w:e=min(e,F(abs(s),2*abs(w)))
   x=F(X,Z)+e*dx;y=F(Y,Z)+e*dy;dd=math.lcm(x.denominator,y.denominator)
   H1=[(a*dd,b*dd)for a,b in H];Q1=[(a*dd,b*dd)for a,b in Q]+[(int(x*dd),int(y*dd))]
   assert all((orient(H1[i]if i<6 else Q1[i-6],H1[j]if j<6 else Q1[j-6],Q1[-1])>0)==bool(m>>k&1)for k,(i,j)in enumerate(pairs))
   R=setup(H1,Q1)
   forced=set(R[-1][0]['un'])&set(R[-1][1]['un'])
   assert set(required)<=forced
   labels=realize(H1,Q1,R,required);assert labels is not None
   assert sum(1 for x in range(len(Q1)) if x not in required)==len(Q1)-len(required)
   stat['minbad_'+str(len(required))]+=1
 print('DONE',n+1,'lines',len(L),'vertices',len(V),'convex6',len(hulls),dict(stat),'elapsed',round(time.monotonic()-t0,2),flush=True)
 return stat,out
