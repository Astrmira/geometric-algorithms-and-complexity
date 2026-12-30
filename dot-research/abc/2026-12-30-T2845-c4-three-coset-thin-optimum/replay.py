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
rt=Q(F(0),F(1));l=2+2*rt;D=12+8*rt;r=1/rt;a=1-r;mm=1-2*a
assert D==rt*l*l/2 and 3/D==(2*rt-3)/4 and D>25
e=pt(l,0);f=pt(l/2,rt*l/2);offs=[pt(0,0),add(mul(a,e),mul(a,f)),add(mul(r,e),mul(2*a,f))]
assert cross(e,f)==D and n2(e)==n2(f)==n2(sub(e,f))==l*l
assert mm>0 and a>mm and a*(3+rt)==2 and (rt-1)*(1+rt)==2
rows=0;short=0;second=0;auto=0
for m,k in product(range(-20,21),repeat=2):
    if gcd(abs(m),abs(k))!=1:continue
    v=add(mul(m,e),mul(k,f));z=m*m+m*k+k*k
    assert n2(v)==l*l*z
    phases=[(cross(v,p)/D)%1 for p in offs];g=cg(phases)
    assert (D*g)**2<=4*n2(v)
    if z==1:
        assert sorted(gaps(phases))==[mm,a,a] and g==a and (D*g)**2==4*n2(v);short+=1
    elif z==3:
        assert g==rt-1 and sorted(gaps(phases))==[q(0),2-rt,rt-1] and (D*g)**2==4*n2(v);second+=1
    else:
        assert z>=7 and D*D<4*n2(v);auto+=1
    rows+=1
assert short==second==6
# Direct equality matrix, phase columns with common order 0,p,q.
coordsA=[q(0),a,2*a];coordsB=[q(0),a,r];
gapA=[a,a,mm];gapB=[a,mm,a];gapC=[mm,a,a]
assert all(gapA[i]+gapB[i]+gapC[i]==1 for i in range(3))
# Verify ordinary rational phase triples with same/reverse cyclic order, ties included.
phase_banks=0;same=0;opposite=0;ties=0;span_checks=0
for den in [5,6,7,8,9,10,12,15]:
 for i,j,k,t in product(range(den),repeat=4):
    x=[F(0),F(i,den),F(j,den)];y=[F(0),F(k,den),F(t,den)]
    A=cg(x);B=cg(y)
    if A>B or A+B>=1:continue
    # actual phase order x unique, y can tie
    assert len(set(x))==3 and A<F(1,2)
    order=sorted(range(3),key=lambda z:x[z]);assert order[0]==0
    nxt=order[1:]+order[:1]
    ga=[(x[v]-x[u])%1 for u,v in zip(order,nxt)]
    gb=[(y[v]-y[u])%1 for u,v in zip(order,nxt)]
    z=[(x[t]+y[t])%1 for t in range(3)]
    C=max(B,cg(z)); assert sum(ga)==1
    if sum(gb)==1:
        same+=1
        gc=[1-ai-bi for ai,bi in zip(ga,gb)]
        assert all(ci>0 for ci in gc) and sum(gc)==1
        assert gc==[((-z[v])-(-z[u]))%1 for u,v in zip(order,nxt)]
        assert max(gc)<=C
        dif=[ai-bi for ai,bi in zip(ga,gb)]; ph=[(x[t]-y[t])%1 for t in range(3)]
        cap=2*A+C-1
    else:
        opposite+=1
        gb=[(y[u]-y[v])%1 for u,v in zip(order,nxt)]; assert sum(gb)==1
        dif=[ai-bi for ai,bi in zip(ga,gb)];ph=z;cap=A+2*B-1
    assert sum(dif)==0 and max(abs(z) for z in dif)<=cap
    lifts=[F(0),dif[0],dif[0]+dif[1]]
    assert [z%1 for z in lifts]==[ph[u] for u in order]
    assert max(lifts)-min(lifts)==max(abs(z) for z in dif)
    assert cg(ph)>=1-(max(lifts)-min(lifts))>=1-cap
    if len(set(y))<3:ties+=1
    phase_banks+=1;span_checks+=4
# Analytic endpoint constants, exact rational radical comparison certificates.
assert F(4,85)<F(11,50)**2 and rt>F(17,10) and rt<F(7,4)
assert D==(3+rt)**2/(rt/2)
assert F(2)*F(45,16)*(F(4,7)+F(4,9))-6==F(-2,7)
assert F(1486,100)**2<221 and F(2051,100)**2<421 and F(861,100)**2>74
assert F(1486+2051-2*861,100)-18==F(15,100)
assert F(221,100)<F(3,2)**2 and F(421,100)>4
assert F(180,7)<D
# Rational sqrt enclosures confirm true 2D Gauss range geometry on a broad nonextremal bank.
def ceil_sqrt(u):
    S=10**10;n=isqrt((u*S*S).__floor__()); x=F(n,S)
    return x if x*x==u else F(n+1,S)
geometry=0
for i in range(0,61):
    c=F(i,120)
    for j in range(86,601):
        h=F(j,100)
        if c*c+h*h<1:continue
        L=2+ceil_sqrt((1-c)**2+h*h)+ceil_sqrt((1+c)**2+h*h)
        G=1+2*ceil_sqrt(c*c+h*h)+ceil_sqrt((1-c)**2+h*h)
        assert min(F(6),L)**2/h<D and min(F(6),G)**2/h<D
        geometry+=1
# Actual Minkowski bounded witnesses in the Q(sqrt3) lattice; true coset coordinates.
def nearest(z):return (z+F(1,2)).fl()
def unit(t):return pt((1-t*t)/(1+t*t),2*t/(1+t*t))
vs=[(add(mul(m,e),mul(k,f)),m,k) for m,k in product(range(-8,9),repeat=2) if gcd(abs(m),abs(k))==1]
centers=[add(mul(F(i,7),e),mul(F(j,7),f)) for i,j in [(0,0),(1,1),(3,5),(6,6),(4,2),(7,7),(2,6),(6,1),(0,4)]]
dirs=[pt(1,0),pt(0,1),pt(-1,0)]+[unit(F(i,j)) for i in range(-12,13) for j in [1,3,7] ]
actual_dirs=0; witnesses=0;powers=0
for u in dirs:
    assert n2(u)==1
    fitting=[(v,m,k) for v,m,k in vs if abs(dot(u,v))<=D and abs(cross(u,v))<=1]
    assert fitting
    v,m,k=min(fitting,key=lambda z:n2(z[0]));v2=n2(v)
    rr,ss=next((rr,ss) for rr,ss in product(range(-16,17),repeat=2) if m*ss-k*rr==1)
    w=add(mul(rr,e),mul(ss,f));assert cross(v,w)==D
    actual_dirs+=1
    for c in centers:
        opts=[]
        for p in offs:
            j=nearest(-cross(v,sub(p,c))/D); pp=add(p,mul(j,w))
            opts.append((abs(cross(v,sub(pp,c))),pp))
        _,p=min(opts,key=lambda z:z[0]); z=sub(p,c);assert cross(v,z)**2<=v2
        fl=(dot(v,z)/v2).fl(); valid=[]
        for i in [-fl,-fl-1]:
            pp=add(p,mul(i,v));zz=sub(pp,c)
            assert abs(dot(v,zz))<=v2 and n2(zz)<=D*D+2
            if abs(cross(u,zz))<=1:valid.append(pp)
        assert valid;pp=valid[0];zz=sub(pp,c)
        aa=(cross(pp,f)/D)%1;bb=(cross(e,pp)/D)%1
        assert (aa,bb) in [(q(0),q(0)),(a,a),(r,2*a)]
        witnesses+=1
        for K in [1,2,5,15,60]:
            K2=F(K*K); C0=D*D+2
            power=dot(u,zz)**2/(K2+C0)+cross(u,zz)**2/(1+C0/K2)
            assert power<=1;powers+=1
print('actual algebraic primitive periods',rows,'first/second shell signed',short,second,'automatic farther',auto)
print('actual rational phase triples',phase_banks,'same/reverse',same,opposite,'phase coincidences',ties,'exact span checks',span_checks)
print('exact Gauss normalized geometry controls',geometry,'endpoint radical/derivative checks PASS')
print('actual Q(sqrt3) rational direction banks',actual_dirs,'bounded true stock witnesses',witnesses,'finite ellipse powers',powers,'ALL PASS')
