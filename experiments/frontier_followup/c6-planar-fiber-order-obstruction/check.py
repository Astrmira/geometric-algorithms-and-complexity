from fractions import Fraction as F
from itertools import product
# Primal fibers on parabola y→(y,y²), arbitrary planar separating scores.
# Canonical labels are deliberately scrambled by rank permutation.
p=13
V=[(5*i)%p for i in range(p)]
def score(i,j):
    y=V[i]
    return 1-4*(y-V[j])**2
def col(j):
    a=V[j]
    return 1-4*a*a,8*a,-4
def det(a,b,c):
    u,v,w=a;r,s,t=b;x,y,z=c
    return u*(s*z-t*y)-v*(r*z-t*x)+w*(r*y-s*x)
count=0
for i,j in product(range(p),repeat=2):
    assert (score(i,j)>0)==(i==j)
    if i==j:continue
    prev={(det(col(i),col(j),col(k))>0, (V[k]-V[i])%p<(V[j]-V[i])%p) for k in range(p) if k not in (i,j)}
    assert all(a==b for a,b in prev) or all(a!=b for a,b in prev)
    count+=1
print('strict polar arc separators',count)
A=(19,-4,2,13,-19,9)
B=(-5,-17,-10,-13,3,10)
X=(F(-21,4),F(-319,120),F(-81,920),F(123,104))
masks={0}
for x in X:
    order=sorted(range(6),key=lambda i:A[i]+x*B[i])
    for i in range(6):
        for k in range(1,7):masks.add(sum(1<<j for j in (order+order)[i:i+k]))
assert masks==set(range(64))
print('strict sign patterns',len(masks))
