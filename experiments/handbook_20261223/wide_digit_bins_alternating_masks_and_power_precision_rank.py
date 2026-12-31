"""检查宽档、交替树的所有小掩码以及高位数整除秩界。"""
from fractions import Fraction as F
from itertools import product
from math import ceil
from random import Random


def digits():
    count = 0
    for base in range(2, 9):
        for k in range(1, 6):
            weights = [(-base)**j for j in range(k)]
            seen = {sum(a*b for a, b in zip(word, weights))
                    for word in product(range(base), repeat=k)}
            assert len(seen) == base**k
            assert max(seen)-min(seen) == base**k-1
            count += len(seen)
    return count


def masks():
    checked = 0
    # 状态依次为叶数、满子树内的非叶数、极大满子树数、是否全满。
    for h in range(1, 5):
        k = 2**h
        for mask in range(1, 1 << k):
            v = [(1, 0, 1, True) if (mask >> i) & 1 else (0, 0, 0, False)
                 for i in range(k)]
            while len(v) > 1:
                w = []
                for aa, bb in zip(v[::2], v[1::2]):
                    both = aa[3] and bb[3]
                    w.append((aa[0]+bb[0], aa[1]+bb[1]+int(both),
                              1 if both else aa[2]+bb[2], both))
                v = w
            l, inside, groups, whole = v[0]
            assert inside == l-groups
            # 分开逐项核对常数项和普通行度数指数的系数。
            outside = groups-int(whole)
            assert 2*inside+2*outside == 2*l-2*int(whole)
            assert 2*inside+outside-(inside-int(whole)) == l
            checked += 1
    return checked


def windows():
    checked = 0
    for j in range(25):
        rho = F(j, 25)
        gap = (1-rho)/6
        b, h = F(0), 0
        while b <= 5-gap/2:
            for k in (2, 3):
                d = min(1, (5-b)/k)
                assert d >= (5-b)/5
                b += d
            h += 1
        assert h > 0
        lim = ceil(10/gap)
        r = (lim+2)*h
        assert r-1-(lim-1) > lim*(h-2)
        assert (5-gap)-(4+rho+gap/4) > gap/4
        assert lim*3*gap/4 > 4+rho+gap/2
        checked += 1
    return checked


def rank(rows, mod=0):
    work = [[x % mod if mod else F(x) for x in row] for row in rows]
    d = 0
    for j in range(len(rows[0])):
        pivot = next((i for i in range(d, len(rows)) if work[i][j]), None)
        if pivot is None:
            continue
        work[pivot], work[d] = work[d], work[pivot]
        scale = pow(work[d][j], -1, mod) if mod else 1/work[d][j]
        for i in range(d+1, len(rows)):
            factor = work[i][j]*scale
            work[i] = [a-factor*b for a, b in zip(work[i], work[d])]
            if mod:
                work[i] = [x % mod for x in work[i]]
        d += 1
    return d


def multiply(a, b):
    return [[sum(x*y for x, y in zip(row, col)) for col in zip(*b)] for row in a]


def tensor(a, directions):
    return [[x*y for x in row for y in v] for row, v in zip(a, directions)]


def lifts():
    rng = Random(2299)
    count = deficient = 0
    for p in (3, 5, 11, 23):
        r = 180
        for _ in range(36):
            def array(m, n, size):
                return [[rng.randint(-size, size) for _ in range(n)] for _ in range(m)]
            a, letters, error = array(7, 2, 4), array(2, 3, p), array(2, 3, 3)
            x = [[(p**(r-1)*u+e) % p**r for u, e in zip(l, f)]
                 for l, f in zip(letters, error)]
            target = [[z % p for z in row] for row in multiply(a, letters)]
            residual = multiply(a, error)
            assert all((z-p**(r-1)*u-e) % p**r == 0
                       for zz, uu, ee in zip(multiply(a, x), target, residual)
                       for z, u, e in zip(zz, uu, ee))
            v = array(7, 2, p)
            change = array(5, 7, p)
            d, t, f = (multiply(change, tensor(z, v)) for z in (a, target, residual))
            u = rank(d)
            kp = max(1, max(sum(c*c for c in col) for col in zip(*[
                row+e for row, e in zip(d, f)])))
            assert kp**(u+1) < p**(2*(r-1))
            base = rank(d, p)
            both = rank([row+b for row, b in zip(d, t)], p)
            assert base <= both <= u
            deficient += base < u
            count += 1
    # 原秩模素数降低时，消息列可以补回秩。
    p = 7
    d, t = [[p]], [[1]]
    assert d[0][0]*p**20 == p**21*t[0][0]
    assert rank(d, p) == 0 and rank([[p, 1]], p) == rank(d) == 1
    assert deficient
    return count, deficient


if __name__ == "__main__":
    print("有符号进位权重下的不同数字串总数", digits())
    print("交替恢复树逐叶掩码核验数", masks())
    print("放长中间窗口后的概率预算核验数", windows())
    print("整数提升核验数及原矩阵模素数降秩数", lifts())
