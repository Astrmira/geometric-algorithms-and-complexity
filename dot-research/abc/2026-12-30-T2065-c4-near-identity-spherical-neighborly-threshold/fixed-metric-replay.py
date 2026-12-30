from pathlib import Path
from fractions import Fraction as F
from itertools import combinations
from math import gcd,lcm,comb
from functools import reduce
from sympy.polys.matrices import DomainMatrix
from sympy import ZZ
from random import Random
ns={};exec(Path(__file__).with_name('replay.py').read_text().split('\nfor d,N,b,ks in ')[0],ns)
basis=ns['basis'];val=ns['val'];null=ns['null']

def det(A):
    a=[list(r) for r in A];n=len(a);p=1;s=1
    for k in range(n-1):
        j=next((j for j in range(k,n) if a[j][k]),None)
        if j is None:return 0
        if j!=k:a[j],a[k]=a[k],a[j];s=-s
        q=a[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n):
                v=q*a[i][j]-a[i][k]*a[k][j];assert v%p==0;a[i][j]=v//p
            a[i][k]=0
        p=q
    return s*a[-1][-1]

def solve(A,b):
    a=[list(map(F,r))+[F(x)] for r,x in zip(A,b)];n=len(a)
    for i in range(n):
        j=next(j for j in range(i,n) if a[j][i]);a[i],a[j]=a[j],a[i];q=a[i][i];a[i]=[x/q for x in a[i]]
        for j in range(n):
            if j==i:continue
            q=a[j][i];a[j]=[x-q*y for x,y in zip(a[j],a[i])]
    return [r[-1] for r in a]

def run(N,Q0,b=100):
    d=3;m=d+1;H,X,B,R=basis(d);hdeg=max(H);P=[]
    for i in range(1,N+1):
        h=val(H,i,b,hdeg);x=[val(q,i,b,hdeg) for q in X];g=reduce(gcd,[h]+[abs(q) for q in x]);h//=g;x=[q//g for q in x];assert sum(q*q for q in x)==h*h
        P.append((h,x))
    # Actual Q=I+Q0/1000. All eigenvalues within positive close-to-I range
    # by maximum row-sum; use integer scaled physical lifts with Q coefficient.
    assert max(sum(abs(z) for z in r) for r in Q0)<10
    Q=[[1000*int(i==j)+Q0[i][j] for j in range(d)] for i in range(d)]
    E=[];orig=[]
    for h,x in P:
        v=sum(x[i]*Q[i][j]*x[j] for i in range(d) for j in range(d))
        E.append([1000*h*a for a in x]+[v,1000*h*h])
        orig.append(list(x)+[h])
    assert all(det([orig[i] for i in T]) for T in combinations(range(N),d+1))
    assert all(det([E[i] for i in T]) for T in combinations(range(N),m+1))
    bank={};contacts=0
    for T in combinations(range(N),m):
        w=null([E[i] for i in T])
        if w[d]==0:continue
        if w[d]<0:w=[-a for a in w]
        p=[sum(a*b for a,b in zip(r,w)) for r in E]
        assert all((p[i]==0)==(i in T) for i in range(N));negative=[i for i in range(N) if p[i]<0];contacts+=1
        for k in (1,2,3,4):
            cnt=k-len(negative)
            if not 0<=cnt<=m:continue
            for V in combinations(T,cnt):
                S=tuple(sorted(negative+list(V)));assert len(S)==k;key=(k,S)
                if key in bank:continue
                # Solve affine perturbation on the origin-coordinate simplex,
                # leave quadratic coefficient w[d] fixed.
                rhs=[-1 if i in V else 1 for i in T]
                delta=solve([orig[i] for i in T],rhs)
                # orig evaluation x*delta+h*deltaD equals sign ±1, hence
                # E row perturbation is 1000*h*(±1), exact strict.
                dw=delta[:d]+[F(0),delta[-1]]
                z=[sum(a*b for a,b in zip(r,dw)) for r in E]
                bound=min((abs(F(p[i],z[i]))/2 for i in range(N) if i not in T and z[i]),default=F(1))
                eps=min(F(1),bound);assert eps>0
                wp=[F(a)+eps*b for a,b in zip(w,dw)];assert wp[d]==w[d]>0
                assert all((sum(a*b for a,b in zip(r,wp))<0 if i in S else sum(a*b for a,b in zip(r,wp))>0) for i,r in enumerate(E))
                bank[key]=1
    counts=[sum(k==j for k,S in bank) for j in (1,2,3,4)]
    assert counts[0]==N
    print(f'N={N} Q0={Q0} lifted_GP={comb(N,m+1)} physical_x_GP={comb(N,d+1)} contact_hyperplanes_tpositive={contacts} true_fixed_Q_traces_k1to4={counts} strict_witnesses={sum(counts)} PASS',flush=True)
for Q0 in [[[1,0,0],[0,2,0],[0,0,3]],[[0,1,0],[1,2,1],[0,1,-1]],[[2,-1,1],[-1,0,0],[1,0,3]]]:run(10,Q0)
run(14,[[1,0,0],[0,2,0],[0,0,3]])
