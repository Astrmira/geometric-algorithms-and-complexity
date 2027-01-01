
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
def validate(P,C,sharp=False):
    q=len(P);d=len(P[0]);S=list(map(len,C));Z=[sum(1<<j for j in range(sum(S[:i]),sum(S[:i+1]))) for i in range(q)]
    R0,d00,d01=traces(P);assert R0 is not None
    P1=[p for c in C for p in c];R,d10,d11=traces(P1)
    if R is None:return None
    chk=0;mr=0;Mhist=[0]*(q+1);Q=[]
    for x in R:
        Full=sum(1<<i for i,z in enumerate(Z) if (x&z)==z)
        Mixed=sum(1<<i for i,z in enumerate(Z) if x&z and (x&z)!=z)
        mm=Mixed.bit_count();mr=max(mr,mm)
        if mm>d+1:return None
        y=Mixed
        while True:
            if (Full|y) not in R0:return None
            chk+=1
            if not y:break
            y=(y-1)&Mixed
        Mhist[mm]+=1
    assert sum(Mhist)==len(R)
    for x in R0:
        y=sum(z for i,z in enumerate(Z) if x>>i&1)
        if y not in R:return None
    t0=nets(R0,q,S);t1=nets(R,len(P1))
    B=sum(sorted((s-1 for s in S),reverse=True)[:d+1]);nchecks=0
    for k in range(1,sum(S)+1):
        assert t0[k-1]<=t1[k-1]
        nchecks+=1
        if k>B:assert t1[k-1]<=t0[k-B-1];nchecks+=1
    sh=None
    if sharp:
        z=0;full=0;mixed=0;load=0
        for i,c in enumerate(C):
            bits=0
            for j,p in enumerate(c):
                w=dot(p,p)-1;assert w
                if w<0:z|=1<<(sum(S[:i])+j);bits|=1<<j
            if bits and bits!=(1<<len(c))-1:mixed+=1;load+=bits.bit_count()
            if bits==(1<<len(c))-1:full+=1
        assert z in R and mixed==d+1 and load==B
        sh=dict(mask=z,sphere_center=['0']*d,radius2='1',mixed=mixed,partial_mass=load,full=full)
    return dict(d=d,q=q,S=S,P=[[str(x) for x in p] for p in P],clouds=[[[str(x) for x in p] for p in c] for c in C],macro_traces=len(R0),fine_traces=len(R),macro_det=d00+d01,fine_det=d10+d11,mixed_max=mr,mixed_hist=Mhist,rounding_checks=chk,lift_checks=len(R0),net_checks=nchecks,macro_weighted_tau=t0,fine_tau=t1,B=B,sharp=sh)
def make(d,S,sharp,seed):
    q=len(S);rng=random.Random(seed)
    for attempt in range(1000):
        if sharp:
            P=[[F(int(i==j)) for i in range(d)] for j in range(d)]+[[F(-1)]+[F(0)]*(d-1)]
        else:P=[]
        while len(P)<q:
            p=[F(rng.randint(-9,9),3) for i in range(d)]
            if p not in P:P.append(p)
        R,_,_=traces(P)
        if R is not None:break
    else:assert False
    for h in range(2,12):
        e=F(1,10**h)
        for rep in range(5):
            C=[]
            for i,s in enumerate(S):
                c=[]
                for j in range(s):
                    if sharp and i<d+1:
                        f=1-e*(j+1) if j<s-1 else 1+e
                        base=[f*x for x in P[i]];off=[F(rng.randint(-9,9))*e*e for k in range(d)]
                    else:base=P[i];off=[F(rng.randint(-9,9))*e for k in range(d)]
                    c.append([x+y for x,y in zip(base,off)])
                C.append(c)
            z=validate(P,C,sharp)
            if z is not None:z['seed']=seed;z['scale']=str(e);z['rep']=rep;return z
    raise AssertionError
CASES=[(2,[2]*5,False,1003),(3,[2]*6,False,1004),(3,[3]*5,True,1005),(3,[2,3,2,1,3,2],False,1006),(4,[2]*6,True,1007),(4,[3]*6,False,1008),(5,[2]*7,True,1009)]
i=int(sys.argv[1]);z=make(*CASES[i]);z['id']=i;x=(json.dumps(z,sort_keys=True,separators=(',',':'))+'\n').encode()
print(json.dumps(dict(id=i,sha=hashlib.sha256(x).hexdigest(),bytes=len(x),b64=base64.b64encode(gzip.compress(x,mtime=0)).decode(),summary={k:v for k,v in z.items() if k not in ['P','clouds','macro_weighted_tau','fine_tau']}),sort_keys=True,separators=(',',':')))
