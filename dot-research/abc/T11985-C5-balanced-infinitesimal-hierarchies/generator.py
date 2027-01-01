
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
def traces(P):
    n=len(P);d=len(P[0]);r=d+1;Y=[]
    for p in P:
        row=[F(1)]+p+[dot(p,p)];den=lcm(*(x.denominator for x in row));Y.append([int(x*den) for x in row])
    if n<r:return set(range(1<<n)),0,0
    D0={J:sign(det([Y[i][:r] for i in J])) for J in combinations(range(n),r)}
    D1={J:sign(det([Y[i] for i in J])) for J in combinations(range(n),r+1)}
    if not all(D0.values()) or not all(D1.values()):return None,len(D0),len(D1)
    R=set()
    for J,s in D0.items():
        H=0
        for x in range(n):
            if x in J:continue
            sx=s*D1[tuple(sorted(J+(x,)))]*(-1)**sum(j>x for j in J)
            if sx<0:H|=1<<x
        for x in range(1<<r):R.add(H|sum(1<<j for i,j in enumerate(J) if x>>i&1))
    assert len(R)==sum(comb(n,k) for k in range(r+1) if k<=n)
    return R,len(D0),len(D1)
def nets(R,n,W=None):
    W=[1]*n if W is None else W;tot=sum(W);Z=1<<n
    f=array('H',[0])*Z
    for x in R:f[x]=sum(w for i,w in enumerate(W) if x>>i&1)
    for i in range(n):
        b=1<<i
        for j in range(b,Z,b*2):
            for u in range(j,j+b):
                z=f[u^b]
                if z>f[u]:f[u]=z
    m=[n+1]*(tot+2);full=Z-1
    for H in range(Z):
        k=f[full^H]+1;b=H.bit_count()
        if b<m[k]:m[k]=b
    for k in range(2,len(m)):m[k]=min(m[k],m[k-1])
    return m[1:tot+1]

def go(d,B,L,baseexp,seed):
    rng=random.Random(seed);N=B**L
    for rep in range(8):
        P=[[[F(0)]*d]]
        for ell in range(1,L+1):
            e=F(1,10**(baseexp*2**(ell-1+rep)))
            P.append([[x+e*rng.randint(-99,99) for x in p] for p in P[-1] for _ in range(B)])
        fine,fd0,fd1=traces(P[-1])
        if fine is None:continue
        ok=True;levels=[];allmask=(1<<N)-1
        for ell,base in enumerate(P):
            q=len(base);ss=N//q;C=[((1<<ss)-1)<<(i*ss) for i in range(q)]
            R0,d0,d1=traces(base)
            if R0 is None:ok=False;break
            maxmix=0;checks=0;counts=[0]*(q+1);fulls=0
            for z in fine:
                full=sum(1<<i for i,c in enumerate(C) if z&c==c);mix=sum(1<<i for i,c in enumerate(C) if z&c and z&c!=c)
                mm=mix.bit_count()
                if mm>d+1:ok=False;break
                maxmix=max(maxmix,mm);counts[mm]+=1;x=mix
                while True:
                    if full|x not in R0:ok=False;break
                    checks+=1
                    if not x:break
                    x=(x-1)&mix
                if not ok:break
            if not ok:break
            assert all(sum(c for i,c in enumerate(C) if x>>i&1) in fine for x in R0)
            levels.append(dict(ell=ell,q=q,s=ss,macro_traces=len(R0),rank_dets=d0+d1,maxmix=maxmix,mixed_hist=counts,rounding_checks=checks))
        if ok:break
    else:assert False
    maxruns=max((z&~(z<<1)).bit_count() for z in fine);assert maxruns<=max(1,B*(d+1)*L)
    netsize=[];check=0
    for k in range(1,N+1):
        if k<=2*(d+1):ell=L;H=(1<<N)-1
        else:
            ell=next(i for i in range(L+1) if F(N//B**i)<=F(k,2*(d+1)))
            ss=N//B**ell;H=sum(1<<(j*ss) for j in range(B**ell))
        assert H.bit_count()*k<=2*(d+1)*B*N
        for z in fine:
            if z.bit_count()>=k:assert H&z;check+=1
        netsize.append([k,ell,H.bit_count()])
    return dict(d=d,B=B,L=L,N=N,baseexp=baseexp,seed=seed,rep=rep,points=[[[str(x) for x in p] for p in row] for row in P],levels=levels,leaf_traces=len(fine),leaf_rank_dets=fd0+fd1,max_runs=maxruns,net_checks=check,net_size=netsize)
CASES=[(3,2,4,2,8803),(4,2,4,2,8804),(2,3,3,2,8805),(5,2,4,2,8806)]
i=int(sys.argv[1]);z=go(*CASES[i]);z['id']=i;x=(json.dumps(z,sort_keys=True,separators=(',',':'))+'\n').encode()
print(json.dumps(dict(id=i,sha=hashlib.sha256(x).hexdigest(),bytes=len(x),b64=base64.b64encode(gzip.compress(x,mtime=0)).decode(),summary={k:v for k,v in z.items() if k not in ['points','levels','net_size']},levels=z['levels']),sort_keys=True,separators=(',',':')))
