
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

import math,sys
from collections import defaultdict
P0=[[2805634253,-1128018093,-3462403187],[-5374870008,1264950868,754467581],[-3321662461,-5055931570,6395951623],[2638747431,1428986927,3374571973],[2418507758,-1367501931,-3338096539],[-691289286,-3018403735,1481456064],[5810162260,1462660203,5313816089],[-1201172849,1758029128,1200939533],[-3387471300,2255112397,595453001],[-561996891,1719894473,1780776449],[-8610577114,5337079059,-2752155279],[1429268180,1469904632,2777048252],[-52527705,-2330406158,-584484081],[3116008506,-1517875796,-6611761595],[25799587,-978837911,1384382146],[4741347805,-1778676075,-9790951988]]
n=16;X=[[1]+r for r in P0];dx={J:det([X[j] for j in J]) for J in combinations(range(n),4)}
J4=list(dx);I5=list(combinations(range(n),5));JI={J:i for i,J in enumerate(J4)};II={I:i for i,I in enumerate(I5)}
Cint=[[(-1)**k*dx[I[:k]+I[k+1:]] for k in range(5)] for I in I5];s0=[sum(v*v for v in p) for p in P0]
S_exact=[sign(sum(c*s0[i] for c,i in zip(row,I))) for row,I in zip(Cint,I5)];assert all(S_exact)
rel=[[(JI[I[:k]+I[k+1:]],I[k]) for k in range(5)] for I in I5]
Jsub=[[[sum(1<<j for j in ids) for ids in combinations(J,k)] for k in range(4)] for J in J4]
FIVE=[sum(1<<j for j in I) for I in combinations(range(n),5)];IC=defaultdict(list)
for k,f in enumerate(FIVE):
    for I in combinations([i for i in range(n) if f>>i&1],3):IC[sum(1<<i for i in I)].append(k)
class State:
    def __init__(self,S):
        self.S=S.copy();self.O=[sign(dx[J]) for J in J4];self.H=[0]*len(J4);self.T=defaultdict(int);self.cov=[0]*len(FIVE);self.holes=len(FIVE)
        for j,J in enumerate(J4):
            sg=self.O[j];H=0
            for k in range(n):
                if k in J:continue
                I=tuple(sorted(J+(k,)));sx=sg*S[II[I]]*(-1)**sum(i>k for i in J)
                if sx<0:H|=1<<k
            self.H[j]=H;self.edit(j,H,1)
    def edit(self,j,H,delta):
        k=3-H.bit_count()
        if k<0:return
        for z in Jsub[j][k]:
            t=H|z;old=self.T[t];self.T[t]+=delta;assert self.T[t]>=0
            if old==0 and delta==1:
                for i in IC[t]:
                    if self.cov[i]==0:self.holes-=1
                    self.cov[i]+=1
            if old==1 and delta==-1:
                for i in IC[t]:
                    self.cov[i]-=1
                    if self.cov[i]==0:self.holes+=1
    def update(self,i,s):
        if self.S[i]==s:return
        assert s!=0;self.S[i]=s
        for j,x in rel[i]:
            old=self.H[j];self.edit(j,old,-1);new=old^(1<<x);self.H[j]=new;self.edit(j,new,1)

    def update4(self,j,s):
        if self.O[j]==s:return
        self.O[j]=s
        old=self.H[j];self.edit(j,old,-1);new=old^(((1<<16)-1)^sum(1<<x for x in J4[j]));self.H[j]=new;self.edit(j,new,1)
def mkrows(P):
    Y=[]
    for p in P:
        row=[F(1)]+p+[dot(p,p)]
        den=lcm(*(x.denominator for x in row));Y.append([int(x*den) for x in row])
    return Y

import numpy as np
from collections import Counter
maps=[];ori0=[];weights=[]
for J in J4:
    M=[];O=[];W=[]
    for x in range(n):
        if x in J:continue
        I=tuple(sorted(J+(x,)));M.append(II[I]);O.append((-1)**sum(j>x for j in J));W.append(1<<x)
    maps.append(M);ori0.append(O);weights.append(W)
maps=np.array(maps,dtype=np.int32);ori0=np.array(ori0,dtype=np.int8);weights=np.array(weights,dtype=np.int64)
cover={t:sum(1<<i for i in rows) for t,rows in IC.items()}
def direct_score(O,S):
    H=np.sum(np.where(ori0*O[:,None]*S[maps]<0,weights,0),axis=1);B=0
    for j,h in enumerate(H.tolist()):
        k=3-h.bit_count()
        if k>=0:
            for z in Jsub[j][k]:B|=cover[h|z]
    return len(FIVE)-B.bit_count()
def audit(cert):
    P=[[F(x,10**9) for x in p] for p in P0];P1=[[F(x) for x in p] for p in cert['stock']];Y0,Y1=mkrows(P),mkrows(P1);Y=[[r,s] for r,s in zip(Y0,Y1)]
    # Independently enumerate every local determinant sign table.
    tabs=[]
    for k,II in [(4,J4),(5,I5)]:
        rows=[]
        for j,I in enumerate(II):
            vals=[sign(det([Y[i][mask>>r&1][:k] for r,i in enumerate(I)])) for mask in range(1<<k)]
            assert all(vals) and vals[0]==(sign(dx[I]) if k==4 else S_exact[j])
            if len(set(vals))>1:rows.append([j,sum((s>0)<<a for a,s in enumerate(vals))])
        assert rows==cert['variable'+str(k)];tabs.append(rows)
    # Collapse all 65536 global label masks by exact sign fingerprints.
    M=np.arange(1<<16,dtype=np.uint32);Z=[]
    for rows,II in zip(tabs,[J4,I5]):
        for j,bits in rows:
            pat=np.zeros_like(M)
            for r,v in enumerate(II[j]):pat|=((M>>v)&1)<<r
            Z.append(((np.uint64(bits)>>pat.astype(np.uint64))&1).astype(np.uint8))
    Z=np.stack(Z,axis=1)
    pack=np.packbits(Z,axis=1);_,rep,cnt=np.unique(pack,axis=0,return_index=True,return_counts=True)
    O0=np.array([sign(dx[J]) for J in J4],dtype=np.int8);S0=np.array(S_exact,dtype=np.int8)
    hist=Counter()
    for i,m in zip(rep,cnt):
        O=O0.copy();S=S0.copy()
        for r,(j,bits) in enumerate(tabs[0]):O[j]=1 if Z[i,r] else -1
        for r,(j,bits) in enumerate(tabs[1],len(tabs[0])):S[j]=1 if Z[i,r] else -1
        hist[direct_score(O,S)]+=int(m)
    assert sorted(hist.items())==[tuple(x) for x in cert['hist']]
    assert sum(hist.values())==1<<16 and min(hist)==cert['min_holes']
    M=cert['best_mask'];PP=[P1[i] if M>>i&1 else P[i] for i in range(16)];R,d4,d5=all_traces(PP);T={z for z in R if z.bit_count()==3};safe=[f for f in FIVE if not any(t&f==t for t in T)]
    assert sorted(T)==cert['best_triples'] and safe==cert['best_safe']
    return dict(tests=1<<16,unique_fingerprints=len(rep),var4=len(tabs[0]),var5=len(tabs[1]),minimum=min(hist))
n0=int(sys.stdin.readline());cert=json.loads(sys.stdin.read(n0));print(json.dumps(audit(cert),sort_keys=True,separators=(',',':')))
