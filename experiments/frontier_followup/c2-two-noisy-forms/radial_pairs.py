"""Finite rational controls for radial-pairs.md. Python stdlib, no external input."""
from fractions import Fraction as Q
from itertools import product, permutations, combinations
from random import Random


def circle(s):
    # Horizontal and vertical components of a cap direction of length one.
    return 2*s/(1+s*s), (1-s*s)/(1+s*s)


def radial():
    n = broken = 0
    for i, k in product(range(-12, 13), repeat=2):
        xi, si = circle(Q(i, 200))
        xk, sk = circle(Q(k, 200))
        pi, pk = xi/si, xk/sk
        # Twice physical derivative in (4), along the radius of i at t=0.
        der = (pk-pi)*pi*si - (1/sk-1/si)
        assert -(pk-pi)**2 / 2 <= der <= 0
        assert (der == 0) == (i == k)
        if 1/si-1/sk > 0:
            # At fixed horizontal x the competing score can gain linearly.
            assert der < 0
            broken += 1
        for radius in (Q(127,128), Q(1), Q(129,128)):
            actual = (pk-pi)*pi*si - (1/(sk*radius)-1/si)
            assert abs(actual-der) <= 2*abs(radius-1)
            n += 1
    print(f"radial derivatives: {n} PASS; fixed-coordinate sign failures: {broken}")


def lift():
    """The short cut can approach the near endpoint by arbitrarily many bits."""
    n = 0
    for sign, exponent, imbalance in product((-1,1), (30,45,90), (0,1,9,30,100)):
        # Unit sphere at the origin. Coordinate 2 controls the cut.
        T = Q(1,2**exponent)
        r = T / 2**imbalance
        Y, Z, O = circle(Q(0)), circle(T/2), circle(sign * T * 2**17)
        S = abs(O[0])
        points = [Y,Z,O]
        def variance_at(cut, weight_o):
            weight_z = (cut-weight_o*O[0])/Z[0]
            weights = [1-weight_z-weight_o, weight_z, weight_o]
            assert sum(weights) == 1 and all(w >= 0 for w in weights)
            mean = tuple(sum(w*p[j] for p,w in zip(points, weights)) for j in range(2))
            assert mean[0] == cut and weights[0] >= Q(1,8)
            var = sum(weights[i]*weights[j]*sum((points[i][k]-points[j][k])**2
                      for k in range(2)) for i,j in combinations(range(3),2))
            assert var == 1-sum(z*z for z in mean)
            return var
        for c in (Q(7,16), Q(1,2), Q(9,16)):
            for b in (T, r):
                cut = c*b
                target = 8*b*T
                hi = 128*b*T/S**2
                assert variance_at(cut, Q(0)) < target < variance_at(cut, hi)
                n += 1
    print(f"common-variance brackets: {n} PASS; maximum chord ratio: 2^100")


def transport():
    # Rational local affine cap surrogate, plus common quadratic. The derivative
    # budget on the main cut must also dominate gaps on the short cut.
    n = 0
    for count in range(2, 41):
        step = Q(1, count)
        shifts = [Q(3,7), Q(-1,11), Q(9,1024)]
        for shear in shifts:
            for row in (Q(0), Q(1,32), Q(-1,32), Q(1,2048)):
                scores = []
                for i in range(count):
                    a = i*step
                    def fun(x, a=a):
                        return a*(x-shear*row) - a*a/2 + x*x/2
                    scores.append((a+shear*row, fun))
                gap = step**2/2
                # At row 0 the positions are a, derivatives lambda=2a.
                for k,m in combinations(range(count),2):
                    x, fk = scores[k]
                    y, fm = scores[m]
                    dlam = 2*(m-k)*step
                    assert fk(x)-fm(x) >= gap and fm(y)-fk(y) >= gap
                    assert 2*gap <= (y-x)*dlam
                    n += 1
    print(f"transported ordered increments (affine controls): {n} PASS")


def actual_caps():
    # G_i(x,y,t) = sqrt(1-t-(x-w_i)^2-y^2) plus a common convexifier.
    # Winner of label i at (w_i, y) with derivative lambda_i=4w_i
    # after adding 2(x^2+y^2).  Exact rational verification of opposite
    # gaps, mixed derivative and (9) bounds on the whole short-cut segment.
    n = 0
    for s in (4,8,16):
        step = Q(1,2**s)
        weights = [k*step/32 for k in range(-12,13)]
        for row,t in [(Q(0),step**2), (step/2,step**2/4),
                      (-step/2,step**2/128)]:
            for w,v in combinations(weights,2):
                A = 1-t-row*row
                B = A-(v-w)**2
                gap = (v-w)**2/2
                # sqrt(A)-sqrt(B) >= A-B divided by two.
                assert 0 < B < A <= 1 and A-B == 2*gap
                # derivative in w of (w-x)/sqrt(A-(w-x)^2) is
                # A/(A-(w-x)^2)^(3/2) <= A/B^(3/2) < 4.
                assert A*A < 16*B**3
                assert (v-w)*(4*v-4*w) >= 2*gap
                n += 1
    print(f"sphere transport: {n} ordered comparisons PASS")


def pull():
    from math import isqrt
    unit = 2**120
    def floor_sqrt(x):
        return Q(isqrt(x.numerator*unit**2//x.denominator), unit)
    n = 0
    for a,b,c,d in product(range(-3,4), range(-3,4),range(-6,7),(1,4,16)):
        w, v, x = Q(a,128), Q(b,128), Q(c,128)
        R = 1+Q(1,2**d)
        y = (w+(R-1)*v)/R
        loss = (floor_sqrt(R*R-(w-x)**2) - floor_sqrt(1-(y-x)**2)
                - (R-1)*floor_sqrt(1-((w-v)/R)**2))
        if x == v:
            assert abs(loss) <= Q(3,unit)
        else:
            assert loss > Q(3,unit)
            assert loss+Q(3,unit) < 2*(R-1)*(x-v)**2
        n += 1
    print(f"primal tangent pull: {n} rational-enclosure comparisons PASS")


def check_tree(pairs, size):
    # Main derivative order here is the index in pairs. All bounds are exact.
    assert size > 0 and not (size & (size-1))
    seen = set()
    active = [(0,size,list(range(len(pairs))))]
    rho = 1
    nodes = 0
    while active:
        nxt = []
        budget = 0
        widths = 0
        last = -1
        for lo,hi,ids in active:
            if not ids:
                continue
            nodes += 1
            assert ids == sorted(ids) and last < ids[0]
            last = ids[-1]
            budget += ids[-1]-ids[0]
            widths += hi-lo
            assert hi-lo >= 2*rho
            for i in ids:
                y,x = pairs[i]
                assert lo <= y+rho <= x-3*rho and x-rho <= hi
            mid = (lo+hi)//2
            split = next((j for j,i in enumerate(ids) if pairs[i][1]-rho >= mid),
                         len(ids))
            nxt.append((lo,mid,ids[:split]))
            if split == len(ids):
                continue
            i = ids[split]
            assert i not in seen
            seen.add(i)
            suffix, scales = [], set()
            for k in ids[split+1:]:
                if pairs[k][0]+rho > mid:
                    suffix.append(k)
                    continue
                assert k > i and k not in seen
                seen.add(k)
                b = pairs[i][1]-pairs[k][0]
                assert 2*rho <= b <= hi-lo+2*rho
                scales.add(1 << (b.bit_length()-1))
            assert sum(scales) <= 4*(hi-lo)
            nxt.append((mid,hi,suffix))
        assert budget <= len(pairs)-1 and widths <= size
        active = nxt
    assert len(seen) == len(pairs)
    return nodes


def intervals():
    rng = Random(1735)
    n = nodes = 0
    for perm in permutations([(0,4),(2,9),(3,7),(7,11),(10,15),(12,16),(0,16)]):
        nodes += check_tree(perm,16)
        n += 1
    for e in range(4,13):
        size = 2**e
        for _ in range(64):
            pairs = []
            for i in range(200):
                y = rng.randint(0, size-4)
                width = rng.choice([4, rng.randint(4,size-y)])
                pairs.append((y,y+width))
            nodes += check_tree(pairs,size)
            n += 1
    # Binning just by y repeats almost the full derivative span in every bin.
    bad = [(4*i,4*i+4) for _ in range(10) for i in range(128)]
    assert 128*(9*128) > 100*len(bad)
    nodes += check_tree(bad,512)
    print(f"interval recursion: {n+1} lists, {nodes} nodes PASS; naive budget >100x")


if __name__ == "__main__":
    radial()
    lift()
    transport()
    actual_caps()
    pull()
    intervals()
