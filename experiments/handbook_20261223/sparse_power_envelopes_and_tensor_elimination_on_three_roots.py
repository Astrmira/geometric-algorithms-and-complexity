"""核验弦高、稀疏幂次的主项和消去任意仿射加项的张量积。"""
from fractions import Fraction as Q
from itertools import combinations, product


def verify_chords():
    count = 0
    for xs in combinations(range(11), 6):
        x0, x1 = xs[0], xs[-1]
        for peak in xs[1:-1]:
            vals = [min(Q(x-x0, peak-x0), Q(x1-x, x1-peak)) for x in xs]
            assert min(vals[1:-1]) >= Q(max(vals), 10)
            for i, x in enumerate(xs[1:-1], 1):
                assert vals[i] > 0 and vals[i] <= 1
                count += 1
    return count


def verify_envelopes():
    """用有理斜率交点求占优区间，允许单点和空区间。"""
    count = 0
    for q in ((-7, 0, 2, 11), (-1, 3, 4, 10**6), (1, 2, 3, 4)):
        for c in product((-12, 0, 7, 20), repeat=4):
            for j in range(4):
                left = [Q(c[i]-c[j], q[j]-q[i]) for i in range(j)]
                right = [Q(c[i]-c[j], q[j]-q[i]) for i in range(j+1, 4)]
                lo = max(left, default=Q(-100))
                hi = min(right, default=Q(100))
                for x in (-90, -20, -9, 0, 8, 30, 90):
                    top = c[j]+q[j]*x
                    gap = min(top-c[i]-q[i]*x for i in range(4) if i != j)
                    assert (lo <= x <= hi) == (gap >= 0)
                    if lo <= x <= hi:
                        assert gap >= min(x-lo, hi-x)
                    count += 1
    return count


def polynomial(roots):
    p = [1]
    for x in roots:
        q = [0]*(len(p)+1)
        for j, a in enumerate(p):
            q[j] -= x*a
            q[j+1] += a
        p = q
    return p


def companion(roots):
    p = polynomial(roots)
    d = len(roots)
    return [[-p[i] if j == d-1 else int(i == j+1) for j in range(d)] for i in range(d)]


def determinant(a):
    a = [list(map(Q, row)) for row in a]
    out = Q(1)
    for k in range(len(a)):
        pivot = next((j for j in range(k, len(a)) if a[j][k]), None)
        if pivot is None:
            return 0
        if k != pivot:
            a[k], a[pivot] = a[pivot], a[k]
            out *= -1
        out *= a[k][k]
        for j in range(k+1, len(a)):
            if a[j][k]:
                c = a[j][k]/a[k][k]
                a[j] = [u-c*v for u, v in zip(a[j], a[k])]
    return out


def verify_elimination():
    count = 0
    for roots in (((1, 1), (2, 3), (-1, 4)), ((0, 5), (0, 5), (0, 5)),
                  ((0, 1, 1), (2, 3, 4), (-4, 0, 3))):
        ids = list(product(range(len(roots[0])), repeat=3))
        ms = list(map(companion, roots))
        for xs in ((0, 2, 1), (-5, 7, 3)):
            x, y, z = xs
            w = z-y, x-z, y-x
            mat = [[sum(w[k]*ms[k][i[k]][j[k]] for k in range(3)
                        if all(i[l] == j[l] for l in range(3) if l != k))
                    for j in ids] for i in ids]
            values = []
            for zs in product(*roots):
                val = sum(a*b for a, b in zip(w, zs))
                assert val == sum(c*(b+97*a+501) for a, b, c in zip(xs, zs, w))
                values.append(val)
                count += 1
            p = polynomial(values)
            for t in range(len(values)+1):
                actual = determinant([[int(i == j)*t-v for j, v in enumerate(row)]
                                      for i, row in enumerate(mat)])
                assert actual == sum(a*t**i for i, a in enumerate(p))
                count += 1
    return count


if __name__ == "__main__":
    print("弦高和稀疏幂次的主项核验", verify_chords()+verify_envelopes(), "项通过")
    print("三重张量积与仿射消去核验", verify_elimination(), "项通过")
