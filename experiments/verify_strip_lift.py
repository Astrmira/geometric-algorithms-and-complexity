"""Small exact checks of the strip prefixes and four-dimensional lift in note 75."""

from fractions import Fraction as Q
from itertools import combinations, product


def check():
    k, M, bits = 4, 16, 3
    t = Q(1, 2**(64*k))
    g = Q(1, M*2**(bits+3))
    scale = 2**(80*k)
    data = []
    for i, j, w in product(range(k), range(M), range(1 << bits)):
        x, y = i, Q(j, M)+(2*w+1)*g
        site = (y, t*x, t*x*x, t*x*y)
        data.append((i, j, w, y, tuple(int(z*scale) for z in site)))

    total = 0
    for a, b, r in product(range(4), range(4), range(bits+1)):
        for v in range(1 << r):
            mu = Q(a, M)
            W = Q(1, M*2**(r+3))
            nu = Q(b, M)+(2*v+1)*W
            c = (nu, -mu*nu/t, -mu*mu/(2*t), mu/t)
            center = tuple(int(z*scale) for z in c)
            radius = sum(z*z for z in center[1:])+int(W*scale)**2
            for i, j, w, y, p in data:
                hit = j == a*i+b and w >> (bits-r) == v
                d = abs(y-mu*i-nu)
                power = sum((z-u)**2 for z, u in zip(p, center))-radius
                if (d < W) != hit or abs(d-W) < g or (power < 0) != hit:
                    raise ValueError((a, b, r, v, i, j, w))
                if abs(power) < (g*scale)**2/2:
                    raise ValueError("insufficient power margin")
                total += 1

    pairs = 0
    for (i, _, _, y, _), (j, _, _, v, _) in combinations(data, 2):
        # Every descendant slope is in [2,3]. Its range of signed differences
        # between the two child centers must avoid the open interval (-2g,2g).
        ends = [y-v-c*(i-j) for c in (2, 3)]
        if min(ends) < 2*g and max(ends) > -2*g:
            raise ValueError("sibling interference")
        pairs += 1
    print(f"{total} exact strip and ball comparisons, {pairs} sibling pairs")


def schedule():
    p = {4: 0, 6: 0}
    end = 0
    for j in range(4, 104):
        k = 2**j
        for a in (4, 6):
            start = p[a]+a*k
            if end and not start <= end:
                raise ValueError("uncovered scale")
            end = start+8*a*k
            if end > 110*k:
                raise ValueError("bad depth ratio")
            p[a] = end+j-1
    print("200 scale intervals covered without gaps")


if __name__ == "__main__":
    check()
    schedule()
