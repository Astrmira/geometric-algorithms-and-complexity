"""以有理坐标核对九步重建，并穷举八环、十环上的全部坐标选择。"""

from fractions import Fraction as Q
from itertools import permutations, product


def at(i, x):
    return x, i[0]*x+i[1]


def join(p, q):
    s = (p[1]-q[1])/(p[0]-q[0])
    return s, p[1]-s*p[0]


def meet(i, j):
    x = (j[1]-i[1])/(i[0]-j[0])
    return at(i, x)


def nine_steps():
    count = 0
    # A-t-r-p-i-q-j-k-h-B。前三步和后三步按反向存储。
    for order in permutations([-7, -3, 0, 2, 8]):
        for a in (Q(-13, 5), Q(14, 3), Q(41, 7)):
            t, p, q, k, end = [(Q(x), Q(x*x+x+1)) for x in order]
            start = a, t[1]-a*t[0]
            r, i, j, h = join(t, p), join(p, q), join(q, k), join(k, end)
            s_r, s_i, s_h = r[0], i[0], h[0]
            xt = (p[1]-s_r*p[0]-start[1])/(a-s_r)
            xq = (p[1]-s_i*p[0]-j[1])/(j[0]-s_i)
            assert (xt, s_r, xq, *j, p[0], s_h) == (t[0], r[0], q[0], *j, p[0], h[0])
            assert meet(start,r) == t and meet(j,i) == q
            count += 1
    return count


def internal_positions():
    count = 0
    for length in range(7, 81):
        for j in range(1, length):
            t = length-4
            assert min(j, length-j) <= t and t >= 3
            # 把小集损失设为 δ，核对两种支撑数下的指数。
            for delta in (Q(1), Q(1, 10), Q(1, 1000)):
                u = 3-delta/4
                assert 3+(u+3)/6 == 4-delta/24
                assert 3-delta/2-u/2 == Q(3, 2)-3*delta/8
                assert t-3+4-delta/24 == length-3-delta/24
                count += 1
    return count


def matrix(n):
    # 旗方程逐行乘横距，整个雅可比使用整数，不对矩阵作近似。
    pts = [(2, 17), (7, 41), (13, -5), (23, 73), (43, 101)][:n]
    jac = []
    for j in range(n):
        i = (j+1) % n
        dx = pts[i][0]-pts[j][0]
        dy = pts[i][1]-pts[j][1]
        assert dx*dy != 0
        for p in (j,i):
            jac.append({4*p: -dy, 4*p+1: dx,
                        4*j+2: -pts[p][0]*dx, 4*j+3: -dx})
    return jac


def independent(jac):
    # 外积递推给出每个满阶子式，键是参与子式的列集。
    det = {0: 1}
    for row in jac:
        nxt = {}
        for mask, a in det.items():
            if not a:
                continue
            for col, b in row.items():
                bit = 1 << col
                if mask & bit:
                    continue
                sign = (-1)**((mask >> (col+1)).bit_count())
                new = mask | bit
                nxt[new] = nxt.get(new, 0)+sign*a*b
        det = nxt
    return {mask for mask, value in det.items() if value}


def feasible(n):
    # 独立从每条边的两个端点任选一个，末尾再在容量内选列。
    masks = set()
    for sides in product((0, 1), repeat=2*n):
        loads = [0]*(2*n)
        for j, take_next in enumerate(sides):
            loads[(j+take_next) % (2*n)] += 1
        options = [(0,) if k == 0 else (1, 2) if k == 1 else (3,) for k in loads]
        for indices in product(*options):
            masks.add(sum(bits << (2*i) for i,bits in enumerate(indices)))
    return masks


def upward(minimal, bits):
    # 将判定扩展到未选列更多的情形。每个非空超集由删去一列得到。
    layer = minimal
    while layer:
        nxt = set()
        for mask in layer:
            missing = ((1 << bits)-1)^mask
            while missing:
                bit = missing & -missing
                nxt.add(mask | bit)
                missing ^= bit
        yield nxt
        layer = nxt


def selection(n):
    actual = independent(matrix(n))
    possible = feasible(n)
    exceptions = {sum((a+4*b) << (4*i) for i in range(n))
                  for a, b in product((1, 2), repeat=2)}
    assert actual == possible-exceptions
    passed = len(actual)
    # 未选列不足时，两种规则都不通过，满阶以上逐层穷举。
    for by_rank, by_capacity in zip(upward(actual, 4*n), upward(possible, 4*n), strict=True):
        assert by_rank == by_capacity
        passed += len(by_rank)
    print("环长", 2*n, "选择总数", 1 << (4*n), "可检验", passed, "容量的例外", len(exceptions))


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("请保留断言")
    print("九步路的三次读数与七个坐标", nine_steps())
    print("长路内部位置与支撑损失", internal_positions())
    for size in (4, 5):
        selection(size)
