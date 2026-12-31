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
    # sign of three distinct real planar parameters in their stated order
    a,b,c=T
    z=(b-a)*(c-a)*(c-b)
    return (z>0)-(z<0)
def model(m,sigma):
    N=2*m;C=6*(N+1)**3;H=(N+1)**2;R=128*C+1
    t=[0]*(N-1)
    for j,i in enumerate(sigma):
        t[2*i]=2*j+1;t[2*i+1]=2*j+2
    t[-1]=0
    ordinary=[(v,v*v,H*R**i) for i,v in enumerate(t)]
    rows=[]
    for x,y,z in ordinary:
        q=x*x+y*y+z*z;row=[1+q,2*x,2*y,2*z,q-1]
        assert row[0]>0 and sum(a*a for a in row[1:])==row[0]*row[0]
        rows.append(primitive(row))
    rows.append([1,0,0,0,1])
    return rows,t,R,H,ordinary
def expected(i,m,sigma):
    if i==m-1:return list(sigma)
    k=sigma.index(i)
    pre=[a for a in sigma[k+1:]+sigma[:k] if a<i]
    return pre+list(range(i+1,m))
def recorded_link(Fs,m,i):
    a,b=2*i,2*i+1;D={}
    for I in Fs:
        if a in I and b in I:
            x,y=[z for z in I if z not in (a,b)]
            D.setdefault(x,[]).append(y);D.setdefault(y,[]).append(x)
    assert len(D)==2*m-2 and all(len(v)==2 for v in D.values())
    st=min(D);prev=-1;cur=st;S=[]
    while True:
        S.append(cur//2);q=next(z for z in D[cur] if z!=prev);prev,cur=cur,q
        if cur==st:break
        assert len(S)<2*m-2
    T=[a for r,a in enumerate(S) if a!=S[r-1]]
    assert len(T)==m-1 and len(set(T))==m-1
    return T
def control(m,sigma,name,full):
    N=2*m;rows,t,R,H,P=model(m,sigma)
    if full:
        c4=0;c5=0;north=0
        for I in combinations(range(N-1),4):
            d=det([[1]+list(P[i]) for i in I])
            assert d*cyc_sign([t[i] for i in I[:3]])>0;c4+=1
        for I in combinations(range(N),5):
            d=det([rows[i] for i in I])
            assert d*cyc_sign([t[i] for i in I[:3]])>0
            c5+=1
            if N-1 in I:north+=1
    else:c4=c5=north=0
    inv,stats=full_inventory(rows)
    assert len(inv)==N*(N-3)//2
    target=0;pairchecks=0
    for i,j in combinations(range(m),2):
        I=(2*i,2*i+1,2*j,2*j+1)
        assert I in inv;target+=1;pairchecks+=N-4
    LL=[]
    for i in range(m):
        A=recorded_link(inv,m,i);B=expected(i,m,sigma)
        assert canon(A)==canon(B)
        LL.append(A)
    incompatible=0;setsize=0
    if name=='reverse':
        S=list(range(2,m,3));setsize=len(S)
        assert setsize==m//3
        for i,j in combinations(S,2):
            four=[0,1,i+1,i+2]
            assert max(four)<j
            A=[z for z in LL[i] if z in four];B=[z for z in LL[j] if z in four]
            assert canon(A)!=canon(B);incompatible+=1
    print(json.dumps(dict(m=m,case=name,vertices=N,height_ratio_R=R,initial_height_H=H,
        full_ordinary_four_minors=c4,full_spherical_five_minors=c5,north_five_minors=north,
        facets=len(inv),matched_pair_facets=target,matched_pair_outsider_signs=pairchecks,
        cyclic_links=len(LL),incompatible_order_subset_size=setsize,incompatible_subpairs=incompatible,**stats),
        sort_keys=True),flush=True)
for m in [5,6,9,12,18,24]:
    control(m,list(range(m-2,-1,-1)),'reverse',m<=12)
m=8;sig=list(range(m-1));Random(1945).shuffle(sig);control(m,sig,'arbitrary-permutation',True)
