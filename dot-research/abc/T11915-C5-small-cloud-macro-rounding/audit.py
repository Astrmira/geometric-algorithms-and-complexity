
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
def audit(z):
    P=[[F(x) for x in p] for p in z['P']];C=[[[F(x) for x in p] for p in c] for c in z['clouds']]
    PP=[p for c in C for p in c];S=list(map(len,C));q=len(S);d=len(P[0]);Z=[sum(1<<j for j in range(sum(S[:i]),sum(S[:i+1]))) for i in range(q)]
    R0,a0,b0=traces_circuit(P);R,a1,b1=traces_circuit(PP)
    assert len(R0)==z['macro_traces'] and len(R)==z['fine_traces'] and a0+b0==z['macro_det'] and a1+b1==z['fine_det']
    mr=0;Mhist=[0]*(q+1);checks=0
    for x in R:
        Full=sum(1<<i for i,c in enumerate(Z) if x&c==c)
        Mix=sum(1<<i for i,c in enumerate(Z) if x&c and x&c!=c)
        mr=max(mr,Mix.bit_count());Mhist[Mix.bit_count()]+=1
        y=Mix
        while True:
            assert Full|y in R0
            checks+=1
            if not y:break
            y=(y-1)&Mix
    assert mr==z['mixed_max']<=d+1 and Mhist==z['mixed_hist'] and checks==z['rounding_checks']
    assert all(sum(c for i,c in enumerate(Z) if x>>i&1) in R for x in R0)
    tau0=all_tau(R0,q,S);tau1=all_tau(R,len(PP),[1]*len(PP));assert tau0==z['macro_weighted_tau'] and tau1==z['fine_tau']
    B=sum(sorted((s-1 for s in S),reverse=True)[:d+1]);assert B==z['B']
    nc=0
    for k,v in enumerate(tau1,1):
        assert tau0[k-1]<=v;nc+=1
        if k>B:assert v<=tau0[k-B-1];nc+=1
    assert nc==z['net_checks']
    if z['sharp']:
        mask=sum(1<<j for j,p in enumerate(PP) if dot(p,p)<1)
        assert mask==z['sharp']['mask'] and mask in R
        mix=[c for c in Z if mask&c and mask&c!=c]
        assert len(mix)==d+1 and sum((mask&c).bit_count() for c in mix)==B
    return dict(id=z['id'],d=d,all_macro=len(R0),all_fine=len(R),rounding_checks=checks,net_checks=nc,sharp=bool(z['sharp']))
if __name__=='__main__':
    import sys,json
    z=json.load(open(sys.argv[1]));print(json.dumps(audit(z),sort_keys=True,separators=(',',':')))
