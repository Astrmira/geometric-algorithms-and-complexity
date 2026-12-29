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

def height_bank(k,mids,base):
    slopes={}
    z=F(base)
    for i in range(1,k):
        if i>1 and i-1 not in [m-1 for m in mids]:
            z+=F(2+(i%3))
        slopes[i]=z
    # middle m joins slopes m-1 and m
    assert all(slopes[m-1]==slopes[m] for m in mids)
    assert all(slopes[i]<slopes[i+1] for i in range(1,k-1) if i+1 not in mids)
    H={1:F(0)}
    for i in range(1,k):H[i+1]=H[i]+slopes[i]
    return H,slopes
def slope_for_label(k,H,slopes,d):
    if d==1:return slopes[1]-F(1,2)
    if d==k:return slopes[k-1]+F(1,2)
    assert slopes[d-1]<slopes[d]
    return (2*slopes[d-1]+slopes[d])/3
def makebank(u,v,k,H,slopes,mids,targets,Hv,sv,kv):
    p,q,D=pars(u,v);Du=2*u+4*v;Dv=4*u+2*v
    B1={i:F(i**3) for i in range(1,k+1)};data={}
    for b,d in zip(mids,targets):
        a,c=b-1,b+1
        s=slopes[a];ss=slope_for_label(kv,Hv,sv,d)
        assert s and ss!=-s
        t=-ss/s
        X=(t*Dv-Du)/(3*(1-t))
        B1[b]=(B1[a]+B1[c])/2+X
        ru=-(3*X+Du)/D;rv=-(3*X+Dv)/D
        assert rv and ru/rv==t
        assert all(Hv[i]-ss*i>Hv[d]-ss*d for i in Hv if i!=d)
        data[b]=(a,c,s,ss,rv,d)
        C['exact_arbitrary_target_transfer_identities']+=1
    B2={i:(H[i]-i*i+p*B1[i])/q for i in B1}
    for b,(a,c,s,ss,rv,d) in data.items():
        X=B1[b]-(B1[a]+B1[c])/2
        Y=B2[b]-(B2[a]+B2[c])/2
        assert -1-p*X+q*Y==0
        C['exact_simultaneous_event_residual_zeroes']+=1
    return {i:(B1[i],B2[i]) for i in B1},data
def edges(k,H,data):
    out=[]
    for i in range(1,k):
        ev=next((b for b in data if i in [b-1,b]),None)
        out.append((i,i+1,H[i+1]-H[i],ev))
    out.extend((a,c,s,b) for b,(a,c,s,ss,rv,d) in data.items())
    return out
def allowed(e,other_s,data):
    i,j,s,b=e
    if b is None:return True
    a,c,sl,ss,rv,d=data[b]
    sign=rv*(other_s-ss)
    assert sign
    return (j-i==2)==(sign>0)
for trial in range(18):
    u=F(1+trial%2);v=F(3+trial%2)
    if trial%2:u,v=v,u
    w=F(8)
    k=7+trial%3;g=7+(trial+1)%3
    mids=[2,5] if k==7 else [2,4,7] if k==8 else [2,5,8]
    midv=[2,5] if g==7 else [2,4,7] if g==8 else [2,5,8]
    Hu,su=height_bank(k,mids,2)
    Hv,sv=height_bank(g,midv,5)
    extu=[i for i in Hu if i not in mids];extv=[i for i in Hv if i not in midv]
    targets=[extv[(trial+3*j)%len(extv)] for j,b in enumerate(mids)]
    targetu=[extu[(2*trial+2*j+1)%len(extu)] for j,b in enumerate(midv)]
    Bu,datau=makebank(u,v,k,Hu,su,mids,targets,Hv,sv,g)
    Bv,datav=makebank(v,u,g,Hv,sv,midv,targetu,Hu,su,k)
    banks={u:Bu,v:Bv,w:{b:(F(b**3),F(b**4)) for b in range(1,5)}}
    pred=set()
    for e in edges(k,Hu,datau):
        for f in edges(g,Hv,datav):
            if allowed(e,f[2],datau) and allowed(f,e[2],datav):
                pred.add(tuple(sorted([(u,e[0]),(u,e[1]),(v,f[0]),(v,f[1])])))
            C['exact_bilateral_edge_threshold_tests']+=1
    n3=0
    for b,(a,c,s,ss,rv,d) in datau.items():
        pred.add(tuple(sorted([(u,a),(u,b),(u,c),(v,d)])));n3+=1
    for b,(a,c,s,ss,rv,d) in datav.items():
        pred.add(tuple(sorted([(v,a),(v,b),(v,c),(u,d)])));n3+=1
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
        found=set();nonstrict=0;vertical=0;checks=0
        for I in combinations(main,4):
            if len({tags[i][0] for i in I})<2:continue
            n=normal([A[i] for i in I])
            if not any(n):continue
            vals=[dot(n,x) for x in A];checks+=len(vals)
            nz={z>0 for z in vals if z}
            if len(nz)!=1:continue
            Fset={j for j,z in enumerate(vals) if z==0}
            if Fset!=set(I):nonstrict+=1;continue
            if n[4]*(1 if True in nz else -1)<=0:vertical+=1
            found.add(tuple(sorted(tags[i] for i in I)))
        if found==pred and nonstrict==0 and vertical==0:
            match=True;C['actual_bilateral_banks']+=1
            C['full_guard_free_facets']+=len(found)
            C['actual_arbitrary_map_three_plus_one_facets']+=n3
            C['actual_two_plus_two_facets']+=len(found)-n3
            C['exact_support_comparisons']+=checks
            C['max_micro_scale_exponent']=max(C['max_micro_scale_exponent'],4*pow2)
            break
    assert match,(trial,len(found),len(pred),nonstrict,vertical)
print(json.dumps(dict(C),sort_keys=True))
