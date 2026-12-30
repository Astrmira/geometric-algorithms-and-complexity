#!/usr/bin/env python3
from itertools import combinations,product
from fractions import Fraction as F
from math import gcd,lcm,atan2,pi
from collections import Counter
import random,json
def det(A):
    A=[list(r) for r in A];N=len(A);old=1;s=1
    for i in range(N-1):
        j=next((j for j in range(i,N) if A[j][i]),None)
        if j is None:return 0
        if i!=j:A[i],A[j]=A[j],A[i];s=-s
        p=A[i][i]
        for j in range(i+1,N):
            for k in range(i+1,N):
                n=A[j][k]*p-A[j][i]*A[i][k];assert n%old==0;A[j][k]=n//old
            A[j][i]=0
        old=p
    return s*A[-1][-1]
def rowint(p):
    z=[F(1),*map(F,p)];D=lcm(*(x.denominator for x in z));R=[int(D*x) for x in z];g=gcd(*R);return [x//g for x in R]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def facets(P):
    rows=list(map(rowint,P));FS={};tr=0
    for I in combinations(range(len(P)),4):
        H=[rows[i] for i in I];n=[(-1)**j*det([r[:j]+r[j+1:] for r in H]) for j in range(5)]
        if not any(n):continue
        g=gcd(*n);n=[x//g for x in n];s=set();zero=[]
        for i,r in enumerate(rows):
            z=dot(n,r);tr+=1
            if z==0:zero.append(i)
            else:s.add(z>0)
            if len(s)>1:break
        if len(s)>1:continue
        assert s and set(I)<=set(zero)
        # outward normal for the later cone control
        if s=={True}:n=[-x for x in n]
        FS[tuple(zero)]=n
    assert FS and set().union(*map(set,FS))==set(range(len(P)))
    return FS,tr
def cross(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def hull(P):
    P=sorted(set(P))
    if len(P)<=1:return P
    L=[];R=[]
    for x in P:
        while len(L)>=2 and cross(L[-2],L[-1],x)<=0:L.pop()
        L.append(x)
    for x in reversed(P):
        while len(R)>=2 and cross(R[-2],R[-1],x)<=0:R.pop()
        R.append(x)
    return L[:-1]+R[:-1]
def relint(x,P):
    H=hull(P)
    if len(H)==1:return x==H[0]
    if len(H)==2:
        a,b=H
        return cross(a,b,x)==0 and dot((x[0]-a[0],x[1]-a[1]),(x[0]-b[0],x[1]-b[1]))<0
    return all(cross(a,b,x)>0 for a,b in zip(H,H[1:]+H[:1]))
def angle_checks(P,Fc):
    import numpy as np
    from scipy.spatial import ConvexHull
    A=np.array([[float(x) for x in p] for p in P]);mean=A.mean(axis=0);n=len(P)
    def cone(rays,dual):
        R=np.array(rays,dtype=float);R=R/np.linalg.norm(R,axis=1)[:,None]
        _,_,V=np.linalg.svd(R,full_matrices=False);B=V[:3].T
        R=R@B;D=np.array(dual)@B;D=D/np.linalg.norm(D)
        g=R@D;assert np.min(g)>1e-10
        _,_,W=np.linalg.svd(D.reshape(1,3),full_matrices=True);UV=W[1:].T
        H=R/g[:,None]@UV;h=ConvexHull(H).vertices
        Q=R[h];C=np.sum(Q,axis=0);C=C/np.linalg.norm(C);area=0.
        for u,v in zip(Q,np.vstack([Q[1:],Q[:1]])):
            num=abs(np.linalg.det(np.stack([C,u,v])));den=1+np.dot(C,u)+np.dot(u,v)+np.dot(v,C)
            area+=2*atan2(num,den)
        assert 0<area<2*pi+1e-8
        return area
    B={k:np.array(nrm[1:],dtype=float)/max(abs(float(x)) for x in nrm[1:]) for k,nrm in Fc.items()}
    # Pair is a true edge iff intersection of all its incident facets is exactly the pair.
    E={}
    for i,j in combinations(range(n),2):
        L=[k for k in Fc if i in k and j in k]
        if L and set.intersection(*map(set,L))=={i,j}:E[i,j]=L
    t=[0.]*n;u=[0.]*n;amin=10.;maxfatcheck=0.
    for J in Fc:
        for i in J:
            # Choose a valid exposing inward direction. All supplied stocks except moment
            # curve are cospherical about a common center (computed from points).
            R=[A[j]-A[i] for j in J if j!=i]
            # Need dual in 3-space positive on all rays. Find from finite LP.
            from scipy.optimize import linprog
            L=linprog(np.zeros(4),A_ub=-np.array(R),b_ub=-np.ones(len(R)),bounds=[(None,None)]*4,method='highs');assert L.success
            w=cone(R,L.x);t[i]+=w;amin=min(amin,w)
    for (i,j),J in E.items():
        nu=cone([B[k] for k in J],(A[i]+A[j])/2-mean);u[i]+=nu;u[j]+=nu
    err=max(abs(t[i]+u[i]-4*pi) for i in range(n))
    assert err<2e-7
    return dict(edges=len(E),tangentAngleTotalOverPi=sum(t)/pi,edgeNormalAngleTotalOverPi=sum(u)/(2*pi),maxVertexAngleIdentityError=err,minTangentSolidAngle=amin)
def run(name,P,R):
    P=[tuple(map(F,p)) for p in P];FS,test=facets(P);mat=[]
    for i,j in combinations(range(4),2):mat.append(([int(z==i) for z in range(4)],[int(z==j) for z in range(4)]))
    while len(mat)<36:
        a=[R.randrange(-8,9) for _ in range(4)];b=[R.randrange(-8,9) for _ in range(4)]
        if any(a[i]*b[j]!=a[j]*b[i] for i,j in combinations(range(4),2)):mat.append((a,b))
    counts=[];tests=0;two=0
    for a,b in mat:
        Q=[(dot(a,p),dot(b,p)) for p in P];M=[0]*len(P)
        for J in FS:
            for i in J:
                if relint(Q[i],[Q[j] for j in J if j!=i]):M[i]+=1
                tests+=1
        assert max(M)<=2
        counts.append(sum(M));two+=M.count(2)
    d=dict(name=name,vertices=len(P),facets=len(FS),facetSizes=dict(Counter(map(len,FS))),facetSignTests=test,projections=len(mat),projectedIncidenceTests=tests,maxProjectedInteriorMass=max(counts),twoIncidenceVertices=two)
    d.update(angle_checks(P,FS));print(json.dumps(d,sort_keys=True),flush=True)
R=random.Random(66301)
stocks=[('simplex',[(0,0,0,0)]+[tuple(int(i==j) for i in range(4)) for j in range(4)]),('hypercube',list(product((-1,1),repeat=4))),('crosspolytope',[tuple(s*int(i==j) for i in range(4)) for j in range(4) for s in (-1,1)]),('moment4',[(t,t*t,t**3,t**4) for t in range(-5,6)])]
T=[(F(1),0),(F(-3,5),F(4,5)),(F(-3,5),F(-4,5))]
Q=[(1,0),(F(3,5),F(4,5)),(0,1),(-1,0),(0,-1)]
stocks.append(('triangle-pentagon',[a+b for a in T for b in Q]))
stocks.append(('pentagon-product',[a+b for a in Q for b in Q]))
for n in (12,20):
    S=set()
    while len(S)<n:S.add(tuple(R.randrange(-4,5) for _ in range(3)))
    P=[]
    for p in sorted(S):
        t=sum(x*x for x in p);P.append(tuple(F(2*x,t+1) for x in p)+(F(t-1,t+1),))
    stocks.append(('rational-spherical-'+str(n),P))
for name,P in stocks:run(name,P,R)
