"""Rank-one divided-difference axis-order cases tied to actual raw reciprocal angle displacements."""
from axis_order_cone import *

@lru_cache(None)
def joint_cases(code,vertical,bound):
    A=direction_poset(code);fixed={C:0,vertical:2*bound};res=set();skipped=0;raw=0
    for x0,y0 in order_pairs(code):
      for x,y in ((x0,y0),(x0[::-1],y0[::-1])):
       ix={v:k for k,v in enumerate(x)};iy={v:k for k,v in enumerate(y)}
       # D=raw_plus-raw_minus. With plus-major eigenaxis X,
       # sign(D)=-sign((Xb-Xa)*(Yb-Ya)). Tuple (1,i,s,0) means s*D_i>=0.
       signs={(1,i,1 if (ix[a]-ix[b])*(iy[a]-iy[b])<0 else -1,0) for i,(a,b) in enumerate(E)}
       for h in (0,1):
        raw+=1;r=case_rows(x,y,h);rows=set(signs);possible=True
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
        if not possible:skipped+=1;continue
        res.add(tuple(sorted(rows)))
    assert res
    return tuple(sorted(res)),raw,skipped

@lru_cache(None)
def bank(code,vertical,bound):
    R,_,_=joint_cases(code,vertical,bound);M=defaultdict(int)
    for k,r in enumerate(R):
        for z in r:M[z]|=1<<k
    return tuple(sorted(M)),tuple(M[z] for z in sorted(M)),(1<<len(R))-1

def verify_cover(code,vertical,bound,selected):
    R,_,_=joint_cases(code,vertical,bound);ss=set(map(tuple,selected));assert ss and len(ss)==len(selected)
    for t,i,j,a in ss:
        assert all(type(z)==int for z in (t,i,j,a))
        if t==0:assert 0<=i<=C and 0<=j<=C and i!=j and -2<a<2
        else:assert t==1 and 0<=i<C and j in (-1,1) and a==0
    assert ss<=set().union(*map(set,R));assert all(ss.intersection(r) for r in R)
    return tuple(sorted(ss))

def choose(code,vertical,bound,theta,D):
    R,M,full=bank(code,vertical,bound);T=tuple(theta)+(0.,)
    viol=[T[i]-T[j]-a/2 if t==0 else -j*D[i] for t,i,j,a in R]
    candidates=[k for k,v in enumerate(viol) if v>1e-8];cover=0
    for k in candidates:cover|=M[k]
    if cover!=full:return None
    remain=full;selected=[];gap=float('inf')
    while remain:
        q=max(candidates,key=lambda k:((M[k]&remain).bit_count()*min(viol[k],.10)**.45,viol[k],-k));assert M[q]&remain
        selected.append(q);remain&=~M[q];gap=min(gap,viol[q])
        if len(selected)>16:return None
    for q in tuple(selected):
        v=0
        for k in selected:
            if k!=q:v|=M[k]
        if v==full:selected.remove(q)
    selected=[R[k] for k in selected];verify_cover(code,vertical,bound,selected)
    return gap/len(selected)**.65,selected
