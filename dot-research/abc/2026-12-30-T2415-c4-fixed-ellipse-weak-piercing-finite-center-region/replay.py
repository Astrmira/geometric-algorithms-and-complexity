from fractions import Fraction as F
from math import isqrt
from random import Random
from itertools import combinations
rng=Random(21745)
GRID=10**9
def floor(x):return x.numerator//x.denominator
def ceil(x):return -floor(-x)
def sqrtfloor(x,m=GRID):
    assert x>0;z=isqrt(floor(x*m*m));assert z>1
    return F(z-1,m) # always strictly smaller; no irrational rounding premise

def ellipse_power(p,c,u,a,b):
    dx=p[0]-c[0];dy=p[1]-c[1];x=dx*u[0]+dy*u[1];y=-dx*u[1]+dy*u[0];return x*x/(a*a)+y*y/(b*b)
def unit(t):
    d=1+t*t;return ((1-t*t)/d,2*t/d)

def rectrows(W,H,a,b,h02,sigma):
    # Rational conservative spacing, literal finite rows.
    d0sq=a*a*h02/(a*a+h02);q0sq=a*a*b*b/(a*a+h02)
    d=sqrtfloor(d0sq);n=max(1,ceil(H/(2*d)));dy=H/(2*n);assert dy<=d
    q2=a*a*b*b*min((h02-dy*dy)/(h02*h02),(a*a-dy*dy)/(a**4));q=sqrtfloor(q2);M=sigma*dy
    m=floor((W+2*M)/(2*q))+1;assert m>=1
    xs=[-M+(F(i)+F(1,2))*(W+2*M)/m for i in range(m)];ys=[(F(j)+F(1,2))*H/n for j in range(n)]
    assert (W+2*M)/(2*m)<q;return (xs,ys,dy,q,M)

def choose_row(c,u,a,b,W,H,data):
    xs,ys,dy,q,M=data;n,m=len(ys),len(xs);j=min(n-1,max(0,floor(c[1]*n/H))) if H else 0;Y=ys[j];t=Y-c[1];assert abs(t)<=dy
    h2=a*a*u[1]**2+b*b*u[0]**2;sxy=(a*a-b*b)*u[0]*u[1];cx=c[0]+sxy*t/h2;assert -M<=cx<=W+M
    # Check the real midpoint coefficient, chord length and strict chosen grid point.
    q2=a*a*b*b*(h2-t*t)/(h2*h2);assert q*q<q2
    i=min(m-1,max(0,floor((cx+M)*m/(W+2*M)))) if W+2*M else 0;P=(xs[i],Y);assert abs(P[0]-cx)<q
    assert ellipse_power(P,c,u,a,b)<1;return P

def sample_center(W,H,q=79):return (W*F(rng.randrange(q+1),q),H*F(rng.randrange(q+1),q))

cases=[(1,1,7,5),(2,1,9,4),(5,1,13,9),(20,1,13,9),(1000,1,5,7),(100,F(1,10),4,3),(5,F(1,100),1,1),(1,F(1,10),0,0),(20,1,0,11)]
physical=0;density=0;counts=[]
for aa,bb,W0,H0 in cases:
    a,b,W,H=map(F,(aa,bb,W0,H0));h02=(a*a+b*b)/2;sig=(a*a-b*b)/(a*a+b*b);d2=a*a*h02/(a*a+h02);q2=a*a*b*b/(a*a+h02)
    # Exact algebraic endpoint balance and the universal density coefficient.
    assert q2==a*a*b*b*(h02-d2)/(h02*h02)==a*a*b*b*(a*a-d2)/(a**4)
    assert h02/2<=d2<=a*a/2 and (a*a+h02)**2*8<=9*(4*a*a*h02);density+=1
    # Two finite directional grids, plus the one-grid alternative.
    horizontal=rectrows(W,H,a,b,h02,sig);vertical=rectrows(H,W,a,b,h02,sig);single=rectrows(W,H,a,b,b*b,(a*a-b*b)/(2*a*b))
    count=len(horizontal[0])*len(horizontal[1])+len(vertical[0])*len(vertical[1]);singlecount=len(single[0])*len(single[1]);counts.append((count,singlecount))
    for k in range(240):
        c=sample_center(W,H);u=unit(F(rng.randrange(-400,401),rng.randrange(1,150))) if k%4 else [(F(1),F(0)),(F(0),F(1)),unit(F(1,2)),unit(F(-1,2))][(k//4)%4]
        assert u[0]*u[0]+u[1]*u[1]==1
        if abs(u[1])>=abs(u[0]):p=choose_row(c,u,a,b,W,H,horizontal)
        else:p=choose_row(c[::-1],u[::-1],a,b,H,W,vertical)[::-1]
        assert ellipse_power(p,c,u,a,b)<1;physical+=1
        p=choose_row(c,u,a,b,W,H,single);assert ellipse_power(p,c,u,a,b)<1;physical+=1
    print('finite rect',str(a),str(b),str(W),str(H),'two-grid count',count,'single-grid',singlecount,'480 exact physical strict hits PASS')
print('literal density endpoint identities',density,'finite physical ellipse power checks',physical,'PASS')

# Long-axis projection skeleton: two diagonals, actual intersections and samples.
longcases=[(20,1,7,5),(100,F(1,4),13,9),(1000,F(1,100),13,7),(10000,F(1,100),2,17)]
checks=0
for aa,bb,W0,H0 in longcases:
 a,b,W,H=map(F,(aa,bb,W0,H0));D2=W*W+H*H;assert a*a>D2; beta2=b*b*(1-D2/(a*a));beta=sqrtfloor(beta2);s=2*beta;m=isqrt(floor(D2/(s*s)))+1;assert D2/(4*m*m)<beta2
 G=[((F(0),F(0)),(W,H)),((F(0),H),(W,F(0)))];S=[]
 for p0,p1 in G:S.append([tuple(x+(F(i)+F(1,2))*(y-x)/m for x,y in zip(p0,p1)) for i in range(m)])
 for k in range(240):
    c=sample_center(W,H,111);u=unit(F(rng.randrange(-600,601),rng.randrange(1,201)));v=(-u[1],u[0]);dot=lambda a,b:a[0]*b[0]+a[1]*b[1];z=dot(v,c);found=False
    for gi,(p0,p1) in enumerate(G):
        l,h=dot(v,p0),dot(v,p1)
        if not min(l,h)<=z<=max(l,h):continue
        t=(z-l)/(h-l) if h!=l else F(1,2);assert 0<=t<=1;Q=tuple(x+t*(y-x) for x,y in zip(p0,p1));assert dot(v,Q)==z
        j=min(m-1,floor(m*t));P=S[gi][j];dd=(P[0]-Q[0])**2+(P[1]-Q[1])**2;assert dd<beta2;assert ellipse_power(P,c,u,a,b)<1;found=True;checks+=1;break
    assert found
 print('long-axis',str(a),str(b),str(W),str(H),'skeleton points',2*m,'240 actual projection-line and strict-power tests PASS')
print('total long-axis actual tests',checks,'PASS')

# Actual finite disjoint open ellipses: transverse projections do not overlap.
for a,b,W in [(F(50),F(1,2),F(20)),(F(1000),F(1,100),F(2)),(F(13),F(1),F(5))]:
 m=floor(W/(2*b))+1;C=[(2*b*i,F(0)) for i in range(m)];assert C[-1][0]<=W
 assert all(abs(c[0]-d[0])>=2*b for c,d in combinations(C,2));print('lower finite disjoint projected ellipses',m,'width',W,'minor',b,'PASS')
# Fine finite grid centers: literal area-enlargement count, using pi<22/7 and delta/b instead of tighter delta/(sqrt2 b).
for aa,bb,W0,H0 in [(2,1,20,15),(20,1,100,80),(100,2,500,300)]:
 a,b,W,H=map(F,(aa,bb,W0,H0));delta=b/10;nx=floor(W/delta)+1;ny=floor(H/delta)+1;N=nx*ny
 cap=floor(F(22,7)*a*b*(1+delta/b)**2/(delta*delta));lower=ceil(F(N,cap));assert lower>=1
 print('finite area grid',nx,ny,'actual centers',N,'max area-cell upper per hit',cap,'piercing lower',lower,'PASS')
print('ALL actual geometry controls PASS')
