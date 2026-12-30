from fractions import Fraction as Q
from itertools import product
from math import gcd,isqrt

def add(p,q):return p[0]+q[0],p[1]+q[1]
def sub(p,q):return p[0]-q[0],p[1]-q[1]
def mul(t,p):return t*p[0],t*p[1]
def dot(p,q):return p[0]*q[0]+p[1]*q[1]
def cross(p,q):return p[0]*q[1]-p[1]*q[0]
def n2(p):return dot(p,p)
def vect(e,f,m,l):return add(mul(m,e),mul(l,f))
def nearest(x):return (x+Q(1,2)).__floor__()
def sqrtfloor(x):S=10**9;return Q(isqrt((x*S*S).__floor__()),S)
def unit(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)

row_checks=0;odd=0;even=0;horizontal=0;actual_hits=0;near_horizontal=0;row_search=0;lower_algebra=0
for c,H in [(Q(0),Q(1)),(Q(3,4),Q(5,4)),(Q(4,3),Q(5,3)),(Q(12,5),Q(13,5)),(Q(15,8),Q(17,8))]:
    assert H*H==1+c*c
    t=2*H;s2=4*t*t/(t*t-1);D2=s2*t*t
    assert D2==64*H**4/(4*H*H-1)
    assert s2<=16 and s2/4+t*t==D2/4
    assert D2>=Q(64,3);lower_algebra+=3
    for m,l in product(range(-30,31),repeat=2):
        if gcd(abs(m),abs(l))!=1:continue
        v2=s2*(m+Q(l,2))**2+t*t*l*l
        if l==0:assert D2/v2==4*H*H;horizontal+=1
        else:
            assert v2>=D2/4
            if l%2:odd+=1
            else:even+=1
        row_checks+=1
    # Literal rational stock slightly inside the exact mixed optimum, testing actual finite κ.
    for lam in [Q(4,5),Q(19,20),Q(49,50)]:
      s=sqrtfloor(s2)*lam;T=t*lam;e=(s,Q(0));f=(s/2,T);D=s*T
      assert D*D<=D2
      for K in [100,1000,5000]:
        # True allowed missing angle threshold sinβ=c/K (so Kβ→c).
        Hk2=c*c+1-Q(c*c,K*K);assert Hk2<=H*H
        angles={unit(Q(i,j)) for i in range(-9,10) for j in [1,4,7]}
        if c>0:
            # Actual Pythagorean angles just above the omitted arc threshold.
            angles.add(unit(c/(2*K)*(1+Q(1,K))))
            angles.add(unit(-c/(2*K)*(1+Q(1,K))))
        else:angles.add((Q(1),Q(0)))
        for u in angles:
            if abs(u[1])<c/K:continue
            A=u[0]**2/(K*K)+u[1]**2; B=u[0]*u[1]*(Q(1,K*K)-1); C=u[1]**2/(K*K)+u[0]**2
            h2=K*K*u[1]*u[1]+u[0]*u[0]
            assert h2>=Hk2 and A==h2/(K*K) and A*C-B*B==Q(1,K*K)
            for ctr in [(Q(0),Q(0)),(s/3,T/7),(s/2,T/2),(3*s/4,4*T/7),(-s/5,T/9)]:
                j0=nearest(ctr[1]/T);found=False
                # True actual row chord with phase j*s/2; no independent axial phase approximation.
                for j in [j0]+[j0+k for m in range(1,35) for k in (-m,m)]:
                    dy=j*T-ctr[1];xc=ctr[0]-B*dy/A
                    i=nearest((xc-j*s/2)/s);p=vect(e,f,i,j);dx=p[0]-ctr[0]
                    power=A*dx*dx+2*B*dx*dy+C*dy*dy
                    assert power==A*(dx+B*dy/A)**2+dy*dy/h2
                    row_search+=1
                    if power<1:found=True;actual_hits+=1;break
                assert found,(c,H,lam,K,u,ctr)
                if abs(u[1])<=Q(5,K):near_horizontal+=1
# Mixed multicoset actual row controls including relaxed horizontal, and nearest-palette support bound.
# Double-row rational rectangular candidate; no all-N equality is claimed from this witness.
mixed=0
for H in [Q(1),Q(5,4),Q(3,2),Q(2),Q(4)]:
    s=24*H*H/(9*H*H-1);t=4*H;e=(s,Q(0));f=(Q(0),t);D=s*t
    alpha=1-2/s;offs=[(Q(0),Q(0)),(alpha*s,t/2)]
    for m,l in product(range(-15,16),repeat=2):
        if gcd(abs(m),abs(l))!=1:continue
        v=vect(e,f,m,l)
        phase=Q(cross(v,offs[1]),D)%1;g=max(phase,1-phase)
        assert (D*g)**2 <= (4*H*H if l==0 else 4)*n2(v)
        mixed+=1
print('exact Bravais mixed lattice row controls',row_checks,'odd/even',odd,even,'horizontal',horizontal,'algebra bounds',lower_algebra)
print('actual strict finite ellipse hits',actual_hits,'near-horizontal transition witnesses',near_horizontal,'real row/chord searches',row_search)
print('additional actual two-coset mixed strip row controls',mixed,'ALL PASS')
