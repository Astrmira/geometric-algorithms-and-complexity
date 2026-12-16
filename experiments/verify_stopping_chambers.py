"""精确复算笔记 186 的旧壁扣项、按腔室停止和笔记 187 的可调网格。"""

from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import product
from math import comb
from random import Random

from verify_chamber_derivatives import bitset, centered, check, submasks


def arrangements(d, n, seed):
    # 在标准单形内使用完整截面。窗口外可用大单形补足，本次只收取完全在窗口内的腔室。
    signs, cells = centered(d, n, seed)
    vertices = {v: bitset(i for i in v if i < n) for v in signs}
    real = {vertices[v] for v in signs if v[-1] < n}
    check(real, "观察窗内没有真交点")
    regions = {}
    for mask in range(1 << n):
        fam = defaultdict(set)
        for sig, points in cells.items():
            code = bitset(i for i in range(n) if sig[i] > 0)
            fam[mask & code].update(points)
        regions[mask] = {}
        for code, points in fam.items():
            touched = {vertices[v] for v in points if v[-1] < n}
            outside = any(v[-1] >= n for v in points)
            cuts = defaultdict(int)
            if not outside:
                for v in touched:
                    for j in [0, *submasks(v & ~mask)]:
                        cuts[j] |= v & mask
                check(all(d == j.bit_count() or sides.bit_count() > d-j.bit_count()
                          for j, sides in cuts.items()), "有界截面的侧面计数不符")
            regions[mask][code] = (outside, touched, dict(cuts))
    return real, regions


def level_counts(touched, mask):
    # 同一个顶点可碰许多旧腔室。只能在并集中按已选标签数算一次。
    return Counter((v & mask).bit_count() for v in touched)


def audit(d, n, old, active, regions, totals):
    k = n-old.bit_count()
    possible = [0, *submasks(((1 << n)-1) ^ old)]
    states = {}
    initial = set().union(*(regions[old][c][1] for c in active))
    v0 = level_counts(initial, old)
    for new in possible:
        mask = old | new
        removed = 0
        residual = set()
        f, walls, costs = Counter(), Counter(), Counter()
        for code, (outside, touched, cuts) in regions[mask].items():
            if (old & code) not in active:
                continue
            if outside:
                residual.update(touched)
                continue
            for j, facets in cuts.items():
                a = d - j.bit_count()
                check(not (j & mask), "排除标签进入了样本")
                f[a] += 1
                walls[a] += (facets & old).bit_count()
                removed += int(a == 0)
            for v in touched:
                costs[d-(v & mask).bit_count()] += 1
        check(residual <= initial, "已停止的区域又被激活")
        v1 = level_counts(residual, mask)
        check(v1[0] + removed <= v0[0], "零项覆盖重复")
        states[new] = f, walls, costs, removed, v1
        totals["旧域与新样本"] += 1
        totals["已停的零项"] += removed
        totals["旧侧面"] += sum(walls.values())

    for q in (F(1, 5), F(1, 2)):
        theta = F(1, 7)
        lim = 2
        val, deriv, oldwalls = Counter(), Counter(), Counter()
        stopped, mixed, payment, mass = 0, 0, 0, 0
        for new, (f, walls, costs, removed, v1) in states.items():
            b = new.bit_count()
            w = q**b * (1-q)**(k-b)
            mass += w
            stopped += w*removed
            mixed += w*sum((theta/q)**a * v1[a] for a in range(1, d+1))
            payment += w*sum(F(costs[s], lim**s) for s in range(d+1))
            for a in range(d+1):
                # 排除名单在归一化期望中要除去未选概率，再对新标签的共同概率求导。
                e = k-d+a
                if not f[a]:
                    continue
                z = w / (1-q)**(d-a)
                val[a] += f[a]*z
                deriv[a] += f[a]*z*(b-q*e)/(1-q)
                oldwalls[a] += walls[a]*z
        check(mass == 1, "条件样本的总质量不为一")
        check(stopped == (1-q)**d * val[0], "停止后没有正确补回排除名单")
        for a in range(d+1):
            cap = comb(d, a) * sum(v0[b]*q**(a-b) for b in range(a+1))
            check(val[a] <= cap, "带旧标签的各维上界不符")
            if not a:
                continue
            bound = a*2**a*comb(d, a) * sum(v0[b]*q**(a-b) for b in range(1, a+1))
            check(oldwalls[a] <= bound, "旧壁到真交点的重数上界不符")
            before = (a+1)*val[a]-q*(d-a+1)*val[a-1]
            check(deriv[a] >= before-oldwalls[a], "指定旧域的导数不等式失败")
            totals["旧壁不可省"] += int(deriv[a] < before)
            totals["条件导数"] += 1
        budget = ((1+theta)**d-1)*v0[0]
        budget += (1+theta)**d * sum((theta/q)**b*v0[b] for b in range(1, d+1))
        check(mixed <= budget, "跨轮正次数的质量转移上界不符")
        cap = 2**d * sum(v0[b]*sum(comb(d-b, s)*q**(d-b-s)*F(1, lim**s)
                                    for s in range(d-b+1)) for b in range(d+1))
        check(payment <= cap, "补切的条件费用超出顶点账目")
        totals["质量转移及补切"] += 1


def check_domains(totals):
    rng = Random(3319)
    for d in (2, 3, 4):
        n = d+4
        real, regions = arrangements(d, n, 5567+d)
        for old, faces in regions.items():
            if old.bit_count() > n-1:
                continue
            # 逐一留全部未停止腔室或一个预先指定的非连通子集。
            exterior = {x for x in faces if faces[x][0]}
            ok = set().union(*(faces[x][1] for x in faces))
            check(real == ok, "真顶点没有被旧腔室闭包覆盖")
            audit(d, n, old, exterior, regions, totals)
            if old.bit_count() in (d, d+1):
                choice = {x for x in faces if rng.randrange(3) == 0}
                if choice:
                    audit(d, n, old, choice, regions, totals)


def grid(d, n, totals):
    # 不同方向的位数不同，所有间隙由有理数直接复核。只有第一组截掉条带外的网格点。
    coords = [[j + F(j, (200*n)**(i+1)) for j in range(1, n+1)] for i in range(d)]
    diff = {}
    for index in product(range(n), repeat=d):
        pt = tuple(coords[i][j] for i, j in enumerate(index))
        gap = pt[-1] - F(n, 4) - sum(pt[:-1])/(4*d)
        check(gap and gap not in diff, "网格间隙重合")
        diff[gap] = pt
    ordered = sorted(x for x in diff if x > 0)
    limit = (n//4)*n**(d-1)
    check(len(ordered) > limit, "正差个数不足")
    for m in sorted({1, n-1, n, n**(d-1), limit//2, limit-1, limit}):
        w = (ordered[m-1]+ordered[m])/2
        check(w <= 3 + F(m, n**(d-1)), "所选条带太宽")
        eta = (w-ordered[m-1])/(2*d*n)
        links = Counter()
        count = 0
        for gap, pt in diff.items():
            edge = gap >= 0 and gap + eta*sum(pt[1:-1]) <= w
            check(edge == (0 < gap < w), "单形没有严格保持横截")
            if edge:
                count += 1
                for j in range(d):
                    links[j, pt[:j]+pt[j+1:]] += 1
        check(count == m, "没有准确得到目标边数")
        check(max(links.values()) <= 1+5*d*w, "固定其余各部后的选择过多")
        totals["规定边数的网格"] += 1
        totals["网格横截"] += len(diff)
        totals["固定一组邻接标签"] += len(links)


def main():
    totals = Counter()
    check_domains(totals)
    for d, n in ((2, 16), (3, 12), (4, 8)):
        grid(d, n, totals)
    check(totals["旧壁不可省"] and totals["已停的零项"], "样例未触及旧壁扣项或真实覆盖")
    print("按腔室停止及可调网格的精确检查通过")
    print("，".join(f"{k} {totals[k]}" for k in sorted(totals)))


if __name__ == "__main__":
    main()
