"""笔记 156–160 的精确有限检查，仅覆盖这里列出的代数与计数步骤。"""

from fractions import Fraction as Q
from itertools import combinations, product
from math import comb


def check(condition, reason):
    if not condition:
        raise ArithmeticError(reason)


def dot(x, y):
    return sum(a*b for a, b in zip(x, y, strict=True))


def sub(x, y):
    return tuple(a-b for a, b in zip(x, y, strict=True))


def scale(t, x):
    return tuple(t*a for a in x)


def norm2(x):
    return dot(x, x)


def dist2(x, y):
    return norm2(sub(x, y))


def progress(x, s, z):
    return dist2(x, z) < dist2(s, z)


def anchor_tests(d):
    # 直接展开两种朝向，保留严格不等式在边界处的差别。
    qs = list(product((Q(-1, 9), Q(0), Q(1, 9)), repeat=d))
    xs = list(product((Q(-1, 11), Q(0), Q(1, 11)), repeat=d))
    slopes = list(product((Q(-1, 8), Q(1, 13)), repeat=d-1))
    total = pos = neg = ties = 0
    for q in qs:
        if not norm2(q):
            continue
        s = scale(1/norm2(q), q)
        for a, t in product(slopes, (Q(-1, 7), Q(0), Q(1, 7))):
            top = q[-1]-dot(a, q[:-1])
            c = top-t*norm2(q)
            if not c:
                continue
            z = scale(1/(2*c), (*scale(-1, a), 1))
            check(s[-1]-dot(a, s[:-1])-t-c*norm2(s) == 0, "等号未经过源点")
            for x in xs:
                u = x[-1]-dot(a, x[:-1])
                value = (u-top*norm2(x))/(1-norm2(q)*norm2(x))
                diff = dist2(x, z)-dist2(s, z)
                check(diff == -(u-t-c*norm2(x))/c, "目标恢复后的平方距离差有误")
                check((value < t) == (diff*c > 0), "曲面片的不等号方向有误")
                inv = scale(1/dist2(x, s), sub(x, s))
                check(progress(x, s, z) == (2*dot(inv, sub(z, s)) > 1),
                      "反演后的半空间不等价")
                if value != t:
                    check(progress(x, s, z) == ((value < t) == (c < 0)), "补集朝向有误")
                pos += c > 0
                neg += c < 0
                ties += value == t
                total += 1
    check(min(pos, neg, ties) > 0, "测试集缺少朝向或平局")
    return total


def chain_tests():
    total = 0
    for d in (2, 3, 4):
        points = list(product(range(3), repeat=d))
        ranks = {x: [] for x in points}
        for j in range(d):
            chains = {}
            for x in sorted(points, key=lambda z: z[j]):
                best = max((path for y, path in chains.items()
                            if x[j]-y[j] == max(map(abs, sub(x, y)))),
                           key=len, default=())
                path = (*best, x)
                for y, z in combinations(path, 2):
                    check((z[j]-y[j])**2*d >= dist2(y, z), "链的角度界丢失")
                ranks[x].append(len(path))
                chains[x] = path
        check(len(set(map(tuple, ranks.values()))) == len(points), "最长链长向量并非单射")
        check(max(map(max, ranks.values()))**d >= len(points), "链长度小于所需界")
        total += len(points)
    return total


def shifted_rows():
    # w-z_d 为正时用一次平方判别根式，不作浮点开方。
    total = ties = 0
    for d in (2, 3):
        grid = list(product((Q(-1, 16), Q(0), Q(1, 16)), repeat=d))
        centers = [(*x[:-1], 1+x[-1]) for x in grid]
        h = Q(1, 128)
        for x, z, w in product(grid, centers, (2-3*h, Q(2), 2+7*h)):
            rad = z[-1]**2+norm2(x)-2*dot(x, z)
            check(rad > 0, "根号内非正")
            values = []
            for j in range(5):
                s = (0,)*(d-1)+(w-j*h,)
                gap = s[-1]-z[-1]
                check(gap > 0, "根式判别用了错误的平方分支")
                check((gap**2 > rad) == progress(x, s, z), "根式阈值与原距离不一致")
                ties += gap**2 == rad
                values.append(int(progress(x, s, z)))
            left = sum((-1)**j * comb(4, j)*v for j, v in enumerate(values))
            right = sum((-1)**j * comb(3, j)*(values[j]-values[j+1]) for j in range(4))
            check(left == right and values == sorted(values, reverse=True), "复用源点差分有误")
            total += 1
    check(ties > 0, "没有检验严格边界")
    return total


def mean(values):
    a = tuple(values)
    return Q(sum(a), len(a))


def product_expectation():
    # 独立枚举所有参数表，核对共用第一参数、第二参数和两个参数时的四项。
    rows = (((2, -1, 0), (1, 0, -1), (0, 2, 1)),
            ((1, 1, 1), (0, -2, 1), (2, 0, 0)))
    aa, bb = range(2), range(3)
    allrows = [rows[i][j] for i, j in product(aa, bb)]
    total = 0
    for p in (2, 3, 6, 9):
        ind = mean(abs(dot(x, y))**p for x, y in product(allrows, repeat=2))
        first = mean(abs(dot(rows[i][j], rows[i][l]))**p
                     for i, j, l in product(aa, bb, bb))
        second = mean(abs(dot(rows[i][j], rows[k][j]))**p
                      for i, k, j in product(aa, aa, bb))
        diag = mean(norm2(x)**p for x in allrows)
        for u, w in product(range(1, 4), repeat=2):
            target = ((u-1)*(w-1)*ind+(w-1)*first+(u-1)*second+diag)/(u*w)
            raw, fluctuations = [], []
            for ix, jx in product(product(aa, repeat=u), product(bb, repeat=w)):
                sample = [rows[i][j] for i, j in product(ix, jx)]
                raw.append(mean(abs(dot(x, y))**p for x, y in product(sample, repeat=2)))
                if p == 2:
                    fluctuations.append(sum(
                        (mean(x[i]*x[j] for x in sample)-mean(x[i]*x[j] for x in allrows))**2
                        for i, j in product(range(3), repeat=2)))
                total += 1
            check(mean(raw) == target, "交叉经验行内积矩与四项展开不符")
            check(target <= ind+first/u+second/w+diag/(u*w), "交叉上界错误")
            if p == 2:
                check(mean(fluctuations) == target-ind, "经验二阶矩的均方波动错误")
    return total


def ranked_sites():
    db = [(0, 0), (2, 1), (1, 5), (4, 4), (-5, 6), (12, -7)]
    # 标签区分了分别作为源点、目标以及不被选作候选的点。
    tied = [(0, 0), (2, 1), (1, 5), (4, 4), (-3, 6), (12, -7)]
    # 位于同一距离层的两个标签必须共享该层首次出现时的排名。
    for t in tied:
        distances = sorted(dist2(x, t) for x in tied)
        for s in tied:
            check(sum(progress(x, s, t) for x in tied) == distances.index(dist2(s, t)),
                  "平局时严格进步数不等于距离层的首个零基下标")
    total = len(tied)**2
    for t in db:
        order = sorted(db, key=lambda x: dist2(x, t))
        check(len({dist2(x, t) for x in db}) == len(db), "本例出现同目标平局")
        for s in db:
            if s == t:
                continue
            hits = sum(progress(x, s, t) for x in db)
            check(hits == order.index(s), "排名与进步数有误")
            for k in range(1, len(db)+1):
                for sample in combinations(db, k):
                    a = sum(progress(x, s, t) for x in sample)
                    if k > (s in sample):
                        den = k-(s in sample)
                        check(abs(Q(a, k)-Q(a, den)) <= Q(1, k), "去源点分母估计错误")
                    total += 1
    return total


def integer_cells():
    # 在平面三乘三整数格中穷举全部非空子集，另算两轴投影和整格胞。
    lattice = list(product(range(3), repeat=2))
    total = 0
    for mask in range(1, 1 << len(lattice)):
        pts = [p for j, p in enumerate(lattice) if mask >> j & 1]
        def inside(z):
            if z in pts:
                return True
            def turn(a, b, c):
                return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
            for a, b in combinations(pts, 2):
                if not turn(a, b, z) and dot(sub(z, a), sub(z, b)) <= 0:
                    return True
            for a, b, c in combinations(pts, 3):
                v = turn(a, b, c)
                if v and all(turn(x, y, z)*v >= 0 for x, y in ((a, b), (b, c), (c, a))):
                    return True
            return False
        contained = {z for z in lattice if inside(z)}
        cells = sum(all((x+i, y+j) in contained for i, j in product(range(2), repeat=2))
                    for x, y in product(range(2), repeat=2))
        projections = sum(max(c)-min(c) for c in zip(*pts, strict=True))
        check(len(pts) <= 1+projections+cells, "整数格胞投影计数不符")
        total += 1
    return total


def column_tests():
    total = 0
    for m in range(1, 7):
        rows = [[(v+1)//2 for v in sign] for sign in product((-1, 1), repeat=m)]
        for row in rows:
            check(sum(row)+sum(1-b for b in row) == m, "互补列总和错误")
            check(row[0]+(1-row[0]) == 1, "互补列均值错误")
        for k in range(1, m//2+1):
            for idx in combinations(range(m), k):
                error = max(abs(mean(row[i] for i in idx)-mean(row)) for row in rows)
                check(error == 1-Q(k, m), "删去互补列后的误差有误")
                total += 1
    # 每个实权组合可用第一列逼近，误差和支撑函数的上界同时达到。
    for n in range(2, 8):
        for signs in product((-1, 1), repeat=n):
            a = sum(signs)
            b = sum(j*signs[j] for j in range(n))
            bound = n*(n-1)//2
            check(abs(a) <= n and abs(b) <= bound, "代表列组合的界错误")
            for x, y in product(range(-2, 3), repeat=2):
                lhs = sum(abs(x+i*y) for i in range(n))
                check(lhs <= n*abs(x)+bound*abs(y), "对偶支撑函数界错误")
                total += 1
    return total


def main():
    print("反演、目标重建与补集方向", sum(anchor_tests(d) for d in (2, 3)))
    print("偏序链与角度界", chain_tests())
    print("平移源点与差分", shifted_rows())
    print("交叉经验分布的有序行对与二阶矩", product_expectation())
    print("同库排名和分母", ranked_sites())
    print("整数格胞投影", integer_cells())
    print("代表列、对偶不等式与限制反例", column_tests())


if __name__ == "__main__":
    main()
