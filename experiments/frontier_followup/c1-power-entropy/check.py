from fractions import Fraction as F
from itertools import combinations
from math import comb
from random import Random

def rank(A):
    cols=len(A[0]);A=[list(map(F,row)) for row in A];r=0
    for j in range(cols):
        i=next((i for i in range(r,len(A)) if A[i][j]),None)
        if i is None:continue
        A[r],A[i]=A[i],A[r]
        p=A[r][j];A[r]=[x/p for x in A[r]]
        for i in range(r+1,len(A)):
            A[i]=[x-A[i][j]*y for x,y in zip(A[i],A[r])]
        r+=1
    return r

def jets(s,t):
    # Coefficients 1,x,y,x²,xy,y² of L² and its first/second parameter derivatives.
    return [[t*t,2*s*t,-2*t,s*s,-2*s,1],
            [0,2*t,0,2*s,-2,0],[2*t,2*s,-2,0,0,0],
            [0,0,0,2,0,0],[0,2,0,0,0,0],[2,0,0,0,0,0]]

def restrict(s,t):
    # Value and y-derivative, by powers of x.
    return [[1,0,t,0,0,t*t],[0,1,s,0,t,2*s*t],[0,0,0,1,s,s*s],
            [0,0,1,0,0,2*t],[0,0,0,0,1,2*s]]
hits=0
for b in range(11):
    for c in range(13):
        s,t=F(b,53),F(c,31)
        assert rank(jets(s,t))==6
        A=restrict(s,t);assert rank(A)==5
        for j in range(6):
            B=[row[:j]+row[j+1:] for row in A]
            assert (rank(B)<5)==(jets(s,t)[0][j]==0)
            hits+=1
print('quadratic deleted-coordinate systems',hits)
rng=Random(260814);tests=0
for n in (31,97,311):
    for q in (1,3,8):
        for h in (2,7,21):
            for rep in range(25):
                Y=sorted(rng.sample(range(n),rng.randrange(1,n)))
                extra={y for y in Y if min(sum(y-h<=v<y for v in Y),sum(y<v<=y+h for v in Y))<q}
                assert len(extra)<=2*q*((n+h-1)//h)
                for y in set(Y)-extra:
                    b=rng.choice([0,1])
                    # tilted coordinates centered at this column's on-line point
                    X={v for v in Y if (v-y)**2<=b}
                    if not all(any(0<sign*(v-y)<=h for v in set(Y)-X) for sign in [-1,1]):
                        assert len(X)>=q+1
                    tests+=1
print('nonexceptional column incidences',tests)
