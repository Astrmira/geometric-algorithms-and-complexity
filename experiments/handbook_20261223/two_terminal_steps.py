"""复算末两步的共享熵、反向读数、和差矩及射影维数幂。"""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from math import log2
from random import Random

from all_steps_sum_difference import entropy, le, near, project


def inspect(law, mod):
    # 从第一侧出发，保留首两项，后续只记录当前端点及其两个后继。
    sides = [project(law, lambda b, c: b), project(law, lambda b, c: c)]
    u, v = map(entropy, sides)
    m, joint = max(u, v), entropy(law)
    d = entropy(project(law, lambda b, c: (c-b) % mod))
    a = entropy(project(law, lambda b, c: (2*b-c) % mod))
    cost = m+d-joint
    transitions = [defaultdict(list), defaultdict(list)]
    for (b, c), weight in law.items():
        transitions[0][b].append((c, weight/sides[0][b]))
        transitions[1][c].append((b, weight/sides[1][c]))

    triple = {(b, c, c): p for (b, c), p in law.items()}
    for j in range(1, 9):
        next_triple = Counter()
        for (b, c, x), p in triple.items():
            for r, q in transitions[j % 2][x]:
                next_triple[b, c, r] += p*q
        triple = next_triple
        if j % 2:
            continue
        five = Counter()
        for (b, c, r), p in triple.items():
            for s, w in transitions[1][r]:
                for t, z in transitions[0][s]:
                    five[b, c, r, s, t] += p*w*z
        near(sum(five.values()), 1)
        reverse = project(five, lambda b, c, r, s, t: (s, r, c))
        assert triple.keys() == reverse.keys()
        for key in triple:
            near(triple[key], reverse[key])

        # 每一项的加减均在循环群中执行，包含偶数阶和非满支撑的情形。
        def read(fn):
            return entropy(project(five, fn))

        f = entropy(triple)
        h = read(lambda b, c, r, s, t: (c-r) % mod)
        q0 = read(lambda b, c, r, s, t: (b-r) % mod)
        shared = read(lambda b, c, r, s, t: (s, (b-r) % mod))
        z = read(lambda b, c, r, s, t: (b-c+r) % mod)
        by = read(lambda b, c, r, s, t: (b, (c-r) % mod))
        syx = read(lambda b, c, r, s, t: (s, (c-r) % mod, (b-r) % mod))
        le(joint+h-j*cost, f)
        le(a+f, joint+z+q0)
        le(z+f, d+v+by)
        le(by+joint-v, syx)
        le(syx, shared+h+d-q0)
        le(a+h, shared+(2*j+2)*cost)

        w = read(lambda b, c, r, s, t: (b-r+t) % mod)
        value = read(lambda b, c, r, s, t: (r+s-t) % mod)
        bv = read(lambda b, c, r, s, t: (b, (r+s-t) % mod))
        brt = read(lambda b, c, r, s, t: (b, r, t))
        rt = read(lambda b, c, r, s, t: (r-t) % mod)
        diff = read(lambda b, c, r, s, t: (b-r-s+t) % mod)
        le(w+brt, q0+v+u+rt)
        le(v+q0+rt-(j+3)*cost, brt)
        le(w, u+(j+3)*cost)
        le(a+joint-u, value+d)
        le(a+q0-(j+2)*cost, bv)
        le(bv, u+diff)
        le(diff+shared+joint-u, q0+d+w+u)
        le(a+shared, 3*u+(2*j+6)*cost)
        le(d+(j-1)*(a-m)-(j*j-1)*cost, h)
        le((j+1)*(a-m), m-d+(j*j+4*j+7)*cost)

    # 按重数的分数幂赋权，核对左侧两个表达式一致。
    r = Counter((2*b-c) % mod for b, c in law)
    mass = sum(t**(39/44) for t in r.values())
    new = {(b, c): r[(2*b-c) % mod]**(-5/44)/mass for b, c in law}
    near(sum(new.values()), 1)
    left = 44*log2(mass)
    near(left, 5*entropy(project(new, lambda b, c: (2*b-c) % mod))
         + 39*entropy(new))
    shifts = {(c-b) % mod for b, c in law}
    le(left, 45*log2(max(map(len, sides)))+38*log2(len(shifts)))


def main():
    rng = Random(1723)
    count = 0
    for mod in range(2, 10):
        for i in range(30):
            raw = {(b, c): rng.randint(1, 2000)
                   for b in range(mod) for c in range(mod)
                   if rng.randrange(2+i % 4) == 0}
            if not raw:
                raw[0, 0] = 1
            mass = sum(raw.values())
            inspect({pair: w/mass for pair, w in raw.items()}, mod)
            count += 1
    print("循环群联合律及差值矩", count, "组，末两步及反向读数", 4*count, "组")
    for n in range(3, 4002, 2):
        k = n*n+2*n+4
        assert k == (n-1)**2+4*(n-1)+7
        gap = Q(k+2, 2*(k+n))-Q(41, 88)
        assert gap == Q((n-5)*(3*n-20), 88*(k+n))
        span_gap = Q(k+1, 2*k+n)-Q(40, 83)
        assert span_gap == Q((n-5)*(3*n-19), 83*(2*k+n))
        assert gap >= 0 and span_gap >= 0
        assert (gap == 0) == (span_gap == 0) == (n == 5)
    assert Q(90, 44)+Q(37, 88) == Q(217, 88)
    assert Q(44, 217)-Q(61, 301) == Q(7, 65317)
    assert 44*Q(206, 83)+39*Q(40, 83) == 128
    print("核对奇数步数 2000 个，最优取 5，维数幂 217/88，门槛 44/217")


if __name__ == "__main__":
    main()
