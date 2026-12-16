"""笔记 165 的整数核验，检查六扇区导航、整行保留和有限排序表上界。"""

from collections import Counter, defaultdict
from itertools import combinations
from random import Random


def check(ok, reason):
    if not ok:
        raise ArithmeticError(reason)


def square(p, q):
    return (p[0]-q[0])**2 + (p[1]-q[1])**2


def sector(p, q):
    # 扇区中线与正横轴夹角为六十度的整数倍。竖直边按逆时针方向归属。
    x, y = q[0]-p[0], q[1]-p[1]
    check(x or y, "扇区比较中有重合点")
    if x*x > 3*y*y:
        return 0 if x > 0 else 3
    if y > 0:
        return 1 if x > 0 else 2
    return 4 if x < 0 else 5


def yao(p, points):
    best = {}
    for q in points:
        if p != q:
            i = sector(p, q)
            item = (square(p, q), q)
            if i not in best or item < best[i]:
                best[i] = item
    return tuple(item[1] for item in best.values())


def draw_grid(m, r, copies, rng, stats):
    # 二次幂配奇步长，同时检查供下界转移的均匀性和度数。
    n = r*m
    labels = [(x, y) for x in range(1, n+1) for y in range(1, n+1)]
    degrees = Counter()
    lines = set()
    slopes = tuple(range(1, m//2+1, 2))
    for h in slopes:
        for x in range(1, n//2+1):
            for y in range(1, m+1):
                f = tuple((x+j*h, y+j*m) for j in range(r))
                check(f == tuple((a, b) for a, b in labels if a*m-b*h == x*m-y*h),
                      "奇步长模板线有额外点或遗漏点")
                degrees.update(f)
                lines.add(f)
    check(len(lines)*r == n*n*len(slopes)//2, "模板线总关联数不符")
    check(max(degrees.values()) <= len(slopes), "模板最大度过大")
    stats["完整网格的直线"] += len(lines)
    # 任选几个限制，验证几何映射本身，不用随机试验代替困难限制的存在定理。
    kept = [x for x in labels if rng.randrange(5) < 3]
    return [(x+4*n*i, y) for i in range(copies) for x, y in kept], slopes


def rank_gaps(m, r, copies, seed, stats, exhaustive=False):
    rng = Random(seed)
    grid, slopes = draw_grid(m, r, copies, rng, stats)
    unit = 1300
    scale = 100*m*unit
    # 全部坐标再乘同一小扰动分母，避免重合。这里直接逐项检查需要的严格不等式。
    fine = 10**9
    def jitter(x, y):
        return (x*fine+rng.randrange(-999, 1000), y*fine+rng.randrange(-999, 1000))
    offsets = [(unit, 0), (-unit, 0), (500, 1200), (500, -1200),
               (-500, 1200), (-500, -1200)]
    groups = {}
    for x, y in grid:
        x0, y0 = x*scale, y*scale
        nums = [(0, 0), *offsets, *([(1287, 208)]*(1+rng.randrange(3)))]
        groups[x, y] = tuple(jitter(x0+a, y0+b) for a, b in nums)
    b = 10**6*(1+max(x*x+y*y for x, y in grid))
    targets = {h: jitter(b*m*scale, -b*h*scale) for h in slopes}
    points = [p for group in groups.values() for p in group]+list(targets.values())
    check(len(points) == len(set(points)), "坐标扰动后有重合标签")
    stats["数据库点数之和"] += len(points)
    if exhaustive:
        for v in points:
            graph_row = yao(v, points)
            check(len(graph_row) <= 6, "出度超过六")
            for t in points:
                if v != t:
                    check(any(square(p, t) < square(v, t) for p in graph_row),
                          "六扇区图未满足严格导航")
                    stats["有序严格导航对"] += 1
    for x, g in groups.items():
        check(set(yao(g[0], points)) == set(g[1:7]), "六邻点有误")
        stats["六邻点源"] += 1
    for h, t in targets.items():
        ranges = defaultdict(list)
        dist = {p: square(p, t) for p in points}
        for x, g in groups.items():
            ranges[m*x[0]-h*x[1]].extend(g)
        for x, g in groups.items():
            order = sorted(g[:7], key=dist.get)
            check(order[0] == g[1] and dist[order[1]] < dist[g[0]], "头两名或原地排名错误")
            same = set(ranges[m*x[0]-h*x[1]])
            aux = {p for y, q in groups.items() if q[0] in same for p in q[7:]}
            shell = {p for p in points if dist[g[1]] <= dist[p] < dist[order[1]]}
            full = {p for p in points if dist[g[1]] <= dist[p] < dist[g[0]]}
            check(aux <= shell <= full <= same, "半开壳的三层包含失败")
            check(not (set(targets.values()) & full), "库内目标成为捷径标签")
            stats["壳包含关系"] += 1
            stats["有效辅助点"] += len(aux)
            if exhaustive:
                # 在少量样本上独立计算经验排名，核对命中与唯一最优的等价。
                for size in (1, 3, len(points)//2):
                    sub = rng.sample(points, size)
                    ranks = [sum(dist[p] < dist[v] for p in sub) for v in order]
                    check((ranks[0] < min(ranks[1:])) == bool(shell.intersection(sub)),
                          "壳命中与唯一优胜不等价")
                    stats["经验排名"] += 1


def intervals(stats):
    for n in range(1, 42):
        for a in range(1, n+1):
            b = max(1, a//2)
            check(3*b >= a, "抽样块过短")
            for start, end in combinations(range(n+1), 2):
                if end-start >= a:
                    first = (start+b-1)//b*b
                    check(first+b <= end, "长区间中没有完整分块")
                    stats["排序表区间"] += 1


def main():
    stats = Counter()
    intervals(stats)
    rank_gaps(4, 2, 1, 165, stats, True)
    rank_gaps(8, 2, 2, 6165, stats)
    print("导航排名整数核验通过")
    for label, value in sorted(stats.items()):
        print(label, value)


if __name__ == "__main__":
    main()
