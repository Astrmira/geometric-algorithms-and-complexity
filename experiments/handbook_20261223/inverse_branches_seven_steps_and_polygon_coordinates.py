"""核对逆分支、端点匹配、三步路取样及七步闭合的有理坐标。"""

from fractions import Fraction as F
from itertools import permutations, product


def inverse_cases():
    # 关系式 (v-u²-z)⁴=0 含重根。反向近似值用于选分支。
    trials = 0
    for z, u, a, b in product(range(-2, 3), range(-4, 5), range(-2, 3), range(-2, 3)):
        if not u:
            continue
        target = F(u)+F(a, 100)
        v = target*target+z
        guess = F(u)+F(b, 100)
        assert (v-target*target-z)**4 == 0
        assert abs(guess-target) < abs(guess+target)
        assert abs(target-u) <= abs(v-u*u-z)/abs(u)
        assert (2*target)*F(1, 2*target) == 1
        trials += 1
    return trials


def matching():
    choices = list(product(range(3), range(4)))
    for mask in range(1 << len(choices)):
        edges = [pair for j, pair in enumerate(choices) if mask >> j & 1]
        left, right = set(), set()
        for i, j in edges:
            if i not in left and j not in right:
                left.add(i)
                right.add(j)
        assert len(left) == len(right)
        assert all(i in left or j in right for i, j in edges)
    return 1 << len(choices)


def tail_selection():
    # 每个中间端点有一至三条尾路。逐边核对各种成功子集大小。
    total = 0
    for sizes in product(range(1, 4), repeat=4):
        a, b, c, d = sizes
        for l, r in product(range(2), repeat=2):
            options = list(product(range((a,b)[l]), range((c,d)[r])))
            nums = [0, 0]
            for ends in product(range(a), range(b), range(c), range(d)):
                nums[1] += 1
                nums[0] += int((ends[l], ends[2+r]) == options[0])
            assert F(*nums) == F(1, len(options))
            # 一条边上每个指定尾路对，恰按同一系数计入期望。
            for h in range(len(options)+1):
                assert F(h*nums[0], nums[1]) >= F(h, max(sizes)**2)
                total += 1
    return total


def line(p, q):
    x, y = p
    z, w = q
    s = (y-w)/(x-z)
    return s, y-s*x


def meet(i, j):
    s, b = i
    t, c = j
    x = (c-b)/(s-t)
    return x, s*x+b


def at(i, x):
    return x, i[0]*x+i[1]


def through(p, s):
    return s, p[1]-s*p[0]


def reconstruct():
    # 七步以行开始、点结束。最后一条边接回起始行，外围路长可变。
    total = 0
    for n in range(4, 13):
        for xs in permutations(range(4)):
            order = list(xs)+list(range(4, n))
            pts = [(F(x-3, n), F(x*x-7*x+1, n*n)) for x in order]
            rows = [line(pts[k-1], pts[k]) for k in range(n)]
            p1, p3, p5, p7 = pts[:4]
            i0, i2, i4, i6 = rows[:4]
            # 从 p7 的两个坐标和外围路上每个顶点的第一坐标恢复 i0。
            current = p7
            for k in range(4, n):
                recovered = through(current, rows[k][0])
                assert recovered == rows[k]
                current = at(recovered, pts[k][0])
            assert through(current, i0[0]) == i0
            for left, right in product((0, 1), repeat=2):
                center = at(i4, p3[0])
                if left:
                    row2 = through(center, i2[0])
                    first = meet(i0, row2)
                else:
                    first = at(i0, p1[0])
                    row2 = line(first, center)
                if right:
                    third = at(i4, p5[0])
                    row6 = line(third, p7)
                else:
                    row6 = through(p7, i6[0])
                    third = meet(i4, row6)
                assert (first, row2, center, third, row6) == (p1, i2, p3, p5, i6)
                total += 1
            # 每条边细分后，插入点两侧使用同一割线。
            for k in range(n):
                mid = tuple((x+y)/2 for x,y in zip(pts[k-1],pts[k]))
                assert line(mid, pts[k]) == rows[k] == line(pts[k-1],mid)
    return total


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    print("重根关系的分支选择", inverse_cases())
    print("极大匹配覆盖端点对", matching())
    print("两侧独立选尾路的计数", tail_selection())
    print("七步路四种坐标恢复", reconstruct())


if __name__ == "__main__":
    main()
