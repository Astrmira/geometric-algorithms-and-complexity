
from fractions import Fraction as F
from itertools import combinations
from math import gcd,lcm
from collections import Counter
import json,sys
def det(M):
    a=[list(row) for row in M]; n=len(a); s=1; q=1
    for i in range(n-1):
        j=next((j for j in range(i,n) if a[j][i]),None)
        if j is None:return 0
        if j!=i:a[i],a[j]=a[j],a[i];s=-s
        p=a[i][i]
        for j in range(i+1,n):
            for k in range(i+1,n):
                t=a[j][k]*p-a[j][i]*a[i][k]
                assert t%q==0
                a[j][k]=t//q
            a[j][i]=0
        q=p
    return s*a[-1][-1]
def sign(x):return (x>0)-(x<0)

from array import array
from math import comb
def inverse_rep(V,w):
    # exact Fraction determinant for rows
    def df(M):
        M=[list(row) for row in M];n=len(M);s=F(1)
        for i in range(n):
            j=next((j for j in range(i,n) if M[j][i]),None)
            if j is None:return F(0)
            if j!=i:M[i],M[j]=M[j],M[i];s=-s
            q=M[i][i];s*=q
            for j in range(i+1,n):
                c=M[j][i]/q
                for k in range(i+1,n):M[j][k]-=c*M[i][k]
        return s
    z=df(V);assert z
    return [df(V[:i]+[w]+V[i+1:])/z for i in range(len(V))]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def osc(r,coef,A):
    d,e,f,g=coef
    rhs=[F(0),dot(d,d),2*dot(d,e)]
    basis=[inverse_rep([d,e,f],[F(int(i==j)) for j in range(3)]) for i in range(3)]
    b=[dot(c,rhs) for c in basis]
    assert [dot(b,z) for z in (d,e,f)]==rhs
    q4=dot(e,e)+2*dot(d,f)-dot(b,g);assert q4
    W=[[x-y for x,y in zip(a,r)] for a in A]
    signs=[dot(w,w)-dot(b,w) for w in W];assert all(signs)
    old=sum(1<<i for i,z in enumerate(signs) if z<0)
    return old,sign(q4),dict(beta=list(map(str,b)),radius2=str(dot(b,b)/4),q4=str(q4),oldpowers=list(map(str,signs)))
def physical(r,coef,A,s,den):
    Q=[[r[j]+sum((F(i,den*(s+1)))**k*c[j] for k,c in enumerate(coef,1)) for j in range(3)] for i in range(1,s+1)]+A
    return Q
def all_traces(P):
    n=len(P);Y=[]
    for p in P:
        row=[F(1)]+p+[dot(p,p)]
        den=lcm(*(x.denominator for x in row));Y.append([int(x*den) for x in row])
    D4={J:sign(det([Y[i][:4] for i in J])) for J in combinations(range(n),4)}
    D5={J:sign(det([Y[i] for i in J])) for J in combinations(range(n),5)}
    assert all(D4.values()) and all(D5.values())
    R=set()
    for J,s in D4.items():
        H=0
        for x in range(n):
            if x in J:continue
            sx=s*D5[tuple(sorted(J+(x,)))]*(-1)**sum(j>x for j in J)
            if sx<0:H|=1<<x
        for x in range(16):
            R.add(H|sum(1<<j for i,j in enumerate(J) if x>>i&1))
    # Simple arrangement of n planes in general position in R^4 (normals all 4 independent)
    assert len(R)==sum(comb(n,i) for i in range(5))
    return R,len(D4),len(D5)

from itertools import product
from array import array
import random,hashlib,gzip,base64
from math import comb

def traces_circuit(P):
    n=len(P);d=len(P[0]);r=d+1;Y=[]
    for p in P:
        row=[F(1)]+p+[dot(p,p)];den=lcm(*(x.denominator for x in row));Y.append([int(x*den) for x in row])
    if n<=r:return set(range(1<<n)),0,0
    O={I:sign(det([Y[i][:r] for i in I])) for I in combinations(range(n),r)};assert all(O.values())
    Z=1<<n;ALL=(1<<Z)-1
    # bit k indicates a global mask k; one[i] tests whether vertex i belongs.
    one=[]
    for i in range(n):
        block=1<<i;pattern=(1<<block)-1
        # geometric repeated bits from position block, step 2block.
        v=0
        for j in range(block,Z,2*block):v|=pattern<<j
        one.append(v)
    bad=0;lc=0
    for I in combinations(range(n),r+1):
        s=sign(det([Y[i] for i in I]));assert s
        B=ALL
        for j,i in enumerate(I):
            c=(-1)**(j+r)*O[I[:j]+I[j+1:]]
            B &= one[i] if c==s else ALL^one[i]
        bad|=B;lc+=1
    valid=ALL^bad;R=set()
    while valid:
        a=valid&-valid;valid^=a;R.add(a.bit_length()-1)
    return R,len(O),lc
def all_tau(R,n,W):
    # Independent minimum sizes: direct SOS-max via OR-subset DP on little-endian masks.
    from array import array
    N=1<<n;wt=[0]*N
    for z in range(1,N):
        k=(z&-z).bit_length()-1;wt[z]=wt[z^(1<<k)]+W[k]
    f=array('H',[0])*N
    for z in R:f[z]=wt[z]
    for j in range(n):
        for z in range(N):
            if z>>j&1 and f[z^(1<<j)]>f[z]:f[z]=f[z^(1<<j)]
    total=sum(W);ans=[n+1]*(total+1)
    for z in range(N):
        v=f[(N-1)^z];sz=z.bit_count()
        if sz<ans[v]:ans[v]=sz
    # threshold k corresponds complement max <k.
    best=n+1;out=[]
    for k in range(1,total+1):best=min(best,ans[k-1]);out.append(best)
    return out

def rank(M):
    A=[list(row) for row in M];r=0
    for j in range(len(A[0])):
        i=next((i for i in range(r,len(A)) if A[i][j]),None)
        if i is None:continue
        A[i],A[r]=A[r],A[i]
        for k in range(r+1,len(A)):
            if A[k][j]:
                t=A[k][j]/A[r][j]
                for l in range(j,len(A[0])):A[k][l]-=t*A[r][l]
        r+=1
        if r==len(A):break
    return r
def solve(A,b):
    n=len(A);T=[list(row)+[v] for row,v in zip(A,b)]
    for j in range(n):
        k=next(k for k in range(j,n) if T[k][j]);T[k],T[j]=T[j],T[k]
        p=T[j][j];T[j]=[x/p for x in T[j]]
        for i in range(n):
            if i!=j:
                p=T[i][j]
                if p:T[i]=[x-p*y for x,y in zip(T[i],T[j])]
    return [row[-1] for row in T]
def traces_alt(P):
    n=len(P);d=len(P[0]);r=d+1
    if n<=r:
        assert rank([[F(1)]+p for p in P])==n
        return set(range(1<<n)),int(n==r),0
    if n<=18:return traces_circuit(P)
    # Larger planar bank: independently solve all geometric sphere-power centers
    # and test actual Fraction inequalities, rather than determinant orientation.
    R=set();A=[[F(1)]+p for p in P];h=[dot(p,p) for p in P];n0=0;n1=0
    for J in combinations(range(n),r):
        z=solve([A[i] for i in J],[h[i] for i in J]);H=0;n0+=1
        for i,p in enumerate(A):
            if i in J:continue
            s=h[i]-dot(p,z);assert s
            n1+=1
            if s<0:H|=1<<i
        for m in range(1<<r):R.add(H|sum(1<<i for j,i in enumerate(J) if m>>j&1))
    assert n1==comb(n,r+1)*(r+1)
    return R,n0,comb(n,r+1)
def audit(z):
    d,B,L,N=z['d'],z['B'],z['L'],z['N'];P=[[[F(x) for x in p] for p in row] for row in z['points']]
    assert N==B**L and len(P)==L+1 and all(len(row)==B**i for i,row in enumerate(P))
    fine,fd0,fd1=traces_alt(P[-1]);assert len(fine)==z['leaf_traces'] and fd0+fd1==z['leaf_rank_dets']
    for ell,base in enumerate(P):
        q=len(base);ss=N//q;R0,d0,d1=traces_alt(base);c=[((1<<ss)-1)<<(i*ss) for i in range(q)]
        z0=z['levels'][ell];assert len(R0)==z0['macro_traces'] and d0+d1==z0['rank_dets']
        cnt=[0]*(q+1);maxm=0;checks=0
        for x in fine:
            F0=sum(1<<i for i,a in enumerate(c) if a&x==a);M=sum(1<<i for i,a in enumerate(c) if a&x and a&x!=a)
            maxm=max(maxm,M.bit_count());cnt[M.bit_count()]+=1;y=M
            while True:
                assert F0|y in R0;checks+=1
                if not y:break
                y=(y-1)&M
        assert maxm==z0['maxmix']<=d+1 and cnt==z0['mixed_hist'] and checks==z0['rounding_checks']
        assert all(sum(a for i,a in enumerate(c) if x>>i&1) in fine for x in R0)
    assert max((x&~(x<<1)).bit_count() for x in fine)==z['max_runs']
    ck=0
    for k,ell,sz in z['net_size']:
        s=N//B**ell;H=sum(1<<(i*s) for i in range(B**ell));assert H.bit_count()==sz and sz*k<=2*(d+1)*B*N
        for x in fine:
            if x.bit_count()>=k:assert H&x;ck+=1
    assert ck==z['net_checks']
    return dict(id=z['id'],d=d,N=N,leaf_traces=len(fine),rounding_checks=sum(o['rounding_checks'] for o in z['levels']),net_checks=ck)

if __name__=='__main__':
 import sys,json
 print(json.dumps(audit(json.load(open(sys.argv[1]))),sort_keys=True,separators=(',',':')))
