"""Finite block and tangent-space checks for note 64, using exact arithmetic."""

from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import product

from verify_navigation_sectors import dot, match, octal, rectangles, require


# The first entry is a sign, the second an axis index in five dimensions.
# The two blocks have unequal sizes, unequal radii and nonuniform marginals.
WORDS = ((1, 0), (-1, 0), (1, 1), (1, 2), (-1, 2), (1, 3), (1, 4))
RADIUS = (F(3, 5), F(4, 5))
SIZE = (1, 2)
D, H, K = 14, 3, 2
C, N = 8**K, 2**K
RHO = F(1, D**12)
ETA = F(1, D**40 * H**4 * C**2)
B = D**120 * H**12 * C**10
SCALE = 1 << (B.bit_length()+16)


def partition(column, h):
    positions = defaultdict(list)
    for i, direction in enumerate(column):
        positions[direction].append(i)
    count = len(column)
    result = [None]*count
    for direction, indices in positions.items():
        pieces = (h*len(indices)+count-1)//count
        for j, index in enumerate(indices):
            result[index] = direction, j % pieces
    cases = Counter(result)
    require(h <= len(cases) <= h+len(positions), "number of parts")
    require(max(cases.values())*h <= count+h, "occupancy")
    return result


def frame(block, part, radial, tangent):
    """A rational plane rotation, followed by a signed coordinate permutation."""
    old, j = part
    t = F(j, 2*H*D**8)
    co, si = (1-t*t)/(1+t*t), 2*t/(1+t*t)
    x = [co*radial-si*tangent[0], si*radial+co*tangent[0], *tangent[1:]]
    if block == 0:
        x[0] *= old
    else:
        x[0], x[old] = x[old], x[0]
    return x


def integer(point):
    require(len(point) == D-3, "dimension")
    return tuple(round(x*SCALE) for x in point)


def label(block, part, j, rect):
    i, u, w = rect
    h, span = F(1, 8**i), F(8**i, C)
    gamma = (h/span)**2
    x, y = F(octal(u), C), F(octal(w), C)
    p = [(-1+ETA**2*(-y*y+h*h/4-gamma*x*x))/RHO,
         2*ETA**2*gamma*x/RHO, -ETA**2*gamma/RHO]
    for l, r in enumerate(SIZE):
        if l == block:
            a = [0]*(2*r)
            a[2*j:2*j+2] = 2*ETA*y, -ETA
            p += frame(l, part, 1/RADIUS[l], a)
        else:
            p += [0]*(2*r+1)
    return integer(p)


def query(word, s, vertical):
    x = F(octal(s), C)
    q = [RHO, RHO*x, RHO*x*x]
    start = 0
    for l, r in enumerate(SIZE):
        a = []
        for t in vertical[start:start+r]:
            y = F(octal(t), C)
            a.extend([ETA*y, ETA*y*y])
        q += frame(l, word[l], RADIUS[l], a)
        start += r
    return integer([B*v for v in q])


def paths():
    # All label choices on the three active tables in one word.
    rects = rectangles(K)
    b = sum(SIZE)
    bits = len(rects)*b
    traces = [[sum(1 << (j*len(rects)+i) for j, t in enumerate(vertical)
                   for i, r in enumerate(rects) if match(r, s, t, K))
               for vertical in product(range(N), repeat=b)]
              for s in range(0, N, 2)]
    for chosen in range(1 << bits):
        remaining = ((1 << bits)-1) ^ chosen
        # Here N/2=2. The second trace must be the exact complement of the first.
        require(any(not (x & chosen) and (remaining ^ x) in traces[1]
                    for x in traces[0]), "partition of remaining labels")
    print(f"checked all {1 << bits} selections on {b} simultaneous tables")


def geometry():
    columns = [partition(c, H) for c in zip(*WORDS)]
    words = list(zip(*columns))
    p = {(l, e, j, r): label(l, e, j, r)
         for l, col in enumerate(columns) for e in sorted(set(col))
         for j in range(SIZE[l]) for r in rectangles(K)}
    q = {(i, s, t): query(word, s, t) for i, word in enumerate(words)
         for s in range(0, N, 2) for t in product(range(N), repeat=sum(SIZE))}
    sites = set(p.values()) | set(q.values())
    require(len(sites) == len(p)+len(q) and (0,)*(D-3) not in sites, "collision")
    sq = {x: dot(x, x) for x in sites}
    for (l, e, j, r), x in p.items():
        for y in p.values():
            require(2*dot(x, y) > sq[x], "label clique")
        for (i, s, t), y in q.items():
            v = 2*dot(x, y)
            expected = words[i][l] == e and match(r, s, t[sum(SIZE[:l])+j], K)
            require((v > sq[x]) == expected and v != sq[x], "incidence error")
            require(v < sq[y], "reverse coverage")
    count = len(p)**2+2*len(p)*len(q)
    for (i, _, _), x in q.items():
        for (j, _, _), y in q.items():
            if i < j:
                require(2*dot(x, y) < min(sq[x], sq[y]), "cross-word coverage")
                count += 2
    print(f"{len(p)} labels, {len(q)} queries, {count} strict comparisons")


if __name__ == "__main__":
    for n in range(2, 25):
        for c in range(1, n+1):
            for h in range(1, n):
                partition([0]*c + [1]*(n-c), h)
    paths()
    geometry()
