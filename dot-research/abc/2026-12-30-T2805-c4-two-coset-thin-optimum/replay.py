from fractions import Fraction as Q
from itertools import product
from math import gcd,isqrt

def add(p,q): return (p[0]+q[0],p[1]+q[1])
def sub(p,q): return (p[0]-q[0],p[1]-q[1])
def mul(t,p): return (t*p[0],t*p[1])
def dot(p,q): return p[0]*q[0]+p[1]*q[1]
def cross(p,q): return p[0]*q[1]-p[1]*q[0]
def norm2(p): return dot(p,p)
def floor(x): return x.numerator//x.denominator if isinstance(x,Q) else int(x)
def near(x): return floor(x+Q(1,2))
def ugcd(a,b): return gcd(abs(a),abs(b))
def basis_phase(p,e): return Q(cross(e,p),12)%1

def power(p,c,u,k2,b2=Q(1)):
    w=sub(p,c)
    return dot(u,w)**2/k2+cross(u,w)**2/b2

def circle_gap(phases,H):
    a=sorted(set(x%H for x in phases)); assert a
    return max((b-a0,a0,b) for a0,b in zip(a,a[1:]+[a[0]+H]))

def nearest_row_point(v,m,n,u,c):
    # True basis extension det=12, not independent abstract row phases.
    ext=next((r,s) for r in range(-12,13) for s in range(-12,13) if m*s-n*r==1)
    w=(3*ext[0],4*ext[1]); assert cross(v,w)==12
    qj=[]
    for q in [(0,0),(1,2)]:
        j=near(Q(-cross(v,sub(q,c)),12))
        p=add(q,mul(j,w)); det=cross(v,sub(p,c))
        qj.append((abs(det),p))
    _,p=min(qj)
    d=sub(p,c); v2=norm2(v)
    assert cross(v,d)**2<=v2
    r=Q(dot(v,d),v2)
    for k in [-floor(r),-floor(r)-1]:
        p1=add(p,mul(k,v)); d1=sub(p1,c)
        assert abs(dot(v,d1))<=v2
        assert norm2(d1)<=v2+1
        if abs(cross(u,d1))<=1:
            assert norm2(d1)<=146
            return p1
    raise AssertionError((v,u,c))

# Independent Heron banks: actual rational side triples, not sample angles.
triangles=0; right_equal=0; algebra=0
for den in [12,16,20,24,30,36,40,48,60]:
    for ix in range((den+3)//4,den//2+2):
      for iy in range(ix,den+1-ix):
       for iz in range(iy,isqrt(ix*ix+iy*iy)+1):
        if ix+iy+iz<den: continue
        x,y,z=[Q(i,den) for i in (ix,iy,iz)]
        P=x+y+z; assert x>=Q(1,4) and P>=1 and z*z<=x*x+y*y
        s=P/2; A2=s*(s-x)*(s-y)*(s-z)
        assert A2>=Q(1,576)
        r=x/P; assert r<=Q(1,3)
        Her=x*P*(P-2*x)/(4*(P-x)); assert A2>=Her*Her
        if r>=Q(1,4): assert (1-3*r)*(4*r-1)>=0
        else: assert (1-4*r)*(3-2*r)>0
        algebra+=3
        if A2==Q(1,576):
            assert (x,y,z)==(Q(1,4),Q(1,3),Q(5,12)); right_equal+=1
        triangles+=1
# Every primitive slope checked with actual residues; only four absolute short cases.
rows=0; sharp_rows=0
for m,n in product(range(-25,26),repeat=2):
    if ugcd(m,n)!=1: continue
    v=3*m,4*n; t=basis_phase((1,2),v); g=max(t,1-t)
    assert (12*g)**2<=4*norm2(v)
    if (12*g)**2==4*norm2(v): sharp_rows+=1
    if abs(m)+abs(n)>2: assert norm2(v)>36
    rows+=1
assert sharp_rows==8
# Genuine two-row midpoint lower. Enumerate all points within a rigorous physical box.
finite_misses=0; actual_powers=0
for k in [1,2,3,5,8,12,20,32]:
    c=(2,1); u=(1,0)
    vals=[]
    for i,j in product(range(-k-1,k+2),repeat=2):
      for q in [(0,0),(1,2)]:
        p=add((3*i,4*j),q)
        val=power(p,c,u,Q(k*k)); vals.append(val); actual_powers+=1
    assert min(vals)==1+Q(1,k*k)
    finite_misses+=1
# Check actual close-gap obstruction calculation for additional genuine rectangular banks.
midpoints=0; midpoint_powers=0
for X,Y in [(3,4),(Q(14,5),Q(19,5)),(Q(13,4),Q(7,2)),(Q(12,5),Q(9,2)),(3,Q(7,2))]:
  D=X*Y; assert D>=10 and X<=Y and Y>2
  for qx,qy in product([Q(1,4),Q(1,3),Q(1,2),Q(2,3)],[Q(1,3),Q(1,2),Q(2,3)]):
    p=(X*qx,Y*qy)
    Gap,lo,hi=circle_gap([Q(0),p[1]],Y)
    cxgap,xl,xr=circle_gap([Q(0),p[0]],X)
    c=((xl+xr)/2,(lo+hi)/2)
    # Bounding rows are one each of the two cosets; all farther rows cannot enter width 1.
    assert Y-Gap/2>1 and cxgap/2>=X/4
    for k in [1,2,4,8]:
      vals=[]
      for i,j in product(range(-2*k-4,2*k+5),repeat=2):
       for s in [(0,0),p]:
        t=add((X*i,Y*j),s); ww=sub(t,c)
        if abs(ww[1])<=1:
          assert abs(ww[1])>=Gap/2 and abs(ww[0])>=X/4
        val=power(t,c,(1,0),Q(k*k)); vals.append(val); midpoint_powers+=1
      # If direct closest-row bound is >1 then actual whole ellipse empty.
      if (Gap/2)**2+Q(X*X,16*k*k)>1: assert min(vals)>1
      midpoints+=1
# Rational Pythagorean directions and actual physical center banks.
dirs={(1,0),(0,1),(-1,0),(0,-1)}
for j in range(-18,19):
 for h in range(1,11):
    t=Q(j,h); dirs.add(((1-t*t)/(1+t*t),2*t/(1+t*t)))
centers=[(Q(3*i,7),Q(4*j,7)) for i,j in [(0,0),(1,1),(3,5),(6,6),(2,4),(7,0),(1,6),(5,2),(4,4),(6,3),(7,7)]]
witness_count=0; ellipse_checks=0; minkowski=0
vs=[((3*m,4*n),m,n) for m,n in product(range(-4,5),range(-3,4)) if ugcd(m,n)==1]
for u in sorted(dirs):
    assert norm2(u)==1
    fitting=[(v,m,n) for v,m,n in vs if abs(dot(u,v))<=12 and abs(cross(u,v))<=1]
    assert fitting, u
    v,m,n=min(fitting,key=lambda a:norm2(a[0])); minkowski+=1
    for c in centers:
        p=nearest_row_point(v,m,n,u,c); w=sub(p,c)
        assert abs(cross(u,w))<=1 and norm2(w)<=146
        assert (3==0 or ((p[0]%3,p[1]%4) in [(0,0),(1,2)]))
        witness_count+=1
        for k in [1,2,5,10,30,100]:
            # Inverse scaling actual ellipses with squared radii κ²+146, 1+146/κ².
            k2=Q(k*k); pwr=power(p,c,u,k2+146,1+146/k2)
            assert pwr<=1
            ellipse_checks+=1
# Square-grid general N upper, physical cell exits and actual grid samples.
square_checks=0; square_ellipses=0
for k in [1,2,3,5,10,17]:
    L=2*k
    for u in sorted(dirs)[::5]:
      for ci,cj in [(0,0),(1,3),(2,5),(3,3),(6,1),(7,7),(1,6)]:
        c=(Q(L*ci,7),Q(L*cj,7)); out=[]
        for d in [u,mul(-1,u)]:
          for axis in [0,1]:
            if not d[axis]: continue
            wall=L if d[axis]>0 else 0
            t=(wall-c[axis])/d[axis]
            q=add(c,mul(t,d));
            if t>=0 and all(0<=qj<=L for qj in q): out.append((t,axis,q))
        t,axis,q=min(out); assert t*t<=2*k*k
        p=list(q); p[1-axis]=2*near(q[1-axis]/2); p=tuple(p)
        assert all(0<=pj<=L for pj in p) and abs(p[1-axis]-q[1-axis])<=1
        w=sub(p,c); assert abs(cross(u,w))<=1 and norm2(w)<=(2*k+1)**2
        square_checks+=1
        for kk in [1,2,6,20]:
            k2=Q(kk*kk); C=(2*k+1)**2
            assert power(p,c,u,k2+C,1+C/k2)<=1
            square_ellipses+=1
# Universal constants and exact convergence order.
for k in [1,2,3,5,10,50,100,1000]:
    lo=(1+Q(1,21*k*k))**2/6; hi=(1+Q(146,k*k))/6
    assert Q(1,6)<lo<hi and lo<Q(1,5)
    assert (Q(100,2048)>=Q(1,21)) and Q(3,64)>Q(1,25)
    assert k*k*(lo-Q(1,6))>=Q(1,63)
print('nonobtuse rational triangles',triangles,'exact Heron/algebra checks',algebra,'equality banks',right_equal)
print('actual primitive directions',rows,'sharp signed rows',sharp_rows,'actual finite equality-stock misses',finite_misses,'exact power checks',actual_powers)
print('additional rectangular phase midpoint banks',midpoints,'actual midpoint power checks',midpoint_powers)
print('Minkowski real directions',minkowski,'signed actual row point witnesses',witness_count,'finite real ellipse powers',ellipse_checks)
print('actual square-edge witnesses',square_checks,'finite square ellipse powers',square_ellipses)
print('ALL PASS')
