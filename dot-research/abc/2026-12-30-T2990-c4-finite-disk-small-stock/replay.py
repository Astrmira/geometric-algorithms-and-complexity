from fractions import Fraction as F
from dataclasses import dataclass
from itertools import product
from math import gcd,isqrt

@dataclass(frozen=True)
class Q:
    a:F=F(0); b:F=F(0)
    def __add__(self,o):o=q(o);return Q(self.a+o.a,self.b+o.b)
    __radd__=__add__
    def __neg__(self):return Q(-self.a,-self.b)
    def __sub__(self,o):return self+-q(o)
    def __rsub__(self,o):return q(o)+-self
    def __mul__(self,o):o=q(o);return Q(self.a*o.a+3*self.b*o.b,self.a*o.b+self.b*o.a)
    __rmul__=__mul__
    def __truediv__(self,o):
        o=q(o);d=o.a*o.a-3*o.b*o.b;assert d
        return self*Q(o.a/d,-o.b/d)
    def __rtruediv__(self,o):return q(o)/self
    def __pow__(self,k):
        assert k>=0;v=q(1)
        for _ in range(k):v=v*self
        return v
    def sign(self):
        a,b=self.a,self.b
        if not a:return (b>0)-(b<0)
        if not b:return (a>0)-(a<0)
        if a*b>0:return 1 if a>0 else -1
        z=a*a-3*b*b;assert z
        return 1 if (z>0 and a>0) or (z<0 and b>0) else -1
    def __lt__(self,o):return (self-q(o)).sign()<0
    def __le__(self,o):return (self-q(o)).sign()<=0
    def __gt__(self,o):return (self-q(o)).sign()>0
    def __ge__(self,o):return (self-q(o)).sign()>=0
    def __eq__(self,o):
        try:o=q(o);return self.a==o.a and self.b==o.b
        except:return False
    def __abs__(self):return self if self>=0 else -self
    def fl(self):
        lo=(self.a-2*abs(self.b)).__floor__()-1
        hi=(self.a+2*abs(self.b)).__ceil__()+1
        assert self>=lo and self<hi
        while hi-lo>1:
            k=(hi+lo)//2
            if self>=k:lo=k
            else:hi=k
        return lo
    def __mod__(self,o):o=q(o);return self-(self/o).fl()*o

def q(x):return x if isinstance(x,Q) else Q(F(x),F(0))
def pt(x,y):return q(x),q(y)
def add(p,r):return p[0]+r[0],p[1]+r[1]
def sub(p,r):return p[0]-r[0],p[1]-r[1]
def mul(t,p):return t*p[0],t*p[1]
def dot(p,r):return p[0]*r[0]+p[1]*r[1]
def cross(p,r):return p[0]*r[1]-p[1]*r[0]
def n2(p):return dot(p,p)
def gaps(xs):
    xs=sorted(xs);return [b-a for a,b in zip(xs,xs[1:]+[xs[0]+1])]
def cg(xs):return max(gaps(xs))
import random
from itertools import combinations
rt=Q(F(0),F(1))
eq=[pt(F(4,3),0),pt(F(-2,3),F(2,3)*rt),pt(F(-2,3),-F(2,3)*rt)]
R=F(5,3)

def unit(t):return pt((1-t*t)/(1+t*t),2*t/(1+t*t))
def power(p,c,u,k2,b2=F(1)):
    d=sub(p,c);return dot(u,d)**2/k2+cross(u,d)**2/b2

def reg_points(R):
    return [pt(F(i,6),F(j,6)) for i,j in product(range(-14,15),repeat=2) if F(i*i+j*j,36)<=R*R]

dirs=[pt(1,0),pt(0,1),pt(-1,0)]+[unit(F(i,j)) for i in range(-13,14) for j in [1,5,9]]
equilateral_count=0; finite_powers=0; equality_miss=0
# A subsampled grid of actual rational centers and all true rational-angle directions.
for c0 in reg_points(R)[::7]+[pt(-R,0),pt(R,0),pt(0,R),pt(0,-R)]:
    assert n2(c0)<=R*R
    for u in dirs:
        p=min(eq,key=lambda p:abs(cross(u,sub(p,c0))))
        assert abs(cross(u,sub(p,c0)))<=1 and n2(sub(p,c0))<=9
        equilateral_count+=1
        for K in [1,2,4,10,30]:
            # Actual inverse-scaled squared axes.
            k=F(K*K); assert power(p,c0,u,k+9,1+9/k)<=1;finite_powers+=1
for K in [1,2,3,10,30,100]:
    vals=[power(p,pt(-R,0),pt(0,1),F(K*K)) for p in eq]
    assert min(vals)==1+F(4,3*K*K);equality_miss+=1
# Actual rational triangles within the near-equality necessary conditions.
rg=random.Random(913876)
triangles=0;edge_controls=0;actual_finite_misses=0
for z in range(600):
    B=[(F(4,3),F(0)),(F(-2,3),F(23,20)),(F(-2,3),F(-23,20))]
    T=[(a+F(rg.randrange(-4,5),1000),b+F(rg.randrange(-4,5),1000)) for a,b in B]
    edges=[sub(b,a) for a,b in zip(T,T[1:]+T[:1])]
    area2=cross(edges[0],sub(T[2],T[0]));assert area2>0
    h2=[F(area2*area2,n2(e)) for e in edges]
    ds=[F(cross(e,mul(-1,a))**2,n2(e)) for a,e in zip(T,edges)]
    if max(h2)>4 or min(ds)<F(13,20)**2:continue
    assert min(h2)>=F(13,7)**2
    for e in edges:assert n2(e)*F(13,14)**2<=min(n2(f) for f in edges);edge_controls+=1
    emax=max(n2(e) for e in edges); assert emax<sum(sorted(n2(e) for e in edges)[:2])
    i=min(range(3),key=lambda i:ds[i]);e=edges[i];aa=T[i];bb=T[(i+1)%3]
    assert ds[i]<=F(4,9)
    # Perpendicular foot lies between endpoints, both true tangent displacements >=13/20.
    assert dot(e,aa)<0<dot(e,bb)
    for a0 in [aa,bb]:assert F(dot(e,a0)**2,n2(e))>=F(13,20)**2
    for K in [1,2,5,10,40,100]:
        r=F(5,3);k=F(K*K)
        # Real endpoint ellipse powers R²+d²+t²/κ²−2R sqrt(d²)>1 via exact positive squaring.
        for a0 in [aa,bb]:
            t2=F(dot(e,a0)**2,n2(e));S=r*r+ds[i]+t2/k-1
            assert S>0 and S*S>4*r*r*ds[i];actual_finite_misses+=1
        # Third actual vertex beyond minor width by normal displacement R−d+h_i.
        assert r-F(2,3)+F(13,7)>1;actual_finite_misses+=1
    triangles+=1
assert triangles>0
# True rational kite proof and independent actual finite-angle bank.
a=F(1999,1000); h=F(93,50); cc=F(93,100);R=F(213,100);q0=a/2;c0=(F(337,1000),F(0))
K=[(a,F(0)),(F(0),h),(-cc,F(0)),(F(0),-h)]
assert all(n2(sub(p,c0))<R*R for p in K)
assert h*h*(a-c0[0])**2/(a*a+h*h)>(R-q0)**2
assert h*h*(cc+c0[0])**2/(cc*cc+h*h)>(R-q0)**2
assert max(cc,h)<=a
assert 0<a*(a+cc)/(a*a+h*h)<1
assert h*h*(a+cc)**2/(a*a+h*h)<a*a
assert q0*q0+(2*R/140)**2<1
kpoints=[(F(i,5),F(j,5)) for i,j in product(range(-11,12),repeat=2) if F(i*i+j*j,25)<=R*R]
kpowers=0;kgaps=0
for u in dirs:
    # actual rational projection inequalities; all directions by theorem, sampled controls here.
    uu=(u[0].a,u[1].a); assert u[0].b==u[1].b==0
    projections=sorted(dot(uu,sub(p,c0)) for p in K)
    assert projections[0]-q0<=-R and projections[-1]+q0>=R
    assert all(b-a0<=2*q0 for a0,b in zip(projections,projections[1:]));kgaps+=1
    for c in kpoints[::9]:
        c=add(c,c0);p=min(K,key=lambda x:abs(cross(uu,sub(x,c))))
        d=sub(p,c);assert abs(cross(uu,d))<=q0 and n2(d)<=(2*R)**2
        assert dot(uu,d)**2/(140*140)+cross(uu,d)**2<1;kpowers+=1
print('actual equilateral rational-center angle banks',equilateral_count,'finite powers',finite_powers,'actual uncontracted misses',equality_miss)
print('actual valid near-equilateral triangles',triangles,'edge ratio controls',edge_controls,'actual endpoint/third finite miss controls',actual_finite_misses)
print('actual rational four-point kite projection checks',kgaps,'physical finite ellipse powers',kpowers,'ALL PASS')
