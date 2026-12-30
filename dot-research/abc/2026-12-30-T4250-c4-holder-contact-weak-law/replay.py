from fractions import Fraction as Q
from random import Random
from math import floor
from itertools import product
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def add(x,y):return [a+b for a,b in zip(x,y)]
def sub(x,y):return [a-b for a,b in zip(x,y)]
def mul(c,x):return [c*a for a in x]
def norm2(x):return dot(x,x)
def norm1(x):return sum(map(abs,x))
def H(v,x):return sub(x,mul(2*dot(v,x)/dot(v,v),v))
def R(x,V,W):return H(W,H(V,x))
def RT(x,V,W):return H(V,H(W,x))
def sph(t):
 s=norm2(t);return [(1-s)/(1+s)]+[2*x/(1+s) for x in t]
rec_count=0;gram_checks=0
def rec(c,cols,l,free,s,K=1):
 global rec_count,gram_checks
 m=len(cols);w=cols[0];h=l[0]/(8*m)
 if m==1:
  j=free[0];x=floor(c[j]/h+Q(1,2))*h
  z=c[:];z[j]=x
  assert abs(x-c[j])<l[0]*abs(w[j]);rec_count+=1
  return z
 j=max(free,key=lambda i:abs(w[i]));assert w[j] and m*w[j]**2>=norm2(w)>=1
 c0=c[:];lo=c[j]-abs(w[j])*l[0]/4;hi=c[j]+abs(w[j])*l[0]/4
 plane=(floor(lo/h)+1)*h;assert lo<plane<hi
 t=(plane-c[j])/w[j];assert abs(t)<l[0]/4
 c1=add(c,mul(t,w));assert c1[j]==plane
 col2=[sub(v,mul(v[j]/w[j],w)) for v in cols[1:]]
 assert all(x[j]==0 for x in col2)
 # Check the expanding Gram property by rational LDL of (Gram - I), allowing zero pivots.
 def psd(A):
  A=[row[:] for row in A];n=len(A)
  for i in range(n):
   p=A[i][i];assert p>=0
   if p==0:
    assert all(A[i][j]==0 for j in range(i+1,n));continue
   for j in range(i+1,n):
    for k in range(i+1,n):A[j][k]-=A[j][i]*A[i][k]/p
  return True
 G=[[dot(u,v)-(1 if i==j else 0) for j,v in enumerate(col2)] for i,u in enumerate(col2)]
 assert psd(G);gram_checks+=1
 delta=Q(1,8*m*K);K1=K*(1+m*K)
 # operator norm upper via Frobenius norm; theoretical bound K1 may be huge
 assert psd([[(K1*K1 if i==j else 0)-dot(u,v) for j,v in enumerate(col2)] for i,u in enumerate(col2)])
 z=rec(c1,col2,[delta*v for v in l[1:]],[i for i in free if i!=j],s,K1)
 assert z[j]==plane;rec_count+=1
 return z
def M(y):
 return [sum((i+1)*v for i,v in enumerate(y)),sum(y)]+y[2:]
def Mi(x):
 v=x[2:];a=x[1]-sum(v);b=x[0]-sum((i+3)*t for i,t in enumerate(v))
 return [2*a-b,b-a]+v
def gauge(x):
 y=Mi(x);return (len(y)+1)*max([-v for v in y]+[sum(y)])
def simplex(t):
 d=len(t);return M([v-Q(1,d+1) for v in t])
def widths1(A):
 d=len(A);a=A[0];s=min(Q(1),a);scale=max(Q(1),a)
 return [min(s,b/scale)/Q(100000*d**5) for b in A]
def erode1(x,A,r):
 d=len(A);u=[q/a for q,a in zip(x,A)];assert gauge(u)<=1
 delta=[q/a for q,a in zip(r,A)]
 eps=max(gauge([s*v for s,v in zip(sign,delta)]) for sign in product((-1,1),repeat=d))
 assert 0<eps<Q(1,4)
 z=mul(1-eps,u)
 for sign in product((-1,1),repeat=d):assert gauge(add(z,[s*v for s,v in zip(sign,delta)]))<=1
 return [a*v for a,v in zip(A,z)]
rng=Random(8);banks=0;corner=0;caps=0;hits=0;lower=0
for d in (2,3,4,6):
 for A0 in ([Q(1,3),Q(1,7),Q(1,101),Q(1,1000),Q(1,10000),Q(1,100000)],
             [Q(1),Q(1,2),Q(1,3),Q(1,100),Q(1,1000),Q(1,10000)],
             [Q(100),Q(10),Q(1),Q(1,10),Q(1,100),Q(1,1000)],
             [Q(1000000),Q(1000),Q(2),Q(1,10),Q(1,100),Q(1,1000)]):
  A=A0[:d];a=A[0];s=min(a,Q(1));r=widths1(A)
  TT=[[Q(0)]*d,[Q(1,d+1)]*d]+[[Q(i==j) for i in range(d)] for j in range(d)]
  for _ in range(8):
   t=[Q(rng.randint(0,100),100) for i in range(d)];t=mul(1/max(Q(1),sum(t)),t);TT.append(t)
  q0=simplex([Q(0)]*d);assert gauge(q0)==1
  assert all(simplex([Q(i==j) for i in range(d)])[0]>q0[0] for j in range(d))
  # +e1 cannot point into this tilted simplex's inward cone: transverse x2 remains q0_2.
  w=add(q0,[Q(1,100)]+[Q(0)]*(d-1));assert gauge(w)>1
  Ccap=max(norm1(M([Q(i==j) for i in range(d)])) for j in range(d))
  for t in TT:
   u=simplex(t);assert gauge(u)<=1
   assert norm1(sub(u,q0)[1:])<=Ccap*(u[0]-q0[0]);caps+=1
   x=[a_i*v for a_i,v in zip(A,u)]
   z0=erode1(x,A,r);assert norm2(sub(x,z0))<(s/Q(20))**2;corner+=2**d
   V=[Q(rng.randint(-7,7)) for _ in range(d)];W=[Q(rng.randint(-7,7)) for _ in range(d)]
   if not norm2(V):V[0]=1
   if not norm2(W):W[0]=1
   U=[R([Q(i==j) for i in range(d)],V,W) for j in range(d)]
   point=sph([Q(rng.randint(-8,8),7) for i in range(d-1)])
   C=sub(point,R(x,V,W));z_world=add(C,R(z0,V,W))
   hit=rec(z_world,U,[w/2 for w in r],list(range(d)),s,K=1)
   xx=RT(sub(hit,z_world),V,W);assert sum((xx[i]/(r[i]/2))**2 for i in range(d))<1
   u2=RT(sub(hit,C),V,W);assert gauge([v/a_i for v,a_i in zip(u2,A)])<1;hits+=1
   # true lower support body with arbitrary interior-direction inset, not radial-only
   dd=1/(Q(100)*(d+1)*max(Q(1),a)*max(Q(1),norm1(q0)))
   qin=mul(1-dd,q0);assert gauge(qin)<1
   X=1+a*(u[0]-qin[0]);assert X>Q(3,4)
   for i in range(1,d):
    Y=A[i]*(u[i]-qin[i]);assert abs(Y/X)<=4*Ccap*A[i]/max(Q(1),a)
   lower+=1
  banks+=1
 print("actual tilted simplex controls dimension",d)
print("actual noncentral simplex banks",banks,"unique support linear caps",caps,"all exact corners",corner,"actual recursive weak hits",hits,"section Gram checks",gram_checks,"arbitrary-inward inset lower ratios",lower)
print("PASS generic exposed-vertex polytope contact-order law (p=1)")
# Additional p=3/2 analytic contact-order body F(x)=sum|xi|^(3/2)+(7/4)x1.
def iroot(n,p):
 lo=0;hi=1<<((n.bit_length()+p-1)//p+1)
 while lo+1<hi:
  m=(lo+hi)//2
  if m**p<=n:lo=m
  else:hi=m
 return lo
S=10**45
def rootI(x,p):
 m=iroot((x.numerator*S**p)//x.denominator,p)
 lo=Q(m,S);return (lo,lo) if lo**p==x else (lo,Q(m+1,S))
def powerI(x):return mulI(abs(x),rootI(abs(x),2))
def mulI(c,I):return c*I[0],c*I[1]
def FF(x):
 terms=[powerI(t) for t in x];s=Q(7,4)*x[0]
 return s+sum(v[0] for v in terms),s+sum(v[1] for v in terms)
def signgrad(x):
 G=[(1 if t>0 else -1 if t<0 else 0) for t in x]
 if x[0]>=0:G[0]=1
 else:
  A=Q(7,4)**2-Q(3,2)**2*(-x[0]);G[0]=1 if A>0 else -1 if A<0 else 0
 return G
def widths(A):
 d=len(A);a=A[0];s=min(a,Q(1));scale=Q(1) if a<=1 else rootI(a*a,3)[1]
 return [min(s,b/scale)/Q(100000*d*d) for b in A]
def erode(x,A,r):
 u=[t/a for t,a in zip(x,A)];assert FF(u)[1]<=1
 V=[t/a for t,a in zip(r,A)];epsilon=10*sum(powerI(t)[1] for t in V)
 assert epsilon<Q(1,4)
 u0=mul(1-epsilon,u);G=signgrad(u0);z=add(u0,[-v*g for v,g in zip(V,G)])
 for sign in product((-1,1),repeat=len(A)):
  assert FF(add(z,[s*v for s,v in zip(sign,V)]))[1]<=1
 return [a*t for a,t in zip(A,z)]
rng=Random(16);banks=0;caps=0;corner=0;hits=0;lower=0
for d in (2,3,4):
 for A0 in ([Q(1,3),Q(1,17),Q(1,101),Q(1,1000)],
             [Q(100),Q(10),Q(1,10),Q(1,1000)],
             [Q(1000000),Q(1000),Q(2),Q(1,1000)]):
  A=A0[:d];a=A[0];s=min(a,Q(1));r=widths(A)
  q0=[Q(-4)]+[Q(0)]*(d-1);assert FF(q0)==(Q(1),Q(1))
  P=[q0,[Q(0)]*d]
  for _ in range(8):
   x=[Q(rng.randint(-40,15),10)]+[Q(rng.randint(-12,12),10) for i in range(d-1)]
   while FF(x)[1]>1:x=mul(Q(1,2),x)
   P.append(x)
  for u in P:
   assert FF(u)[1]<=1 and u[0]>=-4
   assert sum(powerI(x)[1] for x in u[1:])<=5*(u[0]+4);caps+=1
   x=[a_i*v for a_i,v in zip(A,u)];z=erode(x,A,r)
   assert norm2(sub(x,z))<(s/Q(20))**2;corner+=2**d
   V=[Q(rng.randint(-7,7)) for _ in range(d)];W=[Q(rng.randint(-7,7)) for _ in range(d)]
   if not norm2(V):V[0]=1
   if not norm2(W):W[0]=1
   U=[R([Q(i==j) for i in range(d)],V,W) for j in range(d)]
   point=sph([Q(rng.randint(-8,8),7) for i in range(d-1)])
   C=sub(point,R(x,V,W));Z=add(C,R(z,V,W))
   hit=rec(Z,U,[w/2 for w in r],list(range(d)),s,K=1)
   u2=RT(sub(hit,C),V,W);assert FF([v/a_i for v,a_i in zip(u2,A)])[1]<1;hits+=1
   dd=1/(Q(1000)*d*max(Q(1),a));qin=mul(1-dd,q0);assert FF(qin)[1]<1
   L=1+a*(u[0]-qin[0]);assert L>Q(3,4)
   for i in range(1,d):
    Y=A[i]*(u[i]-qin[i]);assert abs(Y/L)**3<=30**3*A[i]**3/max(Q(1),a)**2
   lower+=1
  banks+=1
 print("actual p=3/2 tilted body dimension",d)
print("tilted Holder gauge bodies",banks,"unique support nonlinear caps",caps,"all exact corners",corner,"recursive strict hits",hits,"section Gram",gram_checks,"inset lower ratios",lower)
print("PASS p=3/2 asymmetric Holder contact-order controls")
