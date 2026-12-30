"""Joint-frame exact coordinate-cone certificate with common horizontal gaps."""
from fractions import Fraction as F
from math import lcm,gcd,floor,ceil
from functools import reduce
from slope_cone import coordinate_row,angle_bounds,choose_rows

def joint_row(n,f,vertical,frame,edge,side,m):
    assert type(frame)==int and 0<=frame<f
    r=coordinate_row(n,vertical,edge,side,m);k=n-2
    return r[:k]+[F(0)]*(frame*(n-1))+r[k:]+[F(0)]*((f-frame-1)*(n-1))

def verify_joint(n,f,vertical,records):
    assert 1<=f<=3 and 0<len(records)<=2*f*n*(n-1)
    k=n-2;S=[F(0)]*(k+f*(n-1));seen=set()
    for frame,e,s,m,w in records:
        assert type(frame)==type(e)==type(s)==int and (frame,e,s) not in seen;seen.add((frame,e,s));w=F(w);assert w>0
        r=joint_row(n,f,vertical,frame,e,s,F(m));S=[a+w*b for a,b in zip(S,r)]
    assert all(q<=0 for q in S[:k]) and all(q==0 for q in S[k:]),S
    return S

def thresholds(n,f,vertical,records,grid=10**6):
    verify_joint(n,f,vertical,records);R=[]
    for frame,e,s,m,w in records:
        l,h=angle_bounds(F(m));t=F(floor(l*grid),grid) if s==1 else F(ceil(h*grid),grid)
        assert 0<=t<=1;R.append((frame,e,s,t))
    return R

def find(n,f,vertical,records):
    import numpy as np
    from scipy.optimize import linprog
    import sympy as sy
    exact=[joint_row(n,f,vertical,*r) for r in records];k=n-2;ny=f*(n-1)
    if not exact:return None
    M=np.asarray(exact,dtype=float);sc=np.maximum(1,np.max(np.abs(M),axis=1));Z=M/sc[:,None]
    E=np.vstack([Z[:,k:].T,np.ones(len(Z))]);b=np.r_[np.zeros(ny),1.]
    obj=np.asarray([1.+(i%11)*.001 for i in range(len(Z))]);res=linprog(obj,A_ub=Z[:,:k].T,b_ub=np.zeros(k),A_eq=E,b_eq=b,bounds=(0,None),method='highs')
    if not res.success:return None
    J=[int(j) for j in np.flatnonzero(res.x>1e-8)];v=Z[:,:k].T@res.x
    if not J:return None
    cols=[[sy.Rational(x.numerator,x.denominator) for x in exact[j]] for j in J];eff=[float(res.x[j]/sc[j]) for j in J];z=sum(eff);eff=[w/z for w in eff]
    for tol in (1e-8,1e-7,1e-6,1e-5,1e-9):
        active=list(range(k,k+ny))+[i for i in range(k) if abs(v[i])<=tol]
        A=sy.Matrix([[col[i] for col in cols] for i in active]+[[1]*len(J)]);Y=sy.Matrix([0]*len(active)+[1])
        try:sol,pars,free=A.gauss_jordan_solve(Y,freevar=True)
        except ValueError:continue
        if len(pars):sol=sol.subs({p:sy.Rational(str(eff[j])) for p,j in zip(pars,free)})
        if any(x<=0 or not x.is_Rational for x in sol):continue
        den=lcm(*(int(x.q) for x in sol));ww=[int(x*den) for x in sol];g=reduce(gcd,ww);ww=[x//g for x in ww]
        out=[[*records[j],str(w)] for j,w in zip(J,ww)]
        try:verify_joint(n,f,vertical,out)
        except AssertionError:continue
        return out
    return None

def choose_joint(n,vertical,angles,margins=(.05,.025,.0125,.00625,.003125,.0015,.00075,.0003,.0001)):
    f=len(angles);assert 1<=f<=3
    best=None
    for h in margins:
        R=[[i,*row] for i,a in enumerate(angles) for row in choose_rows(n,vertical,a,h)]
        C=find(n,f,vertical,R)
        if C is None:continue
        T=thresholds(n,f,vertical,C)
        gap=min((float(t)-angles[i][e]) if s==1 else angles[i][e]-float(t) for i,e,s,t in T)
        if gap<=1e-8:continue
        score=gap/len(C)**.65
        if best is None or score>best[0]:best=(score,C,T)
        if len(C)<=6:break
    return best
