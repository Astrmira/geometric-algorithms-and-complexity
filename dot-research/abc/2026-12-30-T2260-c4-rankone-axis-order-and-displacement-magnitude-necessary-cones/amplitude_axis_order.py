"""Exact phase-cut projection-order disjunction with coupled raw-displacement amplitudes."""
from axis_order_cone import *
from joint_axis_order import joint_cases
from fractions import Fraction as F
@lru_cache(None)
def amplitude_cases(code,vertical,bound):
    A=direction_poset(code);fixed={C:0,vertical:2*bound};res=set();old=set(joint_cases(code,vertical,bound)[0]);seen=set()
    for x0,y0 in order_pairs(code):
      for x,y in ((x0,y0),(x0[::-1],y0[::-1])):
       ix={v:k for k,v in enumerate(x)};iy={v:k for k,v in enumerate(y)}
       s=[1 if (ix[a]-ix[b])*(iy[a]-iy[b])<0 else -1 for (a,b) in E]+[0]
       signs={(1,i,s[i],0) for i in range(C)}
       for h in (0,1):
        r=case_rows(x,y,h);rows=set(signs);possible=True
        for i,j,a0 in r:
            a=a0
            if i in fixed:a-=fixed[i];i=C
            if j in fixed:a+=fixed[j];j=C
            if i==j:
                if a<=0:possible=False;break
                continue
            low,high=(-2,2) if i!=C and j!=C else (0,2) if j==C else (-2,0)
            if i!=C and j!=C:
                if j in A[i]:high=0
                elif i in A[j]:low=0
            if a<=low:possible=False;break
            if a>=high:continue
            rows.add((0,i,j,a))
        if not possible:continue
        now=tuple(sorted(rows));assert now in old;seen.add(now)
        # Don't substitute away vertical D_i. Even an angle-only trivial row
        # may give a nontrivial quantitative row, so retain raw inequalities.
        rr={(0,i,j,a,s[i],s[j]) for i,j,a in r if not i==j==C}
        rr.update((1,i,s[i],0,0,0) for i in range(C))
        res.add(tuple(sorted(rr)))
    assert seen==old and res
    return tuple(sorted(res))
@lru_cache(None)
def bank(code,vertical,bound):
    R=amplitude_cases(code,vertical,bound);M=defaultdict(int)
    for k,r in enumerate(R):
        for z in r:M[z]|=1<<k
    return tuple(sorted(M)),tuple(M[z] for z in sorted(M)),(1<<len(R))-1
@lru_cache(None)
def universal(code,vertical,bound):
    R=amplitude_cases(code,vertical,bound);return tuple(sorted(set(R[0]).intersection(*map(set,R[1:]))))

def verify_cover(code,vertical,bound,selected):
    R=amplitude_cases(code,vertical,bound);ss=set(map(tuple,selected));assert ss and len(ss)==len(selected)
    for t,i,j,a,p,q in ss:
        assert all(type(z)==int for z in (t,i,j,a,p,q))
        if t==0:
            assert 0<=i<=C and 0<=j<=C and not i==j==C and -2<=a<=2 and p in ((0,) if i==C else (-1,1)) and q in ((0,) if j==C else (-1,1))
        else:assert t==1 and 0<=i<C and j in (-1,1) and (a,p,q)==(0,0,0)
    assert ss<=set().union(*map(set,R));assert all(ss.intersection(r) for r in R)
    return tuple(sorted(ss))

def value(z,theta,D,U):
    t,i,j,a,p,q=z
    if t==0:return theta[i]-theta[j]+(p*D[i]+q*D[j])/U-a/2
    return -j*D[i]

def choose(code,vertical,bound,theta,D,RH):
    R,M,full=bank(code,vertical,bound);T=tuple(theta)+(0.,);D=tuple(D)+(0.,);r=float(F(RH));U=r-1/r;assert U>0
    viol=[value(z,T,D,U) for z in R];candidates=[k for k,v in enumerate(viol) if v>1e-8];cover=0
    for k in candidates:cover|=M[k]
    if cover!=full:return None
    rem=full;selected=[];gap=float('inf')
    while rem:
        q=max(candidates,key=lambda k:((M[k]&rem).bit_count()*min(viol[k],.10)**.45,viol[k],-k));assert M[q]&rem
        selected.append(q);rem&=~M[q];gap=min(gap,viol[q])
        if len(selected)>16:return None
    for q in tuple(selected):
        v=0
        for k in selected:
            if k!=q:v|=M[k]
        if v==full:selected.remove(q)
    selected=[R[k] for k in selected];verify_cover(code,vertical,bound,selected)
    return gap/len(selected)**.65,selected
