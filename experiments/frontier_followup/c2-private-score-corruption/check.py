from fractions import Fraction as Q
from itertools import permutations
from math import prod
from random import Random

def W(x): return int(bin(x)[2:],8)
def levels(x,y,d):
    return [i for i in range(d+1) if not ((x>>i | y>>(d-i))&1)]
def inv(M):
    A=[row+[Q(i==j) for j in range(5)] for i,row in enumerate(M)]
    for j in range(5):
        h=next(h for h in range(j,5) if A[h][j])
        A[j],A[h]=A[h],A[j]
        A[j]=[u/A[j][j] for u in A[j]]
        for h in range(5):
            if h!=j: A[h]=[u-A[h][j]*v for u,v in zip(A[h],A[j])]
    return [row[5:] for row in A]

d=1024
k=(d+3)//4+1
m=2
D=8**d
x=0
y=sum(1<<j for j in range(1,d,2))
X,Y=W(x),W(y)
sample=[(0,0),(2**(d-1),0),(2**(d-2),0),(0,2**(d-1)),(0,2**(d-2))]
cols=[]
raw=[]
for xp,yp in sample:
    j=levels(xp,yp,d)[-k]
    a,b=Q(W(xp)-X,D),Q(W(yp)-Y,D)
    trim=Q(64**j,8)
    cols.append([-a*a-trim/D**2,-2*a,Q(-1),-2*b,-b*b])
    raw.append((W(xp),W(yp),trim))
M=list(map(list,zip(*cols)))
R=inv(M)
eta=1/(200*max(1,max(abs(v) for row in R for v in row)))
base=[D**2,D,1,1,1]
indices=[560,640,720,800,880]
rng=Random(2003)
rows=[]
for i in indices:
    assert i in levels(x,y,d)[-k:]
    H=8**i
    A=W((x>>i)<<i)-Q(H,8)
    V=W((y>>(d-i))<<(d-i))
    L=Q(H**4,D**2)
    f=(X-A)/H
    g=Q(H*(Y-V),D)
    assert g>=Q(1,8**m)
    Z=[D*D,D*H*f,H**2*(-Q(1,4)+f*f+g*g),H**3*g,H**4]
    scores=[Q(H**2,4)-(a-A)**2-L*(b-V)**2-t for a,b,t in raw]
    assert scores==[sum(a*b for a,b in zip(Z,col)) for col in cols]
    perturbed=[v+eta*H**2*rng.choice([-1,0,1]) for v in scores]
    assert all(u*v>0 for u,v in zip(scores,perturbed))
    row=[sum(a*b for a,b in zip(perturbed,col)) for col in zip(*R)]
    for p,v in enumerate(row):
        assert abs(v-Z[p])<=Q(H**2,32)
        assert Q(1,8**(m+2))<=abs(v)/(base[p]*H**p)<=2
    rows.append(row)
# Divide common scales to speed determinant comparisons.
terms=[prod(abs(rows[j][p]) for j,p in enumerate(order)) for order in permutations(range(5))]
assert terms[0]>sum(terms[1:])
print('5 levels, 25 address scores, distorted determinant dominates all 119 alternatives')
count=0
d=10
for y in range(1<<d):
    Y=W(y)
    good=levels(0,y,d)
    for i in good:
        for m in [1,2,4]:
            g=Q(W(y%(1<<(d-i))),8**(d-i))
            if g>=Q(1,8**m): continue
            for l in good:
                if l<i+m: continue
                prefix=y>>(d-l)
                assert not ((prefix>>(l-i-m))&((1<<m)-1))
                count+=1
print('forced later-label zero windows',count)
