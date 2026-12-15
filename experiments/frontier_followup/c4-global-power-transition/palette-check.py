"""Exact checks in log_2 units. Arithmetic on exponents is integral."""
from itertools import combinations
from random import Random


def greedy(s):
    best = 0
    for j, (a, b0) in enumerate(s):
        h = 0
        for x, y in s[j+1:]:
            if x - 2*y >= 6*(h+1) + 10 + a - 2*b0:
                assert x > a
                a = x
                h += 1
        best = max(best, h)
    return best


def exhaustive(s):
    best = total = 0
    for k in range(1,len(s)+1):
        for seq in combinations(s,k):
            total += 1
            if all(x-p >= 6*i+10+2*(y-seq[0][1])
                   for i, ((p,q),(x,y)) in enumerate(zip(seq,seq[1:]),1)):
                best = max(best,k-1)
    return best, total


def irregular():
    rng = Random(40813)
    n = 0
    depths = set()
    for trial in range(180):
        a,b = rng.randint(-50,50),rng.randint(-50,50)
        s = [(a,b)]
        for _ in range(11):
            u = rng.randrange(1,250)
            a += u
            b += rng.choice([0,0,0, u//40, u//4, u//2, u, 2*u])
            s.append((a,b))
        depth, total = exhaustive(s)
        assert depth == greedy(s)
        depths.add(depth)
        n += total
    print("irregular subsequences:",n,"observed depths:",sorted(depths))


def extraction():
    # Abstract logarithmic sequences meeting (D), not synthetic claims
    # of realizability. m=2^(-loss). A_i and B_i here are exponents.
    rng = Random(20261215)
    count = 0
    for loss in (0,1,10,100):
        for d in range(14,101):
            a,b = {},{}
            for i in range(6,d+1):
                if i<10:
                    a[i] = -loss
                    b[i] = -2*loss
                    continue
                b[i] = rng.randrange(0,4)
                a[i] = a[i-4]+2*(i-4)+2+4*loss+2*b[i]+rng.randrange(10)
                assert a[i] > 0
            prev = 0
            for k in range(1, (d-10)//4 + 1):
                j = 10+4*k
                assert a[j]-2*b[j] >= prev + 6*k+10
                prev = a[j]
                count += 1
    print("extracted steps:",count)


def rays():
    count = 0
    for p in range(17,48):
        # lambda=p/16. Scale x by 16 so every exponent is integral.
        q = (p+16 + 2*(p-16)-1)//(2*(p-16))
        assert q >= 2
        s = [((p+16)*q**j, (p-16)*q**j) for j in range(60)]
        neg = [(-a,-b) for a,b in reversed(s)]
        assert greedy(neg) <= 1
        assert greedy(s) >= 6
        count += 1
    print("reflected ray pairs:",count)


if __name__ == '__main__':
    irregular()
    extraction()
    rays()
