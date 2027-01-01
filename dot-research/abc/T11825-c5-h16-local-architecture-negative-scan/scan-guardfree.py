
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

import random,base64,gzip,sys
sys.set_int_max_str_digits(0)
def scan(P,tag):
    n=len(P);assert n>=16
    R,_,_=all_traces(P)
    F5=[sum(1<<i for i in I) for I in combinations(range(16),5)]
    Inc={}
    for k,f in enumerate(F5):
        bits=[i for i in range(16) if f>>i&1]
        for I in combinations(bits,3):
            t=sum(1<<j for j in I);Inc[t]=Inc.get(t,0)|(1<<k)
    Full=(1<<len(F5))-1
    best=None;seen=set()
    def score(I):
        nonlocal best
        I=tuple(sorted(I))
        if I in seen:return None
        seen.add(I);C=sum(1<<i for i in I);T={z&C for z in R if (z&C).bit_count()==3};idx={i:1<<j for j,i in enumerate(I)}
        covered=0
        for t in T:
            w=0
            while t:
                j=t&-t;t^=j;w|=idx[j.bit_length()-1]
            covered|=Inc[w]
        H=len(F5)-covered.bit_count()
        if best is None or H<best[0]:
            best=(H,I,len(T),[f for k,f in enumerate(F5) if not covered>>k&1])
        return H
    rng=random.Random(73101+tag)
    if n<=19:
        for I in combinations(range(n),16):score(I)
    else:
        for rep in range(200):score(rng.sample(range(n),16))
        for step in range(3):
            who=set(best[1]);old=best[0]
            for i in list(who):
                for j in set(range(n))-who:score((who-{i})|{j})
            if best[0]==old:break
    H,I,T,F=best
    PP=[P[i] for i in I]
    R16,_,_=all_traces(PP);TT={z for z in R16 if z.bit_count()==3};assert len(TT)==T
    assert len(F)==H and all(not any(t&f==t for t in TT) for f in F)
    assert all(any(t&f==t for t in TT) for f in F5 if f not in F)
    return dict(tag=tag,n=n,tests=len(seen),best_holes=H,I=I,triple_count=T,best_points=[[str(x) for x in v] for v in PP],safe5=F,triples=sorted(TT))
tag=int(sys.argv[1]);z=json.loads(gzip.decompress(base64.b64decode(sys.argv[2])))[0]
P=[[F(x) for x in v] for v in z['nodes']]
a=list(map(F,z['a']));xi=F(1,z['xi_den'])
for v,t in zip(z['unperturbed_anchors'],z['anchor_target_parameters']):
    x=list(map(F,v));y=[c*F(t)**i for i,c in enumerate(a,1)];P.append([u+xi*(w-u) for u,w in zip(x,y)])
if len(P)<16:print(json.dumps(dict(tag=tag,n=len(P),skip=True)));sys.exit()
out=scan(P,tag);print(json.dumps(out,sort_keys=True,separators=(',',':')))
