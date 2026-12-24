"""双缺口的列内插、平行切线、双门槛与有序参考锥的整数及有理数核验。"""

from fractions import Fraction as F
from itertools import combinations, product
from math import prod


def interpolate():
    # 投影幂曲线的基系数用重心插值公式精确计算，包含组序反向的情形。
    b = 2**24
    tests = 0
    for m in range(3, 10):
        for gap in range(m + 1):
            x = [b**(j+1) if j < gap else b**(j+6) for j in range(m)]
            for c in range(2, 6):
                z = b**(gap+c)
                lam = [prod(F(z-v, u-v) for v in x if v != u) for u in x]
                for j in range(m):
                    assert sum(l*u**j for l, u in zip(lam, x)) == z**j
                for i in range(m):
                    if i < gap:
                        leading = F(z**(gap-1), x[i]**i * prod(x[i+1:gap]))
                    else:
                        leading = F(z**gap * prod(x[gap:i]), x[i]**i)
                    assert abs(abs(lam[i])/leading-1) <= F(10*m, b)
                    tests += 1
    return tests


def verify_tangents():
    # 两平面方向可任意接近平行。用参数曲线 (t^q,t^p) 检验平行与非零曲率。
    count = 0
    for a in range(2, 9):
        for b in range(1, a):
            for shear in (0, 1, 10**25):
                for den1, den2 in ((2, 7), (-3, 8), (5, -9)):
                    for t in (1, 3, 7):
                        x, y = t**b, t**a
                        u, v = b*t**(b-1), a*t**(a-1)
                        du, dv = (0 if b == 1 else b*(b-1)*t**(b-2)), a*(a-1)*t**(a-2)
                        tangents = []
                        for j, scale in enumerate((den1, den2)):
                            point = (F(2*x+shear*3*y, scale)+j, F(3*y, scale)-j)
                            X = scale * ((point[0]-j) - shear*(point[1]+j)) / 2
                            Y = scale * (point[1]+j)/3
                            assert Y**b == X**a
                            tangent = (F(2*u+shear*3*v, scale), F(3*v, scale))
                            acc = (F(2*du+shear*3*dv, scale), F(3*dv, scale))
                            assert tangent[0]*acc[1] != tangent[1]*acc[0]
                            tangents.append(tangent)
                            # 任意重数的幂，沿物理第一方向微分到余一次时，纵横梯度仍非零。
                            for mult in (1, 2, 3, 5):
                                first = -a * X**(a-1) * F(scale, 2)
                                assert first and prod(range(1, mult+1))*first**mult != 0
                        l, r = tangents
                        assert l[0]*r[1] == l[1]*r[0]
                        count += 1
    return count


def blocks(size, req):
    result = []
    pos = 0
    while pos < size:
        if not req[pos] and pos + 1 < size and not req[pos+1]:
            result.append([pos, pos+1])
            pos += 2
        else:
            result.append([pos])
            pos += 1
    return result


def layout(m, missing, bits):
    # 缺口按已出现的可见行数编号。0 和 m 表示两端。
    req = [[] for _ in range(m)]
    directions = {}
    for h, bit in zip(missing, bits):
        if h == 0 or (h < m and bit):
            req[h].append(-1)
            directions[h] = -1
        else:
            req[h-1].append(1)
            directions[h] = 1
    runs = blocks(m, req)
    assert all(len(b) == 1 or b[1] not in missing for b in runs)
    marked = sum(max(1, len(req[j[0]])) for j in runs)
    assert marked <= 2 + (m+1)//2
    return req, directions, runs, marked


def verify_double():
    total = multi = off = cubes = 0
    for m in range(3, 12):
        for missing in combinations(range(m+1), 2):
            orient = [((0,) if h in (0, m) else (0, 1)) for h in missing]
            for bits in product(*orient):
                req, directions, runs, marked = layout(m, missing, bits)
                total += 1
                multi += sum(len(q) == 2 for q in req)
                if m >= 6:
                    assert marked <= m-1
                vis = [j + sum(h <= j for h in missing) for j in range(m)]
                hidden = {h: h+i for i, h in enumerate(missing)}
                slopes = [0]
                for k in range(1, m+2):
                    # 把较快的一段放在指定一侧，保证整套三列比较同色。
                    large = any(0 < h < m and k == hidden[h] + (directions[h] == 1)
                                for h in missing)
                    slopes.append(slopes[-1] + (500 if large else 1))
                def value(i, x):
                    return slopes[i]*x + 5*i
                refs = {}
                gaps = {}
                args = []
                for t, run in enumerate(runs):
                    j = run[0]
                    a = t*20 + 10
                    if len(run) == 2:
                        refs[vis[j]] = a-4
                        refs[vis[j+1]] = a+4
                        args.append((t, j, a, 0))
                    else:
                        refs[vis[j]] = a
                        for side in req[j] or [1]:
                            args.append((t, j, a+3*side, int(len(req[j]) == 2)))
                    if t:
                        gaps[j] = a-10
                for h in missing:
                    if h == 0:
                        refs[hidden[h]] = 1
                    if h == m:
                        refs[hidden[h]] = len(runs)*20
                inner = [h for h in missing if 0 < h < m]
                for sides in product((-2, 2), repeat=len(inner)):
                    cut = dict(gaps)
                    for h, shift in zip(inner, sides):
                        cut[h] += shift
                        refs[hidden[h]] = cut[h]
                    assert len(refs) == m+2
                    peak = [0]
                    for j in range(1, m):
                        x = cut[j] if j in cut else refs[vis[j]]-4
                        peak.append(peak[-1]+value(vis[j], x)-value(vis[j-1], x))
                    # 记录各行最大二进指数。每行和在最大项与标记数乘最大项之间。
                    logs = [max(56*(peak[j]-value(vis[j], a)+value(h, a))-half
                                for _, j, a, half in args) for h in range(m+2)]
                    for h, x in refs.items():
                        for i in range(m+2):
                            if i == h:
                                continue
                            diff = 56*(value(h, x)-value(i, x)) + logs[i]-logs[h]
                            assert diff >= (4*(m+2)*marked).bit_length()
                            off += 1
                    cubes += 1
    return total, multi, cubes, off


def two_thresholds():
    counts = [0, 0]
    for left, right, p, q in product(range(1, 9), range(1, 9), range(-18, -7), range(8, 19)):
        # 对数门槛取零。对应两份线性函数在指数上的乘积读数。
        if left*p+right*q >= 0:
            cut = (-6*left, 6*left)
            assert -7*left < cut[0] < -5*left
            assert -right < cut[1] < (q+1)*right
            counts[0] += 1
        else:
            cut = (-6*right, 6*right)
            assert (p-1)*left < cut[0] < left
            assert 5*right < cut[1] < 7*right
            counts[1] += 1
    return counts


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("请保留断言")
    print("投影内插比较、平行非平直曲线点对", interpolate(), verify_tangents())
    print("双缺口布局、双标记位置、参考角点、非对角比较", *verify_double())
    print("共同乘积预选的两种门槛顺序", *two_thresholds())
    print("仅检查有限样例和代数步骤，渐近论证见 1368–1378。")
