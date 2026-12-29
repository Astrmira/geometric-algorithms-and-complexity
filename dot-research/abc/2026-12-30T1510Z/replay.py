"""Exact 3+1 contact event and 2+2 threshold replay in genuine guarded S3 banks."""
from fractions import Fraction as F
from itertools import combinations
from functools import reduce
from math import lcm
from collections import Counter
import json
C=Counter()
def det(a):
    a=[list(r) for r in a];n=len(a);prev=1;sg=1
    for k in range(n-1):
        i=next((i for i in range(k,n) if a[i][k]),None)
        if i is None:return 0
        if i!=k:a[k],a[i]=a[i],a[k];sg=-sg
        piv=a[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n):
                v=a[i][j]*piv-a[i][k]*a[k][j]
                assert v%prev==0
                a[i][j]=v//prev
        for i in range(k+1,n):a[i][k]=0
        prev=piv
    return sg*a[-1][-1]
def normal(A):
    return tuple((-1)**j*det([[a[k] for k in range(5) if k!=j] for a in A]) for j in range(5))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def ff(t):return F(2,3)*t**3,t**4/6
def fp(t):return 2*t*t,F(2,3)*t**3
def pars(u,v):
    D=u*u+4*u*v+v*v
    return 3*(u+v)/D,6/D,D
def ddbank(u,v,k,mid,s,t):
    p,q,D=pars(u,v)
    Du=2*u+4*v;Dv=4*u+2*v
    X=(t*Dv-Du)/(3*(1-t))
    a,b,c=mid-1,mid,mid+1
    # Heights have strictly increasing edge slopes except these two equal.
    H={1:F(0)}
    for i in range(1,k):
        slope=s+4*(i-(mid-1)) if i<mid-1 else s+4*(i-mid) if i>mid else s
        H[i+1]=H[i]+slope
    B1={i:F(i**3) for i in range(1,k+1)}
    B1[b]=(B1[a]+B1[c])/2+X
    B2={i:(H[i]-i*i+p*B1[i])/q for i in B1}
    rb1=B1[b]-(B1[a]+B1[c])/2
    rb2=B2[b]-(B2[a]+B2[c])/2
    assert rb1==X and -1-p*rb1+q*rb2==0
    pu=3/D-3*(u+v)*Du/D**2
    pv=3/D-3*(u+v)*Dv/D**2
    qu=-6*Du/D**2;qv=-6*Dv/D**2
    ru=-pu*rb1+qu*rb2;rv=-pv*rb1+qv*rb2
    assert rv and ru/rv==t and ru==-(3*X+Du)/D and rv==-(3*X+Dv)/D
    C['exact_event_secant_derivative_identities']+=1
    return H,{i:(B1[i],B2[i]) for i in B1},rv
def strict_vbank(u,v,k,dstar,ss):
    p,q,_=pars(u,v)
    h={b:F((b-dstar)**2)+ss*b for b in range(1,k+1)}
    B1={b:F(b**3+2*b) for b in h}
    B={b:(B1[b],(h[b]-b*b+p*B1[b])/q) for b in h}
    assert dstar==min(h,key=lambda b:h[b]-ss*b)
    assert all(h[b]-ss*b>h[dstar]-ss*dstar for b in h if b!=dstar)
    return h,B
ts=[F(-2),F(-1,2),F(0),F(1,2),F(5,4),F(2),F(3)]
for trial in range(21):
    u=F(1+trial%3);v=F(4-trial%3)
    if u==v:v=F(5)
    if trial%2:u,v=v,u
    others=F(7+trial%2)
    k=5+trial%3;g=5+(trial+1)%3
    mid=2+trial%(k-2)
    s=F(1+trial%2)*(1 if trial%4<2 else -1)
    t=ts[trial%len(ts)];ss=-s*t
    dstar=1+(trial*3)%g
    Hu,Bu,rv=ddbank(u,v,k,mid,s,t)
    Hv,Bv=strict_vbank(v,u,g,dstar,ss)
    banks={u:Bu,v:Bv,others:{b:(F(b**3+1),F(b**4+2)) for b in range(1,5)}}
    a,b,c=mid-1,mid,mid+1
    S3=lambda j:tuple(sorted([(u,a),(u,b),(u,c),(v,j)]))
    pred={S3(dstar)}
    for j in range(1,g):
        sv=Hv[j+1]-Hv[j]
        sign=rv*(sv-ss)
        assert sign!=0
        U=[(i,i+1) for i in range(1,k) if i not in (a,b)]
        U+= [(a,c)] if sign>0 else [(a,b),(b,c)]
        for x,y in U:pred.add(tuple(sorted([(u,x),(u,y),(v,j),(v,j+1)])))
        C['exact_transfer_threshold_tests']+=1
    match=False
    for pow2 in range(4,33,2):
        delta=F(1,2**pow2);lam=delta**4
        rows=[];tags=[]
        for z,B in banks.items():
            f=ff(z);fpz=fp(z)
            for h in B:
                X=z+lam*h
                Z=tuple(x+lam*h*y+lam**2*w for x,y,w in zip(f,fpz,B[h]))
                rows.append((F(1),X,Z[0],Z[1],X*X+lam**4*dot(Z,Z)));tags.append((z,h))
            for i in [-1,1]:
                t0=z+i*delta;Z=ff(t0)
                rows.append((F(1),t0,Z[0],Z[1],t0*t0+lam**4*dot(Z,Z)));tags.append((z,'guard'+str(i)))
        den=lcm(*(x.denominator for r in rows for x in r))
        A=[tuple(int(x*den) for x in r) for r in rows]
        main=[i for i,z in enumerate(tags) if z[0] in (u,v) and isinstance(z[1],int)]
        found=set();nonstrict=0;vertical=0;supports=0
        for I in combinations(main,4):
            if len({tags[i][0] for i in I})<2:continue
            n=normal([A[i] for i in I])
            if not any(n):continue
            vals=[dot(n,x) for x in A];supports+=len(vals)
            nz={z>0 for z in vals if z}
            if len(nz)!=1:continue
            Fset={j for j,z in enumerate(vals) if z==0}
            if Fset!=set(I):
                nonstrict+=1;continue
            if n[4]*(1 if True in nz else -1)<=0:vertical+=1
            found.add(tuple(sorted(tags[i] for i in I)))
        if found==pred and nonstrict==0 and vertical==0:
            match=True
            C['exact_cross_pair_support_comparisons']+=supports
            C['actual_full_guard_free_cross_facets']+=len(found)
            C['actual_strict_three_plus_one_facets']+=1
            C['actual_strict_two_plus_two_facets']+=len(found)-1
            C['actual_banks']+=1
            C['max_micro_scale_exponent']=max(C['max_micro_scale_exponent'],4*pow2)
            break
    assert match,(trial,len(found),len(pred),nonstrict,vertical)
print(json.dumps(dict(C),sort_keys=True))
