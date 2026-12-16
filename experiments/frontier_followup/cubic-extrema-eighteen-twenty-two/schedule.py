"""Exact acceptance; Decimal is used only to propose a minor and inverse."""
from decimal import Decimal as D, localcontext
from fractions import Fraction
from pathlib import Path
import json


def rows(W):
    n,word,F,T=(W[k] for k in ('n','word','coefficients','time_den'))
    w=[ord(c)-65 for c in word];q=W['times'];lattice=1<<64;d=T*lattice
    # Remove the first polynomial's four columns and the last leading
    # column. Use x=2t-1 as coefficient coordinate.
    pin=4*(w[-1]-1)
    A=[]
    for k,(i,j) in enumerate(zip(w,w[1:])):
        a,b,c,e=(f-g for f,g in zip(F[i],F[j]))
        def v(x):return ((a*x+b*d)*x+c*d*d)*x+e*d**3
        lo,hi=q[k]*lattice,q[k+1]*lattice
        assert v(lo)>0 and v(hi)<0
        while hi-lo>1:
            m=(lo+hi)//2
            z=v(m)
            if z==0:lo=hi=m;break
            if z>0:lo=m
            else:hi=m
        x=2*lo-d
        powers=[x**3,x*x*d,x*d*d,d**3]
        z=[0]*(4*(n-1))
        if i:z[4*(i-1):4*i]=powers
        if j:z[4*(j-1):4*j]=[-v for v in powers]
        del z[pin]
        A.append(z)
    return A,d


def inverse_candidate(A,d):
    s=len(A[0]);n=len(A)
    with localcontext() as ctx:
        ctx.prec=65
        den=D(d**3)
        M=[[D(z)/den for z in row] for row in A];perm=list(range(n))
        for j in range(s):
            p=max(range(j,n),key=lambda i:abs(M[i][j]))
            if M[p][j]==0:raise ArithmeticError('candidate is singular')
            M[j],M[p]=M[p],M[j];perm[j],perm[p]=perm[p],perm[j]
            for i in range(j+1,n):
                q=M[i][j]/M[j][j]
                for k in range(j+1,s):M[i][k]-=q*M[j][k]
        chosen=perm[:s]
        M=[[D(z)/den for z in A[i]]+[D(k==j)for k in range(s)]for j,i in enumerate(chosen)]
        for j in range(s):
            p=max(range(j,s),key=lambda i:abs(M[i][j]));M[j],M[p]=M[p],M[j]
            v=M[j][j];M[j]=[a/v for a in M[j]]
            for i in range(s):
                if i==j:continue
                q=M[i][j];M[i]=[a-q*b for a,b in zip(M[i],M[j])]
        scale=10**26
        return chosen,[[int((x*scale).to_integral_value()) for x in row[s:]]for row in M],scale


def assert_full_rank(W):
    A,d=rows(W);I,B,b=inverse_candidate(A,d);s=len(I)
    assert s==4*(W['n']-1)-1 and len(set(I))==s
    AT=list(zip(*(A[i]for i in I)))
    den=b*d**3
    residual=max(sum(abs(sum(x*y for x,y in zip(row,col))-den*(i==j))
                     for j,col in enumerate(AT))for i,row in enumerate(B))
    norm=max(sum(abs(x)for x in row)for row in B)
    # The true x differs by at most 2/d. Each row has at most two
    # polynomial blocks with derivatives bounded by (3,2,1,0).
    assert 10**7*(residual+24*d*d*norm)<den
    return s


if __name__=='__main__':
    cases=json.loads(Path(__file__).with_name('WITNESSES.json').read_text())['cases']
    for W in cases:
        print(W['n'],W['word'],f"switch Jacobian rank {assert_full_rank(W)}; inverse residual < 1e-7")
