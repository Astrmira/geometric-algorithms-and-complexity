from fractions import Fraction as Q
from itertools import product,combinations
import random

def add(p,q):return p[0]+q[0],p[1]+q[1]
def sub(p,q):return p[0]-q[0],p[1]-q[1]
def mul(t,p):return t*p[0],t*p[1]
def dot(p,q):return p[0]*q[0]+p[1]*q[1]
def cross(p,q):return p[0]*q[1]-p[1]*q[0]
def perp(p):return -p[1],p[0]
def norm2(p):return dot(p,p)

def hull(pts):
    ps=sorted(set(pts))
    def half(ps):
      h=[]
      for p in ps:
        while len(h)>=2 and cross(sub(h[-1],h[-2]),sub(p,h[-1]))<=0:h.pop()
        h.append(p)
      return h[:-1]
    return half(ps)+half(ps[::-1])

def width2(H,e):
    t=[cross(e,p) for p in H];return Q((max(t)-min(t))**2,norm2(e))

def inside(poly,p,strict=False):
    v=min(cross(sub(b,a),sub(p,a)) for a,b in zip(poly,poly[1:]+poly[:1]))
    return v>0 if strict else v>=0

def from_coord(T,Y,e):return mul(Q(1,norm2(e)),add(mul(T,e),mul(Y,perp(e))))

rg=random.Random(70219)
regions=[[(0,0),(150,0),(150,2),(0,2)],[(0,0),(105,0),(105,105),(0,105)],[(0,0),(180,10),(120,200),(-1,30)],[(0,0),(220,0),(3,4)],[(0,100),(100,0),(0,-100),(-100,0)],[(0,0),(108,0),(54,94)]]
for z in range(240):
    pts=[]
    for j in range(4+z%15):
        x,y=rg.randrange(-70,71),rg.randrange(-70,71)
        if z%3==0: pts.append((Q(5*x+y),Q(y,4)+Q(x,10)))
        elif z%3==1:pts.append((Q(3*x),Q(3*y)))
        else:pts.append((Q(2*x+y),Q(3*y-x)))
    regions.append(pts)
# One fixed common class threshold b0=1/2, kappa0=100, diameter>=100 width>=1.
b0=Q(1,2);kap0=100
banks=0;wide=0;verythin=0;corners=0;commonaxes=0;chordends=0;reach=0
for V in regions:
    H=hull(V)
    if len(H)<3:continue
    E=min([sub(b,a) for a,b in zip(H,H[1:]+H[:1])],key=lambda u:width2(H,u))
    ss=norm2(E);w2=width2(H,E);dm2=max(norm2(sub(a,b)) for a,b in combinations(H,2))
    if w2<4*b0*b0 or dm2<4*b0*b0*kap0*kap0:continue
    k2=Q(dm2,w2)
    if k2<4:wide+=1
    if k2>=kap0*kap0:verythin+=1
    Ts=[dot(E,p) for p in H];Ns=[cross(E,p) for p in H]
    lo,hi=min(Ns),max(Ns); B=Q(hi-lo,2);mid=Q(hi+lo,2)
    L=[t for t,n in zip(Ts,Ns) if n==lo];U=[t for t,n in zip(Ts,Ns) if n==hi]
    low=max(min(L),min(U));high=min(max(L),max(U));assert low<=high
    t0=Q(2*low+high,3)
    p0=from_coord(t0,lo,E);p1=from_coord(t0,hi,E)
    assert inside(H,p0) and inside(H,p1) and norm2(sub(p1,p0))==w2
    chordends+=2
    # Choose actual vertex with largest true tangent distance; validate both independent lower witnesses.
    a=max(H,key=lambda p:abs(dot(E,p)-t0));X=abs(dot(E,a)-t0);sign=1 if dot(E,a)>=t0 else -1
    z=cross(E,a)-mid
    assert X>=B and X*X>=Q(ss*dm2,4)-B*B and X*X>=Q(ss*dm2,8)
    assert -B<=z<=B; reach+=3
    tri=[(Q(0),-B),(X,z),(Q(0),B)]
    for delta in [Q(1,5),Q(1,4),Q(1,3)]:
      A=delta*X/4;BH=(1-delta)*B
      commonA2=delta*delta*b0*b0*kap0*kap0/32;commonB2=(1-delta)**2*b0*b0
      assert A*A>=ss*commonA2 and BH*BH>=ss*commonB2; commonaxes+=2
      for xx,yy in product([Q(0),2*A],[-BH,BH]):
          assert inside(tri,(xx,yy)) and inside(H,from_coord(t0+sign*xx,mid+yy,E))
          corners+=1
    banks+=1
assert wide>0 and verythin>0
print('actual common-family polygon stocks',banks,'wide individual aspect<2',wide,'very thin aspect>=100',verythin)
print('actual chord endpoints',chordends,'independent tangent reach inequalities',reach,'shared ellipse rational squared containment',commonaxes,'true rectangle corners',corners,'ALL PASS')
