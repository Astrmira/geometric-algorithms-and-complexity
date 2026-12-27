"""用有理数核验斜率中位数分组、共同尺度、局部根与两阶导数的消元。"""
from bisect import bisect_right
from fractions import Fraction as F
from itertools import accumulate
from itertools import product


def exponent(x):
    x = abs(F(x))
    assert x
    j = x.numerator.bit_length()-x.denominator.bit_length()
    return j-(x < F(2)**j)


def lists_for_axis(values, weights, threshold, factor):
    # 若半径可记，外球和内球之间必有某个正距离，只需沿这些距离枚举。
    answer = []
    for x in values:
        distances = sorted((abs(y-x), w) for y, w in zip(values, weights))
        radii, mass = zip(*distances)
        prefix = list(accumulate(mass, initial=0))
        possible = {i for d, _ in distances if d
                    for i in range(exponent(d)-2, exponent(d)+4)}
        record = set()
        for i in possible:
            r = F(2)**i
            outer = prefix[bisect_right(radii, 4*r)]
            inner = prefix[bisect_right(radii, r/8)]
            if outer >= threshold and outer*factor >= (factor+1)*inner:
                record.add(i)
        answer.append(record)
    return answer


def median_lists(x, y, centres, weights, levels):
    threshold, factor = max(weights), 2**32
    first = lists_for_axis(x, weights, threshold, factor)
    bins = [set() for _ in x]

    def visit(ids, h):
        if not ids or not h:
            return
        mass = sum(weights[i] for i in ids)
        partial = 0
        for i in sorted(ids, key=centres.__getitem__):
            partial += weights[i]
            if partial*2 >= mass:
                a = centres[i]
                break
        other = lists_for_axis([v-a*u for u, v in zip(x, y)], weights, threshold, factor)
        for i in ids:
            direct = {exponent(a-centres[i])} if a != centres[i] else set()
            ratios = {b-c for b in other[i] for c in first[i]}
            bins[i].update(j+t for j in direct | ratios for t in range(-3, 4))
        for side in (-1, 1):
            group = [i for i in ids if side*(centres[i]-a) > 0]
            assert 2*sum(weights[i] for i in group) <= mass
            visit(group, h-1)

    visit(list(range(len(x))), levels)
    return bins


def slope_tests():
    exact = rough = 0
    points = list(product(range(6), repeat=2))
    weights = [1+(i*17)%4 for i in range(len(points))]
    # 在同一批标号上加极小二次偏差，所有源行仍能给出明确的割线误差。
    for error in [0, F(1, 2**45)]:
        x = [F(u) for u, v in points]
        y = [v+error*u*u for u, v in points]
        centres = [(-1)**i*F(2)**(13*(i%15-7)) if i % 3 else F(i%5-2)
                   for i in range(len(x))]
        all_bins = median_lists(x, y, centres, weights, 10)
        lines = set()
        for i, (u, v) in enumerate(points):
            for a, b in points[i+1:]:
                if a != u:
                    s = F(b-v, a-u)
                    lines.add((s, v-s*u))
        for s, t in lines:
            row = [i for i, (u, v) in enumerate(points) if v == s*u+t]
            if len(row) < 3:
                continue
            e = 10*error
            for i in row:
                for j in row:
                    if i != j:
                        assert abs((y[i]-y[j])/(x[i]-x[j])-s) <= e
                diff = abs(s-centres[i])
                if diff and diff >= 8*e:
                    assert exponent(diff) in all_bins[i]
                    if error:
                        rough += 1
                    else:
                        exact += 1
    print(f"核对逐点变中心的斜率差，精确关联 {exact} 次，带误差关联 {rough} 次。")


def intervals():
    # 任一孩子距离较远端都足够大，按图像间距上下界核对内外两球。
    for i in range(64):
        d = max(i, 63-i)
        assert F(d-8, 64) > F(1, 4)
        assert 2+F(8, 64) < 4
    for power in (13, 16, 48, 128):
        u = F(6, power)
        assert 2*u < 1 and power*u == 6
    # 对量级相差很大的复根，用整数或有理数的平方验证模长。
    roots = [(F(-7), F(0)), (F(1), F(2)**-47), (F(2)**38, F(1)), (F(0), F(4))]
    count = 0
    for j, sign in product(range(-80, 81), (-1, 1)):
        s = sign*F(2)**j
        a = min((z for z, _ in roots), key=lambda z: abs(z-s))
        if a == s:
            continue
        r = abs(s-a)
        for b, c in roots:
            base = max(r, abs(a-b), abs(c))
            assert base**2/4 <= (s-b)**2+c*c <= 9*base**2
            count += 1
    print(f"核对 64 个孩子的放宽区间，逐点根距离比较 {count} 组。")


def jets():
    def velocity(v):
        x, y, z = v
        return 3*x+y-2*z, 2*x+3*y+z

    def acceleration(v):
        x, y, z = v
        return x*y-z*z, y*y+x*z

    def graph(v):
        a, b = velocity(v)
        c, d = acceleration(v)
        return F(a*d-b*c, a**3)

    count = 0
    for s in (F(i, 7) for i in range(-40, 41)):
        v = (1+s, 2*s-1, s+4)
        a, b = velocity(v)
        c, d = acceleration(v)
        if not a or a*d == b*c:
            continue
        for scale in [F(-7, 13), F(3), F(2)**75, -F(2)**-80]:
            result = graph(tuple(scale*t for t in v))
            assert result*a**3 == a*d-b*c
            count += 1
    print(f"核对任意非零换速后图像二阶导数的三次方程 {count} 组。")


if __name__ == "__main__":
    slope_tests()
    intervals()
    jets()
