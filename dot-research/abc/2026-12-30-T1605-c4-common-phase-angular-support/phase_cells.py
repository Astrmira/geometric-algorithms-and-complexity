
from fractions import Fraction as F
from functools import lru_cache
import math
@lru_cache(None)
def a_small(x):
    assert 0<=x<=F(1,2)
    lo=sum((-1)**j*x**(2*j+1)/(2*j+1) for j in range(24))
    return lo,lo+x**49/49
_sp_a,_sp_b=a_small(F(1,5));_sp_c,_sp_d=a_small(F(1,239));_SP_D=10**28
P0=F(((16*_sp_a-4*_sp_d)*_SP_D).__floor__(),_SP_D);P1=F(((16*_sp_b-4*_sp_c)*_SP_D).__ceil__(),_SP_D)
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



def add(*A):return sum(a for a,b in A),sum(b for a,b in A)
def mul(A,k):return (A[0]*k,A[1]*k) if k>=0 else (A[1]*k,A[0]*k)
def dot(u,v):return u[0]*v[0]+u[1]*v[1]
def det(u,v):return u[0]*v[1]-u[1]*v[0]
def neg(u):return -u[0],-u[1]
def scale(u,r):return u[0],u[1]*r
def atan_pi(t):
 if t<0:return mul(atan_pi(-t),-1)
 a,b=atan(t);return a/P1,b/P0
def gap(u,v):
 # Counterclockwise angle in [0,pi] of actual oriented rational vectors.
 a,b=det(u,v),dot(u,v);assert a>=0 and (a or b)
 if not a:return (F(0),F(0)) if b>0 else (F(1),F(1))
 if not b:return F(1,2),F(1,2)
 if b>0:return atan_pi(a/b)
 lo,hi=atan_pi(-a/b);return 1-hi,1-lo
def projective(u,v):
 a,b=det(u,v),dot(u,v)
 if a<0 or (not a and b<0):v=neg(v)
 return v
def raw(u,r):
 v=scale(u,r);assert dot(u,v)>0
 return atan_pi(det(u,v)/dot(u,v))
def triplet(u,v,r):
 v=projective(u,v)
 return gap(u,v),gap(scale(u,r),scale(v,r)),gap(scale(u,1/r),scale(v,1/r))

# Exact outward square-root intervals for rational arguments.
def sqrt_bounds(x,T=10**30):
 assert x>=0
 k=math.isqrt((x*T*T).__floor__());lo=F(k,T);hi=F(k+1,T)
 assert lo*lo<=x<hi*hi
 return lo,hi
@lru_cache(None)
def stationary(r,a,b,c):
 A=a*r*r+b*r+c*r*r*r
 B=a*(1+r**4)+(b+c)*r*(1+r*r)
 C=a*r*r+b*r*r*r+c*r
 roots=[]
 if A==0:
    if B:roots=[(-C/B,-C/B)]
 else:
    D=B*B-4*A*C
    if D>=0:
       lo,hi=sqrt_bounds(D)
       if D==0:lo=hi=F(0)
       for s in (-1,1):
          L=(-B+s*lo)/(2*A);H=(-B+s*hi)/(2*A)
          roots.append((min(L,H),max(L,H)))
 out=[((F(1),F(0)),F(0)),((F(0),F(1)),F(0))]
 for lo,hi in roots:
    if hi<0:continue
    lo=max(F(0),lo);assert lo<=hi
    tl=sqrt_bounds(lo)[0];th=sqrt_bounds(hi)[1]
    t0=(tl+th)/2;eps=(th-tl)/(2*P0)
    for s in (-1,1):out.append(((F(1),s*t0),eps))
 return out

def extrema_ref(u,r,a,b,c):
 # W on full projective traversal; sample every stationary interval's
 # rational representative plus both endpoints and axis directions.
 L=a+min(b/r,b*r)+min(c/r,c*r);H=a+max(b/r,b*r)+max(c/r,c*r)
 lip=max(abs(L),abs(H));values=[F(0),F(a+b+c)];lo=min(values);hi=max(values);err=F(0)
 for v,delta in stationary(r,a,b,c):
    A,B,C=triplet(u,v,r);p,q=add(mul(A,a),mul(B,b),mul(C,c))
    lo=min(lo,p);hi=max(hi,q);err=max(err,lip*delta)
 return lo-err,hi+err

def phase_vectors(M):
 assert M>=1
 return [(F(0),F(-1))]+[(F(j),F(-M)) for j in range(1,M)]+[(F(M),F(-j)) for j in range(M,0,-1)]+[(F(1),F(0))]+[(F(M),F(j)) for j in range(1,M+1)]+[(F(j),F(M)) for j in range(M-1,0,-1)]+[(F(0),F(1))]
def normals():
 out=set()
 for b,c in ((1,0),(0,1),(1,1),(1,-1),(2,1),(1,2),(2,-1),(1,-2)):
    for k in range(-2*(abs(b)+abs(c))-2,2*(abs(b)+abs(c))+3,2):out.add((k-b-c,b,c))
 return sorted(out)

def rounded(L,H,T=10**6):return F(math.floor(L*T),T),F(math.ceil(H*T),T)

@lru_cache(None)
def cell(M,K,i,j,RL,RH):
 V=phase_vectors(M);assert len(V)==4*M+1 and 0<=i<4*M and 0<=j<K and 1<RL<RH
 A,B=V[i],V[i+1];assert det(A,B)>0
 u=(A[0]+B[0],A[1]+B[1]);assert det(A,u)>0 and det(u,B)>0
 R0=RL+(RH-RL)*j/K;R1=RL+(RH-RL)*(j+1)/K;r=(R0+R1)/2
 dp=max(gap(A,u)[1],gap(u,B)[1]);dr=(R1-R0)/2
 et=(R1-1/R1)*dp+dr/(R0*P0)
 er=(R1-1)*dp+dr/(2*R0*P0)
 shifts=[]
 for z in (r,1/r):
    L,H=raw(u,z);shifts.append(rounded(L-er,H+er))
 supports=[]
 for a,b,c in normals():
    L,H=extrema_ref(u,r,a,b,c);e=(abs(b)+abs(c))*et
    supports.append((a,b,c,*rounded(L-e,H+e)))
 return R0,R1,A,B,u,r,dp,dr,shifts,supports
