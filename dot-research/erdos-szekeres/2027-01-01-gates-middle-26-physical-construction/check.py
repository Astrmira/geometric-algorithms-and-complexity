#!/usr/bin/env python3
"""Self-contained integer controls for the three-edge / three-edge gate lower construction."""
from fractions import Fraction as F
from itertools import combinations
from math import comb,lcm
from random import Random
from collections import Counter
import json,sys
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def orient(a,b,c):return det(sub(b,a),sub(c,a))
def circ(r):
    return (F(1-r*r,1+r*r),F(2*r,1+r*r))
def paths(K,D):
    U=D+1;V=K-D+1;N=K+2
    A=[]
    for J in combinations(range(N),U):
        J=set(J);x=0;y=D;P=[(x,y)]
        for s in range(N):
            if s in J:x+=1
            else:y+=1
            if not 1<=y-x<=K-1:break
            P.append((x,y))
        if len(P)!=N+1:continue
        if P[1][0]+P[-2][0]!=D+1:continue
        assert ((0 in J)==(N-1 in J))
        assert P[-2][0]-P[1][1]==0
        assert P[-2][1]-P[1][0]==K
        A.append(P)
    assert len(A)==comb(K,D-1)+comb(K,D+1)-4
    return A
def gates(K,D,s):
    t=D+s
    return max(0,min(2,(t-K+1)//2)),max(D,min(D+2,(t+1)//2))
def stock(K,D,seed):
    A=paths(K,D);N=K+2;U=D+1;M=1000*(N+1)
    fs=[(s,r) for s in range(1,N) for r in range(min(P[s][0] for P in A)+1,max(P[s][0] for P in A)+1)]
    def par(s,r=F(0)):return F(10*s+r,M)
    # Two thresholds on each gate: a changes at K+1-D,K+3-D; b at D+1,D+3.
    a1=par(K+1-D,F(-5));a2=par(K+3-D,F(-5))
    b1=par(D+1,F(-5))+F(1,100*M);b2=par(D+3,F(-5))+F(1,100*M)
    H=[circ(F(9,10)),tuple(-v for v in circ(a1)),tuple(-v for v in circ(a2))]
    # One or more points in each other arc; upper/lower rays intentionally not antipodal.
    H.extend(circ(F(-98,100)+F(6*(i+1),100*(D-1))) for i in range(D-2))
    assert len(H)==D+1
    H.extend((circ(b1),circ(b2)))
    H.extend(circ(F(8,10)+F(i+1,10*(K-D-2))) for i in range(K-D-3))
    assert len(H)==K
    c=lcm(*(u.denominator for h in H for u in h));H=[tuple(int(c*u) for u in h) for h in H]
    assert all(det(H[i],H[j]) for i,j in combinations(range(K),2))
    assert all(orient(H[i],H[(i+1)%K],(0,0))>0 for i in range(K))
    assert all(orient(H[i],H[j],H[k])>0 for i,j,k in combinations(range(K),3))
    ve={}
    for s,r in fs:
        u=par(s,F(r,U+1));p,q=u.numerator,u.denominator
        ve[s,r]=(q*q-p*p,2*p*q)
    C=max(abs(w) for v in list(ve.values())+H for w in v)
    B=64*C*C+1
    ff=list(fs);Random(seed).shuffle(ff)
    Q=[tuple(sum(B**e*ve[f][j] for e,f in enumerate(ff) if P[f[0]][0]>=f[1]) for j in range(2)) for P in A]
    assert len(set(Q))==len(Q)
    # Force exact gate orientations and all outer pair / inner point strict signs.
    Qm=max(abs(z) for p in Q for z in p);R=100*(C+Qm)**2
    H=[(x*R,y*R) for x,y in H]
    S=H+Q
    cs=Counter()
    for i,P in enumerate(A):
        for s in range(1,N):
            a,b=gates(K,D,s);x,y=P[s]
            assert a<=x<b<=y<K+a;cs["vertex_band"]+=1
        for h in range(K):
            assert orient(H[h],H[(h+1)%K],Q[i])>0;cs["inside"]+=1
    for i,j in combinations(range(len(Q)),2):
        f=next(f for f in reversed(ff) if (A[i][f[0]][0]>=f[1])!=(A[j][f[0]][0]>=f[1]))
        x,y=(i,j) if A[i][f[0]][0]<f[1] else (j,i)
        assert Q[x][0]<Q[y][0]
        a,b=gates(K,D,f[0])
        assert all((orient(Q[x],Q[y],H[h])<0)==(a<h<=b) and orient(Q[x],Q[y],H[h]) for h in range(K))
        cs["gates"]+=K
    # Full native actual GP and convex chain DP independent of assigned path bounds.
    # Generic integer projection X= x + d*y. Keep all orders strictly affine.
    d=0
    while len({p[0]+d*p[1] for p in S})<len(S):d+=1
    order=sorted(range(len(S)),key=lambda j:S[j][0]+d*S[j][1]);P=[S[j] for j in order]
    n=len(P)
    T=[[[False]*n for j in range(n)] for i in range(n)]
    for i,j,k in combinations(range(n),3):
        v=orient(P[i],P[j],P[k]);assert v
        T[i][j][k]=v>0;cs["GP"]+=1
    Z=0
    for a in range(n-1):
        # longest monotone chains with fixed start a and opposite signs
        U=[[0]*n for i in range(n)];V=[[0]*n for i in range(n)]
        for j in range(a+1,n):
            U[a][j]=V[a][j]=1
            for i in range(a+1,j):
                u=v=0
                for h in range(a,i):
                    if T[h][i][j]:
                        if U[h][i]>0:u=max(u,U[h][i]+1)
                    else:
                        if V[h][i]>0:v=max(v,V[h][i]+1)
                U[i][j]=u;V[i][j]=v
            m=max(U[i][j] for i in range(a,j))+max(V[i][j] for i in range(a,j))
            Z=max(Z,m);cs["endpoint_DP"]+=1
    assert Z==K
    return S,order,dict(cs),len(fs),Z,T
def exhaustive7(S,order,T):
    # Independent 7-subset convexity census: monotone hull pops using exact precomputed orientation signs.
    n=len(S);hist=Counter()
    for I in combinations(range(n),7):
        lo=[];up=[]
        for c in I:
            while len(lo)>=2 and not T[lo[-2]][lo[-1]][c]:lo.pop()
            lo.append(c)
            while len(up)>=2 and T[up[-2]][up[-1]][c]:up.pop()
            up.append(c)
        h=len(lo)+len(up)-2;hist[h]+=1
    assert sum(hist.values())==comb(n,7) and not hist[7]
    return dict(sorted(hist.items()))
def main():
    result=[]
    cases=[(6,3,j) for j in range(8)]+[(7,D,0) for D in (3,4)]+[(8,D,0) for D in (3,4,5)]
    for K,D,seed in cases:
        S,order,cs,m,Z,T=stock(K,D,seed)
        out={"K":K,"D":D,"seed":seed,"total":len(S),"inner":len(S)-K,"features":m,"chi":Z,**cs}
        if (K,D,seed)==(6,3,0):
            out["all_7_subsets"]=exhaustive7(S,order,T)
        result.append(out)
        print("case",K,D,seed,"n",len(S),"chi",Z,file=sys.stderr,flush=True)
    print(json.dumps(result,indent=2,sort_keys=True))
if __name__=="__main__":main()
