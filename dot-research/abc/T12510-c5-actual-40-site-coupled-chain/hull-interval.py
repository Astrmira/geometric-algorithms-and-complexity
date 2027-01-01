from fractions import Fraction as F
from math import isqrt
import json
S=10**70
class I:
 def __init__(self,a,b=None,raw=False):
  if raw:self.lo,self.hi=int(a),int(b)
  else:
   a=F(a);b=F(a if b is None else b)
   self.lo=a.numerator*S//a.denominator
   self.hi=-((-b.numerator*S)//b.denominator)
 def __add__(x,y):
  if not isinstance(y,I):y=I(y)
  return I(x.lo+y.lo,x.hi+y.hi,True)
 __radd__=__add__
 def __neg__(x):return I(-x.hi,-x.lo,True)
 def __sub__(x,y):return x+-y if isinstance(y,I) else x+-I(y)
 def __rsub__(x,y):return I(y)+-x
 def __mul__(x,y):
  if not isinstance(y,I):y=I(y)
  q=[a*b for a in (x.lo,x.hi) for b in (y.lo,y.hi)]
  return I(min(q)//S,-((-max(q))//S),True)
 __rmul__=__mul__
 def __truediv__(x,y):
  if not isinstance(y,I):y=I(y)
  assert y.lo*y.hi>0
  q=[F(S*a,b) for a in (x.lo,x.hi) for b in (y.lo,y.hi)]
  a,b=min(q),max(q)
  return I(a.numerator//a.denominator,-((-b.numerator)//b.denominator),True)
 def sqrt(x):
  assert x.lo>=0
  return I(isqrt(x.lo*S),isqrt(x.hi*S)+1,True)
 def frac(x):return (F(x.lo,S),F(x.hi,S))
 def str(x):return [str(F(x.lo,S)),str(F(x.hi,S))]
 def small(x,m=12):
  p=10**m
  lo=x.lo*p//S;hi=-((-x.hi*p)//S)
  return [str(F(lo,p)),str(F(hi,p))]
def atan_small(x,K=100):
 s=F(0)
 for j in range(K):s+=(-1)**j*x**(2*j+1)/(2*j+1)
 err=x**(2*K+1)/(2*K+1)
 return I(min(s,s+(-1)**K*err),max(s,s+(-1)**K*err))
PI=16*atan_small(F(1,5))-4*atan_small(F(1,239))
assert PI.lo>3*S and PI.hi<4*S
# Taylor with Lagrange bound <= x^(2K)/(2K)!. Interval multiplication outward.
def cos(x,K=60):
 y=x*x;t=I(1);s=t
 for j in range(1,K):
  t=-t*y/(2*j*(2*j-1));s=s+t
 t=-t*y/(2*K*(2*K-1));err=max(abs(t.lo),abs(t.hi))
 return I(s.lo-err,s.hi+err,True)

import sys,itertools as it
def sin(x,K=60):
 y=x*x;t=x;s=t
 for j in range(1,K):
  t=-t*y/(2*j*(2*j+1));s=s+t
 t=-t*y/(2*K*(2*K+1));err=max(abs(t.lo),abs(t.hi))
 return I(s.lo-err,s.hi+err,True)
def dot(a,b):return sum((x*y for x,y in zip(a,b)),I(0))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def d3(a,b,c):return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def orth(rows):return tuple(((-1)**j)*d3(*[r[:j]+r[j+1:] for r in rows]) for j in range(4))
def sign(x):assert x.lo>0 or x.hi<0;return 1 if x.lo>0 else -1
def abslower(x):return min(abs(x.lo),abs(x.hi))
N=7;k=2;u=1;v=3
Q=[cos(2*PI*min(j,N-j)/N) for j in range(N)];Q[0]=I(1)
R=[sin(2*PI*(j if j<=N//2 else j-N)/N) for j in range(N)];R[0]=I(0)
a=F(48,73);b=F(55,73)
def ip(j):return a*a*Q[j%N]+b*b*Q[k*j%N]
G11=2*(1-ip(u));G22=2*(1-ip(v));G12=1-ip(u)-ip(v)+ip(u-v);D=G11*G22-G12*G12
s=(G11*G22-G12*G22)/(2*D);t=(G11*G22-G12*G11)/(2*D);al=[1-s-t,s,t]
rho2=al[0]+al[1]*ip(u)+al[2]*ip(v);rho=rho2.sqrt()
C=[(a*Q[j],a*R[j],b*Q[k*j%N],b*R[k*j%N]) for j in range(N)]
T=[(j,(j+u)%N,(j+v)%N) for j in range(N)]+[((j+u+v)%N,(j+v)%N,(j+u)%N) for j in range(N)]
P=[tuple(sum((w*C[i][q] for w,i in zip(al,t)),I(0)) for q in range(4)) for t in T]

import itertools as it,sys
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(t,a):return tuple(t*x for x in a)
def cross(a,b):return tuple(a[(j+1)%3]*b[(j+2)%3]-a[(j+2)%3]*b[(j+1)%3] for j in range(3))
w=sub(P[0],(I(0),I(0),I(0),rho));den=dot(w,w);assert den.lo>0
def H(x):return sub(x,mul(2*dot(w,x)/den,w))
CC=[H(x) for x in C];PP=[H(x) for x in P]
X=[mul(I(1)/(rho-x[3]),x[:3]) for x in PP[1:]];assert all(dot(x,x).hi<25*S for x in X)
W=cross(CC[0][:3],CC[1][:3]);assert dot(W,W).lo>F(16,25)*S
shared={0,1,3};others=set(range(7))-shared
corners=[j for j,t in enumerate(T) if j and len(shared&set(t))==2];assert corners==[7,11,13]
zbar=tuple(sum((X[j-1][k] for j in corners),I(0))/3 for k in range(3))
eps=(I(F(1,1000)),I(F(2,1000)),I(F(3,1000)));zbase=add(zbar,eps);assert dot(zbase,zbase).hi<4*S
for i in shared:
 assert CC[i][3].lo<=rho.hi and CC[i][3].hi>=rho.lo
 assert dot(CC[i][:3],W).lo<=0<=dot(CC[i][:3],W).hi
 assert (rho-dot(CC[i][:3],zbase)).lo>0
for i in others:assert (rho-CC[i][3]).lo>F(1,4)*S # finite centers & radii <4
L=mul(100,W);Y=X+[add(x,L) for x in X]
z=sub(zbase,L)
# Actual chosen generalized inequalities: shared exterior planes and nonshared empty balls.
selected={}
for i in range(7):
 ids=[j-1 for j,t in enumerate(T) if j and i in t]
 if i in shared:
  f=tuple(ids+[j+13 for j in ids]+[26]);selected[f]=i
  # all finite noncontacts strictly outside plane and pole outside
  for j,x in enumerate(Y):
   if j not in f:assert (rho-dot(CC[i][:3],x)).lo>0
  assert (rho-dot(CC[i][:3],z)).lo>0
 else:
  gamma=CC[i][3]-rho;c=mul(-I(1)/gamma,CC[i][:3]);rad2=(1-rho*rho)/(gamma*gamma)
  for start,shift in [(0,(I(0),I(0),I(0))),(13,L)]:
   f=tuple(j+start for j in ids);selected[f]=i
   cen=add(c,shift)
   for j,x in enumerate(Y):
    if j not in f:assert (dot(sub(x,cen),sub(x,cen))-rad2).lo>0
   assert (dot(sub(z,cen),sub(z,cen))-rad2).lo>0
assert len(selected)==11
def sphere(x):
 d=dot(x,x);return tuple(v/(1+d) for v in (*mul(2,x),d-1))

B=[sphere(x) for x in Y]+[(I(0),I(0),I(0),I(1))]
N0=(I(0),I(0),I(0),I(1))
spec=[]
for i in range(7):
 ids=[j-1 for j,t in enumerate(T) if j and i in t]
 if i in shared:
  spec.append(((*CC[i][:3],rho),rho,tuple(ids+[j+13 for j in ids]+[26]),0,i))
 else:
  gamma=CC[i][3]-rho;c=mul(-I(1)/gamma,CC[i][:3]);rad2=(1-rho*rho)/(gamma*gamma)
  for block,start,shift in [(0,0,(I(0),I(0),I(0))),(1,13,L)]:
   cen=add(c,shift);d=dot(cen,cen)-rad2
   spec.append(((*mul(2,cen),d-1),d+1,tuple(j+start for j in ids),block,i))
port=7;w2=sub(B[port],N0);den2=dot(w2,w2);assert den2.lo>0
def H2(x):return sub(x,mul(2*dot(w2,x)/den2,w2))
C2=[H2(x) for x in CC]
oldids=[j for j in range(27) if j!=port];map0=lambda j:26 if j==0 else j-1
ix={j:k for k,j in enumerate(oldids)};ix[port]=39
Q2={}
for j in oldids:
 q=H2(B[j]);assert (1-q[3]).lo>0
 Q2[j]=mul(I(1)/(1-q[3]),q[:3])
assert all(dot(y,y).hi<25*S for y in Q2.values())
W2=cross(C2[2][:3],C2[4][:3]);assert dot(W2,W2).lo>F(1,25)*S
shared2=set(T[8]);assert shared2=={2,4,5}
for i in shared2:
 assert dot(W2,C2[i][:3]).lo<=0<=dot(W2,C2[i][:3]).hi
zbar2=tuple(sum((Q2[map0(j)][k] for j in (1,2,4)),I(0))/3 for k in range(3))
zbase2=add(zbar2,eps)
assert dot(zbase2,zbase2).hi<9*S
for i in shared2:assert (rho-dot(C2[i][:3],zbase2)).lo>0
shift2=mul(100,W2);z2=sub(zbase2,shift2)
newids=[j for j in range(14) if j!=8];ix3={j:26+k for k,j in enumerate(newids)};ix3[8]=39
B3=[sphere(Q2[j]) for j in oldids]+[sphere(add(Q2[map0(j)],shift2)) for j in newids]+[N0,sphere(z2)]
selected={};outside=0;contact=0;finiteball=0
def verify(n,d,f):
 global outside,contact
 for j,u in enumerate(B3):
  v=d-dot(n,u)
  if j not in f:
   assert v.lo>0,(f,j,v.small())
   outside+=1
  else:
   assert v.lo<=0<=v.hi
   contact+=1
 selected[tuple(sorted(f))]=1
for n,d,labels,block,i in spec:
 n2=H2(n);g=n2[3]-d;f=[ix[j] for j in labels]
 if port in labels:
  assert block==0 and i in shared2 and g.lo<=0<=g.hi
  f.extend(ix3[j] for j in newids if i in T[j])
 else:
  assert g.hi<0
  bb=mul(-I(1)/g,n2[:3]);r2=(dot(n2,n2)-d*d)/(g*g)
  assert r2.lo>0 and r2.hi<16*S and dot(bb,bb).hi<16*S
  finiteball+=1
 verify(n2,d,f)
for i in sorted(set(range(7))-shared2):
 n2=C2[i];g=n2[3]-rho;assert g.hi<0
 bb=mul(-I(1)/g,n2[:3]);r2=(1-rho*rho)/(g*g)
 assert r2.lo>0 and r2.hi<16*S and dot(bb,bb).hi<16*S
 cen=add(bb,shift2);d=dot(cen,cen)-r2
 verify((*mul(2,cen),d-1),d+1,[ix3[j] for j in newids if i in T[j]])
assert len(selected)==15 and finiteball==8 and contact==120
B=B3
inp=json.loads(sys.stdin.read());tet=[tuple(f) for f in inp["tetra"]];non=[tuple(f) for f in inp["selected"]]
assert len(tet)==94 and len(set(tet))==94 and set(non)==set(selected)
Faces=tet+non;Ridges={};checks=[0,0,0];mins=[None,None,None]
for f in Faces:
 n=orth([sub(B[j],B[f[0]]) for j in f[1:4]])
 signs=[];typ=0 if len(f)==4 else 1
 for j in range(len(B)):
  if j in f:continue
  x=dot(n,sub(B[j],B[f[0]]));signs.append(sign(x));m=abslower(x);mins[typ]=m if mins[typ] is None else min(m,mins[typ]);checks[typ]+=1
 assert len(set(signs))==1
 if len(f)==4:Ridges[f]=set(it.combinations(f,3));continue
 rr=[]
 for t in it.combinations(f,3):
  aa,bb,cc=t;w0=orth([sub(B[bb],B[aa]),sub(B[cc],B[aa]),n]);h=[]
  for j in f:
   if j in t:continue
   x=dot(w0,sub(B[j],B[aa]));h.append(sign(x));m=abslower(x);mins[2]=m if mins[2] is None else min(m,mins[2]);checks[2]+=1
  if len(set(h))==1:rr.append(t)
 assert len(rr)==2*len(f)-4;Ridges[f]=set(rr)
ad={}
for f,rr in Ridges.items():
 for t in rr:ad.setdefault(t,[]).append(f)
assert all(len(x)==2 for x in ad.values())
g={f:set() for f in Faces}
for a,b in ad.values():g[a].add(b);g[b].add(a)
seen={Faces[0]};q=[Faces[0]]
for f in q:
 for a in g[f]:
  if a not in seen:seen.add(a);q.append(a)
assert len(seen)==len(Faces)
edges={e for t in ad for e in it.combinations(t,2)}
print(json.dumps({"stock":40,"full_f_vector":[len(B),len(edges),len(ad),len(Faces)],"tetra":len(tet),"six":sum(len(x)==6 for x in non),"eleven":sum(len(x)==11 for x in non),"pole_facets":sum(40 in f for f in tet),"support_checks":checks,"min_determinant_bounds":[str(F(x,S)) for x in mins],"strict_cross_ball_and_pole_checks":True,"shared_plane_gaps":True,"second_axis_norm_gt_1_5":True,"selected_outside_checks":outside,"selected_contact_checks":contact,"finite_site_norm_lt_5":True,"finite_ball_center_and_radius_lt_4":True,"dual_connected":True},sort_keys=True))
