
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations as Cmb
import random,math
@lru_cache(None)
def a_small(x):
    assert 0<=x<=F(1,2)
    lo=sum((-1)**j*x**(2*j+1)/(2*j+1) for j in range(24))
    return lo,lo+x**49/49
a,b=a_small(F(1,5));c,d=a_small(F(1,239));D0=10**28
P0=F(((16*a-4*d)*D0).__floor__(),D0);P1=F(((16*b-4*c)*D0).__ceil__(),D0)
@lru_cache(None)
def atan(x):
    if x>1:
        a,b=atan(1/x);return P0/2-b,P1/2-a
    if x>F(1,2):
        a,b=atan((1-x)/(1+x));return P0/4-b,P1/4-a
    return a_small(x)
def angle(m):
    if m<0:a,b=angle(-m);return 1-b,1-a
    a,b=atan(m);return F(1,2)+a/P1,F(1,2)+b/P0


def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(a,s):return tuple(x*s for x in a)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def J(a):return (-a[1],a[0])
def sg(x):return (x>0)-(x<0)
def Iadd(*A):return sum(a for a,b in A),sum(b for a,b in A)
def Imul(A,s):return (s*A[0],s*A[1]) if s>=0 else (s*A[1],s*A[0])
def Iconst(s):return (F(s),F(s))
def theta(v):
 if not v[0]:return Iconst(0)
 return angle(F(v[1],v[0]))
def center(d,e):
 # displacement c from p: (d dot c,e dot c)=(|d|^2/2,|e|^2/2)
 D=det(d,e);A=dot(d,d);B=dot(e,e)
 return (F(A*e[1]-B*d[1],2*D),F(B*d[0]-A*e[0],2*D))
def cmpI(A):
 if A[0]>0:return 1
 if A[1]<0:return -1
 return 0
def sx(i,j,P):
 if P[i][0]!=P[j][0]:return sg(P[j][0]-P[i][0])
 assert {i,j}=={0,1};return 1 if i==0 else -1
def ins(P,i,j,k):
 d,e=sub(P[i],P[k]),sub(P[j],P[k]);A,B=theta(d),theta(e)
 sign=sg(det(d,e))*sx(k,i,P)*sx(k,j,P)
 R=Imul(Iadd(B,Imul(A,-1)),sign)
 return Iadd(Iconst(1),Imul(R,-1)) if sx(k,i,P)!=sx(k,j,P) else R
rng=random.Random(20261230);rad=0;switch=0;delcheck=0;sectorcheck=0;skip=0;verticalrad=0;near=0
for b in range(150):
 while True:
    P=[(0,0),(0,-1)]+[(rng.randrange(-25,26),rng.randrange(-25,26)) for _ in range(4)]
    if len({p[0] for p in P})!=5 or any(p[0]==0 for p in P[2:]):continue
    if any(not det(sub(P[j],P[i]),sub(P[k],P[i])) for i,j,k in Cmb(range(6),3)):continue
    break
 V=[(rng.choice((-1,1))*rng.randint(1,13),rng.randrange(-30,31)) for _ in P]
 for frame in range(3):
    a,c=rng.randint(1,8),rng.randint(1,8);h=rng.randrange(-9,10)
    tr=lambda p:(a*p[0],h*p[0]+c*p[1])
    R=list(map(tr,P));U=list(map(tr,V))
    for i in range(6):
     for j in range(6):
      if i==j:continue
      d=sub(R[j],R[i]);v=U[i];s=sg(det(d,v))
      if not s:continue
      sy=sx(i,j,R);sv=sg(v[0]);D=theta(d);S=theta(v)
      assert cmpI(Imul(Iadd(S,Imul(D,-1)),s*sy*sv))==1
      sectorcheck+=1
      delta=Iadd(S,Imul(D,-1),Iconst(s if sy!=sv else 0))
      assert cmpI(Imul(delta,s))==1
      assert cmpI(Iadd(Iconst(1),Imul(delta,-s)))==1
      for k in range(6):
       if k in (i,j):continue
       e=sub(R[k],R[i]);f=sub(R[k],R[j])
       # chi is sign of theta_pr < theta_qr.
       chi=sg(det(e,f))*sx(i,k,R)*sx(j,k,R)
       gamma=Iadd(theta(e),Imul(theta(f),-1),Iconst(F(chi,2)))
       assert gamma[0]>-F(1,2) and gamma[1]<F(1,2)
       expr=Iadd(Imul(Iadd(delta,Imul(gamma,-1)),s),Iconst(-F(1,2)))
       real=dot(center(d,e),v)
       if real:
          assert cmpI(expr)==-sg(real),(R,U,i,j,k,expr,real)
          rad+=1
          if {i,j}=={0,1}:verticalrad+=1
          if max(abs(expr[0]),abs(expr[1]))<F(1,100):near+=1
       else:
          assert expr[0]<=0<=expr[1];skip+=1
      # switch order uses projective angle in (0,1) from d.
      w=U[j];t=sg(det(d,w))
      if not t:continue
      def phi(z):
         zz=theta(z);A=Iadd(zz,Imul(D,-1));s0=sg(det(d,z))*sy*sg(z[0])
         return Iadd(A,Iconst(0 if s0>0 else 1))
      expr=Iadd(phi(v),phi(w),Iconst(-1))
      td=F(dot(d,w),2*det(d,w))+F(dot(d,v),2*det(d,v))
      if td:
         assert cmpI(expr)==-sg(td)
         switch+=1
      else:assert expr[0]<=0<=expr[1]
      for k,l in Cmb([z for z in range(6) if z not in (i,j)],2):
         e,f=sub(R[k],R[i]),sub(R[l],R[i])
         if sg(det(d,e))==sg(det(d,f)):continue
         c0=center(d,e);outside=dot(sub(f,c0),sub(f,c0))-dot(c0,c0)
         expr=Iadd(ins(R,i,j,k),ins(R,i,j,l),Iconst(-1))
         if outside:
            assert cmpI(expr)==-sg(outside),(R,i,j,k,l,expr,outside)
            delcheck+=1
         else:assert expr[0]<=0<=expr[1]
print("rational transformed banks",150*3,"sector signs",sectorcheck,"radial signs",rad,"vertical radial",verticalrad,"near <1/100",near,"exact zero radial",skip,"double switch",switch,"Delaunay angles",delcheck)

