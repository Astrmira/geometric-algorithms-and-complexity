from random import Random
from itertools import combinations

def ori(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def lt(f,g):return f[0]*g[1]<g[0]*f[1]
def pair(P,i,j,A,B):
    p,q=P[i],P[j];lo=hi=None
    for k,s in enumerate(P):
        if k==i or k==j:continue
        O=ori(p,q,s)
        v=A*(s[0]-p[0])*(s[0]-q[0])+B*(s[1]-p[1])*(s[1]-q[1])
        if O>0:
            z=(v,O)
            if hi is None or lt(z,hi):hi=z
        elif O<0:
            z=(-v,-O)
            if lo is None or lt(lo,z):lo=z
        elif v<=0:return False
        if lo is not None and hi is not None and not lt(lo,hi):return False
    return True
def graph(P,A,B):return {p for p in combinations(range(len(P)),2) if pair(P,*p,A,B)}
def allowed(P,i,j,axis):
    p,q=P[i],P[j];a,b=sorted((p[axis],q[axis]))
    sign=set()
    for k,s in enumerate(P):
        if k in (i,j):continue
        if a<s[axis]<b:
            v=ori(p,q,s)
            assert v
            sign.add(v>0)
            if len(sign)==2:return False
    return True
def hull(P):
    def chain(seq):
        S=[]
        for p in seq:
            while len(S)>=2 and ori(S[-2],S[-1],p)<=0:S.pop()
            S.append(p)
        return S
    S=sorted(P);return chain(S)[:-1]+chain(S[::-1])[:-1]

from fractions import Fraction as F
def form(A,p,q):
    a,b,c=A
    return a*p[0]*q[0]+b*(p[0]*q[1]+p[1]*q[0])+c*p[1]*q[1]
def spair(P,i,j,Q):
    p,q=P[i],P[j];lo=hi=None
    for k,s in enumerate(P):
        if k==i or k==j:continue
        O=ori(p,q,s);x=(s[0]-p[0],s[1]-p[1]);y=(s[0]-q[0],s[1]-q[1]);v=form(Q,x,y)
        if O>0:
            z=(v,O)
            if hi is None or lt(z,hi):hi=z
        elif O<0:
            z=(-v,-O)
            if lo is None or lt(lo,z):lo=z
        elif v<=0:return False
        if lo is not None and hi is not None and not lt(lo,hi):return False
    return True
A=(1,-1,3);B=(3,1,1)
def f(i,j):return -2*(i-j)**3-3*j
def pder(Q,r,s,i,j):
    # derivative exact: sum of signed 2(p-center)^T Q displacement.
    data=[((0,0),(-r[0]-s[0],-r[1]-s[1])),
          (r,(s[0]-r[0],s[1]-r[1])),
          (s,(r[0]-s[0],r[1]-s[1])),
          ((r[0]+s[0],r[1]+s[1]),(r[0]+s[0],r[1]+s[1]))]
    return sum(form(Q,z,(f(i+p[0],j+p[1]),0)) for p,z in data)
def patch(L):
    ij=[(i,j) for i in range(L) for j in range(L)];n=len(ij)
    for i,j in ij:
        assert pder(A,(1,0),(1,1),i,j)==-6
        assert pder(B,(1,-1),(0,1),i,j)==6
    M=max(max(abs(i),abs(j),abs(f(i,j))) for i,j in ij)+1
    H=8*1000*6*M**4+1
    P0=[(i*H+f(i,j),j*H) for i,j in ij]
    M2=max(abs(x) for p in P0 for x in p)+n*n+1;K=8*1000*6*M2**4+1
    P=[(x*K+t,y*K+t*t) for t,(x,y) in enumerate(P0)]
    D1={(2,1),(1,0),(1,1)};D2={(1,-1),(0,1),(1,-2)}
    D1|={(-i,-j) for i,j in D1};D2|={(-i,-j) for i,j in D2}
    assert not D1&D2
    inside=lambda i:2<=ij[i][0]<L-2 and 2<=ij[i][1]<L-2
    hv=len(hull(P));cap=3*n-3-hv
    E=[];checks=0
    for Q,D in ((A,D1),(B,D2)):
        R=set()
        for i,j in combinations(range(n),2):
            if (inside(i) or inside(j)) and tuple(ij[j][k]-ij[i][k] for k in (0,1)) not in D:continue
            checks+=1
            if spair(P,i,j,Q):R.add((i,j))
        assert len(R)==cap
        N=[set() for _ in ij]
        for i,j in R:N[i].add(j);N[j].add(i)
        for i in range(n):
            if inside(i):assert {tuple(ij[j][k]-ij[i][k] for k in (0,1)) for j in N[i]}==D
        E.append(R)
    C=E[0]&E[1]
    assert all(not inside(i) and not inside(j) for i,j in C)
    isolated=n-len({i for e in C for i in e})
    print("L",L,"n",n,"hull",hv,"each",cap,"shared",len(C),"isolated",isolated,"union",len(E[0]|E[1]),"checks",checks,"bits",max(abs(x).bit_length() for p in P for x in p),flush=True)
    return checks,2*cap,len(C),isolated,2*n
tot=[0]*5
for L in (7,12,20,28,36):
    z=patch(L);tot=[a+b for a,b in zip(tot,z)]
print("totals physical pair checks, true edges, common, isolated, exact derivative signs",tot)
print("PASS: threshold equality cubic perturbation with actual SPD pair graphs")
