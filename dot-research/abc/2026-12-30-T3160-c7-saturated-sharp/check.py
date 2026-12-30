#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations
import json
import sympy as S
def mul(a,b):
    c=[F(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):c[i+j]+=x*y
    return c
def val(p,t):return sum(x*t**i for i,x in enumerate(p))
def stock(n,fixed=False):
    m=n-1;r=F(1);s=F(-1);c=F(-2*m-5);Q=[];R=[];U=[];A=[];V=[];beta=F(0)
    for j in range(m):
        if j:beta-=(m-j)**2
        q=[j*c*c+beta,-2*j*c,F(j)]
        Q.append(q);A.append(F(-j));R.append(val(q,r)/(2*(r-s)));U.append(val(q,s)/(s-r))
        # Algebraic first-order identity independently at four exact t.
        for t in (F(-9),F(-4),F(0),F(3)):
            assert val(q,t)==-A[-1]*(t-r)*(t-s)+2*R[-1]*(t-s)+U[-1]*(t-r)
    assert all(x<y for x,y in zip(R,R[1:]))
    u=[F(m-j)-F(1,2) if j<m-1 else F(0) for j in range(m)]
    neg=[c-z for z in u]+[c+z for z in reversed(u[:-1])]
    old=list(range(m))+list(reversed(range(m-1)))
    for x,i in zip(neg,old):
        assert x<s and all(val(Q[i],x)<val(q,x) for j,q in enumerate(Q) if j!=i)
    for k in ([None] if fixed else range(2,500)):
        e=F(1,10**8*m**12) if fixed else F(1,2**k);Z=[r+e*x for x in R];L=[s+e*x for x in U]
        if not (all(1+e*x>0 for x in A) and all(x<0 for x in L) and all(F(0)<x<2 for x in Z)):continue
        P=[]
        for j in range(m):
            f=mul(mul([-Z[j],1],[-Z[j],1]),[-L[j],1])
            f=[-(1+e*A[j])*x for x in f];f[0]+=e**4;P.append(f)
        P.append([F(0)]*4)
        T=neg+[F(0)];W=old+[m]
        for j,z in enumerate(Z):
            T.extend([z,(z+Z[j+1])/2 if j+1<m else F(2)]);W.extend([j,m])
        assert len(T)==len(W)==4*n-4 and all(x<y for x,y in zip(T,T[1:]))
        G=[val(P[i],t)-val(p,t) for t,i in zip(T,W) for j,p in enumerate(P) if j!=i]
        if min(G)>0:
            for a,b in combinations(range(n),2):
                pr=[x for x in W if x in (a,b)]
                assert 1+sum(x!=y for x,y in zip(pr,pr[1:]))==4
            return P,T,W,k,min(G)
    raise AssertionError("no rational epsilon")
def root_word(P):
    t=S.symbols('t');Fs={}
    for a,b in combinations(range(len(P)),2):
        q=S.Poly(sum(S.Rational(x-y)*t**i for i,(x,y) in enumerate(zip(P[a],P[b]))),t)
        assert not q.is_zero
        for h,e in q.factor_list()[1]:
            if h.degree():Fs[tuple(h.monic().all_coeffs())]=h.monic()
    eps=S.Rational(1,2**18)
    while True:
        I=[]
        for h in Fs.values():
            for (a,b),_ in h.intervals(eps=eps):I.append((F(a),F(b)))
        I.sort()
        if all(b<c for (a,b),(c,d) in zip(I,I[1:])):break
        eps/=2**18
    X=[I[0][0]-1]+[(b+c)/2 for (a,b),(c,d) in zip(I,I[1:])]+[I[-1][1]+1]
    W=[]
    for x in X:
        y=[val(p,x) for p in P];assert y.count(max(y))==1
        i=y.index(max(y))
        if not W or W[-1]!=i:W.append(i)
    return W,len(I),len(X)*len(P)
if __name__=='__main__':
    for n in (2,3,4,5,8,12,20,32):
        P,T,W,k,g=stock(n);extra={}
        if n<=8:
            B,nr,nc=root_word(P);assert B==W;extra=dict(realPairRoots=nr,complementaryComparisons=nc)
        Pf,Tf,Wf,_,gf=stock(n,True);assert Wf==W
        bits=max(max(abs(x.numerator).bit_length(),x.denominator.bit_length()) for c in Pf for x in c)
        print(json.dumps(dict(n=n,sampleRows=len(W),strictComparisons=len(W)*(n-1),saturatedPairs=n*(n-1)//2,epsilonExp=k,minGap=str(g),fixedEpsilonMinGap=str(gf),fixedCoefficientMaxBits=bits,**extra),sort_keys=True))
