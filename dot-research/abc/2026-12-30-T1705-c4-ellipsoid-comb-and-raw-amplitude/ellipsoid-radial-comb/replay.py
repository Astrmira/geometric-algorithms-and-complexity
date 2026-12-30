from fractions import Fraction as F
from itertools import combinations,product
import random,math
rng=random.Random(726)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def neg(a):return tuple(-x for x in a)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(a,z):return tuple(z*x for x in a)
def hemi(D):
 d=len(D[0]);S=set();reps={}
 for I in combinations(range(len(D)),d-1):
    V=[D[i] for i in I];g=(-V[0][1],V[0][0]) if d==2 else cross(*V)
    assert any(g)
    for sign in (-1,1):
       u=mul(g,sign)
       for ss in product((-1,1),repeat=d-1):
          if d==2:h=mul(V[0],F(ss[0],dot(V[0],V[0])))
          else:
             a,b=V;A=dot(a,a);B=dot(a,b);C=dot(b,b);det=A*C-B*B;assert det>0
             h=add(mul(a,F(C*ss[0]-B*ss[1],det)),mul(b,F(A*ss[1]-B*ss[0],det)))
          assert all(dot(h,v)==s for v,s in zip(V,ss))
          U=[F(abs(dot(u,v)),2*abs(dot(h,v))) for j,v in enumerate(D) if j not in I and dot(h,v)]
          step=min([F(1)]+U);w=add(u,mul(h,step));assert all(dot(w,v) for v in D)
          mask=sum((dot(w,v)<0)<<i for i,v in enumerate(D));S.add(mask);reps[mask]=w
 return S,reps
def matvec(A,v):return tuple(dot(a,v) for a in A)
def qform(Q,v):return dot(v,matvec(Q,v))
def house(d,v):
 n=dot(v,v);return [[F(int(i==j))-F(2*v[i]*v[j],n) for j in range(d)] for i in range(d)]
def metric(d,diag,rot):
 H=house(d,rot) if rot is not None else [[F(int(i==j)) for j in range(d)] for i in range(d)]
 assert all(dot(a,b)==int(i==j) for i,a in enumerate(H) for j,b in enumerate(H))
 return [[sum(H[i][k]*diag[k]*H[j][k] for k in range(d)) for j in range(d)] for i in range(d)]
def trace(D,rho,Q,B,C):
 assert C>=0 and dot(B,B)/4>C # lambda_max(Q)=1 ensures positive radius
 powers=[C+t*dot(B,v)+t*t*qform(Q,v) for t,v in zip(rho,D)]
 return sum((x<0)<<i for i,x in enumerate(powers))
fixed=rotated=reverse=0;maxdiff={}
for d in (2,3):
 n=8;s=F(1,10**6);rho=[s**(2*(i+1)) for i in range(n)]
 for z in range(6):
    T=rng.sample(range(1,30),n);D=[tuple(rng.choice([-1,1])*0+v for v in (1,t) if True) if d==2 else (1,t,t*t) for t in T]
    D=[mul(v,rng.choice([-1,1])) for v in D]
    assert all(all(v) for v in D)
    for I in combinations(D,d):
       assert (I[0][0]*I[1][1]-I[0][1]*I[1][0]) if d==2 else dot(I[0],cross(I[1],I[2]))
    S,reps=hemi(D);W={0}
    for mask in S:
       for a in range(n):
          for b in range(a,n):W.add(mask & (((1<<(b-a+1))-1)<<a))
    QI=metric(d,[F(1)]*d,None)
    # Literal reverse transfer for every interval and every angular chamber.
    for mask,g in reps.items():
       for a in range(1,n+1):
          for b in range(a,n+1):
             if not any((mask>>i)&1 for i in range(a-1,b)):continue
             B=mul(g,s**(2*a-1));C=s**(2*a+2*b)
             h=trace(D,rho,QI,B,C)
             assert h==mask & (((1<<(b-a+1))-1)<<(a-1));reverse+=1
    # Arbitrary actual ellipsoids, some extremely ill-conditioned.
    for j in range(80):
       diag=[F(1)]+[F(1,10**rng.choice([0,5,20,60])) for _ in range(d-1)];rng.shuffle(diag)
       rot=tuple(rng.randrange(-8,9) for _ in range(d));rot=rot if any(rot) else (1,)+(0,)*(d-1)
       for turn in (None,rot):
          Q=metric(d,diag,turn);g=rng.choice(list(reps.values()));a=rng.randrange(1,n+1);b=rng.randrange(a,n+1)
          B=mul(g,s**(2*a-1));C=s**(2*a+2*b) if j%3 else F(0)
          h=trace(D,rho,Q,B,C);dist=min((h^w).bit_count() for w in W)
          if turn is None:assert dist==0;fixed+=1
          else:assert dist<=d-1;rotated+=1;maxdiff[d]=max(maxdiff.get(d,0),dist)
print('literal reverse ball traces',reverse,'fixed-axis exact ellipse/ellipsoid traces',fixed,'rotated bounded-error traces',rotated,'observed max discrepancy',maxdiff)
# Explicit necessary single exception, using actual strict open ellipse.
s=F(1,1000);eps=s**8;D=[(1,1),(1,2),(1,3)];rho=[s**2,s**4,s**6];Q=[[F(1+eps,2),F(-1+eps,2)],[F(-1+eps,2),F(1+eps,2)]]
B=(-s**5,F(0));H=trace(D,rho,Q,B,F(0));assert H==5
S,_=hemi(D);W={0}|{m & (((1<<(b-a+1))-1)<<a) for m in S for a in range(3) for b in range(a,3)}
assert H not in W and min((H^w).bit_count() for w in W)==1
print('necessary exception strict actual mask',H,'ordered hemisphere distance',min((H^w).bit_count() for w in W),'detQ',eps)
