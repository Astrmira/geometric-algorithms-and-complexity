"""Exact joint horizontal-gap/reciprocal trace interval coordinate cone."""
from fractions import Fraction as F
from itertools import combinations
from math import gcd,lcm,floor,ceil
from functools import reduce
from joint_cone import joint_row
from slope_cone import choose_rows,angle_bounds

def auxrow(n,h,s,typ,A,B):
    assert type(h)==type(s)==type(typ)==int and 0<=h<n-1 and s in (-1,1) and typ in (0,1,2)
    k=n-2;R=[F(0)]*(k+3*(n-1));i=[k+f*(n-1)+h for f in range(3)]
    if typ==0:R[i[0]]=F(s)
    elif typ==1:R[i[0]]=-s*F(A);R[i[1]]=R[i[2]]=F(s)
    else:R[i[0]]=s*F(B);R[i[1]]=R[i[2]]=F(-s)
    return R

def row(n,vertical,bound,A,B,rec):
    E=list(combinations(range(n),2));v,w=E[vertical];assert w==v+1
    if rec[0]=='s':
        _,f,e,s,m=rec;assert type(f)==type(e)==type(s)==int
        return joint_row(n,3,vertical,f,e,s,F(m))
    assert rec[0]=='a';_,h,s,typ=rec
    if h==v:assert s==(1 if bound else -1)
    return auxrow(n,h,s,typ,A,B)

def verify(n,vertical,bound,A,B,R):
    A,B=F(A),F(B);assert A<B and A>=2 and type(bound)==int and bound in (0,1)
    k=n-2;S=[F(0)]*(k+3*(n-1));strict=0;seen=set();sg={}
    for rec in R:
        w=F(rec[-1]);assert w>0
        if rec[0]=='s':
            assert len(rec)==6;_,f,e,s,m,_=rec;key=('s',f,e,s);strict+=1
        else:
            assert rec[0]=='a' and len(rec)==5;_,h,s,typ,_=rec;key=('a',h,typ)
            if h in sg:assert sg[h]==s
            sg[h]=s
        assert key not in seen;seen.add(key)
        rr=row(n,vertical,bound,A,B,rec[:-1]);S=[x+w*y for x,y in zip(S,rr)]
    assert strict>0 and all(x<=0 for x in S[:k]) and all(y==0 for y in S[k:])
    return S

def threshold_pack(n,vertical,bound,A,B,pack,grid=10**6):
    A,B=F(A),F(B);E=list(combinations(range(n),2));v,w=E[vertical];assert w==v+1
    last=A;out=[];seen=set()
    for l,h,R in pack:
        l,h=F(l),F(h);assert l==last and l<h<=B;last=h;verify(n,vertical,bound,l,h,R)
        for rec in R:
            if rec[0]=='s':
                _,f,e,s,m,_=rec;lo,hi=angle_bounds(F(m))
                t=F(floor(lo*grid),grid) if s==1 else F(ceil(hi*grid),grid)
                q=(f,e,s,t)
            else:
                _,i,s,typ,_=rec
                if i==v:continue
                q=(0,E.index((i,i+1)),-s,F(1,2))
            if q not in seen:seen.add(q);out.append(q)
    assert last==B and out
    return out

def discover(n,vertical,bound,A,B,records):
    import numpy as np
    import sympy as sy
    from scipy.optimize import linprog
    k=n-2;ny=3*(n-1);exact=[row(n,vertical,bound,A,B,r) for r in records]
    if not exact:return None
    M=np.asarray(exact,dtype=float);sc=np.maximum(1,np.max(np.abs(M),axis=1));Z=M/sc[:,None]
    E=np.vstack([Z[:,k:].T,np.ones(len(Z))]);b=np.r_[np.zeros(ny),1.]
    obj=np.asarray([1.+(i%11)*.001 for i in range(len(Z))])
    res=linprog(obj,A_ub=Z[:,:k].T,b_ub=np.zeros(k),A_eq=E,b_eq=b,bounds=(0,None),method='highs')
    if not res.success:return None
    J=[int(j) for j in np.flatnonzero(res.x>1e-8)];v=Z[:,:k].T@res.x
    if not J or not any(records[j][0]=='s' for j in J):return None
    cols=[[sy.Rational(x.numerator,x.denominator) for x in exact[j]] for j in J];eff=[float(res.x[j]/sc[j]) for j in J];z=sum(eff);eff=[w/z for w in eff]
    for tol in (1e-8,1e-7,1e-6,1e-5,1e-9):
        active=list(range(k,k+ny))+[i for i in range(k) if abs(v[i])<=tol]
        M0=sy.Matrix([[col[i] for col in cols] for i in active]+[[1]*len(J)]);Y=sy.Matrix([0]*len(active)+[1])
        try:sol,pars,free=M0.gauss_jordan_solve(Y,freevar=True)
        except ValueError:continue
        if len(pars):sol=sol.subs({p:sy.Rational(str(eff[j])) for p,j in zip(pars,free)})
        if any(x<=0 or not x.is_Rational for x in sol):continue
        den=lcm(*(int(x.q) for x in sol));ww=[int(x*den) for x in sol];g=reduce(gcd,ww);ww=[x//g for x in ww]
        out=[[*records[j],str(w)] for j,w in zip(J,ww)]
        try:verify(n,vertical,bound,A,B,out)
        except AssertionError:continue
        return out
    return None

def inputs(n,vertical,bound,angles,h):
    E=list(combinations(range(n),2));v,w=E[vertical];assert w==v+1 and len(angles)==3
    rr=[['s',f,*r] for f,aa in enumerate(angles) for r in choose_rows(n,vertical,aa,h)]
    for i in range(n-1):
        if i==v:s=1 if bound else -1
        else:
            a=angles[0][E.index((i,i+1))]
            if abs(a-.5)<=1e-7:continue
            s=1 if a>.5 else -1
        rr.extend(['a',i,s,t] for t in (0,1,2))
    return rr

def choose_coupled(n,vertical,bound,A,B,angles,margins=(.025,.0125,.00625,.003125,.0015,.0005),bins=(1,2,4)):
    A,B=F(A),F(B);best=None
    for h in margins:
        R=inputs(n,vertical,bound,angles,h)
        for s in bins:
            pack=[];valid=True
            for j in range(s):
                l=A+(B-A)*F(j,s);u=A+(B-A)*F(j+1,s)
                C=discover(n,vertical,bound,l,u,R)
                if C is None:valid=False;break
                pack.append([str(l),str(u),C])
            if not valid:continue
            T=threshold_pack(n,vertical,bound,A,B,pack)
            gap=min((float(t)-angles[f][e]) if si==1 else angles[f][e]-float(t) for f,e,si,t in T)
            score=gap/len(T)**.65
            if score>1e-8 and (best is None or score>best[0]):best=(score,pack,T)
            # Coarser successful partition generally has smaller support.
            break
        if best and len(best[2])<=7:break
    return best
