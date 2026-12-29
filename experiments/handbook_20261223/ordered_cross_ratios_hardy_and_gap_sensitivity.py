"""核验 2064 至 2066 的交比、正定半径和逐间距导数。"""
from fractions import Fraction as F
from itertools import product,accumulate
from math import tan,pi


def reconstruct(u, alpha):
    g = [u[1]-u[0],u[2]-u[1]]
    for a in alpha:
        if a<=0:
            return
        p = 1-a*(g[-2]+g[-1])/g[-2]
        if p<=0:
            return
        g.append(g[-1]*(1-p)/p)
    return list(accumulate(g,initial=u[0]))


def sequence(x):
    return [(b-a)*(d-c)/((c-a)*(d-b)) for a,b,c,d in zip(x,x[1:],x[2:],x[3:])]


def projective(x, z):
    a,b,c = x[:3]
    t = (c-a)/(c-b)
    p,q = (a,F(1)),(t*b,t)
    col = [p,q,tuple(v-u for u,v in zip(p,q))]
    for r in z:
        col.append(tuple(u-r*v for u,v in zip(col[-1],col[-2])))
    assert all(b for a,b in col)
    return [a/b for a,b in col]


def derivatives(x,g,z):
    # 直接对原交比的四个差求全微分，与候选逆 Jacobian 相乘。
    for i,t in enumerate(z):
        a,b = x[i+1:i+3]
        v = [(p-a)*(p-b)/(t*(b-a)) if j>=i+3 else 0 for j,p in enumerate(x)]
        def d(j,l):
            return (v[l]-v[j])/(x[l]-x[j])
        for j,s in enumerate(z):
            assert s*(d(j,j+1)+d(j+2,j+3)-d(j,j+2)-d(j+1,j+3)) == (i==j)
        for j,h in enumerate(g):
            assert (v[j+1]-v[j])/h == (
                (x[j+1]+x[j]-a-b)/(t*(b-a)) if j>=i+2 else 0)


def radius(x,g,z,c):
    r = [x[-1]-v for v in x[1:-1]]
    w = [a/(b*t) for a,b,t in zip(c,g[1:],z)]
    h = max(a*b for a,b in zip(r,accumulate(w)))
    k = sum(t*(x[-1]+x[-2]-x[i+1]-x[i+2]) for i,t in enumerate(w))
    assert 0 < h <= sum(a*b for a,b in zip(r,w)) <= k <= 2*sum(a*b for a,b in zip(r,w))
    def works(e):
        return min(a-e*b for a,b in zip(z,c))>0 and reconstruct(x,[a+e*b for a,b in zip(z,c)])
    assert works(1/(5*h))
    assert not works(3/h)
    for sign in (-1,1):
        v = [a+sign*b/(16*k) for a,b in zip(z,c)]
        y = reconstruct(x,v)
        assert sequence(y)==v and projective(x,v)==y
        quot = [(b-a)/t for a,b,t in zip(y,y[1:],g)]
        assert min(quot)>=F(1,2) and max(quot)<=2
        assert all(sign*(b-a)>=0 for a,b in zip(quot,quot[1:]))
    return h,k


def green(x,g,z):
    # 检验去掉根号的差分矩阵乘后缀核恰为单位阵。
    q = [a/(a+b) for a,b in zip(g,g[1:])]
    h = [a*b/(a+b) for a,b in zip(g,g[1:])]
    r = [x[-1]-p for p in x[1:-1]]
    for i,t in enumerate(z):
        assert t == q[i]*(1-q[i+1]) == h[i]*h[i+1]/g[i+1]**2
        assert h[i+1]/h[i] == (1-q[i+1])/q[i]
    for i in range(len(h)):
        for j in range(len(h)):
            b = (q[0] if i==0 else 1)*r[max(i,j)]/h[i]
            if i:
                b -= r[max(i-1,j)]/g[i]
            if i+1<len(h):
                b -= r[max(i+1,j)]/g[i+1]
            assert b == (i==j)


def check():
    count = 0
    for n in range(4,9):
        for g in product((F(1,3),F(1),F(4)),repeat=n-1):
            x = list(accumulate(g,initial=F(-1,7)))
            z = sequence(x)
            assert x == reconstruct(x,z) == projective(x,z)
            green(x,g,z)
            derivatives(x,g,z)
            for c in ([F(1)]*len(z),z,[F(1+i%3) if i%2==0 else F(0) for i in range(len(z))]):
                radius(x,g,z,c)
            count+=1
    return count


def uniform():
    for n in range(4,65):
        x = list(map(F,range(n)))
        z = sequence(x)
        h,k = radius(x,[F(1)]*(n-1),z,[F(1)]*len(z))
        assert k == 4*(n-3)*(n-2)
        assert sum((x[-1]-x[i+1])*(x[-1]-x[i+2])/t for i,t in enumerate(z))/(n-1)==F(k,3)
        r = tan(pi/(2*(n-2)))**2/4
        assert 1/(4*h) <= r <= 3/h
        for sign in (-1,1):
            a = F(r*(1+sign*1e-6)).limit_denominator(10**10)
            y = reconstruct(x,[t+a for t in z])
            assert bool(y)==(sign<0)
    for n in (8,16,32,64,128):
        g = [F(1,2**j) for j in range(n-1)]
        x = list(accumulate(g,initial=F(0)))
        z = sequence(x)
        w = [1/(s*t) for s,t in zip(z,g[1:])]
        h = max((x[-1]-x[i+1])*t for i,t in enumerate(accumulate(w)))
        k = sum(t*(x[-1]+x[-2]-x[i+1]-x[i+2]) for i,t in enumerate(w))
        assert 1<h<20 and 3*n<k<20*n


if __name__=="__main__":
    print(f"核验 {check()} 个非均匀与均匀间距列表的还原、差分逆、导数和三类误差。")
    uniform()
    print("核验 4 至 64 点的等间距临界值两侧和五组几何递减间距。")
