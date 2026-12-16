"""笔记 143–150 的整数和有理数核验。有限检验不替代概率不等式或一般构造。"""

from fractions import Fraction as Q
from itertools import product
from math import comb, factorial, prod


def check(ok, reason):
    if not ok:
        raise ArithmeticError(reason)


def norm2(x):
    return sum(t*t for t in x)


def dot(x, y):
    return sum(a*b for a, b in zip(x, y, strict=True))


def sub(x, y):
    return tuple(a-b for a, b in zip(x, y, strict=True))


def signs(j):
    return [(-1)**k * comb(j, k) for k in range(j+1)]


def shell(j, u):
    return sum(a for k, a in enumerate(signs(j)) if k < u <= k+1)


def kernel(j, z):
    # 两个单位区间错位后的重叠长度给出自相关核的精确值。
    return sum(a*b*max(0, 1-abs(k-l+z))
               for k, a in enumerate(signs(j)) for l, b in enumerate(signs(j)))


def shell_algebra():
    total = 0
    for j in range(1, 10):
        for t in range(-8, 4*(j+3)):
            u = Q(t, 4)
            check(shell(j, u) == sum(a for k, a in enumerate(signs(j+1)) if u > k),
                  "开球差分或端点约定出错")
            total += 1
        moments = [sum(a*Q((k+1)**(r+1)-k**(r+1), r+1)
                       for k, a in enumerate(signs(j))) for r in range(2*j+1)]
        check(not any(moments[:j]) and moments[j] != 0, "差分消失矩错误")
        autocorr = [sum((-1)**k * comb(r, k) * moments[k] * moments[r-k]
                        for k in range(r+1)) for r in range(2*j+1)]
        check(not any(autocorr[:2*j]) and autocorr[2*j] != 0, "自相关消失矩错误")
        check(kernel(j, 0) == comb(2*j, j), "零位移能量不符")
        total += len(moments) + len(autocorr)
    return total


def gram_check(d, side, j):
    # 用离散中心与连续平方半径。先对所有行逐段积分，再独立计算自相关矩阵。
    grid = list(product([Q(i, side) for i in range(side)], repeat=d))
    centers = list(product([Q(5, 3), Q(11, 5), Q(17, 7)], repeat=d))
    n, h = len(grid), Q(1, 37*side)
    matrix = [[Q(0)]*n for _ in grid]
    checks = 0
    for center in centers:
        distances = [norm2(sub(x, center)) for x in grid]
        endpoints = sorted({s+k*h for s in distances for k in range(j+2)})
        runs = []
        for a, b in zip(endpoints, endpoints[1:]):
            mid = (a+b) / 2
            row = [shell(j, (mid-s)/h) for s in distances]
            check(row == [sum(c for k, c in enumerate(signs(j+1)) if s < mid-k*h)
                          for s in distances], "同心开球组合没有还原薄壳")
            runs.append((b-a, row))
        for i, x in enumerate(grid):
            for k, y in enumerate(grid):
                direct = sum(width*r[i]*r[k] for width, r in runs)
                diff = norm2(x)-norm2(y)-2*dot(center, sub(x, y))
                target = h*kernel(j, diff/h)
                check(direct == target, "逐段积分与相关核不一致")
                matrix[i][k] += direct
                checks += 1
    for i, row in enumerate(matrix):
        check(row[i] == len(centers)*h*comb(2*j, j), "对角项归一化错误")
        check(row[i] > sum(abs(x) for k, x in enumerate(row) if k != i),
              "有限对照的矩阵未通过严格对角占优检查")
    return checks


def even_moment(k):
    # 一维均匀分布只用于核对分部积分递推的代数部分。
    return Q(0) if k % 2 else Q(1, k+1)


def expectation(coeffs, power=0):
    return sum(c*even_moment(k+power) for k, c in enumerate(coeffs))


def stein_operator(y):
    # 在 [-1,1] 上直接积分 T(Y)(x) = ∫_x^1 (Y(t)-均值) dt。
    centered = list(y)
    centered[0] -= expectation(y)
    integ = [c/(i+1) for i, c in enumerate(centered)]
    return [sum(integ)] + [-c for c in integ]


def mean_square(y):
    return sum(c*expectation(y, i) for i, c in enumerate(y))


def stein_recurrence():
    total = 0
    seq = [[], [Q(0), Q(1)]]
    for _ in range(13):
        source = seq[-1]
        result = stein_operator(source)
        check(mean_square(result) <= mean_square(source)-expectation(source)**2,
              "具体分布的张量递推能量不符")
        for k in range(1, 22):
            check(expectation(source, k) == expectation(source)*even_moment(k)
                  + k*expectation(result, k-1), "分部积分递推错误")
            total += 1
        seq.append(result)
    check(expectation(seq[2]) == Q(1, 3), "多项式在原点的斜率不是方差")
    for p in range(3, len(seq)):
        for k in range(24):
            lhs = even_moment(k+1) / factorial(k)
            main = sum(expectation(seq[j])*even_moment(k+1-j)/factorial(k+1-j)
                       for j in range(2, min(k+2, p)))
            rest = expectation(seq[p], k+1-p)/factorial(k+1-p) if k >= p-1 else 0
            check(lhs == main+rest, "指数函数恒等式的次数或余项错位")
            total += 1
        # 用互异节点的基函数导数恢复原点斜率，特别包括奇偶两种次数。
        nodes = [Q(2*i, p-2)-1 for i in range(p-1)]
        derivative = Q(0)
        for x in nodes:
            others = [t for t in nodes if t != x]
            weight = sum(prod(-u for u in others if u != t)
                         for t in others) / prod(x-u for u in others)
            value = sum(expectation(seq[j])*x**(j-1) for j in range(2, p))
            derivative += weight*value
        check(derivative == Q(1, 3), "插值没有恢复一阶系数")
        total += 1
    return total


def grid_periods():
    # 一个周期上的指数正交等价于非零整数频差不被网格模数同时整除。
    total = 0
    for d, m in ((2, 3), (2, 4), (3, 3), (4, 2)):
        for v in product(range(1-m, m), repeat=d):
            total += 1
            check(prod(m if a % m == 0 else 0 for a in v) == (0 if any(v) else m**d),
                  "完整周期上的离散正交性失败")
        h, delta, width = Q(1, 128*m), Q(1, m), Q(1, 8)
        for freq in range(32*m, 64*m+1):
            period = 1 / (2*freq*delta)
            check(Q(1, 4) <= freq*h <= Q(1, 2), "傅里叶频带选择失败")
            check(period <= width and 2*(width//period)*period >= width, "完整周期比例不足")
            total += 1
    return total


def coding():
    total = 0
    for base, length, dims in ((2, 6, 2), (3, 3, 2), (2, 4, 3)):
        words = list(product(range(base), repeat=dims))
        got = set()
        for seq in product(words, repeat=length):
            label = tuple(sum(d*base**(length-j-1) for j, d in enumerate(coord))
                          for coord in zip(*seq, strict=True))
            check(label not in got, "多进制编码出现重叠")
            got.add(label)
            total += 1
        check(len(got) == base**(length*dims), "多进制编码缺少格点")
    for n in range(2, 9):
        for row in range(1 << n):
            for size in range(1, n):
                target = Q(size*row.bit_count(), n)
                used, acc, correction = 0, 0, Q(0)
                while used < size:
                    remain = n-used
                    take = max(1, (size-used)//2)
                    hits = ((row >> used) & ((1 << take)-1)).bit_count()
                    e = hits - Q((row >> used).bit_count()*take, remain)
                    correction += Q(n-size, remain-take)*e
                    used += take
                    acc += hits
                check(acc-target == correction, "逐批补满的误差权重不符")
                total += 1
    return total


def geometric_changes():
    total = 0
    for a, z, r, x, y in product(range(-2, 3), (19, 20, 21), (19, 20, 21), range(-3, 4), range(-3, 4)):
        c, radius, point = (Q(a, 40), Q(z, 20)), Q(r, 20), (Q(x, 20), Q(y, 20))
        diff = sub(point, (0, 2))
        inv = tuple(u/norm2(diff) for u in diff)
        axis = sub((0, 2), c)
        left = norm2(sub(point, c))-radius**2
        factor = norm2(axis)-radius**2
        right = 1+2*dot(axis, inv)+factor*norm2(inv)
        check(right == left*norm2(inv), "反演后的球方程不符")
        u, v = inv[0], -inv[1]-Q(1, 2)
        check(right == 1-axis[1]+factor/4+2*axis[0]*u
              + (factor-2*axis[1])*v + factor*(u*u+v*v), "局部形式的一次项符号有误")
        total += 1
    for j, radius, u, y, t in product(range(-2, 3), (1, 2, 7, 53, 1024),
                                      range(-3, 4), range(-3, 4), range(-2, 3)):
        w, k = Q(j, 40), Q(1, radius)
        a, root = 2*w/(1+w*w), (1-w*w)/(1+w*w)
        u, y, t = Q(u, 40), Q(y, 40), Q(t, 40)
        center = (a/k, t-root/k)
        inside = norm2(sub((u, y), center)) < radius**2
        # 保留根式两边的符号再平方，包含边界平局。
        check(root+k*(y-t) > 0 and root**2+a*a == 1, "上半壳取向错误")
        check(inside == ((root+k*(y-t))**2 < 1-(a-k*u)**2), "固定半径的垂直移动不符")
        total += 1
    return total


def curvature_transfer():
    # 秩一、正定和不定图像分别加入三次扰动，以有理余量核对局部拉回。
    count = 0
    grid = list(product((Q(i, 23) for i in range(-2, 3)), repeat=2))
    for k in (-1, 0, 1):
        for a, b in product(range(-2, 3), repeat=2):
            linear = (Q(a, 17), Q(b, 17))
            def value(x):
                u, y = x
                return y + (u*u+k*y*y)/2 - dot(linear, x)
            heights = sorted(set(map(value, grid)))
            # 含两条常量迹及所有开端点，逐条移动到严格余量处。
            for i in range(len(heights)+1):
                t = heights[i] if i < len(heights) else heights[-1]+1
                level = (heights[i-1]+t)/2 if i else t-1
                margin = min(abs(value(x)-level) for x in grid)
                scale = min(Q(1, 2), margin/4)
                for x in grid:
                    u, y = tuple(scale*z for z in x)
                    z = (u*u+k*y*y)/2 + u**3-u*y*y
                    test = z + scale*(y-linear[0]*u-linear[1]*y) - level*scale**2
                    check((value(x) < t) == (test < 0) and test != 0, "曲面放缩后的严格迹不同")
                    count += 1
    return count


def exponents():
    total = 0
    for d in range(2, 55):
        a = Q(d-1, 2*d)
        decay = 1-a
        check(1/decay == Q(2*d, d+1) and 1/(2*decay) == Q(d, d+1),
              "样本量反演的幂次不符")
        p = 2*d+4
        check(1+Q(1, d) == Q(d+1, d) and p > 2*(d+1), "高次重叠的积分端点不符")
        for k in range(1, 15):
            check((1+Q(1, 16))**(k*(d+1)) < 2**(k*(d-1)), "局部覆盖的成本没有严格收缩")
            total += 1
    return total


def main():
    print(f"通过薄壳、开球端点及消失矩检查 {shell_algebra()} 项。")
    print(f"通过离散中心的逐项积分检查 {sum(gram_check(*v) for v in ((2, 3, 1), (3, 2, 2)))} 项。")
    print(f"通过分部积分、方差和有限阶余项检查 {stein_recurrence()} 项。")
    print(f"通过频带和网格正交检查 {grid_periods()} 项。")
    print(f"通过编码、定长补齐检查 {coding()} 项。")
    print(f"通过球面反演和固定半径坐标检查 {geometric_changes()} 项。")
    print(f"通过秩一、正定和不定二次图像的有限拉回检查 {curvature_transfer()} 项。")
    print(f"通过指数与总成本检查 {exponents()} 项。")
    print("全部检查为有限的代数和计数核验。一般下界须核对笔记中的解析证明。")


if __name__ == "__main__":
    main()
