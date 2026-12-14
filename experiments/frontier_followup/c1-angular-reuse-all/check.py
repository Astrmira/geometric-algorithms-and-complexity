from fractions import Fraction as F
from itertools import combinations,product
from math import prod
def dot(a,b):return sum(x*y for x,y in zip(a,b))
r=[1,2,3]
delta=F(1,10000)
eps=27*delta
assert eps<=F(1,100)
assert (12*27+F(3,2))*delta<1
cases=[0,0]
for D in (4000,10000,20000,50000):
    for Q in range(-700,701):
        f=[(a+F(Q,a))/2 for a in r]
        if abs(Q)>=4*D*delta*27:
            assert all(abs(x-y)>D*delta for x,y in zip(f,f[1:]))
            assert f==sorted(f) or f==sorted(f,reverse=True)
            cases[0]+=1
        else:
            assert max(map(abs,f))/D<F(5,2)*eps
            cases[1]+=1
assert min(cases)>0
print('large-Q and strip cases',cases)
# Six directions, v=e3 in first column, with one distinct pair per shell.
def unit(x,y):
    x,y=F(x,100000),F(y,100000)
    t=x*x+y*y
    return (2*x/(1+t),2*y/(1+t),(1-t)/(1+t))
sites=[unit(*p) for p in [(0,0),(1,0),(0,-1),(0,1),(-1,-1),(1,1)]]
def diff(p,q):return tuple(x-y for x,y in zip(p,q))
for p,q in combinations(sites,2):
    h=diff(p,q)
    assert dot(h,h)<=delta**2
ds=[diff(sites[i],sites[i+1])[:2] for i in (0,2,4)]
for a,b in combinations(ds,2):
    assert (a[0]*b[1]-b[0]*a[1])**2 > (40*eps*delta)**2*dot(a,a)*dot(b,b)
# Enumerate all bases in a box and get conflict sets independent of sample.
box=[1,8*eps,1,15]
rows=[]
for i,u in enumerate(sites):
    a=r[i//2]
    rows.append(((a*u[1],a*u[2],-a*a,-1),-a*u[0]-F(3**i,10**13)))
for j,s in product(range(4),(-1,1)):
    rows.append((tuple(s*int(j==k) for k in range(4)),box[j]))
def solve(idx):
    A=[[F(a) for a in rows[j][0]]+[F(rows[j][1])] for j in idx]
    for i in range(4):
        j=next((j for j in range(i,4) if A[j][i]),None)
        if j==None:return
        A[j],A[i]=A[i],A[j]
        A[i]=[x/A[i][i] for x in A[i]]
        for j in range(4):
            if j!=i:A[j]=[x-A[j][i]*y for x,y in zip(A[j],A[i])]
    return [z[-1] for z in A]
def mask(idxs):return sum(1<<j for j in idxs if j<6)
verts=[]
for idx in combinations(range(len(rows)),4):
    p=solve(idx)
    if p==None:continue
    vals=[dot(p,a)-b for a,b in rows]
    if max(vals[6:])>0:continue
    assert vals.count(0)==4
    verts.append((mask(idx),mask(j for j,s in enumerate(vals) if s>0)))
weights=[1,2,3,1,2,3]
def probability(S,x):
    return prod((1-x**w) if S>>i&1 else x**w for i,w in enumerate(weights))
for S in range(64):
    count=sum(S&s==s and not S&v for s,v in verts)
    assert 5<=count<=(S.bit_count()+1)*3**4*16
for s,v in verts:
    d=sum(w for i,w in enumerate(weights) if v>>i&1)
    def prob(x):return sum(probability(S,x) for S in range(64) if S&s==s and not S&v)
    assert prob(F(1,4))<=16*F(1,2)**d*prob(F(1,2))
print('sample subsets 64, potential simple vertices',len(verts),'Poisson ratios verified')
