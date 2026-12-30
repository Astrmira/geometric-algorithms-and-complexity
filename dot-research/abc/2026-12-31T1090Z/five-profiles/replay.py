from fractions import Fraction as F
from itertools import combinations
from functools import cmp_to_key
import math
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def sub(a,b):return (a[0]-b[0],a[1]-b[1])
def add(a,b):return (a[0]+b[0],a[1]+b[1])
def scale(a,s):return (a[0]*s,a[1]*s)
def prim(v):
    d=math.lcm(*(F(x).denominator for x in v));w=tuple(int(x*d) for x in v);g=math.gcd(*w)
    assert g;return tuple(x//g for x in w)
def facet(P,i,j,A,B):
    p,q=P[i],P[j];dx,dy=sub(q,p);lo=hi=None
    for k,s in enumerate(P):
        if k in (i,j):continue
        O=cross((dx,dy),sub(s,p));z=A*(s[0]-p[0])*(s[0]-q[0])+B*(s[1]-p[1])*(s[1]-q[1])
        if O>0:
            u=F(z,2*A*B*O);hi=u if hi is None else min(hi,u)
        elif O<0:
            u=F(z,2*A*B*O);lo=u if lo is None else max(lo,u)
        elif z<=0:return None
    if lo is not None and hi is not None and lo>=hi:return None
    M=(F(A*dx,2),F(B*dy,2))
    N=(-A*B*dy,A*B*dx)
    return M,N,lo,hi
def graph(P,A,B):return {ij for ij in combinations(range(len(P)),2) if facet(P,*ij,A,B) is not None}
def signs(f,v):
    M,N,lo,hi=f;u,w=dot(M,v),dot(N,v);S=set()
    if lo is None:
        if w:S.add(-1 if w>0 else 1)
        elif u:S.add(1 if u>0 else -1)
    else:
        z=u+w*lo
        if z:S.add(1 if z>0 else -1)
    if hi is None:
        if w:S.add(1 if w>0 else -1)
        elif u:S.add(1 if u>0 else -1)
    else:
        z=u+w*hi
        if z:S.add(1 if z>0 else -1)
    return S
def findsplit(P,G):
    A,B=G.numerator,G.denominator
    if len(graph(P,A,B)|graph(P,B,A))!=21:return None
    for i in range(7):
        fs=[[(x) for a,b in ((A,B),(B,A)) if (x:=facet(P,i,j,a,b)) is not None] for j in range(7) if j!=i]
        assert all(fs)
        dirs=set()
        for ff in fs:
         for M,N,lo,hi in ff:
            for t in (lo,hi):
                w=N if t is None else add(M,scale(N,t))
                v=prim((-w[1],w[0]));dirs.add(v);dirs.add(scale(v,-1))
        def half(v):return v[1]<0 or (v[1]==0 and v[0]<0)
        def cmp(a,b):
            if half(a)!=half(b):return 1 if half(a) else -1
            z=cross(a,b);return -1 if z>0 else 1 if z<0 else 0
        D=sorted(dirs,key=cmp_to_key(cmp))
        for a,b in zip(D,D[1:]+D[:1]):
            v=add(a,b)
            if v==(0,0):v=(-a[1],a[0])
            if all(set.union(*(signs(f,v) for f in ff))=={-1,1} for ff in fs):
                return i,prim(v)
    return None
def physical(P,G,i,v):
    m=max(map(abs,v));v=tuple(F(x,m) for x in v);p=P[i]
    width=max(max(x for x,y in P)-min(x for x,y in P),max(y for x,y in P)-min(y for x,y in P))
    for k in range(8,150):
        e=F(width,2**k);N=P[:i]+[add(p,scale(v,e)),sub(p,scale(v,e))]+P[i+1:]
        A,B=G.numerator,G.denominator
        if len(graph(N,A,B)|graph(N,B,A))==28:
            D=math.lcm(*(F(x).denominator for q in N for x in q));return k,[(int(x*D),int(y*D)) for x,y in N]
    raise AssertionError("sufficient split not realized after 149")

from random import Random
def neg(v):return (-v[0],-v[1])
def hull(P):
 def chain(Q):
  S=[]
  for p in Q:
   while len(S)>=2 and cross(sub(S[-1],S[-2]),sub(p,S[-1]))<=0:S.pop()
   S.append(p)
  return S
 P=sorted(set(P));return chain(P)[:-1]+chain(P[::-1])[:-1]
rng=Random(83374);banks=0;normals=0;graphs=0
for k in range(4,11):
 for h in range(40):
    while True:
        a,b,c,d=[rng.randrange(-7,8) for _ in range(4)]
        if a*d-b*c:break
    V=hull([(a*i+b*i*i,c*i+d*i*i) for i in range(k)])
    assert len(V)==k
    N=[(v[1]-u[1],u[0]-v[0]) for u,v in zip(V,V[1:]+V[:1])]
    assert sum(x for x,y in N)==sum(y for x,y in N)==0
    for _ in range(20):
        D=[]
        while len(D)<3:
            z=(rng.randrange(-20,21),rng.randrange(-20,21))
            if z!=(0,0) and z not in D and all(dot(z,n)!=0 for n in N):D.append(z)
        H=hull(D)
        if len(H)!=3 or not all(cross(sub(b,a),neg(a))>0 for a,b in zip(H,H[1:]+H[:1])):continue
        assert all(any(dot(w,n)<0 for w in D) for n in N)
        assert max(sum(dot(w,n)<0 for n in N) for w in D)>=2
        banks+=1;normals+=k*3
    if k>=5:
        for A,B in ((1,2),(1,5),(1,20)):
            U=graph(V,A,B)|graph(V,B,A)
            assert len(U)<=3*k-6<k*(k-1)//2
            graphs+=1
def parts(n,m=1):
 if n==0:yield ()
 for k in range(m,n+1):
    for p in parts(n-k,k):yield (k,)+p
keep=[]
for q in parts(8):
 if len(q)==1 or max(q)==1:continue
 if max(q)>=4:continue
 if sum(k>=3 for k in q)>1:continue
 if q in ((2,2,2,2),(1,2,2,3)):continue
 keep.append(q)
assert set(keep)=={(1,1,1,1,1,1,2),(1,1,1,1,2,2),(1,1,2,2,2),(1,1,1,1,1,3),(1,1,1,2,3)}
print("interior normal-fan visibility obstructions",banks,"dot sign checks",normals,"convex >=5 induced graph controls",graphs,"remaining generic multiplicities",keep)
