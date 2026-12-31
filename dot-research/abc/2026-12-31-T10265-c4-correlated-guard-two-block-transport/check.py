from fractions import Fraction as F
from itertools import product,combinations
import random
R=random.Random(20261231)
def rank(A):
    A=[list(map(F,row)) for row in A];r=0
    if not A:return 0
    for j in range(len(A[0])):
        k=next((i for i in range(r,len(A)) if A[i][j]),None)
        if k is None:continue
        A[r],A[k]=A[k],A[r];v=A[r][j];A[r]=[x/v for x in A[r]]
        for k in range(len(A)):
            if k==r:continue
            v=A[k][j]
            if v:A[k]=[x-v*y for x,y in zip(A[k],A[r])]
        r+=1
        if r==len(A):break
    return r
banks=0;rhs=0;assignments=0;positive=0
for d in (2,3,4):
    rows=[]
    for i,j in combinations(range(d),2):rows.append(tuple(int(k==i)+int(k==j) for k in range(d)))
    for i in range(d):rows.append(tuple(2*int(k==i) for k in range(d)))
    grid=list(product(range(5),repeat=d))
    for _ in range(90):
        A=R.sample(rows,R.randrange(1,len(rows)+1));r=rank(A);banks+=1
        for k in range(8):
            b=[R.randrange(0,9) for _ in A];rad=R.randrange(0,2)
            n=sum(all(abs(sum(u*v for u,v in zip(row,x))-y)<=rad for row,y in zip(A,b)) for x in grid)
            # Choose rank independent equations and rank variables; each integer constrained sum
            # has at most 2rad+1 possibilities; with free variables fixed unique inverse.
            assert n<=5**(d-r)*(2*rad+1)**r
            rhs+=1;assignments+=n
        # all rows connected signless component with chosen count v>=d: exponent test
        edges=[tuple(k for k,a in enumerate(row) if a) for row in A]
        S={0}
        for _q in range(d):
            for e in edges:
                if S.intersection(e):S.update(e)
        if len(S)==d:
            for v in range(d,d+3):
                exponent=F(r)+F(v-4*d,6)
                if d>=3:assert exponent>0;positive+=1
                elif d==2:assert exponent>=0;positive+=1
print("MATCH",banks,rhs,assignments,positive)
