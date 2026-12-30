#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations
from math import comb
from sympy import Poly,Symbol,Rational
import random
X=Symbol('x')
def sq(x):return x*x
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def sc(a,t):return tuple(t*x for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def pa(a,b):
 z=[F(0)]*max(len(a),len(b))
 for i,x in enumerate(a):z[i]+=x
 for i,x in enumerate(b):z[i]+=x
 return z
def ps(a,k):return [k*x for x in a]
def px(a,b):
 z=[F(0)]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):z[i+j]+=x*y
 return z
def pe(a,t):
 s=F(0)
 for x in a[::-1]:s=s*t+x
 return s
def qcurve(t,A,B,eta,t0):
 r=1+eta*(t-t0)**3;den=1+t*t
 return r*A*(1-t*t)/den,r*B*2*t/den
def edgepoly(d,a,b):
 u,v=d;return [a*u*u+b*v*v,2*(a-b)*u*v,b*u*u+a*v*v]
def hpoly(P,a,b):
 x,y,z=P;u=sub(y,x);v=sub(z,y);w=sub(x,z);det=cross(u,v)
 assert det!=0
 H=px(px(edgepoly(u,a,b),edgepoly(v,a,b)),edgepoly(w,a,b))
 return pa(H,ps([1,0,3,0,3,0,1],-4*a*b*det*det))
def sp(a):return Poly.from_list([Rational(x.numerator,x.denominator) for x in a[::-1]],X,domain='QQ')
def fp(x):return F(int(x.p),int(x.q))
def bez(p,q):
 s,t,h=p.gcdex(q)
 if h.degree()!=0:return None
 assert s*p+t*q==h
 a=fp(h.LC())
 v=sum(abs(fp(z)/a) for z in s.all_coeffs()+t.all_coeffs())
 return v
def Qnum(a,b):
 return ([a,F(0),b],[F(0),a-b,F(0)],[b,F(0),a])
def qform_poly(p,Q):
 a,b,c=Q;x,y=p;return pa(pa(ps(a,x*x),ps(b,2*x*y)),ps(c,y*y))
def thru(P,Q):
 x,y,z=P;u=sub(y,x);v=sub(z,x);D=cross(u,v)
 p0=qform_poly(x,Q);L1=ps(pa(qform_poly(y,Q),ps(p0,-1)),F(1,2));L2=ps(pa(qform_poly(z,Q),ps(p0,-1)),F(1,2))
 kx=ps(pa(ps(L1,v[1]),ps(L2,-u[1])),1/D)
 ky=ps(pa(ps(L2,u[0]),ps(L1,-v[0])),1/D)
 c0=pa(ps(p0,-1),ps(pa(ps(kx,x[0]),ps(ky,x[1])),2))
 # score numerator in orientation tan variable; actual squared radius is
 # circumradius of these three points, exactly 1 at the H root.
 def score(z0):
  return pa(pa(qform_poly(z0,Q),ps(pa(ps(kx,z0[0]),ps(ky,z0[1])),-2)),c0)
 a,b,c=Q;cx=pa(px(c,kx),ps(px(b,ky),-1));cy=pa(px(a,ky),ps(px(b,kx),-1))
 return score,(cx,cy)
def interval_poly(poly,lo,hi):
 mid=(lo+hi)/2;rad=(hi-lo)/2;M=max(abs(lo),abs(hi));L=sum(i*abs(x)*M**(i-1) for i,x in enumerate(poly) if i)
 v=pe(poly,mid);return v-rad*L,v+rad*L
def near_pose(C,a,b,lo,hi):
 if max(abs(lo),abs(hi))>F(1,20):return False
 for P in C:
  l,u=interval_poly(P,lo,hi)
  if max(abs(l),abs(u))>=a*b*F(1,20):return False
 return True
def dyadic_below(x):
 k=max(1,x.denominator.bit_length()-x.numerator.bit_length())
 while F(1,2**k)>=x:k+=1
 return k,F(1,2**k)
def true_radius(P,Q,t):
 a,b,c=Q;M=((pe(a,t)/(1+t*t),pe(b,t)/(1+t*t)),(pe(b,t)/(1+t*t),pe(c,t)/(1+t*t)))
 u=sub(P[1],P[0]);v=sub(P[2],P[1]);w=sub(P[0],P[2])
 d=M[0][0]*M[1][1]-M[0][1]**2
 return dot(u,tuple(dot(r,u) for r in M))*dot(v,tuple(dot(r,v) for r in M))*dot(w,tuple(dot(r,w) for r in M))/(4*d*cross(u,v)**2)


from math import isqrt
def mat(a,b,t):
 Q=Qnum(a,b);z=1+t*t
 return ((pe(Q[0],t)/z,pe(Q[1],t)/z),(pe(Q[1],t)/z,pe(Q[2],t)/z))
def mv(Q,p):return tuple(dot(r,p) for r in Q)
def qf(Q,p):return dot(p,mv(Q,p))
def sgn(z):return (z>0)-(z<0)
def algebraic_sign(a,b,h):
 if not a:return sgn(b)
 if not b:return sgn(a)
 if sgn(a)==sgn(b):return sgn(a)
 d=a*a-b*b*h
 return sgn(a)*sgn(d)
def mask(Q,P,c):
 vals=[qf(Q,sub(c,x))-1 for x in P]
 assert all(vals)
 return tuple(z<0 for z in vals)
def inv2(M,z):
 d=cross(M[0],M[1]);assert d
 return ((M[1][1]*z[0]-M[0][1]*z[1])/d,(M[0][0]*z[1]-M[1][0]*z[0])/d)
def sqrtfloor(w,k):
 return F(isqrt((w.numerator<<(2*k))//w.denominator),1<<k)
def upper_face(Q,P,verify):
 n=len(P);M=set();roots=0;cert=0
 empty=tuple([False]*n)
 far=(F(1000),F(1000))
 assert mask(Q,P,far)==empty;M.add(empty);cert+=1
 pairdeg=[0]*n;witness={}
 for i,j in combinations(range(n),2):
  p,q=P[i],P[j];d=sub(q,p);s=qf(Q,d)
  assert s>0 and s!=4
  if s>4:continue
  pairdeg[i]+=1;pairdeg[j]+=1
  m=sc(add(p,q),F(1,2));w=mv(Q,d);v=(-w[1],w[0])
  R=(1-s/4)/qf(Q,v);assert R>0 and dot(d,mv(Q,v))==0
  for sig in (1,-1):
   fixed=[]
   for k,z in enumerate(P):
    if k in (i,j):fixed.append(False);continue
    u=sub(m,z);AA=qf(Q,u)+R*qf(Q,v)-1;BB=2*sig*dot(u,mv(Q,v))
    ss=algebraic_sign(AA,BB,R);assert ss
    fixed.append(ss<0)
   for bi,bj in product2:
    T=fixed[:];T[i]=bi;T[j]=bj;T=tuple(T);M.add(T);roots+=1
    if T not in witness:witness[T]=(i,j,bi,bj,m,v,R,sig)
 for i,d in enumerate(pairdeg):
  if not d:
   T=tuple(j==i for j in range(n));assert mask(Q,P,P[i])==T;M.add(T);cert+=1
 if verify:
  for T,(i,j,bi,bj,m,v,R,sig) in witness.items():
   sg=(-1 if bi else 1,-1 if bj else 1)
   for k in range(4,2000,4):
    c0=add(m,sc(v,sig*sqrtfloor(R,3*k+20)))
    J=[sc(mv(Q,sub(c0,P[u])),2) for u in (i,j)]
    if not cross(*J):continue
    dv=inv2(J,sg);c=add(c0,sc(dv,F(1,2**k)))
    vals=[qf(Q,sub(c,z))-1 for z in P]
    if all(vals) and tuple(z<0 for z in vals)==T:break
   else:raise AssertionError
   cert+=1
 return M,roots,cert
product2=((False,False),(False,True),(True,False),(True,True))
rng=random.Random(432019)
all_cells=all_masks=all_cert=all_pairs=all_walls=all_changes=0
for n,A,B in ((6,F(3),F(2)),(7,F(4),F(3,2)),(8,F(11,4),F(5,4))):
 a=1/A**2;b=1/B**2
 for trial in range(100):
  P=[]
  while len(P)<n:
   p=(F(rng.randrange(-40,41),10),F(rng.randrange(-40,41),10))
   if p in P or any(cross(sub(q,u),sub(p,u))==0 for u,q in combinations(P,2)):continue
   P.append(p)
  H=[]
  for i,j in combinations(range(n),2):
   z=pa(edgepoly(sub(P[j],P[i]),a,b),[-F(4),F(0),-F(4)])
   H.append(z)
  H += [hpoly([P[i] for i in I],a,b) for I in combinations(range(n),3)]
  # Generic bank without vertical-axis wall or coincident wall times.
  if not all(z[-1]!=0 for z in H):continue
  R=[];simple=True;np=nt=0
  for j,z in enumerate(H):
   for (l,h),mult in sp(z).intervals(eps=Rational(1,2**60)):
    if mult!=1:simple=False;break
    R.append((fp(l),fp(h),j))
    if j<comb(n,2):np+=1
    else:nt+=1
   if not simple:break
  if not simple or not R:continue
  R.sort(key=lambda r:(r[0]+r[1])/2)
  if not all(P0[1]<P1[0] for P0,P1 in zip(R,R[1:])):continue
  break
 else:raise AssertionError
 cells=[(R[0][0]-1,R[0][0]-2)]
 for L,R0 in zip(R,R[1:]):
  lo=L[1];hi=R0[0];assert lo<hi;cells.append(((2*lo+hi)/3,(lo+2*hi)/3))
 cells.append((R[-1][1]+1,R[-1][1]+2))
 banks=[];local_cert=local_pairs=0
 for t,u in cells:
  Q=mat(a,b,t);Qc=mat(a,b,u)
  assert all(pe(z,t)!=0 and pe(z,u)!=0 for z in H)
  S,r,w=upper_face(Q,P,True);SS,rr,ww=upper_face(Qc,P,False)
  assert S==SS
  banks.append(S);local_cert+=w;local_pairs+=r+rr
 assert banks[0]==banks[-1]
 changes=sum(a!=b for a,b in zip(banks,banks[1:]))
 U=set().union(*banks)
 all_cells+=len(cells);all_masks+=len(U);all_cert+=local_cert;all_pairs+=local_pairs;all_walls+=len(R);all_changes+=changes
 print("stock",n,"actual semiaxes",A,B,"pair tangencies",np,"triple circumradius walls",nt,"projective cells",len(cells)-1,"actual changes",changes,"full trace masks",len(U),"rational center witnesses",local_cert,flush=True)
print("exact wall count",all_walls,"affine chart cell banks tested twice",all_cells,"distinct full-mask inventories sum",all_masks,"actual changed wall count",all_changes,"algebraic pair neighborhood masks checked",all_pairs,"strict rational center witnesses",all_cert)
print("PASS exact cubic fixed-size ellipse full-orientation wall palette")
