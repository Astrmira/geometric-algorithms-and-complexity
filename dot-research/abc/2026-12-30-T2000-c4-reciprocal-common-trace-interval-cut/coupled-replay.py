from fractions import Fraction as F
from itertools import combinations
from math import atan,pi
from random import Random
from collections import Counter
from coupled_cone import verify,threshold_pack,choose_coupled,discover,inputs
from joint_cone import choose_joint
from slope_cone import angle_bounds
rng=Random(20261230)

def generic(P):
    return all((b[0]-a[0])*(c[1]-a[1])!=(b[1]-a[1])*(c[0]-a[0]) for a,b,c in combinations(P,3))
def ang(P):
    E=list(combinations(range(len(P)),2));m=[];aa=[];v=None;bd=None
    for e,(i,j) in enumerate(E):
        dx=P[j][0]-P[i][0];dy=P[j][1]-P[i][1]
        if dx==0:
            assert v is None and j==i+1 and dy;v=e;bd=int(dy>0);m.append(None);aa.append(float(bd))
        else:
            assert dx>0;x=F(dy,dx);m.append(x);aa.append(.5+atan(float(x))/pi)
    assert v is not None
    return v,bd,m,aa

def incompatible(n):
    # Common x coordinates; distinct local trace ratios in [4.05,4.95].
    xx=list(range(n-1))+[n-2]
    while True:
        y0=[F(0),F(1),F(3)]
        for h in range(2,n-1):y0.append(y0[-1]+rng.randrange(1,10))
        yp=[2*y for y in y0];ym=[F(0)]
        T=[F(41,10),F(49,10)]+[F(rng.randrange(405,496),100) for _ in range(n-3)]
        for h in range(n-1):ym.append(ym[-1]+(T[h]-2)*(y0[h+1]-y0[h]))
        P=[list(zip(xx,y)) for y in (y0,yp,ym)]
        if all(generic(p) for p in P):return P
# Literal two-bin certificate using first two adjacent gaps.
n=6;E=list(combinations(range(n),2));v=E.index((4,5));e0=E.index((0,1));e1=E.index((1,2))
Rlo=[['s',0,e1,1,'101/50','9/2'],['s',1,e1,-1,'199/50','1'],['s',2,e1,-1,'289/50','1'],['a',1,1,2,'1']]
Rhi=[['s',0,e0,-1,'49/50','9/2'],['s',1,e0,1,'101/50','1'],['s',2,e0,1,'53/25','1'],['a',0,1,1,'1']]
assert verify(n,v,1,F(4),F(9,2),Rlo)[:n-2]==[0,F(-67,100),0,0]
assert verify(n,v,1,F(9,2),F(5),Rhi)[:n-2]==[F(-27,100),0,0,0]
T=threshold_pack(n,v,1,F(4),F(5),[['4','9/2',Rlo],['9/2','5',Rhi]])
P=incompatible(n);A=[ang(p) for p in P]
for frame,e,s,t in T:
    l,h=angle_bounds(A[frame][2][e]);assert t>h if s==1 else t<l
print('literal two-bin incompatible trace despite actual shared-X stocks',len(T),'angle alternatives PASS',flush=True)

banks=[];hist=Counter();found=0
for n in (6,7,8):
    for _ in range(6):
        P=incompatible(n);A=[ang(p) for p in P];v,bd=A[0][:2];assert all(a[:2]==(v,bd) for a in A)
        # Each stock is physically actual and shares X; every individual
        # nonvertical slope ratio lies in the entire trace interval.
        for e in range(n*(n-1)//2):
            if e==v:continue
            z=(A[1][2][e]+A[2][2][e])/A[0][2][e];assert 4<=z<=5
        aa=[a[3] for a in A]
        assert choose_joint(n,v,aa,margins=(.01,.002,.0005)) is None
        # Broad single-bin inequality relaxation genuinely holds on these
        # actual coordinates, so no exact certificate is possible.
        for h in (.002,.0005):
            assert discover(n,v,bd,F(4),F(5),inputs(n,v,bd,aa,h)) is None
        q=choose_coupled(n,v,bd,F(4),F(5),aa,margins=(.003125,.0015,.0005,.0002),bins=(2,4))
        if q is None:continue
        _,pack,T=q;T=threshold_pack(n,v,bd,F(4),F(5),pack)
        for f,e,s,t in T:
            l,h=angle_bounds(A[f][2][e]);assert t>h if s==1 else t<l
        banks.append((n,v,bd,pack,T));hist[len(pack)]+=1;found+=1
    print('incompatible real common-X banks through n',n,'certified',found,flush=True)
assert found>=12
print('exact partition histogram',dict(hist),'PASS',flush=True)

# Genuine reciprocal metric charts, including T exactly at shared bin endpoint.
checks=direct=0
for n in (6,7,8):
    for _ in range(9):
        P=incompatible(n)[0];a,c,b=F(2),F(5,2),F(2)*(1 if rng.randrange(2) else -1);assert a*c-b*b==1 and a+c==F(9,2)
        PP=[(x,b*x+c*y) for x,y in P];PM=[(x,-b*x+a*y) for x,y in P]
        assert generic(P) and generic(PP) and generic(PM)
        A=[ang(p) for p in [P,PP,PM]];v,bd=A[0][:2];assert all(z[:2]==(v,bd) for z in A)
        aa=[z[3] for z in A]
        for h in (.003125,.0005):
            R=inputs(n,v,bd,aa,h)
            # Physical T=9/2 belongs to both closed bins, including equality.
            for l,u in [(F(4),F(9,2)),(F(9,2),F(5))]:
                assert discover(n,v,bd,l,u,R) is None;direct+=1
        for nn,vv,bb,pack,T in banks:
            if (nn,vv,bb)!=(n,v,bd):continue
            assert any((angle_bounds(A[f][2][e])[0]>=t if s==1 else angle_bounds(A[f][2][e])[1]<=t) for f,e,s,t in T)
            checks+=1
print('true reciprocal charts',27,'bin-endpoint no-contradiction controls',direct,'exact physical covers',checks,'PASS',flush=True)
