"""笔记 323–325 的精确有限核验。统一坐标、两个预算、上下屋面及单元投影均用有理数。"""

from bisect import bisect_left, bisect_right
from collections import Counter
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations, product
from random import Random

from verify_local_cuttings import check


def all_nodes(size):
    """用叶编号的左闭右开区间表示节点。"""
    for depth in range(1, size.bit_length()):
        width = size >> depth
        for start in range(0, size, width):
            yield depth, start, start + width


def nested(c, other):
    return max(c[1], other[1]) < min(c[2], other[2])


class Example:
    def __init__(self, size, tops, delta, stats):
        self.n = size
        self.u = tops
        self.k = size.bit_length()-1
        self.delta = delta
        d = [F(1, 8)]
        for _ in range(self.k):
            d.append(delta*d[-1]/(4096*size*size))
        self.d = d
        self.e = [delta*x/(8*size) for x in d]
        self.rho = self.e[self.k-1]/(128*size)
        leaves = [F(1, 4)]
        for dist in d[:-1]:
            leaves = [x+v for x in leaves for v in (0, dist)]
        self.keys = leaves
        self.marks = [leaves[i*size//tops]+(i+1)*d[-1]/(8*(tops+1)) for i in range(tops)]
        self.order = [int(format(i, f"0{self.k}b")[::-1], 2) for i in range(size)]
        self.w = []
        self.row = {}
        self.windows = {}
        for c in all_nodes(size):
            h, a, b = c
            y = leaves[a]
            r = d[h-1]/2
            self.windows[c] = (y-r, y+r)
            check([i for i, z in enumerate(leaves) if abs(z-y) < r] == list(range(a, b)),
                  "开区间中的叶标号不对")
            check(sum(abs(z-y) < r for z in self.marks) >= (tops >> h), "节点中标记不足")
            check((self.roof(y-r/2)+self.roof(y+r/2))/2 <= self.roof(y)-2*self.e[h-1],
                  "屋面两端的均值不够低")
            center = self.roof(y) - self.e[h-1]
            sibling = a ^ (b-a)
            for i, t in enumerate(self.order):
                if sibling <= t < sibling+b-a:
                    self.w.append((i, c))
                    self.row[i, c] = (F(2*(i+1)), y, center)
                    check(self.g(t, y) < center < self.roof(y), "测试点未落在两层之间")
                    if not tops:
                        endpoints = (F(0), leaves[t]) if y < leaves[t] else (leaves[t], F(1))
                        check(self.interpolation(*endpoints, y) < center, "测试点碰到了抬起的底面")
        check(len(self.w) == size*self.k, "测试点数目不符")
        stats["有理数输入"] += 1
        stats["测试点"] += len(self.w)
        for c, other in combinations(self.windows, 2):
            a, b = self.windows[c]
            z, t = self.windows[other]
            check((max(a, z) < min(b, t)) == nested(c, other), "开区间与节点相交关系不符")
        breaks = sorted(leaves+self.marks+[F(1)])
        slopes = []
        for x in self.marks:
            y = breaks[bisect_right(breaks, x)]
            z = (x+y)/2
            check(self.interpolation(x, y, z) == self.roof(z), "上片第三点不在同一仿射片")
            slopes.append((self.roof(z)-self.roof(x))/(z-x))
        check(len(set(slopes)) == tops, "支撑斜率重复")

    @lru_cache(maxsize=None)
    def roof(self, y):
        value = -self.delta*sum(abs(y-x) for x in self.keys)/self.n
        if self.u:
            value -= self.delta*sum(abs(y-x) for x in self.marks)/self.u
        return value

    def g(self, t, y):
        key = self.keys[t]
        return self.roof(key)-abs(y-key)-self.rho

    def interpolation(self, a, b, y):
        return (self.roof(a)*(b-y)+self.roof(b)*(y-a))/(b-a)


def verify_floor(obj, stats):
    """对每片的顶点和折线截点检查线性不等式，包含过渡带。"""
    faces = []
    for i, t in enumerate(obj.order):
        y = obj.keys[t]
        a, b, c = [(z, obj.g(t, z)) for z in (F(0), y, F(1))]
        faces.extend([(a, a, b), (a, b, b), (b, b, c), (b, c, c)])
        if i:
            faces.extend([(p, q, a), (q, r, a), (r, a, b), (r, b, c)])
        p, q, r = a, b, c
    for tri in faces:
        for (u, z), (v, t) in combinations(tri, 2):
            points = {F(0), F(1)}
            if u != v:
                points.update((a-u)/(v-u) for a in obj.keys if min(u, v) <= a <= max(u, v))
            for w in points:
                top = obj.roof(u*(1-w)+v*w)
                mid = obj.roof(u)*(1-w)+obj.roof(v)*w
                bot = z*(1-w)+t*w
                check(bot < mid <= top and top-mid <= 32*obj.delta*(top-bot),
                      "底面三角形上的相对净空界错误")
                stats["逐片净空"] += 1


def verify_pairs(obj, stats):
    for left, right in combinations(obj.w, 2):
        i, c = left
        j, other = right
        if not nested(c, other):
            continue
        if c[0] > other[0]:
            left, right = right, left
            i, c = left
            j, other = right
        if c == other:
            index = next(t for t in range(i+1, j) if c[1] <= obj.order[t] < c[2])
        else:
            index = j
        x, y, z = obj.row[left]
        a, b, h = obj.row[right]
        wall = 2*(index+1)+(F(-1, 2) if i < index else F(1, 2))
        w = (wall-x)/(a-x)
        yh, zh = y+w*(b-y), z+w*(h-z)
        key = obj.order[index]
        check(0 < w < 1 and -1 < zh < obj.g(key, yh), "相同或嵌套节点之间没有下片阻挡")
        check(abs(yh-obj.keys[key]) < 2 and zh > obj.roof(obj.keys[key])-obj.rho-2,
              "线段在实际下片范围外通过")
        stats["同节点横截" if c == other else "嵌套横截"] += 1


def verify_intervals(obj, stats):
    """直接枚举单个开区间可能碰到的节点。当两端贴着标记时不收该标记。"""
    ends = sorted(set(obj.marks + [y for interval in obj.windows.values() for y in interval]))
    for a, b in combinations(ends, 2):
        price = bisect_left(obj.marks, b)-bisect_right(obj.marks, a)
        price = max(0, price)
        nodes = [c for c, (l, r) in obj.windows.items()
                 if a < r and l < b and (obj.u >> c[0]) > price]
        last, width = -1, 0
        for _, i, j in sorted(nodes, key=lambda c: c[2]):
            if i >= last:
                last, width = j, width+1
        check(width <= 2, "一条屋面交区间穿过三只不交的重窗口")
        stats["屋面交区间"] += 1


def verify_assignments(obj, stats):
    """枚举给一个凸块分配测试点的所有子表，独立恢复必要的阻挡主带。"""
    for mask in range(1 << len(obj.w)):
        given = [w for j, w in enumerate(obj.w) if mask >> j & 1]
        charged = set()
        for (i, c), (j, other) in combinations(given, 2):
            if not nested(c, other):
                continue
            if c == other:
                charged.add(next(h for h in range(i+1, j) if c[1] <= obj.order[h] < c[2]))
            else:
                charged.add(j if c[0] < other[0] else i)
        remaining = [(i, c) for i, c in given if i not in charged]
        unique = {c for _, c in remaining}
        check(all(not nested(a, b) for a, b in combinations(unique, 2)), "去掉收费时刻后节点嵌套")
        check(len(remaining)-len(unique) <= len(charged), "节点重复过多")
        stats["分配子表"] += 1

def verify_budgets(obj, stats):
    for a, b in product(range(obj.u+2), range(2*obj.n+2)):
        selected = [c for c in obj.windows if obj.u >> c[0] >= a+1]
        depth = max([0]+[c[0] for c in selected])
        check(sum((c[2]-c[1]) for c in selected) == obj.n*depth, "按上片预算截断后点数错误")
        # 顶点纵坐标列表中保留重复项，检验分点上的闭接触不算开隙内违规。
        low = [(2*(i+1)+dx, (obj.keys[t]-2, obj.keys[t], obj.keys[t]+2))
               for i, t in enumerate(obj.order) for dx in (-F(1, 2), F(1, 2))]
        if obj.n <= 4 and obj.u <= 9:
            top = [y for y in obj.marks for _ in range(3)]
            spacing = max(1, 1+(obj.u+a)//(a+1))*(b+1)
            for i in range(0, len(low), spacing):
                plates = low[i:i+spacing-1]
                marks = sorted(z for _, line in plates for z in line)
                knots = sorted({F(-3), F(3)} | set(top[a::a+1]) | set(marks[b::b+1]))
                for l, r in zip(knots, knots[1:]):
                    check(sum(l < y < r for y in top) <= a, "初始上片冲突超出")
                coarsen(obj, plates, knots, b, stats)
        stats["预算对"] += 1


def coarsen(obj, plates, original, b, stats):
    marks = sorted(z for _, line in plates for z in line)

    def weight(l, r):
        return bisect_left(marks, r)-bisect_right(marks, l)

    check(all(weight(l, r) <= b for l, r in zip(original, original[1:])), "传入开隙超标")
    knots = [original[0]]
    for i in range(1, len(original)-1):
        if weight(knots[-1], original[i+1]) > b:
            knots.append(original[i])
    knots.append(original[-1])
    check((len(knots)-2)*(b+1) <= 2*len(marks), "相邻计费失效")
    for i, (l, r) in enumerate(zip(knots, knots[1:])):
        check(weight(l, r) <= b, "删点后下片冲突超出")
        if i:
            check(weight(knots[i-1], r) > b, "仍有可删内点")
        for x in original:
            if l < x < r:
                check(obj.interpolation(l, r, x) <= obj.roof(x), "新弦伸出旧屋面")
        for _, line in plates:
            if any(l < y < r for y in line):
                continue
            for x in {max(l, line[0]), min(r, line[-1])}:
                if l <= x <= r and line[0] <= x <= line[-1]:
                    check(obj.roof(line[1])-obj.rho-abs(x-line[1]) <= obj.interpolation(l, r, x),
                          "没有顶点的板片越过弦")
        stats["开隙"] += 1
    if len(plates) > b:
        mid = len(plates)//2
        coarsen(obj, plates[:mid], knots, b, stats)
        coarsen(obj, plates[mid+1:], knots, b, stats)


def verify_two_nets(stats):
    """在有限对偶表和原空间中独立核对违规平面及顶点。"""
    rng = Random(324)
    for _ in range(3000):
        supports = [(rng.randint(-5, 5), rng.randint(-5, 5), rng.randint(-4, 4))
                    for _ in range(9)]
        points = [(rng.randint(-5, 5), rng.randint(-5, 5), rng.randint(-15, 15))
                  for _ in range(4)]
        counts = [[i for i, (a, b, c) in enumerate(supports) if z > a*x+b*y+c]
                  for x, y, z in points]
        limit = max(map(len, counts))
        crossed = set()
        for i, (a, b, c) in enumerate(supports):
            vals = [z-a*x-b*y-c for x, y, z in points]
            if min(vals) < 0 < max(vals):
                crossed.add(i)
        check(len(crossed) <= 4*limit, "顶点漏项之和不足")
        stats["对偶顶点表"] += 1
        a, b, c = supports[0]
        # 四个顶点上严格正的线性函数刻画一个开半空间。
        high = lambda q: q[2] > a*q[0]+b*q[1]+c
        for j in range(4):
            tri = points[:j]+points[j+1:]
            center = tuple(sum(q[h] for q in tri)/F(3) for h in range(3))
            check(not high(center) or any(map(high, tri)), "分隔半空间中缺少顶点")
            stats["原空间分隔"] += 1


def main():
    stats = Counter()
    for size, delta in product([2, 4, 8, 16, 32], [F(1, 64), F(1, 65536)]):
        obj = Example(size, 0, delta, stats)
        verify_floor(obj, stats)
        verify_pairs(obj, stats)
    for size in [2, 4, 8, 16]:
        for tops in sorted({1, 2, 3, 5, 9, size, 2*size+1, 4*size+3}):
            obj = Example(size, tops, F(1, 64), stats)
            verify_pairs(obj, stats)
            verify_intervals(obj, stats)
            verify_budgets(obj, stats)
            if size <= 4:
                verify_assignments(obj, stats)
    verify_two_nets(stats)
    print("相对净空、同一输入的两类预算及平面与顶点的对照核验通过。")
    for key, value in stats.items():
        print(key, value)


if __name__ == "__main__":
    main()
