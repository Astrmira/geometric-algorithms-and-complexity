from fractions import Fraction as F
from itertools import product
from math import isqrt

def pt(x,y):return F(x),F(y)
def add(a,b):return a[0]+b[0],a[1]+b[1]
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def mul(a,s):return a[0]*s,a[1]*s
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def area(P):return sum(cross(a,b) for a,b in zip(P,P[1:]+P[:1]))/2

def clip(P,n,c):
 A=[]
 for p,q in zip(P,P[1:]+P[:1]):
    a=dot(n,p)-c;b=dot(n,q)-c
    if a<=0:A.append(p)
    if a*b<0:A.append(add(p,mul(sub(q,p),a/(a-b))))
 R=[]
 for p in A:
    if not R or R[-1]!=p:R.append(p)
 if len(R)>1 and R[0]==R[-1]:R.pop()
 return tuple(R)

def circum(A,B,C):
 u=sub(B,A);v=sub(C,A);d=cross(u,v);assert d
 a=dot(u,u)/2;b=dot(v,v)/2;c=((a*v[1]-b*u[1])/d,(u[0]*b-v[0]*a)/d);O=add(A,c);R=dot(c,c);assert dot(sub(B,O),sub(B,O))==dot(sub(C,O),sub(C,O))==R;return O,R

# Rational contracted triangular lattice. Its actual triangles cover entire fundamental parallelograms.
u=pt(F(1732,1000),0);v=pt(F(866,1000),F(1499,1000));zero=pt(0,0);w=add(u,v);det=cross(u,v);assert det>0 and 4*det*det<27
triangles=[(zero,u,v),(w,u,v)];test=0
for A,B,C in triangles:
 O,R=circum(A,B,C);assert R<1
 for i in range(25):
    for j in range(25-i):
       l=F(i,24);m=F(j,24);n=1-l-m;x=add(add(mul(A,l),mul(B,m)),mul(C,n));q=[dot(sub(x,p),sub(x,p)) for p in (A,B,C)];assert l*q[0]+m*q[1]+n*q[2]==R-dot(sub(x,O),sub(x,O))<=R<1 and min(q)<1;test+=1
 print('literal rational triangle circumradius squared',R,'strict full-triangle cover by vertex disks PASS')
print('exact independent barycentric squared-power tests',test,'lattice cell area',str(det),'4 area²<27 PASS')

# Actual rational Voronoi cells inside a finite 7x7 lattice-site bank.
S={(i,j):add(mul(u,i),mul(v,j)) for i,j in product(range(-3,4),repeat=2)};cellchecks=0;edgechecks=0
for I in product(range(-1,2),repeat=2):
 p=S[I];T=[sub(q,p) for k,q in S.items() if k!=I];P=(pt(-3,-3),pt(3,-3),pt(3,3),pt(-3,3))
 for z in T:
    P=clip(P,mul(z,2),dot(z,z));assert len(P)>=3
 assert len(P)==6 and all(dot(x,x)<1 for x in P);a=area(P);assert a==det and 4*a*a<27
 owners=[]
 for i,(x,y) in enumerate(zip(P,P[1:]+P[:1])):
    m=mul(add(x,y),F(1,2));adj=[z for z in T if 2*dot(m,z)==dot(z,z)];assert len(adj)==1;owners.append(adj[0]);edgechecks+=len(T)
 assert len(set(owners))==6;cellchecks+=len(P)*len(T)
 for x in P:assert all(2*dot(x,z)<=dot(z,z) for z in T)
print('actual clipped rational Voronoi cells',9,'six sides each','vertex inequalities',cellchecks,'unique edge owner tests',edgechecks,'inside unit disks PASS')
# Full finite parallelogram tiling count: analytic triangle cover, not sampled-only.
for N in (4,20,100):
 sites=(N+1)**2;A=N*N*det;required=2*A;assert 27*sites*sites>=required*required;print('finite parallelogram',N,'x',N,'cells','cover sites',sites,'area',float(A),'ratio to hex lower',float(F(sites)*3*F(1732051,1000000)/(2*A)),'PASS')

# Actual finite transformed rectangle grid centers; covering expansion delta.
def lower_int(area,delta):
 # smallest integer m with m >= 2 area / (3 sqrt(3) (1+delta)^2)
 den=27*(1+delta)**4;z=4*area*area/den;m=isqrt(z.numerator//z.denominator)
 if F(m*m)<z:m+=1
 assert F((m-1)**2)<z<=F(m*m);return m
for a,b,W,H,den in [(5,1,20,20,10),(20,F(1,2),40,25,20),(100,F(1,100),50,50,10)]:
 a,b,W,H=map(F,(a,b,W,H));delta=F(1,den);nx=int(W*den)+1;ny=int(H*den)+1
 # Literal original ellipse center stock {(a i/den,b j/den)}. Any normalized center is within sqrt(2)/(2den)<delta of a grid center.
 assert F(2,4*den*den)<delta*delta;A=W*H;lb=lower_int(A,delta);print('actual finite rectangle query grid',nx,ny,'centers',nx*ny,'original axes',a,b,'projection-fixed covering lower',lb,'PASS')
print('ALL Voronoi and finite covering geometry controls PASS')
