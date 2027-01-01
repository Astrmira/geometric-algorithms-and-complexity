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

from itertools import combinations_with_replacement
from functools import cmp_to_key
from pathlib import Path
from subprocess import run
from tempfile import TemporaryDirectory
W=[z for z in combinations_with_replacement(range(5),4) if all(1<=3+z[i]-i-1 and 3+z[i]-i<=5 for i in range(4))]
assert len(W)==54
ALL=(1<<54)-1
H0=[(10**8,0),(5*10**7,86602540),(-5*10**7,86602540),(-10**8,0),(-5*10**7,-86602540),(5*10**7,-86602540)]
Q0=[(-8273,3156),(-742,-1104),(-6800,7695),(3630,5468),(-3033,2772),(-8982,1191),(-918,-6586),(-3730,3238),(4486,-4282),(-4080,-3478)]
Q1=Q0+[(5000,17321)]
Qall=[(-1363,9634),(-1424,-7763),(-5107,-734),(3062,8559),(-7083,3887),(1388,3963),(-8079,3679),(6352,7773),(-2733,-8778),(4901,-9320),(3080,909)]
Q9=[(3904,229),(-1424,-7763),(-5107,-734),(3062,8559),(-7083,3887),(-8079,3679),(6352,7773),(-2733,-8778),(4901,-9320)]
def hull(P):
    A=sorted(P)
    def chain(L):
        C=[]
        for x in L:
            while len(C)>=2 and orient(C[-2],C[-1],x)<=0:C.pop()
            C.append(x)
        return C
    return chain(A)[:-1]+chain(A[::-1])[:-1]
def greedy(E):
    x,y=0,3;z=[];P=[(x,y)]
    for X,Y in E+[(4,7)]:
        assert x<=X and y<=Y
        while x<X or y<Y:
            if x<X and y-x>1:z.append(y-3);x+=1
            else:assert y<Y;y+=1
            P.append((x,y));assert 1<=y-x<=5
    assert tuple(z) in W and len(P)==9
    return W.index(tuple(z)),P
def canonical(H,Q):
    n=len(Q);E=[]
    for i,j in combinations(range(n),2):
        if orient(Q[i],Q[j],H[0])<0:i,j=j,i
        G=[h for h in range(6) if orient(Q[i],Q[j],H[h])<0]
        assert G==list(range(G[0],G[-1]+1)) and 0 not in G and 3 in G
        a,b=G[0]-1,G[-1];assert 0<=a<=2 and 3<=b<=5 and 2<=b-a<=4
        E.append((i,j,a,b))
    def cmp(e,f):
        i,j,*_=e;p,q,*_=f
        d=det(sub(Q[j],Q[i]),sub(Q[q],Q[p]));return -(d>0)+(d<0)
    E.sort(key=cmp_to_key(cmp));X=[0]*n;Y=[3]*n;record=[[] for _ in Q]
    causes=0;mandatory=0
    for x,y,a,b in E:
        oldx=(X[x],Y[x]);oldy=(X[y],Y[y])
        for k in (x,y):X[k]=max(X[k],a);Y[k]=max(Y[k],b)
        X[y]=max(X[y],X[x]+1);Y[x]=max(Y[x],Y[y]+1)
        assert a<=X[x]<X[y]<b<=Y[y]<Y[x]<6+a
        i=X[x]+1;j=Y[y]-2
        for p,old,rx,ry in ((x,oldx,a,j+3),(y,oldy,i,b)):
            assert (X[p],Y[p])==(max(old[0],rx),max(old[1],ry))
            if X[p]>rx:
                assert any(X0==R0==X[p] for X0,Y0,R0,R1,_ in record[p]);causes+=1
            if Y[p]>ry:
                assert any(Y0==R1==Y[p] for X0,Y0,R0,R1,_ in record[p]);causes+=1
            record[p].append((X[p],Y[p],rx,ry,y if p==x else x))
    labels=[]
    for p,R in enumerate(record):
        l,V=greedy([(x,y) for x,y,*_ in R]);labels.append(l)
        for s in range(1,8):
            x,y=V[s];a,b=V[s-1];c,d=V[s+1]
            if y>b and c>x and b-a>1:
                e=next((e for e in R if e[:2]==(x,y)),None);assert e is not None
                assert e[1]==e[3];mandatory+=1
    assert len(set(labels))==n
    return sum(1<<i for i in labels),causes,mandatory
def two_stock(a,b):
    H=H0
    x=tuple(F(u+v,2) for u,v in zip(H[a],H[(a+1)%6]))
    y=tuple(F(u+v,2) for u,v in zip(H[b],H[(b+1)%6]))
    Q=[]
    for k in range(1,101):
        q=tuple(u+F(k,101)*(v-u) for u,v in zip(x,y))
        if all(orient(p,r,q) for p,r in combinations(H,2)):Q.append(q)
        if len(Q)==2:break
    assert len(Q)==2
    d=lcm(*(z.denominator for q in Q for z in q));H=[(x*d,y*d) for x,y in H];Q=[tuple(int(z*d) for z in q) for q in Q]
    S=H+Q;assert set(hull(S))==set(H) and all(orient(*x) for x in combinations(S,3))
    assert all(len(hull(x))<7 for x in combinations(S,7))
    return H,Q
def main():
    P=Path(__file__).resolve().parent;out=[]
    for seed in range(8):
        S,*_=stock(6,3,seed);out.append(canonical(S[:6],S[6:]))
    for Q in (Q0,Q1,Qall,Q9):out.append(canonical(H0,Q))
    pairs=[]
    for a in range(3):
        for b in range(3,6):
            if 2<=b-a<=4:
                H,Q=two_stock(a,b);m,c,d=canonical(H,Q)
                u,_=greedy([(a,b+1)]);v,_=greedy([(a+1,b)])
                assert m==((1<<u)|(1<<v));pairs.append(m)
    assert len(set(pairs))==7
    print("actual canonical stocks",out);print("all two-point actual masks",sorted(pairs))
    with TemporaryDirectory() as t:
        t=Path(t);S=(P/'conditional.cpp').read_text();j=S.index('int main()')
        main='int main(){init();init_corners();U p,q;while(cin>>p>>q){bool r=check(p,q);cout<<int(r)<<" "<<p<<" "<<q<<" "<<mwork<<endl;}}'
        (t/'causal.cpp').write_text(S[:j]+main)
        (t/'corner.cpp').write_text((S[:j]+main).replace("if(!causal_unit(occ,allowed))return false;","// causal disabled"))
        for name in ('causal','corner'):run(['g++','-std=c++17','-O3',str(t/(name+'.cpp')),'-o',str(t/name)],check=True)
        def check(name,A):
            r=run([str(t/name)],input=''.join(f'{p} {a}\n' for p,a in A),text=True,capture_output=True,check=True)
            return [tuple(map(int,x.split())) for x in r.stdout.splitlines()]
        R=check('causal',[(m,ALL^m) for m,_,_ in out]+[(m,ALL^m) for m in pairs])
        assert all(x[0] for x in R)
        PP=[((1<<i)|(1<<j),ALL^((1<<i)|(1<<j))) for i,j in combinations(range(54),2)]
        A=check('corner',PP);B=check('causal',PP)
        assert sum(x[0] for x in A)==12 and sum(x[0] for x in B)==7
        assert sorted(x[1] for x in B if x[0])==sorted(pairs)
        print('exact pair policies',len(PP),'corner-only accepts',sum(x[0] for x in A),'causal accepts',sum(x[0] for x in B))
        p=3;a=18014397569954296
        assert check('corner',[(p,a)])[0][0]==1
        assert check('causal',[(p,a)])[0][0]==0
        print('partial signed conflict',p,a,'corner-only feasible relaxation, causal UNSAT MATCH')
if __name__=='__main__':main()

