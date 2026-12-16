"""笔记 248–250。用整数距离和有理数导数核对间隔、首处分歧和复根分段。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations
from random import Random

from verify_local_cuttings import check
from verify_edge_clearance import level, branch, power


def normalization(stats):
    # 在 [0,1/2] 中，坐标为 1,x,x²,x³，参数为四者之和。
    # 三个非常数坐标的参数导数依次递减、递增、递增。
    for m in (4, 7, 12, 21, 36):
        keys = [F(i, 2*m) for i in range(m+1)]
        table = []
        for x in keys:
            t = 1+x+x*x+x**3
            dt = 1+2*x+3*x*x
            v = (1/dt, 2*x/dt, 3*x*x/dt)
            bias = -v[0]+v[1]+v[2]
            f, g = [F(-1)], [bias]
            for i, a in enumerate(keys):
                # 三次项各异，每个整数标号均有一个严格胜出位置。
                c = F(1, 16+i)
                coeff = (-a*a/2-c*a**3, a+3*c*a*a, -F(1, 2)-3*c*a, c)
                check(max(map(abs, coeff)) <= 1, "基坐标系数溢出")
                f.append(-(x-a)**2/2+c*(x-a)**3)
                g.append(bias+sum(y*z for y, z in zip(coeff[1:], v)))
            check(max(f)-min(f) == 1, "样本归一化宽度失配")
            if table:
                check(all(z >= y for y, z in zip(table[-1][2], g)), "共同修正后导数未单调")
            table.append((t, f, g))
        for k in range(1, min(m, 8)):
            seq = []
            for t, f, g in table:
                ids = sorted(range(len(f)), key=lambda i: -f[i])
                group = frozenset(ids[:k])
                gap = f[ids[k-1]]-f[ids[k]]
                if gap:
                    seq.append((t, group, gap, sum(g[i] for i in group)))
            for (t, a, gap, slope), (u, b, other, end) in combinations(seq, 2):
                if a == b:
                    continue
                swaps = len(a-b)
                check(swaps*(gap+other) <= (u-t)*(end-slope), "多项替换间隔超额")
                stats["多项式间隔对"] += 1
                stats["跨越的替换项"] += swaps
            check(not seq or seq[-1][-1]-seq[0][-1] <= 4*k, "导数变化总额过大")


def distance(v, w):
    return (v[0]-w[0])**2+(v[1]-w[1])**2


def navigation(stats):
    for s in range(2, 10):
        for t in (2, 3, 4, 7, 12):
            spine = [(8*t*j, 2*t) for j in range(s)]
            groups = [[(8*t*j+2*i-t+1, 0) for i in range(t)] for j in range(s)]
            goals = [p for row in groups for p in row]
            hood = {}
            for j in range(s):
                candidates = spine[max(0, j-1):j+2]+groups[j]
                for p in groups[j]+[spine[j]]:
                    hood[p] = candidates
            for p, candidates in hood.items():
                for z in hood:
                    if p != z:
                        check(any(distance(u, z) < distance(p, z) for u in candidates),
                              "严格导航失败")
                        stats["有序源目标"] += 1
            paths = []
            for j, target in enumerate(goals):
                x = spine[0]
                steps = []
                while x != target:
                    ranks = sorted((distance(v, target), v) for v in hood[x])
                    gap = ranks[1][0]-ranks[0][0]
                    spread = ranks[-1][0]-ranks[0][0]
                    check(32*t*t*gap >= spread > 0, "严格相对间隔过小")
                    if x != spine[j//t]:
                        check(24*gap >= spread, "主链上的间隔过小")
                    # 巨大公共偏置不影响决策，差分扰动不足一半间隔。
                    _, y = min((4*d+10**9+gap*(i % 2), v) for i, (d, v) in enumerate(ranks))
                    check(y == ranks[0][1], "有限扰动下的首名改变")
                    steps.append((x, y))
                    x = y
                    check(len(steps) <= s, "出现意外绕行")
                    stats["沿路径比较"] += 1
                check(len(steps) == j//t+1, "路径长度失配")
                paths.append(steps)
            first = []
            for p, q in zip(paths, paths[1:]):
                for (v, a), (u, b) in zip(p, q):
                    if a != b:
                        check(v == u, "首处分歧没有同一状态")
                        first.append(v)
                        break
            check(set(first) == set(spine) and len(first) == s*t-1, "首处分歧下界未达到")
            stats["相邻首处分歧"] += len(first)


def roots(stats):
    rng = Random(250)
    for _ in range(80):
        sites = [(F(rng.randrange(-16, 17))*power(rng.randrange(-8, 9)),
                  F(rng.randrange(0, 9))*power(rng.randrange(-16, 10))) for _ in range(20)]
        xs = sorted({x for x, _ in sites} | {F(-9000), F(9000)})
        charged = Counter()
        imaginary = Counter()
        for left, right in zip(xs, xs[1:]):
            half = (right-left)/2
            scales = set()
            for i, (x, y) in enumerate(sites):
                if x > left:
                    continue
                d2 = (left-x)**2+y*y
                if not 0 < d2 < half*half:
                    continue
                k = level(d2)//2
                if k in scales:
                    continue
                scales.add(k)
                if 4*(left-x)**2 >= d2:
                    charged[branch(x, left)] += 1
                else:
                    imaginary[i] += 1
            cuts = sorted({F(0), half} | {min(half, power(j)) for k in scales for j in (k, k+1)})
            for a, b in zip(cuts, cuts[1:]):
                if b <= 2*a:
                    stats["短比例段"] += 1
                    continue
                stats["长比例段"] += 1
                for x, y in sites:
                    d2 = (left-x)**2+y*y
                    check(d2 <= a*a or d2 >= b*b, "长段内部仍有根尺度")
                    if x > left:
                        check(d2 >= 4*b*b, "右根的余项分母过小")
                    stats["长段根检查"] += 1
        check(max(charged.values(), default=0) <= 48, "复根在同一分岔重复过多")
        check(max(imaginary.values(), default=0) <= 1, "单根在虚部情形重复计费")
        stats["虚部单次计费"] += sum(imaginary.values())
    # 如果 ρ≤s⁴，ρ/s² 的二阶导数绝对值至多六，逐项算有理边界。
    for k in range(160):
        for j in range(k//4+1):
            rho, s = power(-k), power(-j)
            check(2*rho/s**3 <= 2 and 6*rho/s**4 <= 6, "平方根换元失去一致导数界")
            stats["导数换元"] += 1


if __name__ == "__main__":
    result = Counter()
    normalization(result)
    navigation(result)
    roots(result)
    print("包络稳定性与导航的精确核验通过")
    for name, count in result.items():
        print(f"{name} {count:,}")
