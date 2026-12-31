#!/usr/bin/env python3
"""Exact rational finite-polytope primal/dual controls for the price partition."""
from fractions import Fraction as F
from itertools import combinations
from random import Random
r=Random(898154)
banks=prvertices=duvertices=certs=superchecks=0

def solve(A,b):
    n=len(b)
    R=[list(map(F,row))+[F(v)] for row,v in zip(A,b)]
    for j in range(n):
        k=next((k for k in range(j,n) if R[k][j]),None)
        if k is None:return None
        R[j],R[k]=R[k],R[j]
        s=R[j][j];R[j]=[x/s for x in R[j]]
        for k in range(n):
            if k!=j and R[k][j]:
                s=R[k][j];R[k]=[a-s*b for a,b in zip(R[k],R[j])]
    return [row[-1] for row in R]

def dot(a,b):return sum((x*y for x,y in zip(a,b)),F())

def optimum(A,b,c,maximize):
    n=len(c);best=None;arg=None;count=0
    for comb in combinations(range(len(b)),n):
        x=solve([A[j] for j in comb],[b[j] for j in comb])
        if x is None:continue
        if all(dot(row,x)<=v for row,v in zip(A,b)):
            count+=1
            val=dot(c,x)
            if best is None or (val>best if maximize else val<best):
                best=val;arg=x
    assert arg is not None
    return best,arg,count

for k in range(48):
    # Two groups; each can choose either of two finite shape policies.
    P=[[[r.randrange(0,9) for _ in range(2)] for _ in range(2)] for _ in range(2)]
    # Primal: nu0,nu1,theta0,theta1 with eta_g=theta p0+(1-theta)p1.
    A=[];b=[]
    for i in range(4):
        row=[0]*4;row[i]=-1;A.append(row);b.append(0)
    for g in range(2):
        row=[0]*4;row[2+g]=1;A.append(row);b.append(1)
        for i in range(2):
            row=[0]*4;row[i]=-1;row[2+g]=P[g][0][i]-P[g][1][i]
            A.append(row);b.append(-P[g][1][i])
    v,x,n=optimum(A,b,[1,1,0,0],False);prvertices+=n
    # Dual: psi_00,psi_01,psi_10,psi_11,t0,t1.
    D=[];e=[]
    for i in range(6):
        row=[0]*6;row[i]=-1;D.append(row);e.append(0)
    for i in range(2):
        row=[0]*6;row[i]=row[2+i]=1;D.append(row);e.append(1)
    for g in range(2):
        for j in range(2):
            row=[0]*6
            row[2*g]=-P[g][j][0];row[2*g+1]=-P[g][j][1];row[4+g]=1
            D.append(row);e.append(0)
    w,y,n=optimum(D,e,[0,0,0,0,1,1],True);duvertices+=n
    assert v==w
    for i in range(2):
        assert y[i]+y[2+i]<=1
        for g in range(2):
            demand=x[2+g]*P[g][0][i]+(1-x[2+g])*P[g][1][i]
            assert x[i]>=demand
            certs+=1
    for g in range(2):
        assert y[4+g]==min(dot(p,y[2*g:2*g+2]) for p in P[g])
        for _ in range(10):
            u=[F(r.randrange(9),8) for _ in range(2)]
            v0=[F(r.randrange(9),8) for _ in range(2)]
            b0=lambda z:min(dot(p,z) for p in P[g])
            assert b0([a+b for a,b in zip(u,v0)])>=b0(u)+b0(v0)
            superchecks+=1
    banks+=1
print("MATCH",banks,prvertices,duvertices,certs,superchecks)
