from fractions import Fraction as Q
from itertools import product
from math import gcd,ceil
import random

def add(p,q):return p[0]+q[0],p[1]+q[1]
def sub(p,q):return p[0]-q[0],p[1]-q[1]
def mul(t,p):return p[0]*t,p[1]*t

def dot(p,q):return p[0]*q[0]+p[1]*q[1]
def cross(p,q):return p[0]*q[1]-p[1]*q[0]
def perp(p):return -p[1],p[0]
def norm2(p):return dot(p,p)
def ceilq(q):return -(-q.numerator//q.denominator)
def floor(q):return q.numerator//q.denominator if isinstance(q,Q) else q

def cgap(xs,H):
    ss=sorted(set(x%H for x in xs)); assert ss
    return max((b-a,a,b) for a,b in zip(ss,ss[1:]+[ss[0]+H]))

def phase(p,v,D):return Q(cross(v,p),D)%1

def vect(e,f,m,l):return add(mul(m,e),mul(l,f))
def checks(e,f,offs,m,l):
    D=cross(e,f);v=vect(e,f,m,l)
    t,_,_=cgap([phase(p,v,D) for p in offs],Q(1))
    return D*D*t*t<=4*norm2(v)

def true_center(e,f,offs,m,l):
    D=cross(e,f);v=vect(e,f,m,l);v2=norm2(v)
    assert D*D>=v2 # H>=1
    gv,tl,tr=cgap([phase(p,v,D) for p in offs],Q(1)); d0=D*(tl+tr)/2
    r,s=next((r,s) for r in range(-25,26) for s in range(-25,26) if m*s-l*r==1)
    w=vect(e,f,r,s);assert cross(v,w)==D
    ax=[];eligible=[]
    for q in offs:
        j0=floor(Q(d0-cross(v,q),D))
        for j in range(j0-3,j0+4):
            p=add(q,mul(j,w))
            delta=cross(v,p)-d0
            if delta*delta<=v2:
                assert delta*delta>=D*D*gv*gv/4
                ax.append(Q(dot(v,p)%v2));eligible.append((p,delta))
    assert len(ax)<=3*len(offs)
    if not ax:return None
    gap,al,ar=cgap(ax,Q(v2)); a0=(al+ar)/2
    c=mul(Q(1,v2),add(mul(a0,v),mul(d0,perp(v))))
    assert dot(v,c)==a0 and cross(v,c)==d0
    assert gap>=Q(v2,len(ax))>=Q(v2,3*len(offs))
    for p,de in eligible:
        dis=abs(((dot(v,sub(p,c))+Q(v2,2))%v2)-Q(v2,2))
        assert dis>=gap/2
    return c,v,gv,gap

banks=[]
# Actual valid strip stocks from genuine square boundaries. At k=1 exactly one stock class.
for k in range(1,8):
    L=2*k; e=(L,0);f=(0,L)
    offs=[(2*i,0) for i in range(k)]+[(0,2*j) for j in range(1,k)]
    assert len(offs)==2*k-1
    banks.append((e,f,offs,True))
banks.append(((3,0),(0,4),[(0,0),(1,2)],True))
# Actual random lattice/coset candidates, including phase coincidences and failures.
rg=random.Random(21844)
for n in range(1,8):
 for k in range(9):
    a=Q(rg.randrange(4,9*n+3),4)
    c=a*Q(rg.randrange(0,5),8)
    h=max(a,Q(rg.randrange(3,9*n+3),4))
    e=(a,Q(0));f=(c,h);D=cross(e,f)
    if D<n or D*D>Q(64*n**4,3) or norm2(f)>Q(16*n*n,3):continue
    if a<Q(D,2*n):continue
    uv=[(Q(0),Q(0))]
    while len(uv)<n:
        u,v=Q(rg.randrange(9),9),Q(rg.randrange(9),9)
        if (u,v) not in uv:uv.append((u,v))
    offs=[add(mul(u,e),mul(v,f)) for u,v in uv]
    banks.append((e,f,offs,None))

bank_dirs=0; outside_dirs=0; passes=0; failures=0; phase_ties=0; center_banks=0; powers=0; misses=0
for e,f,offs,expected in banks:
    n=len(offs);D=cross(e,f);B=2*n
    assert D>=n and norm2(f)<=Q(16*n*n,3)
    assert 0<=dot(e,f)<=Q(norm2(e),2) and norm2(e)<=norm2(f)
    dirs=[(m,l) for m,l in product(range(-B,B+1),repeat=2) if gcd(abs(m),abs(l))==1]
    accepted=all(checks(e,f,offs,m,l) for m,l in dirs)
    if expected is not None:assert accepted==expected
    passes+=accepted;failures+=not accepted
    for m,l in product(range(-B-4,B+5),repeat=2):
        if gcd(abs(m),abs(l))!=1:continue
        v=vect(e,f,m,l)
        if abs(m)>B or abs(l)>B:
            assert norm2(v)*4>=D*D and checks(e,f,offs,m,l)
            outside_dirs+=1
        else:
            phases=[phase(p,v,D) for p in offs]
            phase_ties+=len(phases)!=len(set(phases));bank_dirs+=1
    # A bounded selection of real row directions with H>=1, no discrete angle surrogate.
    ds=[(m,l) for (m,l) in dirs if norm2(vect(e,f,m,l))<=D*D]
    ds=sorted(ds,key=lambda z:(norm2(vect(e,f,*z)),z))[:8]
    for m,l in ds:
        res=true_center(e,f,offs,m,l)
        if res is None:continue
        c,v,gv,gap=res; v2=norm2(v)
        alpha=Q(cross(c,f),D); beta=Q(cross(e,c),D)
        for k in [1,2,5]:
            k2=Q(k*k)
            # Any point inside Euclidean radius k must have coefficient bounds by determinant.
            aa=ceilq(Q(k*(abs(f[0])+abs(f[1])),D))+2
            bb=ceilq(Q(k*(abs(e[0])+abs(e[1])),D))+2
            low=(D*gv)**2/(4*v2)+gap*gap/(4*v2*k2)
            found=False
            for i,j in product(range(floor(alpha)-aa,floor(alpha)+aa+2), range(floor(beta)-bb,floor(beta)+bb+2)):
                for p in offs:
                    q=add(p,vect(e,f,i,j)); delta=sub(q,c)
                    transverse=Q(cross(v,delta)**2,v2)
                    axial=Q(dot(v,delta)**2,v2*k2)
                    if transverse<=1:
                        assert transverse>=Q((D*gv)**2,4*v2) and abs(dot(v,delta))>=gap/2
                    pwr=transverse+axial
                    if pwr<=1:found=True
                    powers+=1
            if low>1:assert not found;misses+=1
            assert gap*gap/(4*v2*k2)>=Q(v2,36*n*n*k2)
            center_banks+=1
print('actual period candidate banks',len(banks),'strip valid',passes,'invalid',failures)
print('finite primitive checks',bank_dirs,'omitted primitive exact controls',outside_dirs,'coincident-projection phase banks',phase_ties)
print('actual joint gap-midpoint ellipse banks',center_banks,'direct finite empty ellipse controls',misses,'actual powers',powers)
# Algebraic error constants for all N/aspect pairs.
checksN=0
for N in [1,2,3,5,10,20,100]:
 for k in [1,2,3,10,50,100]:
    d=Q(1,144*N*N*k*k); C=Q(64*N**4,3)+2
    assert 1/(1-d)>1 and 1/(1-d)<1+C/(k*k)
    assert Q(1,4)/(1-d)<1
    checksN+=1
print('exact convergence error constants',checksN,'ALL PASS')
