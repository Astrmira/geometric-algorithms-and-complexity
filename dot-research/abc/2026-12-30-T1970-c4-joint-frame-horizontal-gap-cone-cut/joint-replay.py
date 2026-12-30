from fractions import Fraction as F
from itertools import combinations
from math import atan,pi
from random import Random
from collections import Counter
from slope_cone import choose,choose_rows,angle_bounds
from joint_cone import verify_joint,thresholds,choose_joint,find
rng=Random(20261230)

def angles(P):
    n=len(P);E=list(combinations(range(n),2));a=[];m=[];v=None
    for e,(i,j) in enumerate(E):
        dx=P[j][0]-P[i][0];dy=P[j][1]-P[i][1]
        if dx==0:
            assert v is None and j==i+1 and dy!=0;v=e;m.append(None);a.append(float(dy>0))
        else:
            assert dx>0;w=F(dy,dx);m.append(w);a.append(.5+atan(float(w))/pi)
    assert v is not None
    return v,m,a

def generic(P):
    return all((b[0]-a[0])*(c[1]-a[1])!=(b[1]-a[1])*(c[0]-a[0]) for a,b,c in combinations(P,3))

def append(P,n):
    while len(P)<n-2:
        q=(P[-1][0]+rng.randrange(1,10),rng.randrange(-100,101))
        if generic(P+[q]):P.append(q)
    while True:
        x=P[-1][0]+rng.randrange(1,10);a,b=sorted(rng.sample(range(-100,101),2))
        if generic(P+[(x,a),(x,b)]):return P+[(x,a),(x,b)]

E=list(combinations(range(6),2));v=E.index((4,5))
C=[[0,E.index((0,1)),1,'1/20','1'],[0,E.index((1,2)),1,'21/20','1'],[0,E.index((0,2)),-1,'17/20','1'],[1,E.index((0,1)),-1,'-1/20','1'],[1,E.index((1,2)),-1,'19/20','1'],[1,E.index((0,2)),1,'3/20','1']]
S=verify_joint(6,2,v,C);assert S[:4]==[F(-3,5),F(-3,5),0,0]
P=append([(0,0),(1,0),(10,9),(11,9)],6);Q=append([(0,0),(9,0),(10,1),(19,1)],6)
a=[angles(T) for T in [P,Q]]
for f,e,s,m,w in C:
    assert (a[f][1][e]<F(m)) if s==1 else (a[f][1][e]>F(m))
print('literal two-frame common-X certificate',S,'PASS',flush=True)

banks=[];counts=Counter()
for n in (6,7,8):
    for _ in range(12):
        r=rng.randrange(7,12);s=rng.randrange(7,12)
        P=append([(0,0),(1,0),(r+1,r),(r+2,r)],n)
        Q=append([(0,0),(s,0),(s+1,1),(2*s+1,1)],n)
        A=[angles(T) for T in (P,Q)];v=A[0][0];assert A[1][0]==v
        # Each component is actually realized: exact single-frame cone never rejects.
        for _,m,a in A:assert choose(n,v,a,margins=(.025,.00625,.0015)) is None
        J=choose_joint(n,v,[x[2] for x in A]);assert J
        _,C,T=J;verify_joint(n,2,v,C)
        for f,e,s,t in T:
            l,h=angle_bounds(A[f][1][e]);assert t>h if s==1 else t<l
        assert len(set(x[0] for x in C))==2
        banks.append((n,v,C,T));counts[len(C)]+=1
print('separately actual incompatible frame pairs',len(banks),'exact joint certificate supports',dict(counts),'PASS',flush=True)

checks=direct=0
for n in (6,7,8):
    for _ in range(14):
        P=append([(0,0),(2,1),(5,7),(8,3)],n);assert generic(P)
        # Two arbitrary lower-triangular full-rank transformations with a,c>0,
        # as well as identity. All share normalized x-gap ratios.
        frames=[P]
        for f in range(2):
            a,b,c=rng.randrange(1,10),rng.randrange(-8,9),rng.randrange(1,10)
            frames.append([(a*x,b*x+c*y) for x,y in P])
        A=[angles(T) for T in frames];v=A[0][0];assert all(x[0]==v for x in A)
        for h in (.05,.0125,.003125):
            R=[[f,*row] for f,x in enumerate(A) for row in choose_rows(n,v,x[2],h)]
            assert all((A[f][1][e]<F(m)) if s==1 else (A[f][1][e]>F(m)) for f,e,s,m in R)
            assert find(n,3,v,R) is None;direct+=1
        for nn,vv,C,T in banks:
            if (nn,vv)!=(n,v):continue
            assert any((angle_bounds(A[f][1][e])[0]>=t if s==1 else angle_bounds(A[f][1][e])[1]<=t) for f,e,s,t in T)
            checks+=1
print('actual common-X triples',42,'joint cone no-contradiction controls',direct,'physical affine branch covers',checks,'PASS',flush=True)
