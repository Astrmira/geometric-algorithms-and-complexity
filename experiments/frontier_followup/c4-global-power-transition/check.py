"""Exact finite controls. Python >=3.10, standard library, assertions enabled."""
from fractions import Fraction as F
from itertools import product
from math import lcm


def powers(lam, d):
    parameters = [F(0)]
    for i in range(1, d+1):
        # Take multiples of the denominator for integral semiaxis exponents.
        x = parameters[-1]
        while ((lam+1)*(x-parameters[-1]) if lam <= 1
               else (3-lam)*x-(lam+1)*parameters[-1]) < 6*(i+1)+4:
            x += lam.denominator
        parameters.append(x)
    return [(F(2)**int((lam+1)*x), F(2)**int((lam-1)*x))
            for x in parameters]


def coordinates(weights):
    return [sum(w for i, w in enumerate(weights) if u >> i & 1)
            for u in range(2**len(weights))]


def grid(shapes):
    d = len(shapes)-1
    c = [min(b for _, b in shapes[:i+1])/8**(i+1) for i in range(d+1)]
    caps = [a*(z/b)**2 for (a, b), z in zip(shapes, c)]
    assert all(caps[i] >= 16*shapes[i-1][0] for i in range(1,d+1))
    # Common units keep all tests in the integer ring.
    scale = lcm(*(q.denominator for q in [*c, *caps, c[-1]/100]
                  + [v for ab in shapes for v in ab]))
    def integer(v):
        assert (scale*v).denominator == 1
        return int(scale*v)
    a, b = zip(*[(integer(a), integer(b)) for a,b in shapes])
    c = list(map(integer, c))
    caps = list(map(integer, caps))
    x = coordinates([4*h for h in a])           # 2N columns
    y = coordinates([4*h for h in c[:0:-1]])   # N rows
    assert all(u<v for u,v in zip(x, x[1:]))
    assert all(u<v for u,v in zip(y, y[1:]))
    count = inside = labels = 0
    for i in range(d+1):
        width, height = 1 << i, 1 << (d-i)
        for p, q in product(range(0,len(x),width), range(0,len(y),height)):
            h = x[p]+a[i]-caps[i]
            k = y[q]
            xterms = [((v-h)*b[i])**2 for v in x]
            yterms = [[((v-k+r)*a[i])**2 for r in (-c[-1]//100, 0, c[-1]//100)]
                      for v in y]
            rhs = (a[i]*b[i])**2
            if p < len(y) and p//width % 2 == 0 and q//height % 2 == 0:
                labels += 1
            for u, X in enumerate(xterms):
                for v, ys in enumerate(yterms):
                    hit = p <= u < p+width and q <= v < q+height
                    for Y in ys:
                        score = X+Y-rhs
                        assert score != 0 and (score < 0) == hit
                        count += 1
                        inside += int(hit)
    n = 2**d
    assert labels == (d+3)*n//4
    assert count == 12*(d+1)*n**3 and inside == 6*(d+1)*n**2
    return count, inside, labels


def slivers():
    # Real dyadic coordinates; verify chord brackets and two-sliver pigeonhole
    # without enumerating all cells of a large table.
    total = 0
    for lam in map(F, ('1','9/8','5/4','3/2')):
        d = 11
        shapes = powers(lam,d)
        a,b = zip(*shapes)
        c = [F(1,8**(i+1)) for i in range(d+1)]
        delta = [a[i]*(c[i]/b[i])**2 for i in range(d+1)]
        x = coordinates([4*v for v in a[:-1]])
        y = coordinates([4*v for v in c[:0:-1]])
        for i in range(6,d+1):
            t = 1 << (d-i)
            w, q = min((y[q+3*t-1]-y[q-2*t],q)
                       for q in range(2*t, len(y)-2*t, 6*t))
            assert w <= F(16,2**i) and w <= b[i]/4
            for p in range(0,len(x),2 << i):
                h = x[p]+a[i]-delta[i]
                for X in (x[p],x[p+(1<<i)-1]):
                    assert 0 < a[i]**2-(X-h)**2 <= (a[i]*w/(2*b[i]))**2
                    assert a[i]-abs(X-h) <= a[i]*w*w/(4*b[i]**2)
                if i >= 10:
                    assert a[i-4] <= 64*a[i]/(4**i*b[i]**2)
                total += 1
            if i+2 <= d:
                for p in range(0,len(x),4 << i):
                    assert x[p+(4 << i)-1]-x[p] >= a[i]
    return total


def rates():
    count = 0
    for m in range(48):
        lam = F(m,16)
        for d in [20,40,80,160]:
            x = [F(0)]
            for i in range(1,d+1):
                if lam < 1:
                    t = x[-1]+min(F(6*(i+1)+4)/(1+lam), F(3)/(1-lam))
                else:
                    t = ((lam+1)*x[-1]+6*(i+1)+4)/(3-lam)
                x.append(t)
            if lam <= 1:
                assert d*d/100 <= x[-1]+(1-lam)*d*x[-1]
            for i in range(6,d-3):
                if (1-lam)*x[i+4] <= i-6:
                    assert (3-lam)*x[i+4] >= (lam+1)*x[i]+2*(i+4)-6
                count += 1
    return count


def adversarial_order():
    # Place eight even blocks in any physical order. One may meet both
    # slivers; otherwise all points of each block lie on one side.
    from itertools import permutations
    count = 0
    for perm in permutations(range(8)):
        for split in range(17):
            left = perm[:split//2]
            right = perm[(split+1)//2:]
            enclosed = max((left, right), key=len)
            assert len(enclosed) >= 3
            assert len(set(enclosed[:3])) == 3
            count += 1
    # Every possible cut of the sorted even row blocks into two pieces.
    for i in range(6, 14):
        m = 2**(i-1)
        for split in range(m+1):
            ok = sum(not j < split < j+3 for j in range(0,m-2,3))
            assert F(2,ok) <= F(16,2**i)
            count += 1
    return count


if __name__ == '__main__':
    assert __debug__
    for lam,d in [('0',4),('1/2',4),('1',5),('3/2',4),('2',3),('5/2',2)]:
        result = grid(powers(F(lam),d))
        print(f'lambda={lam} d={d} strict_tests={result[0]} hits={result[1]} even_labels={result[2]}')
    print('sliver blocks:',slivers())
    print('rate cases:',rates())
    print('ordered subblock cases:',adversarial_order())
