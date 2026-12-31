from fractions import Fraction as F
from itertools import combinations
from math import lcm,gcd
import json

def det(A):
    A=[list(map(int,r)) for r in A]; n=len(A); sign=1; old=1
    for k in range(n-1):
        if not A[k][k]:
            q=next((q for q in range(k+1,n) if A[q][k]),None)
            if q is None:return 0
            A[k],A[q]=A[q],A[k];sign=-sign
        v=A[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n):
                z=A[i][j]*v-A[i][k]*A[k][j]
                assert z%old==0
                A[i][j]=z//old
            A[i][k]=0
        old=v
    return sign*A[-1][-1]
def cf(rows):
    out=[(-1)**j*det([r[:j]+r[j+1:] for r in rows]) for j in range(5)]
    g=0
    for x in out:g=gcd(g,x)
    return [x//max(1,g) for x in out]
def homogenize(P):
    D=lcm(*(x.denominator for x in P))
    nums=[int(x*D) for x in P]
    r=[D*D]+[D*x for x in nums]+[sum(x*x for x in nums)]
    g=0
    for x in r:g=gcd(g,x)
    return [x//g for x in r]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def detfrac(rows):
    # clear every row separately; positive factors
    z=[]
    for r in rows:
        D=lcm(*(F(x).denominator for x in r))
        z.append([int(F(x)*D) for x in r])
    return det(z)
def primitive(v):
    g=0
    for x in v:g=gcd(g,x)
    return [x//max(1,g) for x in v]
def full_inventory(rows):
    N=len(rows); start=None; start_tests=0
    for I in combinations(range(N),4):
        start_tests+=1
        c=cf([rows[z] for z in I])
        if not any(c):continue
        sg=0;ok=True
        for z in range(N):
            if z in I:continue
            v=dot(c,rows[z])
            if not v:ok=False;break
            ss=1 if v>0 else -1
            if sg and ss!=sg:ok=False;break
            sg=ss
        if ok and sg:
            start=I;L=[sg*x for x in c];break
    assert start is not None
    Fs={start:L}; queue=[start]; R={};pivots=0;ratios=0;outside=0
    def reg(I):
        for J in combinations(I,3):R.setdefault(J,set()).add(I)
    reg(start)
    for I in queue:
        L=Fs[I]
        for J in combinations(I,3):
            if len(R[J])==2:continue
            assert len(R[J])==1
            old=next(z for z in I if z not in J)
            for j in range(5):
                e=[0]*5;e[j]=1
                G=cf([rows[z] for z in J]+[e])
                v=dot(G,rows[old])
                if v:
                    if v<0:G=[-x for x in G]
                    break
            else:raise AssertionError('ridge rank')
            o=next(z for z in range(N) if z not in I)
            lo=dot(L,rows[o]);go=dot(G,rows[o])
            assert lo>0
            G=primitive([lo*x-(go+abs(go)+1)*y for x,y in zip(G,L)])
            assert dot(G,rows[old])>0 and dot(G,rows[o])<0
            assert all(dot(G,rows[z])==0 for z in J)
            zbest=None;num=0;den=1;ties=0
            for z in range(N):
                if z in I:continue
                gg=dot(G,rows[z])
                if gg>=0:continue
                ll=dot(L,rows[z]);assert ll>0;ratios+=1
                if zbest is None or ll*den<num*(-gg):
                    zbest=z;num=ll;den=-gg;ties=1
                elif ll*den==num*(-gg):ties+=1
            assert zbest is not None and ties==1, ('nonsimplicial adjacent facet',ties)
            I2=tuple(sorted(J+(zbest,)))
            L2=primitive([den*x+num*y for x,y in zip(L,G)])
            assert I2 not in Fs # it would have registered this ridge already
            assert all(dot(L2,rows[z])==0 if z in I2 else dot(L2,rows[z])>0 for z in range(N))
            Fs[I2]=L2;queue.append(I2);reg(I2);pivots+=1
    assert all(len(v)==2 for v in R.values())
    for I,L in Fs.items():
        assert all(dot(L,rows[z])==0 if z in I else dot(L,rows[z])>0 for z in range(N))
        outside+=N-4
    return Fs,dict(start_search_tests=start_tests,facet_pivots=pivots,strict_outsider_checks=outside,
                   pivot_ratio_comparisons=ratios,closed_ridges=len(R))

from random import Random
def canon(S):
    z=S.index(min(S));A=S[z:]+S[:z];B=A[:1]+A[1:][::-1]
    return min(tuple(A),tuple(B))
def cyc_sign(T):
    a,b,c=T;z=(b-a)*(c-a)*(c-b)
    return (z>0)-(z<0)
def word(i,m,sigma):
    k=sigma.index(i)
    return [a for a in sigma[k+1:]+sigma[:k] if a<i]+list(range(i+1,m))
def stock(m,sigma):
    N=2*m;C=6*(N+1)**3;H=(N+1)**2;R=1024*C+1
    t=[0]*N
    for r,i in enumerate(sigma):t[2*i]=2*r+1;t[2*i+1]=2*r+2
    points=[(F(v),F(v*v),F(H*R**i)) for i,v in enumerate(t)]
    p=[];d=[];V=[]
    for i in range(m):
        a,b=points[2*i:2*i+2]
        p.append(tuple((x+y)/2 for x,y in zip(a,b)));d.append(tuple(y-x for x,y in zip(a,b)))
        V.append((d[-1][0]/d[-1][2],d[-1][1]/d[-1][2]))
    return p,d,V,R
def rh(row):
    D=lcm(*(F(x).denominator for x in row));return primitive([int(F(x)*D) for x in row])
def control(m,sigma,name):
    p,d,V,R=stock(m,sigma);totalp=totalout=rad=qp=triple=0;ws={};Cij={}
    for i in range(m):
        for j in range(m):
            if i==j:continue
            gap=p[j][2]-p[i][2]
            Cij[i,j]=tuple((p[j][k]-p[i][k]-gap*V[i][k])/(gap*gap) for k in range(2))
    for eta in [0,1]:
        LR=[];DR=[]
        for P,D in zip(p,d):
            y,z,x=P; a,b,c=D
            LR.append(rh([1,y,z,x,x*x+eta*(y*y+z*z)]))
            DR.append(rh([0,a,b,c,2*x*c+2*eta*(y*a+z*b)]))
        for i,j in combinations(range(m),2):
            W=cf([LR[i],DR[i],LR[j],DR[j]])
            assert W[-1]>0
            for r in [LR[i],DR[i],LR[j],DR[j]]:assert dot(W,r)==0
            for l in range(m):
                if l in (i,j):continue
                assert dot(W,LR[l])>0;totalout+=1
            totalp+=1
            if eta==0:
                w=tuple(-F(W[k],W[-1]) for k in [1,2]);ws[i,j]=ws[j,i]=w
                for a,b in [(i,j),(j,i)]:
                    assert dot(w,Cij[a,b])==1
                    for l in range(m):
                        if l in (i,j):continue
                        assert dot(w,Cij[a,l])<1;qp+=1
            else:
                R2=sum(F(W[k],2*W[-1])**2 for k in [1,2,3])-F(W[0],W[-1])
                assert R2>0;rad+=1
    for i in range(m):
        S=word(i,m,sigma);pos={j:t for t,j in enumerate(S)};orientation=set()
        # The actual homogeneous quotient normal point rows.
        rr={j:rh([1,*Cij[i,j]]) for j in range(m) if j!=i}
        for J in combinations(rr,3):
            z=det([rr[j] for j in J]);assert z
            orientation.add((1 if z>0 else -1)*cyc_sign([pos[j] for j in J]))
            triple+=1
        assert len(orientation)<=1
    inc=0
    if name=='reverse':
        I=list(range(2,m,3));assert len(I)==m//3
        for a,b in combinations(I,2):
            four={0,1,a+1,a+2}
            assert max(four)<b
            A=canon([q for q in word(a,m,sigma) if q in four])
            B=canon([q for q in word(b,m,sigma) if q in four])
            assert A!=B;inc+=1
    print(json.dumps(dict(kind='tangent_macro',case=name,macros=m,height_ratio_R=R,
        both_metric_pair_systems=totalp,strict_macro_outsiders=totalout,positive_metric_radii=rad,
        normalized_polygon_outsider_checks=qp,quotient_order_triples=triple,
        incompatible_order_subpairs=inc),sort_keys=True),flush=True)
    return p,d,V,ws
def refine(m,sigma,stockdata):
    p,d,V,ws=stockdata;k=3;N=m*k;Bs=[]
    for i in range(m):
        w=ws[i,(i+1)%m];norm=dot(w,w);assert norm>0
        r=F(2)
        while any(dot(tuple(-r*v/norm for v in w),ws[i,j])==-1 for j in range(m) if i!=j):r+=1
        Bs.append([(F(0),F(0)),tuple(-r*v/norm for v in w),(F(0),F(0))])
    def pairlist(i,j):
        w=ws[i,j];v=dot(w,Bs[i][1]);assert v!=-1
        return [(0,2)] if v< -1 else [(0,1),(1,2)]
    target=set();nonadj=0
    for i,j in combinations(range(m),2):
        A=pairlist(i,j);B=pairlist(j,i);nonadj+=((0,2) in A)+((0,2) in B)
        for a in A:
            for b in B:target.add(tuple([i*k+z for z in a]+[j*k+z for z in b]))
    for e in range(128,8193,128):
        lam=F(1,2**e);rows=[]
        for i in range(m):
            y,z,x=p[i];v,w=V[i]
            for a,(B,D) in enumerate(Bs[i],1):
                X=x+lam*a;Y=y+lam*a*v+lam*lam*B;Z=z+lam*a*w+lam*lam*D
                rows.append(homogenize((lam*lam*Y,lam*lam*Z,X)))
        ok=True
        for I in target:
            W=cf([rows[z] for z in I])
            if not W[4] or any(dot(W,row)*W[4]<=0 for z,row in enumerate(rows) if z not in I):
                ok=False;break
        if not ok:continue
        inv,stats=full_inventory(rows)
        actual={I for I in inv if len({z//k for z in I})==2 and all(sum(q//k==i for q in I)==2 for i in {z//k for z in I})}
        if actual==target:break
    else:raise AssertionError('refinement scale')
    print(json.dumps(dict(kind='actual_refinement',macros=m,vertices=N,lambda_exponent=e,
        all_facets=len(inv),target_and_actual_two_plus_two=len(target),nonadjacent_endpoint_requests=nonadj,
        two_plus_two_strict_outsider_checks=len(target)*(N-4),**stats),sort_keys=True),flush=True)
for m in [5,6,9,12,18,24]:
    sigma=list(range(m-1,-1,-1));data=control(m,sigma,'reverse')
    if m==6:refine(m,sigma,data)
m=8;sig=list(range(m));Random(1945).shuffle(sig);control(m,sig,'arbitrary-permutation')
