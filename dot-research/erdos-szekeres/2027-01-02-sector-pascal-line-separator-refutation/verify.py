#!/usr/bin/env python3
from itertools import combinations
from fractions import Fraction as Q
from math import lcm
import json
def orient(a,b,c):
    return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def edge_ranks(P,sign=0):
    n=len(P);U=[[0]*n for _ in P];C=[[0]*n for _ in P]
    for j in range(1,n):
        for i in range(j):
            dy=P[j][1]-P[i][1]
            if sign==1 and dy<=0 or sign==-1 and dy>=0 or sign==-2 and dy>0:continue
            U[i][j]=C[i][j]=1
            for h in range(i):
                z=orient(P[h],P[i],P[j])
                if z>0 and U[h][i]:U[i][j]=max(U[i][j],U[h][i]+1)
                if z<0 and C[h][i]:C[i][j]=max(C[i][j],C[h][i]+1)
    return U,C
def rank(P,sign=0):
    if len(P)<2:return (0,0)
    U,C=edge_ranks(P,sign)
    return max(map(max,U)),max(map(max,C))
def chi(P):
    n=len(P);best=0
    for s in range(n):
        U=[[0]*n for _ in P];C=[[0]*n for _ in P]
        for j in range(s+1,n):
            for i in range(s,j):
                if i==s:U[i][j]=C[i][j]=1
                for h in range(s,i):
                    z=orient(P[h],P[i],P[j])
                    if z>0 and U[h][i]:U[i][j]=max(U[i][j],U[h][i]+1)
                    if z<0 and C[h][i]:C[i][j]=max(C[i][j],C[h][i]+1)
            best=max(best,max(r[j] for r in U)+max(r[j] for r in C))
    return best
def convex_local(P):
    # Every point is extreme iff all others lie strictly to one side of
    # at least two incident convex-hull edges.
    n=len(P);deg=[0]*n
    for i,j in combinations(range(n),2):
        z=[orient(P[i],P[j],P[k]) for k in range(n) if k not in [i,j]]
        if min(z)>0 or max(z)<0:deg[i]+=1;deg[j]+=1
    return all(d==2 for d in deg)
def scale_int(P):
    D=lcm(*[v.denominator for xy in P for v in xy])
    return [(int(x*D),int(y*D)) for x,y in P],D
def polygon(a,b,i):
    # Fixed endpoints, true signed slopes and balanced total displacement.
    def half(s,i):
        neg=list(range(-i,0));pos=list(range(1,s-i+1))
        f=Q(-sum(neg),sum(pos));slopes=[Q(x) for x in neg]+[f*x for x in pos]
        y=[Q(0)]
        for t in slopes:y.append(y[-1]+t/s)
        assert y[-1]==0
        return [(Q(j,s),y[j]) for j in range(s+1)]
    lo=half(a,i);up=[(x,-y) for x,y in half(b,i)]
    for r in range(6,80):
        e=Q(1,2**r)
        L=[(x,y+(j*e if 0<j<a else 0)) for j,(x,y) in enumerate(lo)]
        H=[(x+j*e,y+2*j*e) for j,(x,y) in enumerate(up) if 0<j<b]
        P=sorted(L+H)
        if len(set(x for x,y in P))!=len(P) or len(set(y for x,y in P))!=len(P)-1:continue
        if not all(y<0 for x,y in L[1:-1]) or not all(y>0 for x,y in H):continue
        if not convex_local(P):continue
        if rank(P,-1)!=(i,b-i) or rank(P,1)!=(a-i,i):continue
        # A local rank profile must remain correct including horizontal edge.
        assert rank(P,-2)==(i,b-i)
        return P
    raise AssertionError('no rational perturbation')
def shear(P):
    s=Q(1)+max(abs(Q(P[j][1]-P[i][1],P[j][0]-P[i][0])) for i,j in combinations(range(len(P)),2))
    return [(x,y+s*x) for x,y in P]
def ordinary_partition(P,a,b):
    # Reverse X order and reflect X to obtain outgoing cup maxima.
    Z=[(-x,y) for x,y in P[::-1]]
    # Reflection in X reverses orientation; reversing chain order reverses
    # orientation as well, so original outgoing cup = reverse incoming cup.
    U,C=edge_ranks(Z)
    v=[max(row[j] for row in U) for j in range(len(P))][::-1]
    A=[p for p,k in zip(P,v) if k==a];B=[p for p,k in zip(P,v) if k<a]
    assert rank(A)[1]<=b-1 and rank(B)[0]<=a-1
    return len(A),len(B)
def check(P,groups,a,b):
    assert len(set(x for x,y in P))==len(P)
    assert all(orient(*z)!=0 for z in combinations(P,3))
    assert rank(P)==(a,b)
    for g in groups:assert convex_local(g) and len(g)==a+b
    S=shear(P);assert all(S[i][1]<S[i+1][1] for i in range(len(S)-1))
    assert rank(S)==(a,b)
    # X,Y order now agree. Direct second-direction computation.
    assert rank([(y,x) for x,y in S])[0]==b
    return ordinary_partition(P,a,b)
def main():
    L=[[-6,1,2,3],[-3,-2,2,3],[-3,-2,-1,6]]
    explicit=[];groups=[]
    for i,sl in enumerate(L,1):
        z=[0]
        for v in sl:z.append(z[-1]+100*v)
        P=sorted([(100*j,z[j]+(j if 0<j<4 else 0)) for j in range(5)]+
                 [(100*j+2,-z[j]+2*j) for j in range(1,4)])
        assert rank(P)==(4,4) and rank(P,-1)==(i,4-i) and rank(P,-2)==(i,4-i) and rank(P,1)==(4-i,i)
        T=[(x+(i-1)*10**12,y+[0,10**6,3*10**6][i-1]) for x,y in P]
        groups.append(T);explicit+=T
        assert all(x*x+y*y<1000**2 for x,y in P)
    part=check(explicit,groups,4,4)
    assert chi(explicit)==8 and all(chi(g)==8 for g in groups)
    R=1000;vy=Q(6*R,10**6);ux=Q(2*R+10**6*vy,10**12)
    assert ux*ux+vy*vy<1
    out={"explicit":{"stock":explicit,"rank":[4,4],"max_convex":8,"triple_checks":len(list(combinations(explicit,3))),"partition":part,"normal_bounds":[str(ux),str(vy)]},"general":[]}
    for m in range(2,9):
        a=b=m+1
        B=[polygon(a,b,i) for i in range(1,m+1)]
        # Convert all local templates at once to exact integer grid.
        all0,D=scale_int([p for g in B for p in g])
        B=[all0[k*(a+b):(k+1)*(a+b)] for k in range(m)]
        R=max(1,max(abs(x)+abs(y) for g in B for x,y in g))
        posmin=min(Q(y1-y0,x1-x0) for g in B for (x0,y0),(x1,y1) in combinations(g,2) if y1>y0)
        H=1000*m*R
        Lh=int((1000*m**2*H)/min(Q(1),posmin))+1
        groups=[[(x+Lh*(i+1),y+H*(i+1)**2) for x,y in g] for i,g in enumerate(B)]
        P=sum(groups,[])
        # Explicit gap for every real cross edge.
        assert all(0<Q(y1-y0,x1-x0)<posmin for i,g in enumerate(groups) for h in groups[i+1:] for (x0,y0) in g for (x1,y1) in h)
        part=check(P,groups,a,b)
        # Any line meeting 3 radius-R disks would force normal components
        # below the norm-one bound through two different center secants.
        vy=Q(2*R,H);ux=Q(2*R+(2*m)*H*vy,Lh)
        assert ux*ux+vy*vy<1
        n=len(P)
        out["general"].append({"m":m,"a":a,"b":b,"labels":n,"triple_checks":n*(n-1)*(n-2)//6,"partition":part,"radius":str(R),"gap":str(posmin),"scale":str(D)})
    print(json.dumps(out,indent=2,sort_keys=True))
if __name__=="__main__":main()
