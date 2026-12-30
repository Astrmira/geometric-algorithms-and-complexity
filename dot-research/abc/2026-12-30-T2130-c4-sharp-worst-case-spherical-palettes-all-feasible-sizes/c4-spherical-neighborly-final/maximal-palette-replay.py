from fractions import Fraction as F
from itertools import combinations
from pathlib import Path
from math import gcd,lcm,ceil,factorial,comb
from functools import reduce
from sympy.polys.matrices import DomainMatrix
from sympy import ZZ
ns={};exec(Path(__file__).with_name('replay.py').read_text().split('\nfor d,N,b,ks in ')[0],ns)
basis=ns['basis'];val=ns['val'];mul=ns['mul']
def original(d):
    H,X,B,R=basis(d)
    P=[mul(H,H)]+[mul(x,H) for x in X]+[mul(X[i],X[j]) for tag,i,j in B[1+d:]]
    return H,X,B,P
def rank(A):
    return DomainMatrix.from_list(A,ZZ).rank()
def kern(A,dim):
    M=DomainMatrix.from_list(A,ZZ).nullspace().to_Matrix();assert M.rows==dim
    out=[]
    for v in M.tolist():
        v=[int(x) for x in v];g=reduce(gcd,map(abs,v));assert g;v=[x//g for x in v]
        assert all(sum(a*b for a,b in zip(row,v))==0 for row in A)
        out.append(v)
    return out
def ctrl(d,n,b):
    H,X,B,P=original(d);D=len(P);K=(D-1)//2;s=D-2*K;L=max(max(p) for p in P);den=b**L
    V=[[val(p,i,b,L) for p in P] for i in range(1,n+1)];Y=[[val(p,i,b,L,True) for p in P] for i in range(1,n+1)]
    bank=[];nontriv=paircnt=0
    for T in combinations(range(n),K):
        A=[row for i in T for row in (V[i],Y[i])];W=kern(A,s);U=[c[d+1:] for c in W];assert rank(U)==s
        bank.append((T,A,W,U))
    for (S,A,W,U),(T,A2,W2,U2) in combinations(bank,2):
        assert rank(U+U2)==2*s,(d,S,T)
        paircnt+=1;nontriv+=len(set(S)-set(T))>=2
    print(f'core-rank d={d} D={D} K={K} s={s} n={n} sets={len(bank)} distinct-pair-zero-intersections={paircnt} differ_ge2={nontriv} PASS',flush=True)
    return H,X,B,P,den,bank

def inverse_bound(A,den,ncols):
    M=DomainMatrix.from_list(A,ZZ);_,_,piv=M.transpose().rref_den();assert len(piv)==ncols
    P=[A[i] for i in piv];D=int(DomainMatrix.from_list(P,ZZ).det());assert D
    # Tighter exact coefficient bound by the adjugate rows using inverse_den.
    # DomainMatrix inv_den works over ZZ and returns N, d with M*N=d I.
    adj,dd=DomainMatrix.from_list(P,ZZ).inv_den();dd=int(dd); assert dd
    u=F(den*max(sum(abs(int(x)) for x in row) for row in adj.to_Matrix().tolist()),abs(dd))
    return max(F(1),u)

def ev(p,t):return sum(F(a)*t**i for i,a in p.items())

def quantitative(d,n,b,data):
    H,X,B,P,den,bank=data;D=len(P);pi=[[den*int(j==i) for j in range(D)] for i in range(d+1,D)]
    K1=F(1);K2=F(1)
    for T,A,W,U in bank:K1=max(K1,inverse_bound(A+pi,den,D))
    for (S,A,W,U),(T,E,W2,U2) in combinations(bank,2):
        M=[r+[0]*D for r in A]+[[0]*D+r for r in E]+[r+[-z for z in r] for r in pi]
        K2=max(K2,inverse_bound(M,den,2*D))
    C=max(1,sum(abs(a)*j for p in P for j,a in p.items()),sum(abs(a)*j*(j-1) for p in P for j,a in p.items()))
    k1,k2=ceil(K1),ceil(K2);eps=min(F(1,4*b),F(1,4*C*k1*k2));assert eps*C*k1*k2<=F(1,4)
    t=[F(i,b) for i in range(1,n+1)];T=[u+v*eps for u in t for v in (-1,0,1)];assert all(0<x<1 for x in T) and len(set(T))==3*n
    sites=[]
    for u in T:
        h=ev(H,u);x=[ev(p,u) for p in X];assert sum(z*z for z in x)==h*h
        D0=lcm(h.denominator,*(z.denominator for z in x));hh=int(h*D0);xx=[int(z*D0) for z in x];g=reduce(gcd,[hh]+[abs(z) for z in xx]);sites.append((hh//g,[z//g for z in xx]))
    tests=0;bits=0
    for S,A,W,U in bank:
        assert len(W)==1;c=W[0];target={3*i+1 for i in S}
        w=[]
        for h,x in sites:w.append(sum(a*(h*h if tag=='c' else x[i]*h if tag=='l' else x[i]*x[j]) for a,(tag,i,j) in zip(c,B)))
        assert all(w[i]==0 for i in target)
        outsider=[i for i in range(3*n) if i not in target]
        if w[outsider[0]]<0:c=[-a for a in c];w=[-a for a in w]
        assert all(w[i]>0 for i in outsider)
        delta=min(F(w[i],sites[i][0]**2) for i in outsider)/2
        v=[a*delta.denominator for a in c];v[0]-=delta.numerator
        g=reduce(gcd,map(abs,v));v=[a//g for a in v];s=F(1,1000*(1+sum(map(abs,v))));assert s*sum(map(abs,v))<F(1,1000)
        for i,(h,x) in enumerate(sites):
            pow0=sum(a*(h*h if tag=='c' else x[j]*h if tag=='l' else x[j]*x[l]) for a,(tag,j,l) in zip(v,B))
            assert (pow0<0 if i in target else pow0>0);tests+=1;bits=max(bits,abs(pow0).bit_length())
    print(f'quantitative d={d} stock={3*n} epsilon={eps} K1_ceil_bits={k1.bit_length()} K2_ceil_bits={k2.bit_length()} C={C} guarded_designated_Ksets={len(bank)} strict_physical_powers={tests} max_power_bits={bits} CAP_ONE_EXACT PASS',flush=True)

A=ctrl(3,6,100);quantitative(3,6,100,A)
ctrl(4,8,1000);ctrl(5,10,1000)
