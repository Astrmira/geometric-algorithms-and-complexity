"""精确检查有限查询预算的计数和同一圆管面多份构造，所有距离用有理数比较。"""
from fractions import Fraction as F
from math import isqrt, lcm


def step(x):
    return (1-x*x) / (1+x*x), 2*x / (1+x*x)


def direction(t, k, K):
    u, v = F(1), F(0)
    for j in range(1, k+1):
        if t & (1 << (k-j)):
            a, b = step(F(1, K*8**j))
            u, v = a*u-b*v, b*u+a*v
    assert u*u+v*v == 1
    return u, v


def fracvec(p):
    d = lcm(*(t.denominator for t in p))
    return (*(int(t*d) for t in p), d)


def sign(p, q):
    # 公分母消去后直接判断三维实际球幂，不把展开推导当作预期真值。
    x, y, z, d = p
    u, v, w, e = q
    return (d*e)**2 - (x*e-d*u)**2 - (y*e-d*v)**2 - (z*e-d*w)**2


def geometry(k, A):
    J, K = 2, 4
    n = 1 << k
    D = 4096
    B = 10**6*D*(K*8**k)**2
    lam = F(1, 10**5*(J+1)*K*8**k)
    bump = (lam/(D*B**k))**2/(10**6*(K*8**k)**2*n)
    def axial(j, s):
        return 4*j*lam + lam*sum(F(int(bit), B**i) for i, bit in enumerate(f'{s:0{k}b}', 1))

    cells = []
    sites = set()
    angles = [direction(t, k, K) for t in range(n)]
    for j in range(J):
        for s in range(n):
            x, y = step(axial(j, s))
            for t, (u, v) in enumerate(angles):
                c = fracvec(((A+u)*x, (A+u)*y, v))
                assert sign(c, fracvec((A+1, 0, 0))) > 0
                cells.append((j, s, t, c))
    assert len(set(c[-1] for c in cells)) == J*n*n
    count = hits = 0
    for i in range(k+1):
        h = F(1, K*8**i)
        rho = lam*B**i/(D*B**k)
        a, b = rho*(1-h*h/4), rho*rho/2
        width, height = 2**i, 2**(k-i)
        for j in range(J):
            for l in range(0, n, width):
                x, y = step(axial(j, l))
                for w in range(0, n, height):
                    u, v = angles[w]
                    for dx in [0, bump]:
                        p = fracvec(((A+b*u)*x-a*y, (A+b*u)*y+a*x, b*v+dx))
                        assert p not in sites
                        sites.add(p)
                        for j0, s, t, c in cells:
                            match = j == j0 and l <= s < l+width and w <= t < w+height
                            assert sign(p, c)*(1 if match else -1) > 0
                            count += 1
                            hits += match
    assert hits == 2*J*(k+1)*n*n
    return count, hits


def budgets():
    count = 0
    for N in range(1, 257):
        for r in range(1, N+1):
            cand = {1, N//r, N//r+1, N, N*N}
            for k in range(1, N.bit_length()+1):
                q = ((1 << k)*N+r-1)//r
                cand.update([q-1, q, q+1])
            for Q in sorted(cand):
                for cap in (r, min(r, isqrt((N+2).bit_length()-1))):
                    nmax = min(N//(8*r), Q*r//N)
                    k = min(cap, nmax.bit_length()-1)
                    count += 1
                    if k < 1:
                        J = min(Q, N//r)
                        assert J*r <= N and J <= Q and 2*J*r >= min(Q*r, N)
                        continue
                    n = 2**k
                    h, M = (k+3)//4, (k+3)*n//4
                    assert 1 <= h <= r and h*n <= M <= 2*h*n
                    G = M*((r+h-1)//h)
                    J = N//G
                    assert n*r <= G <= 4*n*r and J >= 2
                    assert J*G <= N and J*n*n <= Q and 32*r*J*M >= N*(k+3)
    print(f"有限查询预算与两种精度的整数参数共 {count} 组通过")


if __name__ == '__main__':
    if not __debug__:
        raise RuntimeError("请保留断言")
    budgets()
    counts = [geometry(k, A) for k in range(1, 5) for A in (F(1, 2), F(1), F(2))]
    total, hits = map(sum, zip(*counts))
    print(f"三种半径、深度 1 至 4、两份且每站两点，共 {total} 次严格距离检查，其中命中 {hits} 次")
