#!/usr/bin/env python3
"""Complete exact rational all-pairs palette witnesses before/after radial lift.
Float angles propose mesh candidates only; every feasibility/sign check is exact."""
from fractions import Fraction as F
import math,random,itertools
rng=random.Random(109982)
def pt(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def prod(a,b):return a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]
def form(Q,z):return Q[0]*z[0]*z[0]+2*Q[1]*z[0]*z[1]+Q[2]*z[1]*z[1]
def bil(Q,z,w):return Q[0]*z[0]*w[0]+Q[1]*(z[0]*w[1]+z[1]*w[0])+Q[2]*z[1]*w[1]
def ev(W,z):Q,b,c=W;return form(Q,z)+dot(b,z)+c
def selector(V,i,j,Q):
    P,R=V[i],V[j];e=sub(R,P);n=(-e[1],e[0]);L2=dot(e,e)
    mid=((P[0]+R[0])/2,(P[1]+R[1])/2)
    A=bil(Q,e,e)/L2;B=bil(Q,e,n)/L2;C=bil(Q,n,n)/L2
    hi=[];lo=[]
    for k,z in enumerate(V):
        if k in (i,j):continue
        U=dot(sub(z,mid),e);W=dot(sub(z,mid),n)
        assert W!=0
        D=-C*W-2*B*U-A*(U*U-L2*L2/4)/W
        (hi if W>0 else lo).append(D)
    if hi and lo and max(hi)>=min(lo):return None
    by=(max(hi)+min(lo))/2 if hi and lo else max(hi)+1 if hi else min(lo)-1 if lo else F(0)
    qmid=(Q[0]*mid[0]+Q[1]*mid[1],Q[1]*mid[0]+Q[2]*mid[1])
    b=tuple(-2*qmid[k]+by*n[k]/L2 for k in range(2))
    c=form(Q,mid)-by*dot(mid,n)/L2-L2*A/4
    W=(Q,b,c)
    assert ev(W,P)==ev(W,R)==0
    margins=[ev(W,z) for k,z in enumerate(V) if k not in (i,j)]
    assert min(margins)>0
    return Q,b,c-min(margins)/2
def mesh_witness(V,i,j,m,guards=True):
    n=len(V);angles=[math.atan2(float(y),float(x)) for x,y in V]
    def vmid(k):
        prev=angles[k-1] if k else angles[-1]-2*math.pi
        nxt=angles[k+1] if k+1<n else angles[0]+2*math.pi
        return (prev+2*angles[k]+nxt)/4
    axis=(vmid(i)+vmid(j))/2
    axis=(axis+math.pi/2)%math.pi-math.pi/2
    N=(3 if guards else 1)*m; z=round((axis+math.pi/2)*N/math.pi)%N
    def vec(k):
        k%=N
        a=-math.pi/2+k*math.pi/N
        den=100000*m; v=pt(F(round(math.tan(a/2)*den),den))
        return v
    for offset in (0,-1,1,-2,2):
        k=(z+offset)%N; v=vec(k)
        Q=(1+v[0]**2,v[0]*v[1],1+v[1]**2)
        W=selector(V,i,j,Q)
        if W is not None:return k,W
    raise AssertionError(('no mesh witness',m,i,j,N))
stocks=lowerpairs=guardpairs=middlepairs=initialsigns=finalsigns=0
for m in (8,12,16,20):
    while True:
        Den=100000*m
        T=[F(round(math.tan((-math.pi+2*math.pi*(i+.5)/m)/2)*Den)+rng.randrange(1,40),Den) for i in range(m)]
        U=[pt(t) for t in T]
        anchors=[prod(U[i],U[j]) for i in range(m) for j in range(i+1,m)]
        if len(set(anchors))==len(anchors):break
    sep2=min(dot(sub(a,b),sub(a,b)) for a,b in itertools.combinations(anchors,2))
    h=F(1,1000)
    while (1000*h)**2>sep2 or 1000*h>F(1,m):h/=2
    assert 16*h*h<sep2
    plus=pt(h);minus=(plus[0],-plus[1])
    V=[v for u in U for v in (prod(minus,u),u,prod(plus,u))]; n=len(V)
    middles={3*i+1 for i in range(m)}
    ang=[math.atan2(float(y),float(x)) for x,y in V]
    assert all(V[i][0]*V[(i+1)%n][1]-V[i][1]*V[(i+1)%n][0]>0 for i in range(n))
    lowerpairs+=len(anchors)
    GW={};MW={};gshapes=set();mshapes=set()
    for i in range(n):
        for j in range(i+1,n):
            if i in middles and j in middles:continue
            key,W=mesh_witness(V,i,j,m)
            gshapes.add(key);GW[i,j]=W;guardpairs+=1
            for k,z in enumerate(V):
                assert (ev(W,z)<0 if k in (i,j) else ev(W,z)>0)
                initialsigns+=1
    lift=F(1)
    for i in range(m):
        for j in range(i+1,m):
            key,W=mesh_witness(U,i,j,m,False)
            mshapes.add(key);MW[3*i+1,3*j+1]=W;middlepairs+=1
            lift=max(lift,1+max(-ev(W,V[k]) for k in range(n) if k not in middles))
    H=[F(0) if k in middles else lift for k in range(n)]
    Phi=[h/2 for h in H]
    assert len(GW)+len(MW)==n*(n-1)//2 and not set(GW)&set(MW)
    assert len(gshapes)+len(mshapes)<=4*m
    ep=F(1,100)
    # Select an exact common epsilon by strict polynomial margins.
    for (i,j),W in GW.items():
        Q,b,c=W
        for k,u in enumerate(V):
            old=ev(W,u);a=Phi[k]*(2*form(Q,u)+dot(b,u));bb=Phi[k]**2*form(Q,u)
            if a or bb:ep=min(ep,abs(old)/(4*(abs(a)+abs(bb))))
    for (i,j),W in MW.items():
        Q,b,c=W
        for k,u in enumerate(V):
            lead=H[k]+ev(W,u)
            assert (lead<0 if k in (i,j) else lead>0)
            a=Phi[k]**2+Phi[k]*(2*form(Q,u)+dot(b,u));bb=Phi[k]**2*form(Q,u)
            if a or bb:ep=min(ep,abs(lead)/(4*(abs(a)+abs(bb))))
    P=[tuple(u*(1+ep*phi) for u in v) for v,phi in zip(V,Phi)]
    for (i,j),W in GW.items():
        for k,z in enumerate(P):
            assert (ev(W,z)<0 if k in (i,j) else ev(W,z)>0)
            finalsigns+=1
    for (i,j),W in MW.items():
        Q,b,c=W
        New=((1+ep*Q[0],ep*Q[1],1+ep*Q[2]),(ep*b[0],ep*b[1]),-1+ep*c)
        A=New[0];assert A[0]>0 and A[0]*A[2]-A[1]**2>0
        for k,z in enumerate(P):
            assert (ev(New,z)<0 if k in (i,j) else ev(New,z)>0)
            finalsigns+=1
    stocks+=1
    print(f"m={m} n={n} original disjoint rare windows={len(anchors)} guard shapes={len(gshapes)} near-round shapes={len(mshapes)} all pairs={len(GW)+len(MW)}")
print(f"complete stocks={stocks}; original disjoint pairs={lowerpairs}; guard pairs={guardpairs}; middle pairs={middlepairs}; initial signs={initialsigns}; actual full perturbed signs={finalsigns}; MATCH")
