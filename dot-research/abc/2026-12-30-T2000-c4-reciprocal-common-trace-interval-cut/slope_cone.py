"""Exact coordinate-cone certificate for cut-aligned chord slope intervals."""
from fractions import Fraction as F
from itertools import combinations
from functools import lru_cache
from math import atan,tan,pi,floor,ceil,lcm,gcd
from functools import reduce
import sys
sys.path.insert(0,'/tmp/c4-sine-product-box-final')
from sine_product_box_v2 import PI

def atan_short(x):
    x=F(x);assert 0<=x<=F(1,2)
    a=sum((-1)**j*x**(2*j+1)/F(2*j+1) for j in range(24));return a,a+x**49/49
@lru_cache(maxsize=4096)
def atan_bounds(x):
    x=F(x)
    if x<0:a,b=atan_bounds(-x);return -b,-a
    if x>1:a,b=atan_bounds(1/x);return PI[0]/2-b,PI[1]/2-a
    if x>F(1,2):a,b=atan_bounds((1-x)/(1+x));return PI[0]/4-b,PI[1]/4-a
    return atan_short(x)
@lru_cache(maxsize=4096)
def angle_bounds(m):
    m=F(m)
    if m<0:l,h=angle_bounds(-m);return 1-h,1-l
    a,b=atan_bounds(m);return F(1,2)+a/PI[1],F(1,2)+b/PI[0]

def coordinate_row(n,vertical,edge,side,slope):
    E=list(combinations(range(n),2));assert type(edge)==int and 0<=edge<len(E) and edge!=vertical and side in (-1,1)
    v,w=E[vertical];assert w==v+1
    i,j=E[edge];m=F(slope)
    # side +1 = upper: m*dx - dy >0; side -1 = lower: -m*dx + dy>0.
    x=[F(side*m) if i<=h<j else F(0) for h in range(n-1) if h!=v]
    y=[F(-side) if i<=h<j else F(0) for h in range(n-1)]
    return x+y

def verify_certificate(n,vertical,records):
    assert len(records)>0 and len(records)<=2*n*(n-1)
    S=[F(0)]*(2*n-3);seen=set()
    for edge,side,slope,weight in records:
        assert type(edge)==int and type(side)==int and (edge,side) not in seen;seen.add((edge,side));w=F(weight);assert w>0
        r=coordinate_row(n,vertical,edge,side,F(slope))
        S=[a+w*b for a,b in zip(S,r)]
    assert all(x<=0 for x in S[:n-2]) and all(y==0 for y in S[n-2:]),S
    return S

def branch_thresholds(n,vertical,records,grid=10**6):
    verify_certificate(n,vertical,records)
    out=[]
    for e,side,m,w in records:
        l,h=angle_bounds(F(m))
        t=F(floor(l*grid),grid) if side==1 else F(ceil(h*grid),grid)
        assert 0<=t<=1
        out.append((e,side,t))
    return out

def choose_rows(n,vertical,aa,margin,grid=10**5):
    assert len(aa)==n*(n-1)//2
    records=[]
    for e,a in enumerate(aa):
        if e==vertical:continue
        if not 0<a<1:continue
        for side in (-1,1):
            t=a+side*margin
            if not 1e-8<t<1-1e-8:continue
            s=tan(pi*(t-.5));m=F(ceil(s*grid) if side==1 else floor(s*grid),grid)
            records.append((e,side,str(m)))
    return records

def find_certificate(n,vertical,records):
    """LP discovers support only; reconstruct exact positive rational weights."""
    import numpy as np
    from scipy.optimize import linprog
    import sympy as sy
    exact=[coordinate_row(n,vertical,*r) for r in records]
    if not exact:return None
    M=np.asarray(exact,dtype=float);sc=np.maximum(1,np.max(np.abs(M),axis=1));Z=M/sc[:,None];k=n-2
    E=np.vstack([Z[:,k:].T,np.ones(len(Z))]);b=np.r_[np.zeros(n-1),1.]
    obj=np.asarray([1.+(i%11)*.001 for i in range(len(Z))]);res=linprog(obj,A_ub=Z[:,:k].T,b_ub=np.zeros(k),A_eq=E,b_eq=b,bounds=(0,None),method='highs')
    if not res.success:return None
    J=[int(j) for j in np.flatnonzero(res.x>1e-8)];v=Z[:,:k].T@res.x
    if not J:return None
    cols=[[sy.Rational(x.numerator,x.denominator) for x in exact[j]] for j in J]
    eff=[float(res.x[j]/sc[j]) for j in J];zsum=sum(eff);eff=[v/zsum for v in eff]
    for tol in (1e-8,1e-7,1e-6,1e-5,1e-9):
        active=list(range(k,2*n-3))+[i for i in range(k) if abs(v[i])<=tol]
        A=sy.Matrix([[col[i] for col in cols] for i in active]+[[1]*len(J)]);Y=sy.Matrix([0]*len(active)+[1])
        try:sol,pars,free=A.gauss_jordan_solve(Y,freevar=True)
        except ValueError:continue
        if len(pars):
            sub={p:sy.Rational(str(eff[j])) for p,j in zip(pars,free)};sol=sol.subs(sub)
        if any(x<=0 or not x.is_Rational for x in sol):continue
        den=lcm(*(int(x.q) for x in sol));ww=[int(x*den) for x in sol];g=reduce(gcd,ww);ww=[x//g for x in ww]
        out=[[*records[j],str(w)] for j,w in zip(J,ww)]
        try:verify_certificate(n,vertical,out)
        except AssertionError:continue
        return out
    return None

def choose(n,vertical,angles,margins=(.05,.025,.0125,.00625,.003125,.0015,.00075,.0003,.0001)):
    best=None
    for h in margins:
        R=choose_rows(n,vertical,angles,h);C=find_certificate(n,vertical,R)
        if C is None:continue
        T=branch_thresholds(n,vertical,C)
        gap=min((float(t)-angles[e]) if s==1 else (angles[e]-float(t)) for e,s,t in T)
        if gap<=1e-8:continue
        score=gap/len(C)**.65
        if best is None or score>best[0]:best=(score,C,T)
        if len(C)<=6:break
    return best
