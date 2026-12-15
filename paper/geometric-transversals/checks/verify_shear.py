"""独立整数核验第十一章圆形纤维的切向错移构造，不需要第三方包。"""

from itertools import combinations


def require(ok, info):
    if not ok:
        raise ValueError(info)


def check(k, levels):
    n = 1 << k
    K, D = 8**k, 8**(2*k)
    B, L = 4096 * D**2, K // 64
    a = [1]
    for i in range(1, k + 1):
        a.append(a[-1] * (B if i in levels else 8))
    R = D * a[-1]
    # 长度同时乘 Q，方向保留一个独立的整分母。
    Q = 512 * R * D**2
    axes, shifts, units = [], [], []
    for t in range(n):
        axes.append(Q * sum(a[j] for j in range(k) if t >> j & 1))
        shifts.append((Q // R) * L * sum(a[j]**2 for j in range(k) if t >> j & 1))
        z = sum(8**j for j in range(k) if t >> j & 1)
        units.append((D**2 - z*z, 2*z*D, D**2 + z*z))
    require(len(set(units)) == n, "方向重复")
    for x, y, z in units:
        require(x*x + y*y == z*z, "方向长度并非一")
    for t, u in combinations(range(n), 2):
        d, w = axes[u] - axes[t], shifts[u] - shifts[t]
        require(0 < L*d*d < 2*R*Q*w < 4*L*d*d, ("剪切界", k, t, u))
    for p, t, u in combinations(range(n), 3):
        require((axes[t]-axes[p])*(shifts[u]-shifts[t]) !=
                (axes[u]-axes[t])*(shifts[t]-shifts[p]), ("三点共线", k, p, t, u))

    count = 0
    for i in levels:
        U = a[i]
        H = (K * 8**i)**2
        offset = U * (4*H-1) * (Q // (64*H))
        scale = U**2 * D**2
        for u in range(0, n, 1 << i):
            for w in range(0, n, 1 << (k-i)):
                vx, vy, den = units[w]
                for t, (axis, shift) in enumerate(zip(axes, shifts)):
                    dx = axes[u] + offset - axis
                    dy = shifts[u] - shift
                    axial = u <= t < u + (1 << i)
                    for s, (x, y, z) in enumerate(units):
                        # 直接计算距离平方，保留整个圆心项，避免使用正文的误差分解。
                        radius = R * Q * den * z
                        xx = dx * den * z
                        yy = scale * vx * z - R * Q * x * den
                        zz = scale * vy * z + dy * den * z - R * Q * y * den
                        power = radius**2 - xx**2 - yy**2 - zz**2
                        hit = axial and w <= s < w + (1 << (k-i))
                        require((power if hit else -power) * 1024 * H >
                                (Q * U * den * z)**2, ("幂号或余量错误", k, levels, i, u, w, s, t))
                        count += 1
    if len(levels) == k+1:
        for t in range(n):
            for r in range(1, k):
                start = (t >> r) << r
                for u in range(start, start + (1 << r)):
                    # 第零层每个纵向地址恰好一行。用三角不等式检验整个前缀块的半径。
                    bound = abs(axes[t]-axes[u]) + abs(shifts[t]-shifts[u]) + Q
                    require(bound <= 3 * a[r] * Q, ("近点计数", k, t, u))
            require(axes[t] + Q*a[k]//32 < offset, ("远点计数", k, t))
    return count


def main():
    total = 0
    for k in range(2, 7):
        if k == 6:
            sets = [tuple(range(k+1))]
        else:
            sets = [x for h in range(1, k+2) for x in combinations(range(k+1), h)]
        size = sum(check(k, levels) for levels in sets)
        require(size == sum(map(len, sets)) * 2**(3*k), k)
        total += size
        print("深度", k, "层子集数", len(sets), "核验的符号数", size)
    print("累计整数核验通过", total)


if __name__ == "__main__":
    main()
