"""用整数与有理数复核 1248–1255 的定向配对、分位数、斜截点和尺度替换。"""
from collections import Counter
from fractions import Fraction as Q
from itertools import combinations, product
from random import Random


def orient(a, b, c, d):
    """以齐次体积的另一个展开式检查支撑面。"""
    x, y, z = [s - t for s, t in zip(b, a)]
    u, v, w = [s - t for s, t in zip(c, a)]
    r, s, t = [s - t for s, t in zip(d, a)]
    return x * (v*t - w*s) - y * (u*t - w*r) + z * (u*s - v*r)


def mix(u, v, du, dv):
    assert du*dv < 0
    return tuple(Q(du*y-dv*x, du-dv) for x, y in zip(u, v))


def offsets(a, b, p):
    return tuple((p[i]-a[i])*(b[0]-a[0]) - (b[i]-a[i])*(p[0]-a[0]) for i in (1, 2))


def directed_count(left, right):
    """直接构造平衡点，并对每一次失败独立验算支撑平面。"""
    stats, faces = Counter(), Counter()
    for a, b in product(left, right):
        op = {w: offsets(a, b, w) for w in left+right if w not in (a, b)}
        assert all(y != 0 for y, _ in op.values())
        if len({op[v][0] > 0 for v in right if v != b}) != 2:
            stats['端点'] += 1
            continue
        valid, other = {}, {}
        for u, v in combinations(op, 2):
            y, z = op[u]
            h, k = op[v]
            assert y*k != z*h
            if y*h > 0:
                continue
            if y < 0:
                u, v, y, h, z, k = v, u, h, y, k, z
            key = (y*k-h*z) > 0
            (valid if u in left or v in left else other)[key] = (u, v)
        assert valid
        if len(valid) == 2:
            pair = [mix(u, v, op[u][0], op[v][0]) for u, v in valid.values()]
            (y, z), (h, k) = [offsets(a, b, t) for t in pair]
            assert y == h == 0 and z*k < 0
            hit = mix(*pair, z, k)
            assert offsets(a, b, hit) == (0, 0)
            assert (hit[0]-pair[0][0])*(hit[0]-pair[1][0]) <= 0
            stats['成功'] += 1
        elif len(set(valid) | set(other)) == 1:
            # 两点连边属于两个三角面，用独立的四点定向判据确认。
            count = sum(len({orient(a, b, v, w) > 0 for w in op if w != v}) == 1 for v in op)
            assert count == 2
            stats['边'] += 1
        else:
            c, d = other[not next(iter(valid))]
            assert c in right and d in right
            values = [orient(a, b, c, w) for w in left if w != a]
            assert min(values) > 0 or max(values) < 0
            faces[b, c] += 1
            stats['邻面'] += 1
    u, v = len(left), len(right)
    assert stats['端点'] <= 2*u and stats['边'] <= 3*(u+v)
    assert max(faces.values(), default=0) <= 2 and stats['邻面'] <= 2*v*(v-1)
    assert sum(stats.values()) == u*v
    return stats


def check_clouds():
    rng = Random(1255)
    counts = Counter()
    for u, v in [(6, 6), (12, 7), (20, 6), (27, 8), (9, 16)]:
        for i in range(27):
            data = []
            for x in range(u+v):
                t = x if x < u else x+10000
                if i == 0:
                    data.append((t, t*t, t**3))
                else:
                    data.append((t, rng.randrange(-10**9, 10**9), rng.randrange(-10**9, 10**9)))
            counts.update(directed_count(data[:u], data[u:]))
            counts.update(directed_count(data[u:], data[:u]))
    assert all(counts[k] for k in ('成功', '边', '邻面', '端点'))
    return counts


def slope(a, b):
    return Q(b[1]-a[1], b[0]-a[0])


def check_ranks():
    checks = 0
    # 枚举分位数边界和并列半径，直接计数例外项。
    for table in combinations(range(-7, 8, 2), 6):
        for i in range(1, len(table)):
            radius = [sorted(abs(x-y) for y in table)[i] for x in table]
            for a, b in combinations(range(len(table)), 2):
                assert abs(radius[a]-radius[b]) <= abs(table[a]-table[b])
            for origin in range(-10, 11):
                assert sum(abs(x-origin) < r for x, r in zip(table, radius)) <= 2*i
                checks += 1
    # 全部尺度和坐标均为有理数，针对分位数可能跳跃的情形逐个比较。
    for j in [12, 20, 64, 170, 500]:
        d = Q(1, 10**j)
        a, a0 = (0, 0), (-d, d)
        right = [(1+Q(i, 10000), (1+Q(i, 10000))*v)
                 for i, v in enumerate([0, -1, 1, 2, 2**j, -3, -2**(j+1)])]
        for b in right:
            t, t0 = slope(a, b), slope(a0, b)
            first, second = [], []
            for w in right:
                u, v = slope(a, w)-t, slope(a0, w)-t0
                assert (w[0]-a0[0])*v == (w[0]-a[0])*u+(w[0]-b[0])*(t-t0)
                first.append(abs(u))
                second.append(abs(v))
            for x, y in zip(sorted(first), sorted(second)):
                if abs(t-t0)*10**9 <= x:
                    assert 99*x <= 100*y <= 101*x
                    checks += 1
    return checks


def check_oblique():
    total = 0
    for j, m in product([0, 20, 80, 320], [0, 13, 130, 530]):
        small = Q(1, 10**j)
        big = small * 10**m
        d = 2*small/10**9
        d0 = d/10000
        # 左、右窄带，角尺度比允许达到十的五百三十次方。
        for g, ex, ey, es, eb, f, sign in product([-1, 1], repeat=7):
            t = Q(9, 7)
            a0 = (Q(-1, 2000), Q(7, 4))
            def pt(dx, dy):
                return (a0[0]+dx, a0[1]+t*dx+dy)
            a = pt(ex*3*d/big, g*d)
            c = pt(-ex*3*d0/big, ey*Q(1002, 1000)*d0)
            base = t+es*small/10**6
            h = 99*small/100 if f == -1 else 101*big/100
            bx = Q(1) if eb < 0 else Q(1001, 1000)
            b = (bx, c[1]+(bx-c[0])*(base + sign*h/1000))
            def altitude(p):
                return g*(p[1]-c[1]-(base+g*h/100)*(p[0]-c[0]))
            alpha, beta = altitude(a), -altitude(b)
            assert 95*d <= 100*alpha <= 105*d
            assert 0 < 10**5*alpha <= h and abs(a[0]-c[0])*h <= 10*alpha
            assert 9*h <= 1000*beta <= 12*h
            x = mix(a, b, alpha, -beta)
            assert altitude(x) == 0
            assert 50*alpha <= (x[0]-c[0])*h <= 150*alpha
            total += 1
    return total


def check_weights():
    total = 0
    for j in [9, 12, 25, 80, 200, 900]:
        r = Q(1, 10**j)
        for xa, xb, far, near in product([Q(-1, 1000), Q(0)], [Q(1), Q(1001, 1000)],
                                        [Q(-1, 1000), Q(0)], [Q(1), Q(1001, 1000)]):
            xt = xa + 1000*r*(xb-xa)
            for wa, wb in product([r/2, 2*r], [Q(1), Q(10)]):
                assert (wb*(xa+10*r)+wa*near)/(wa+wb) < xt
                high = max(r, abs(far-xa))
                low = Q(2, 10**6)
                assert (high*near+low*far)/(high+low) > xt
                total += 1
    return total


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("请保留断言")
    print("定向配对与凸包支撑面", dict(check_clouds()))
    print("分位数排序与中心替换", check_ranks())
    print("任意尺度比下的斜截面端值", check_oblique())
    print("两端平衡点的横坐标次序", check_weights())
