"""用有理数核对移动展开点、消去的导数、逐层损失和小表的精确维数。"""

from fractions import Fraction as F
from itertools import product
from math import comb


def add(a, b):
    return a[0]+b[0], a[1]+b[1]


def neg(a):
    return -a[0], -a[1]


def mul(a, b):
    return a[0]*b[0], a[1]*b[0]+a[0]*b[1]


def div(a, b):
    return a[0]/b[0], (a[1]*b[0]-a[0]*b[1])/b[0]**2


def power(a, n):
    return (F(1), F(0)) if n == 0 else mul(a, power(a, n-1))


zero = F(0), F(0)


def jet(x, y, z, k):
    # 水平函数为 z+z²+xy+2x²+y³，每个数同时保留沿指定速度的一阶变化。
    h = {(0, 0): z}
    den = add((F(1), F(0)), add(z, z))
    for n in range(1, k+1):
        for i in range(n+1):
            j = n-i
            c = zero
            for a, b, t in ((1, 1, 1), (2, 0, 2), (0, 3, 1)):
                if i <= a and j <= b:
                    factor = F(t*comb(a, i)*comb(b, j)), F(0)
                    c = add(c, mul(factor, mul(power(x, a-i), power(y, b-j))))
            for u, v in product(range(i+1), range(j+1)):
                if 0 < u+v < n:
                    c = add(c, mul(h[u, v], h[i-u, j-v]))
            h[i, j] = neg(div(c, den))
    return h


def check_motion():
    count = 0
    for a, b, s in product((F(1, 3), F(-5, 4)), (F(0), F(2)), map(F, (-2, 0, 3))):
        for z in (F(3, 2), F(-1, 2)+F(1, 10**8)):
            tangent = -(b+4*a+s*(a+3*b*b))/(1+2*z)
            delta = F(1, 10**15)
            h = jet((a, F(1)), (b, s), (z, tangent+delta), 6)
            v = jet((a, F(0)), (b, F(0)), (z, F(1)), 6)
            for i in range(6):
                for j in range(6-i):
                    change = h[i, j][1]
                    shift = (i+1)*h[i+1, j][0]+s*(j+1)*h[i, j+1][0]
                    assert change-shift == delta*v[i, j][1]
                    count += 1
            # 高度变化和纵向偏差同用一把单位，约去两侧的缩放量。
            r = F(1, 10**12)
            scaled = jet((a, F(0)), (b, F(0)), (z, r), 6)
            for n in range(7):
                source = sum(s**j*scaled[n-j, j][1] for j in range(n+1))
                target = sum(s**j*v[n-j, j][1] for j in range(n+1))
                assert source/r == target
                count += 1
    return count


def check_costs():
    count = 0
    for a in (F(3), F(7, 2), F(15, 4), F(39, 10), F(399, 100)):
        for factor in (F(1, 10), F(1, 2), F(9, 10)):
            eta = (4-a)*factor
            rho = eta/2
            sigma = rho/2
            b = (a-3+1-eta)/2
            p = (F(1, 2)+a/(2*a-1))/2
            beta = 1-(2*p-1)*(1-eta)/(2*(1-p))
            k = int(8*b/min(sigma, 5-a-eta-beta))+1
            c = b/k
            lam = 2*c
            zeta = min(1-beta, 1-b, (5-a-eta-beta-3*c)/4)/3
            assert zeta > 0 and c < lam and c+lam < sigma
            assert (4*a-b)/3 < a+1 and b+eta < 1
            assert p*(1-beta)-(2*p-1)*(1-eta)*p/(1-p) < 0
            for h in (0, b-c, (k//2)*c):
                pts = 3-2*h-2*c-3*zeta
                rows = 3-h-c-3*zeta
                assert pts+1-zeta == rows+1-h-c-zeta == 2*(pts+rows)/3
                pieces = a-3*h-pts
                loss = a+h+c+pieces-1+zeta+eta+beta
                assert loss == 2*a-4+eta+beta+3*c+4*zeta < a+1
                count += 1
            gamma = max(4-a-eta, (1-eta)/(a-1))
            assert a-gamma == min(2*a-4+eta, a-(1-eta)/(a-1))
            assert F(0) < min(gamma, eta)
    return count


def rank(rows):
    basis = {}
    for row in rows:
        v = {j: F(x) for j, x in row.items() if x}
        while v:
            p = min(v)
            if p not in basis:
                basis[p] = {j: u/v[p] for j, u in v.items()}
                break
            a = v[p]
            for j, u in basis[p].items():
                y = v.get(j, 0)-a*u
                if y:
                    v[j] = y
                else:
                    v.pop(j, None)
    return len(basis)


def check_tables():
    # 方格作可逆剪切，横截、纵截及斜截都在新的横轴上插值。
    count = 0
    for d in (1, 2, 3, 4):
        size = 2*d+3
        table = list(product(range(size), repeat=2))
        x = [a+size*b for a, b in table]
        y = [b for a, b in table]
        rows = []
        directions = [(0, 1)]+[(1, i) for i in range(d+1)]+[(1, -1), (1, -2)]
        for da, db in directions:
            if db == -1:
                # 单向扇形在小方格内遇不到足够长的陡行。
                assert len(x)-rank(rows) == (3, 6, 11, 18)[d-1]
            stride = da+size*db
            for h, (a, b) in enumerate(table):
                if not (0 <= a+da*(d+1) < size and 0 <= b+db*(d+1) < size):
                    continue
                ids = [(a+da*k)*size+b+db*k for k in range(d+2)]
                assert all(x[i] == x[h]+k*stride for k, i in enumerate(ids))
                rows.append({i: (-1)**k*comb(d+1, k) for k, i in enumerate(ids)})
        n = (d+1)*(d+2)//2
        assert len(x)-rank(rows) == n
        # 添入非共线的点组，在已知二元空间上直接计算附加限制的秩。
        extra = []
        for a in range(1, 2*d+3):
            ids = [(a+j*j+size*j) % len(table) for j in range(d+2)]
            if len(set(ids)) != len(ids):
                continue
            row = {}
            for i in ids:
                w = F(1)
                for j in ids:
                    if i != j:
                        w /= x[i]-x[j]
                row[i] = w
            extra.append(row)
        cols = [(i, j) for i in range(d+1) for j in range(d+1-i)]
        restricted = [{k: sum(w*x[h]**i*y[h]**j for h, w in row.items())
                       for k, (i, j) in enumerate(cols)} for row in extra]
        loss = rank(restricted)
        assert d <= loss <= n-d-1
        assert len(x)-rank(rows+extra) == n-loss
        count += 1
    return count


if __name__ == "__main__":
    print(f"移动中心与纵向缩放 {check_motion()} 项，分层费用 {check_costs()} 项，"
          f"逐行插值与追加限制 {check_tables()} 组，全部通过。")
