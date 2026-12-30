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
def winners(lines,lo=None,hi=None):
    T=set()
    for (a,b),(c,d) in combinations(lines,2):
        if b!=d:
            x=F(c-a,b-d)
            if (lo is None or lo<x) and (hi is None or x<hi):T.add(x)
    T=sorted(T);bounds=[lo]+T+[hi];out=[]
    for a,b in zip(bounds,bounds[1:]):
        if a is None and b is None:t=F(0)
        elif a is None:t=b-1
        elif b is None:t=a+1
        else:t=(a+b)/2
        vals=[a+b*t for a,b in lines];mx=max(vals);W=tuple(i for i,z in enumerate(vals) if z==mx)
        if not out or out[-1][1]!=W:out.append((t,W))
    return out

def hull(P):
    def chain(L):
        S=[]
        for p in L:
            while len(S)>=2 and cross(sub(S[-1],S[-2]),sub(p,S[-1]))<=0:S.pop()
            S.append(p)
        return S
    P=sorted(set(P));return chain(P)[:-1]+chain(P[::-1])[:-1] if len(P)>1 else P

from itertools import product,combinations
from functools import cmp_to_key,lru_cache
P=[(F(0),F(0)),(F(4),F(0)),(F(0),F(4)),(F(1),F(1))]
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def half(v):return v[1]<0 or v[1]==0 and v[0]<0
def cmp(a,b):
 if half(a)!=half(b):return 1 if half(a) else -1
 z=cross(a,b);return -1 if z>0 else 1 if z<0 else 0
N=[sorted([j for j in range(4) if j!=i],key=cmp_to_key(lambda a,b:cmp(sub(P[a],P[i]),sub(P[b],P[i])))) for i in range(4)]
def far(i,j):
 ds=[cross(sub(P[j],P[i]),sub(P[l],P[i])) for l in range(4) if l not in (i,j)]
 return -1 if all(x>0 for x in ds) else 1 if all(x<0 for x in ds) else 0
def seqs(k,start,C):
 s=start;out=[]
 for t in C:
    out.append(tuple((s+j)%k for j in range(t+1)));s=(s+t)%k
 assert s==start
 return tuple(out)
def states(i,k):
 if k==1:return [{j:((0,),(0,)) for j in N[i]}]
 counts=[p for p in product(range(k),repeat=3) if sum(p)==k]
 S=[]
 for a,b in product(counts,repeat=2):
  A=seqs(k,0,a)
  for off in range(k):
   B=seqs(k,off,b)
   ok=True
   for r,j in enumerate(N[i]):
    f=far(i,j)
    if f and A[r][0 if f==-1 else -1]!=B[r][0 if f==-1 else -1]:ok=False
   if ok:S.append({j:(A[r],B[r]) for r,j in enumerate(N[i])})
 return S
@lru_cache(None)
def consistent(k,A,B):
 D=[set() for _ in range(k)]
 for L in (A,B):
    assert len(set(L))==len(L)
    for a,b in zip(L,L[1:]):D[a].add(b)
 seen=set()
 for _ in range(k):
    Q=[i for i in range(k) if i not in seen and not any(i in D[j] for j in range(k) if j not in seen)]
    if not Q:return False
    seen.add(Q[0])
 return True
@lru_cache(None)
def paths(A,B):
 out=set()
 def go(i,j,S):
  S=S|{(A[i],B[j])}
  if i+1==len(A) and j+1==len(B):out.add(frozenset(S));return
  if i+1<len(A):go(i+1,j,S)
  if j+1<len(B):go(i,j+1,S)
 go(0,0,set());return out
@lru_cache(None)
def compat(k,l,A,B,farflag):
 A0,A1=A;B0,B1=(tuple(reversed(L)) for L in B)
 if not consistent(k,A0,A1) or not consistent(l,B0,B1):return False
 for X in paths(A0,B0):
  for Y in paths(A1,B1):
    if len(X|Y)==k*l and len(X&Y)==farflag:return True
 return False

from random import Random
rng=Random(800813);counts=collections.Counter() if False else {}
for i in range(4):
 for k in (2,3,4):
    valid=0;attempts=0;S=states(i,k)
    for z in range(500):
        U=[]
        while len(U)<k:
            p=(rng.randrange(-9,10),rng.randrange(-9,10))
            if p not in U:U.append(p)
        U=hull(U)
        if len(U)!=k:continue
        # label offset vertices by actual CCW hull order
        mats=[];ok=True
        for A,B in ((1,3),(5,1)):
            seq=[]
            for j in N[i]:
                f=facet(P,i,j,A,B)
                if f is None:ok=False;break
                M,V,lo,hi=f;L=[(dot(M,u),dot(V,u)) for u in U]
                for t,sg in ((lo,-1),(hi,1)):
                    Z=[a+b*t if t is not None else sg*b for a,b in L]
                    if Z.count(max(Z))!=1:ok=False
                Q0=winners(L,lo,hi)
                if any(len(w)!=1 for t,w in Q0):ok=False;break
                seq.append(tuple(w[0] for t,w in Q0))
            if not ok or sum(len(L)-1 for L in seq)!=k:ok=False;break
            mats.append(seq)
        if not ok:continue
        r=mats[0][0][0]
        C={j:tuple(tuple((a-r)%k for a in mats[g][h]) for g in (0,1)) for h,j in enumerate(N[i])}
        assert C in S,(i,k,U,C)
        valid+=1
    counts[i,k]=valid
print("saturated local rational controls",sum(counts.values()),"by vertex,size",counts)
