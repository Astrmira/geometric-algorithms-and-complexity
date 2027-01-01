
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
        self.S=S.copy();self.H=[0]*len(J4);self.T=defaultdict(int);self.cov=[0]*len(FIVE);self.holes=len(FIVE)
        for j,J in enumerate(J4):
            sg=sign(dx[J]);H=0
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

# For each triple, obstructing affine circuits and exact relative-height margin.
T0={z for z,c in State(S_exact).T.items() if c>0};allT=[sum(1<<j for j in I) for I in combinations(range(n),3)]
bad={}
marg=[]
for I,C,sg in zip(I5,Cint,S_exact):
    z=sum(c*s0[i] for c,i in zip(C,I));marg.append(F(abs(z),sum(abs(c)*s0[i] for c,i in zip(C,I))))
for t in allT:
    B=[]
    for ci,(I,C,sg) in enumerate(zip(I5,Cint,S_exact)):
        factor=None;ok=True
        for i,c in zip(I,C):
            s=-1 if t>>i&1 else 1
            e=sign(c)*s
            if factor is None:factor=e
            elif factor!=e:ok=False;break
        if ok and factor*sg<0:B.append(ci)
    assert (not B)==(t in T0),(t,len(B),t in T0)
    if B:
        j=max(B,key=lambda k:marg[k]);bad[t]=(j,marg[j],len(B))
safe=[f for f in FIVE if not any(t&f==t for t in T0)]
R=[]
for f in safe:
    Ts=[t for t in allT if t&f==t];assert len(Ts)==10 and all(t in bad for t in Ts)
    threshold=min(bad[t][1] for t in Ts)
    R.append(dict(five=f,threshold=str(threshold),decimal=float(threshold),triples=[[t,bad[t][0],str(bad[t][1]),bad[t][2]] for t in Ts]))
print(json.dumps(dict(safe=R,min_threshold=str(min(F(z['threshold']) for z in R)),max_threshold=str(max(F(z['threshold']) for z in R))),sort_keys=True,separators=(',',':')))
