#!/usr/bin/env python3
import json,sympy as S,itertools,pathlib,sys
from fractions import Fraction as F
A='ABCDEFG'
def negative(w,dual):
    labels=sorted({w[i] for i,u,z in dual}|{A[u] for i,u,z in dual})
    labels=labels[1:];d=4*len(labels);K=len(dual);assert K==d+1
    M=S.zeros(K,K)
    for j,(i,u,z) in enumerate(dual):
        v=w[i];u=A[u]
        for c,sgn in ((v,1),(u,-1)):
            if c in labels:
                k=labels.index(c)
                for pow in range(4):M[4*k+pow,j]+=sgn*i**pow
        M[-1,j]=1
    assert M.det()!=0
    H=M.inv();y=S.zeros(K,1);y[-1]=1;z0=H*y
    total=sum(t[2] for t in dual)
    assert all(z0[j]==S.Rational(z,total) and z>0 for j,(_,_,z) in enumerate(dual))
    R=max(sum(abs(H[i,j]) for j in range(K)) for i in range(K))
    mu=min(z0);L=len(w)
    # infinity row norm bound ||Delta M||<=3*K*L^2*delta
    eps=min(S.Rational(1,4),mu/(12*R*K*L**2))
    assert 3*R*K*L**2*eps<=mu/4
    return dict(terms=K,rank=K-1,labels=len(labels)+1,R=str(R),minimumNormalizedWeight=str(mu),radius=str(eps))
def positive(w,pos):
    D,T,C=pos;t=[F(x,D) for x in T];m=None;Lmax=max(abs(x) for x in t)+1
    for v,x in zip(w,t):
        k=A.index(v)
        for j,c in enumerate(C):
            if j==k:continue
            d=[u-v for u,v in zip(C[k],c)];g=sum(a*x**i for i,a in enumerate(d));assert g>0
            # on |x-sample|<=1, each |t|<=Lmax
            Dmax=sum(i*abs(a)*Lmax**(i-1) for i,a in enumerate(d) if i)
            b=g/(2*Dmax) if Dmax else F(1)
            m=b if m is None else min(m,b)
    eps=min(F(1,4),m,min(y-x for x,y in zip(t,t[1:]))/4)
    assert eps>0
    return dict(radius=str(eps))
def run(B):
    out={}
    for w,(dual,pos) in B.items():out[w]=[negative(w,dual),positive(w,pos)]
    print(json.dumps(out,sort_keys=True,separators=(',',':')))
if __name__=='__main__':run(json.loads(pathlib.Path(sys.argv[1]).read_text())['words'])
