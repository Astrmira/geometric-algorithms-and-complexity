from pathlib import Path
from fractions import Fraction as F
from math import gcd
from functools import reduce
from sympy.polys.matrices import DomainMatrix
from sympy import ZZ
ns={};exec(Path(__file__).with_name('replay.py').read_text().split('\nfor d,N,b,ks in ')[0],ns)
basis=ns['basis'];val=ns['val']
for d in (2,3,4,5):
    H,X,B,R=basis(d);D=len(R);K=(D-1)//2;k=K+1;N=k+D;b=1000;points=[];hdeg=max(H)
    for i in range(1,N+1):
        h=val(H,i,b,hdeg);x=[val(q,i,b,hdeg) for q in X];g=reduce(gcd,[h]+[abs(q) for q in x]);h//=g;x=[q//g for q in x];assert sum(q*q for q in x)==h*h
        points.append((h,x))
    # Column numerator at physical evaluation point, denominator h_i^2.
    nums=[[h*h if t=='c' else x[i]*h if t=='l' else x[i]*x[j] for t,i,j in B] for h,x in points]
    A=[[nums[j][i] for j in range(D+1)] for i in range(D)]
    Z=DomainMatrix.from_list(A,ZZ).nullspace().to_Matrix();assert Z.rows>=1
    z=[int(q) for q in Z.tolist()[0]];assert any(z)
    c=[z[i]*points[i][0]**2 for i in range(D+1)];assert sum(c)==0
    g=reduce(gcd,map(abs,c));c=[q//g for q in c]
    P=[i for i,q in enumerate(c) if q>0];M=[i for i,q in enumerate(c) if q<0]
    assert P and M and min(len(P),len(M))<=K+1
    if len(P)>len(M):P,M=M,P;c=[-q for q in c]
    T=P+[i for i in range(D+1,N)][:k-len(P)];assert len(T)==k and not set(T)&set(M)
    s=sum(c[i] for i in P);assert s==-sum(c[i] for i in M)
    for j in range(D):
        left=sum(F(c[i]*nums[i][j],s*points[i][0]**2) for i in P)
        right=sum(F(-c[i]*nums[i][j],s*points[i][0]**2) for i in M)
        assert left==right
    print(f'd={d} D={D} K={K} N={N} k={k} Radon parts={len(P)},{len(M)} fill={k-len(P)} exact lifted hull coordinates={D} max_weight_bits={max(abs(q).bit_length() for q in c)} PASS',flush=True)
