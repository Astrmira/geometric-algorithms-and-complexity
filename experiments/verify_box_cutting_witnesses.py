"""笔记 234–235，顶点盒、鞍面小盒、指定重数及相对精度的精确核验。"""

from collections import Counter
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations, combinations_with_replacement, product

from verify_local_cuttings import check


def add(a, b):
    return tuple(x+y for x, y in zip(a, b))


def sub(a, b):
    return tuple(x-y for x, y in zip(a, b))


def side(a, b, p):
    return (b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])


def polygon(points):
    def chain(seq):
        result = []
        for p in seq:
            while len(result) >= 2 and side(result[-2], result[-1], p) <= 0:
                result.pop()
            result.append(p)
        return result
    seq = sorted(set(points))
    if len(seq) < 2:
        return tuple(seq)
    return tuple(chain(seq)[:-1]+chain(reversed(seq))[:-1])


def inside(poly, p):
    if len(poly) == 1:
        return poly[0] == p
    if len(poly) == 2:
        a, b = poly
        return side(a, b, p) == 0 and all(min(x, y) <= z <= max(x, y) for x, y, z in zip(a, b, p))
    return all(side(poly[i-1], a, p) >= 0 for i, a in enumerate(poly))


def area(poly):
    return F(sum(side((0, 0), poly[i-1], p) for i, p in enumerate(poly)), 2)


def inner_area(poly, step):
    if len(poly) < 3:
        return F(0)
    # 用边法向量写重心坐标，每道内移量只取一次最大值。
    lost = 0
    for i, a in enumerate(poly):
        u, v = sub(a, poly[i-1])
        lost += step*(max(0, u)+max(0, -v))
    total = area(poly)
    return total*max(0, 1-lost/(2*total))**2


def planar(counts):
    # 所有坐标以最细盒宽的一半为单位。位集分别记录闭外体、闭内体。
    probes = tuple(product(range(9), repeat=2))
    full = (1 << len(probes))-1

    @lru_cache(None)
    def mask(poly):
        return sum(1 << i for i, p in enumerate(probes) if inside(poly, p))

    levels = {}
    for q in (1, 2, 4):
        step = 8//q
        corners = tuple(product((0, step), repeat=2))
        indices = tuple(product(range(q), repeat=2))
        for key in combinations_with_replacement(indices, 3):
            bases = tuple((step*x, step*y) for x, y in key)
            boxes = tuple(tuple(add(p, w) for w in corners) for p in bases)
            outer = polygon(p for box in boxes for p in box)
            all_core = full
            for chosen in product(*boxes):
                all_core &= mask(polygon(chosen))
                counts["平面独立角选择"] += 1
            common = full
            for w in corners:
                common &= mask(polygon(add(p, w) for p in bases))
            check(common == all_core, "平面独立选角和共同平移产生了不同的内体")
            check(common == sum(1 << i for i, p in enumerate(probes)
                                if all(inside(outer, add(p, u)) for u in product((-step, step), repeat=2))),
                  "最大范数内缩与共同平移不符")
            delta = area(outer)-inner_area(polygon(bases), step)
            check(0 <= delta <= 4*step*8, "平面内外面积差超界")
            outmask = mask(outer)
            check(common & outmask == common, "共同内体超出闭外体")
            if q > 1:
                parent = tuple(sorted((i//2, j//2) for i, j in key))
                old, big = levels[q//2, parent]
                check(old & common == old and big | outmask == big, "二进父子包含错误")
                counts["父子包含"] += 1
            levels[q, key] = common, outmask
            counts["二维候选"] += 1


def det(a, b, c):
    return (a[0]*(b[1]*c[2]-b[2]*c[1])
            - a[1]*(b[0]*c[2]-b[2]*c[0])
            + a[2]*(b[0]*c[1]-b[1]*c[0]))


def tetra_mask(t, pts):
    a, b, c, d = t
    u, v, w = sub(b, a), sub(c, a), sub(d, a)
    vol = det(u, v, w)
    check(vol > 0, "所选三维坐标没有保持正体积")
    mask = 0
    for i, p in enumerate(pts):
        x = sub(p, a)
        r, s, h = det(x, v, w), det(u, x, w), det(u, v, x)
        if min(r, s, h, vol-r-s-h) >= 0:
            mask |= 1 << i
    return mask


def spatial(counts):
    corners = tuple(product((0, 1), repeat=3))
    for size in (6, 9, 13):
        bases = ((0, 0, 0), (size, 0, 0), (0, size, 0), (0, 0, size))
        pts = tuple(product((0, 1, 2, size-2), repeat=3))
        boxes = tuple([add(p, w) for w in corners] for p in bases)
        common = (1 << len(pts))-1
        for chosen in product(*boxes):
            common &= tetra_mask(chosen, pts)
            counts["空间独立角选择"] += 1
        shifted = (1 << len(pts))-1
        for w in corners:
            shifted &= tetra_mask([add(p, w) for p in bases], pts)
        direct = sum(1 << i for i, p in enumerate(pts) if min(p) >= 1 and sum(p) <= size)
        check(common == shifted == direct, "空间共同内体公式错误")


def saddle(counts):
    for d in (2, 3, 4, 5, 8, 11, 16):
        rho = F(1, 8*d)
        eta = F(1, 1000*d**4)
        radius = eta/100
        volume = (2*radius)**3
        mesh = 1
        while mesh*volume < 12*d*d:
            mesh *= 2
        pts = {}
        for i, j in product(range(d), repeat=2):
            u = (i+F(1, 2)+rho*j)/d
            v = (j+F(1, 2)-rho*i)/d
            check(all(radius < t < 1-radius for t in (u, v, u*v)), "小盒超出测试立方体")
            pts[i, j] = u, v
        for (i, j), (k, l) in combinations(pts, 2):
            u, v = pts[i, j]
            x, y = pts[k, l]
            du = abs(x-u)-2*radius
            dv = abs(y-v)-2*radius
            check(min(du, dv) > F(1, 16*d*d) and max(du, dv) > F(1, 2*d), "小盒横纵差不够")
            if (x-u)*(y-v) < 0:
                s, t, p, q = i, k, u, x
            else:
                s, t, p, q = j, l, v, y
            check(s != t, "应计的阻挡方向为空")
            # 离两个端点最近的两条分隔线控制整段上所有穿越的相对位置。
            a, b = sorted((p, q))
            gap = min(F(min(s, t)+1, d)-a, b-F(max(s, t), d))-radius
            check(gap > F(1, 4*d) and gap*du*dv/2-3*radius > eta, "有限小盒可能漏掉阻挡")
            counts["小盒点对"] += 1
        for k in range(2*d+1):
            bound = F(d*d, 1)/((k+1)**2+F(6, mesh)/volume)
            value = (bound.numerator+bound.denominator-1)//bound.denominator
            check(value == (d*d+(k+1)**2-1)//(k+1)**2, "对偶下界取整损失")
            counts["有限层预算"] += 1


def log_ceiling(x):
    # 对本题 x 至少为二。二进对数向上取整给出自然对数的有理上界。
    m = 1
    power = 0
    while m < x:
        m *= 2
        power += 1
    return power


def ceil_root(x, d):
    lo, hi = 0, 1
    while hi**d < x:
        hi *= 2
    while lo+1 < hi:
        mid = (lo+hi)//2
        if mid**d < x:
            lo = mid
        else:
            hi = mid
    return hi


def cover_prices(counts):
    # 只核对从指定份数到最终重数的代数步骤。常数作为变量输入。
    for d, total, factor in product(range(2, 7), (F(1), F(3, 2), F(19, 4), F(12), F(193)), (1, 3, 17)):
        pivot = total**(d-1)
        budgets = {1, 2, 8, 20, 1000, max(1, int(pivot)-1), int(pivot), int(pivot)+1, int(7*pivot)}
        for q in budgets:
            large = pivot >= q
            if large:
                ell = log_ceiling(2+pivot/q)
                extra = ceil_root(q*ell, 2)+ell
            else:
                extra = ceil_root((q*total)**(d-1), 2*d)
            raw = total*(q+16*(factor+1)**2*extra)
            n = (raw.numerator+raw.denominator-1)//raw.denominator
            k = n/total
            if large:
                check((k-q)**2 >= factor**2*k*log_ceiling(2+pivot/k), "过渡分支重数不足")
                counts["过渡重数"] += 1
            else:
                check((k-q)**(2*d) >= factor**(2*d)*n**(d-1), "高精度分支重数不足")
                counts["高精度重数"] += 1

        for zeta in (F(1, 2), F(1, 3), F(1, 8), F(1, 37), F(1, 256)):
            u = zeta*zeta*pivot
            if u >= 1:
                raw = total*log_ceiling(2+u)/(zeta*zeta)
            else:
                raw = F(ceil_root((total/zeta)**(2*d), d+1))
            raw *= 16*(factor+1)**2
            n = (raw.numerator+raw.denominator-1)//raw.denominator
            k = n/total
            if u >= 1:
                check(k*zeta**2 >= factor**2*log_ceiling(2+pivot/k), "等权覆盖过渡分支错误")
            else:
                check((k*zeta)**(2*d) >= factor**(2*d)*n**(d-1), "等权覆盖高精度分支错误")
            counts["等权精度"] += 1


def main():
    counts = Counter()
    planar(counts)
    spatial(counts)
    saddle(counts)
    cover_prices(counts)
    print("顶点盒、有限层下界及覆盖重数换算核验通过")
    print("，".join(f"{key} {n}" for key, n in sorted(counts.items())))


if __name__ == "__main__":
    main()
