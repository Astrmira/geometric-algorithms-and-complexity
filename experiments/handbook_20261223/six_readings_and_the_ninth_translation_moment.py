"""手册第二问，复核六读数秩界、平移加法增长、九次混合矩和两个极端例子。"""

from collections import Counter
from functools import lru_cache
from itertools import product
from math import prod
from random import Random


def rank(matrix, p):
    """在素域上做行消元。"""
    basis = {}
    for row in matrix:
        row = [v % p for v in row]
        for j, v in enumerate(row):
            if not v:
                continue
            if j in basis:
                row = [(a-v*b) % p for a, b in zip(row, basis[j])]
            else:
                t = pow(v, -1, p)
                basis[j] = [(t*a) % p for a in row]
                break
    return len(basis)


def rank_checks():
    """方阵和非方阵，包含秩亏的平移参数。"""
    rng = Random(2393)
    count = 0
    for p in (2, 3, 5):
        for _ in range(800):
            n, a, b = (rng.randrange(1, 7) for _ in range(3))
            z = (0,)*b
            def block():
                return [tuple(rng.randrange(p) for _ in range(a))+z for _ in range(n)]
            x = [block() for _ in range(4)]
            v = [tuple(rng.randrange(p) for _ in range(a+b)) for _ in range(n)]
            h = rank([row[a:] for row in v], p)
            y = [[tuple(i-j for i, j in zip(ri, rj)) for ri, rj in zip(t, v)] for t in x]
            f = [tuple(-i+j+k+l for i,j,k,l in zip(*r)) for r in zip(*x)]
            f0 = rank(f, p)
            r = [rank(t, p) for t in x]
            s = [rank(t, p) for t in y]
            assert 2*f0+4*h <= r[0]+r[1]+s[0]+s[1]+2*(s[2]+s[3])
            assert 4*f0+9*h+rank(sum(x, []), p)-f0 <= sum(r)+3*sum(s)
            count += 1
    return count


@lru_cache(maxsize=4096)
def power(masses):
    """把总质量乘熵再取指数，结果为有理数。只返回正整数分母。"""
    return prod(v**v for v in masses)


def exact(weights):
    """统一分母后的全部熵等式和不等式只用整数乘法。"""
    law = tuple(sorted(weights.items()))
    n = sum(weights.values())
    def value(xs):
        counts = Counter()
        for k, v in xs:
            counts[k] += v
        return power(tuple(sorted(counts.values())))
    # 返回 exp(总质量乘熵) 的分子和分母。
    def ent(fun):
        return n**n, value((fun(*k), v) for k, v in law)
    def mul(*pairs):
        return prod(x for x, _ in pairs), prod(y for _, y in pairs)
    def div(a, b):
        return mul(a, b[::-1])
    def scale(a, t):
        return a[0]**t, a[1]**t
    def less(a, b):
        return a[0]*b[1] <= a[1]*b[0]
    def f(x):
        return sum(x)-2*x[0]
    xx = ent(lambda x,v:x)
    h = div(ent(lambda x,v:(x,v)), xx)
    main = ent(lambda x,v:f(x))
    p = ent(lambda x,v:v)
    a = [ent(lambda x,v:x[i]) for i in range(4)]
    y = [ent(lambda x,v:x[i]-v) for i in range(4)]
    def joint(sign, cond):
        return n**(2*n*n), value(
            (((x,z,v+sign*w) if cond else v+sign*w), i*j)
            for (x,v),i in law for (z,w),j in law)
    delta = [div(joint(s,False),scale(p,n)) for s in (1,-1)]
    cost = [div(joint(s,True),scale(mul(xx,xx,h),n)) for s in (1,-1)]
    for r in (delta,cost):
        for i in range(2):
            assert less(r[i],scale(r[1-i],2))
    left = scale(mul(scale(main,2),scale(h,4)),n)
    right = scale(mul(*a[:2],*y[:2],scale(mul(*y[2:]),2)),n)
    for i in range(2):
        assert less(left,mul(right,scale(mul(*cost),2),scale(delta[i],4),delta[1-i]))
    left = scale(mul(scale(main,3),xx,scale(h,9)),n)
    right = scale(mul(*a,scale(mul(*y),3)),n)
    assert less(left,mul(right,scale(delta[0],26)))
    assert less(left,mul(right,scale(delta[1],25)))


def discrete_checks():
    """逐个子表，再选若干带重数的非对称律。"""
    base = [((a, c, a+c, a-c), v) for a,c,v in product(range(2),repeat=3)]
    for mask in range(1,256):
        exact({z:1 for i,z in enumerate(base) if (mask >> i) & 1})
    rng = Random(2394)
    for _ in range(120):
        samples = [tuple(rng.randrange(-3,4) for _ in range(4)) for _ in range(3)]
        weights = {(x,v):rng.randrange(1,4) for x in samples for v in range(-1,2)
                   if not v or rng.randrange(2)}
        exact(weights)
    return 255+120


def sums():
    """检查一般相关的四份平移，边缘相同，差熵和和熵分别计价。"""
    rng = Random(2395)
    count = 0
    growth = 0
    for values in ((0,0,1,1), (0,0,0,1,1,3), (0,0,1,3,3,3,7,7,7,7)):
        n = len(values)
        pn = n**n
        pv = power(tuple(sorted(Counter(values).values())))
        for sign in (1,-1):
            freq = Counter(x+sign*y for x in values for y in values)
            gap = power(tuple(sorted(freq.values())))
            for _ in range(320):
                a,b,c = (rng.sample(values,n) for _ in range(3))
                terms = Counter(i+j+k-l for i,j,k,l in zip(a,b,c,values))
                # 以总质量的平方为公分母，检查 (5)。
                ps = power(tuple(sorted(terms.values())))
                assert gap**6 <= ps**n * pn**(6*n) * pv**(5*n)
                count += 1
                growth += ps < pv
    assert growth >= 400
    return count


def examples():
    """清点整数等号尺度、六读数等号和补洞前的稀疏记录。"""
    for n in (2,3):
        records = set()
        x = [set() for _ in range(4)]
        y = [set() for _ in range(4)]
        for w in product(range(n),repeat=4):
            for u in product(range(n),repeat=3):
                records.add(tuple(2*t for t in u)+(-w[0],)+w[1:])
                for i in range(4):
                    x[i].add(u+tuple(w[j] if i==j else 0 for j in range(4)))
            for i in range(4):
                for v in product(range(n),repeat=4):
                    y[i].add(tuple((w[j] if i==j else 0)-v[j] for j in range(4)))
        assert len(records)==n**7
        assert [len(r) for r in x]==[n**4]*4
        assert [len(r) for r in y]==[(2*n-1)*n**3]*4
    for p in (3,5,7):
        codes = set()
        ports = [set() for _ in range(6)]
        for u,v,e in product(range(p),repeat=3):
            codes.add((u,2*v%p))
            for port,t in zip(ports,(v,v,-e,-e,u-e,-e)):
                port.add(t%p)
        assert len(codes)==p**2 and all(len(t)==p for t in ports)
    for m in range(2,6):
        codes = set()
        first = set()
        for w in product(range(4),repeat=m):
            for i in range(m):
                if w[i]<2:
                    continue
                for j in range(m):
                    codes.add(tuple(6*(i==k)-w[k] for k in range(m))+(-j,))
                    for l in range(m):
                        first.add(tuple(w[k]-2*(i==k) for k in range(m))+(j-l,))
        assert 2*len(codes)==m*m*4**m and len(first)<=2*m*4**m
    # 取临界值的有理上界，分别向保守方向复核两条门槛。
    bound = 19400752628
    for denominator, numerator in ((25,4958),(26,4768)):
        assert 9*10**10-4*bound > denominator*numerator*10**5


if __name__ == "__main__":
    print("六读数与八读数的秩检验组数",rank_checks())
    print("通过整系数幂积比较的有限分布数",discrete_checks())
    print("同边缘相关平移的有符号和检验组数",sums())
    examples()
    print("线性秩、平移熵增量、九次混合矩与清单计数核验通过。")
