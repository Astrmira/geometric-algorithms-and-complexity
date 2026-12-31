from fractions import Fraction as F
from itertools import combinations,product
from collections import defaultdict
from math import comb
import json
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(k,a):return tuple(k*x for x in a)
def rank_null(rows,D):
    A=[list(map(F,r)) for r in rows];k=0;piv=[]
    for j in range(D):
        z=next((i for i in range(k,len(A)) if A[i][j]),None)
        if z is None:continue
        A[z],A[k]=A[k],A[z];v=A[k][j];A[k]=[x/v for x in A[k]]
        for i in range(len(A)):
            if i==k or not A[i][j]:continue
            c=A[i][j];A[i]=[x-c*y for x,y in zip(A[i],A[k])]
        piv.append(j);k+=1
        if k==len(A):break
    N=[]
    for j in range(D):
        if j in piv:continue
        x=[F(0)]*D;x[j]=F(1)
        for i,p in enumerate(piv):x[p]=-A[i][j]
        N.append(tuple(x))
    assert all(dot(a,x)==0 for a in rows for x in N)
    return k,N
def strict2(AB):
    for a in (F(1),F(-1)):
        lo=hi=None;ok=True
        for A,B in AB:
            if not B:
                if A*a<=0:ok=False;break
            elif B>0:lo=max(lo,-A*a/B) if lo is not None else -A*a/B
            else:hi=min(hi,-A*a/B) if hi is not None else -A*a/B
        if not ok or lo is not None and hi is not None and lo>=hi:continue
        if lo is not None and hi is not None:b=(lo+hi)/2
        elif lo is not None:b=lo+1
        elif hi is not None:b=hi-1
        else:b=F(0)
        assert all(A*a+B*b>0 for A,B in AB)
        return a,b
    for b in (F(1),F(-1)):
        if all(B*b>0 for A,B in AB):return F(0),b
    return None
def class_key(p,v,q,w):
    d=sub(q,p)
    if rank_null([v,w],4)[0]==1:
        assert rank_null([v,d],4)[0]==2
        return 'parallel',tuple(x/next(z for z in v if z) for x in v)
    for i,j in combinations(range(4),2):
        D=w[i]*v[j]-v[i]*w[j]
        if D:
            t=(-d[i]*w[j]+w[i]*d[j])/D
            u=(v[i]*d[j]-d[i]*v[j])/D
            z=add(p,mul(t,v));assert z==add(q,mul(u,w))
            assert dot(z,p)==dot(z,q)==1
            return 'point',z
    raise AssertionError('bad intersection')

def weak2(AB):
    # All nonnegative directions in each normalized affine chart form a closed interval.
    # An interior point of a nonsingleton interval realizes the minimum number of tight rows.
    counts=[]
    for a in (F(1),F(-1)):
        lo=hi=None;ok=True
        for A,B in AB:
            if not B:
                if A*a<0:ok=False;break
            elif B>0:lo=max(lo,-A*a/B) if lo is not None else -A*a/B
            else:hi=min(hi,-A*a/B) if hi is not None else -A*a/B
        if not ok or lo is not None and hi is not None and lo>hi:continue
        if lo is not None and hi is not None:b=(lo+hi)/2
        elif lo is not None:b=lo+1
        elif hi is not None:b=hi-1
        else:b=F(0)
        V=[A*a+B*b for A,B in AB];assert min(V,default=0)>=0
        counts.append((2+V.count(0),a,b))
    for b in (F(1),F(-1)):
        V=[B*b for A,B in AB]
        if min(V,default=0)>=0:counts.append((2+V.count(0),F(0),b))
    return min(counts) if counts else None
def all_edges(P,V):
    m=len(P);E={};classes=defaultdict(set);coplanar={}
    for p,v in zip(P,V):assert dot(p,p)==1 and dot(p,v)==0 and dot(v,v)>0
    for i,j in combinations(range(m),2):
        r,N=rank_null([V[i],V[j],sub(P[i],P[j])],4)
        assert r in (2,3)
        if r==3:continue
        c=class_key(P[i],V[i],P[j],V[j]);classes[c].update((i,j));coplanar[i,j]=c
        AB=[tuple(dot(n,sub(P[i],P[k])) for n in N) for k in range(m) if k not in (i,j)]
        S=weak2(AB)
        if S is not None:
            h,a,b=S;n=add(mul(a,N[0]),mul(b,N[1]));vals=[dot(n,sub(P[i],p)) for p in P]
            assert dot(n,V[i])==dot(n,V[j])==0 and min(vals)>=0 and vals.count(0)==h
            E[i,j]=h
    return E,classes,coplanar
def cap_check(P,V,kind,expect):
    E,classes,coplanar=all_edges(P,V);m=len(P)
    for h in range(2,m+1):
        e={ij for ij,k in E.items() if k<=h};assert len(e)==expect(h)
        N=[set() for i in range(m)]
        for i,j in e:N[i].add(j);N[j].add(i)
        W=sum(comb(len(s),2) for s in N);out=0;skew=0;inside=0
        for i,j in combinations(range(m),2):
            cc=N[i]&N[j]
            if (i,j) not in coplanar:
                assert len(cc)<=2*(h-1);skew+=len(cc)
            else:
                c=coplanar[i,j];x=len(cc-classes[c]);assert x<=h-2
                out+=x;inside+=len(cc&classes[c])
        clsW=0
        for S in classes.values():
            ds=[len(N[i]&S) for i in S];assert sum(ds)<=6*h*len(S)
            clsW+=sum(comb(d,2) for d in ds)
        assert clsW==inside and W==inside+out+skew and W<=(9*h-4)*comb(m,2)
        print(json.dumps(dict(kind=kind,macros=m,h=h,edges=len(e),wedges=W,skew_wedges=skew,outside_class_wedges=out,class_wedges=inside),sort_keys=True))
P=[tuple(F(z,n) for z,n in zip((a,b,c,0),(3,3,3,1))) for a,b,c in product((-1,1),(-2,2),(-2,2))]
V=[(F(0),F(0),F(0),F(1))]*len(P)
cap_check(P,V,'rational_cuboid_parallel',lambda h:12 if h<4 else 24)
for k in (2,4,8):
    P=[(F(1-t*t,1+t*t),F(2*t,1+t*t),F(0),F(0)) for t in range(-k,k+1)]+[(F(-1),F(0),F(0),F(0))]
    V=[(-p[1],p[0],F(0),F(0)) for p in P]
    cap_check(P,V,'same_plane_circle_tangents',lambda h:comb(len(P),2) if h==len(P) else 0)
