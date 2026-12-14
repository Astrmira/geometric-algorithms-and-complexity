from fractions import Fraction as F
from itertools import permutations
def solve(a,b):
    n=len(b)
    r=[list(row)+[v] for row,v in zip(a,b)]
    for i in range(n):
        p=r[i][i]
        assert p
        r[i]=[x/p for x in r[i]]
        for j in range(n):
            if j!=i:r[j]=[x-r[j][i]*y for x,y in zip(r[j],r[i])]
    return [row[-1] for row in r]
def dot(v,w):return sum(a*b for a,b in zip(v,w))
assert 1-3*F(11,10)**2/4-F(105,1000)**2>F(28,100)**2
assert 1-F(4,10)**2>F(91,100)**2
assert F(448,1000)>(F(101,99)**2-1)*F(11,10)**2
print('planar margins OK')
n=0
for d in range(3,11):
    tau=F(1,10**6)
    b=F(1,800)
    t=tau*tau
    def g(i,j):
        if i==j:return F(1)
        if (i<2)!=(j<2):return -tau**2
        return tau**2-(1-tau**2)/(1 if i<2 else d-2)
    for i,j in permutations(range(d+1),2):
        assert 2-2*g(i,j)>(1+b)**2
        ids=[a for a in range(d+1) if a not in (i,j)]+[i]
        gram=[[g(a,c) for c in ids] for a in ids]
        def mul(v):return [dot(row,v) for row in gram]
        def norm(v):return dot(v,mul(v))
        u=solve(gram,[F(1)]*d)
        assert 4/norm(u)<(b/2)**2
        z=solve(gram,[t]*(d-1)+[F(-1)])
        x=[2*t*c/norm(z) for c in z]
        alpha=2*(1-sum(x))/norm(u)
        y=[a+alpha*c for a,c in zip(x,u)]
        def ds(v):return [1+norm(v)-2*dot(v,[g(l,a) for l in ids]) for a in ids+[j]]
        assert max(norm(x),norm(y))<b*b
        xx,yy=ds(x),ds(y)
        assert xx[:-1]==yy[:-1] and xx[:-2]==[1]*(d-1)
        assert xx[-1]<1<yy[-1] and xx[-2]>1
        n+=1
print('exact adaptive ordered pairs',n)
