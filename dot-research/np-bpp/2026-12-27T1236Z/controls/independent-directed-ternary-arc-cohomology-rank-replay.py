"""Fixed actual cubic ring bases, independent raw arc-orientation rank formula.
No cover/high-girth assertion for these finite controls. SymPy exact rank.
"""
from random import Random
from collections import defaultdict,deque,Counter
import sympy as S
from fractions import Fraction as Q
def check(R,orientation):
    n=len(R);assert Counter(v for r in R for v in r)=={v:3 for v in range(n)}
    A=S.Matrix([[int(v in r) for v in range(n)] for r in R]);K=S.Matrix.hstack(*A.nullspace())
    H=[];J=[];succ=defaultdict(list);edges=[]
    for r,flip in zip(R,orientation):
        u,v,w=r if flip==0 else (r[0],r[2],r[1])
        for a,b in ((u,v),(v,w),(w,u)):
            H.append([int(i==a) for i in range(n)])
            J.append([int(i==b)-int(i==a) for i in range(n)])
            succ[a].append(b);edges.append((a,b))
    J=S.Matrix(J);H=S.Matrix(H);rankJ=J.rank();darc=J.row_join(H*K).rank()-rankJ
    par=list(range(n))
    def f(x):
        while par[x]!=x:x=par[x]
        return x
    for a,L in succ.items():
        assert len(L)==3
        for b in L[1:]:par[f(b)]=f(L[0])
    c=len({f(i) for i in range(n)});base_components=n-rankJ
    assert darc==K.cols-(c-base_components)
    # Direct modular phase recovery with uniform lengths, no color inputs.
    G=defaultdict(list)
    for a,b in edges:G[a].append((b,Q(1,3)));G[b].append((a,Q(-1,3)))
    phi={};consistent=True
    for a in range(n):
        if a in phi:continue
        phi[a]=Q(0);q=deque([a])
        while q:
            u=q.popleft()
            for v,w in G[u]:
                x=(phi[u]+w)%1
                if v in phi:
                    if x!=phi[v]:consistent=False
                else:phi[v]=x;q.append(v)
    if consistent:
        for t in (Q(1,6),Q(1,2),Q(5,6)):
            bits=[int((t-phi[v])%1<Q(1,3)) for v in range(n)]
            assert all(sum(bits[v] for v in r)==1 for r in R)
    return K.cols,c,darc,consistent
rng=Random(20261227);checks=0
for m in (4,6,8):
    R=[(a%m,m+i,2*m+i) for i in range(m) for a in (i,i+1,i+2)]
    z=check(R,[0]*len(R));assert z==(m+1,m+2,0,True)
    for _ in range(12):
        x=check(R,[rng.randrange(2) for _ in R]);checks+=1
    print("m",m,"cyclic dR,c,darc,coherent:",z)
print(f"PASS: 3 structured and {checks} fixed alternate orientations; exact independent rank equality for every case.")
