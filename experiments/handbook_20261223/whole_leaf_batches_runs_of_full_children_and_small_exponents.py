"""对两类叶位逐掩码检查转移、连续段费用和典型点数指数。"""
from fractions import Fraction as Q
from itertools import product


def gain(s):
    a = min(s/2, Q(1))
    return a + min((s-a)/3, Q(1))


def step(left, right, x):
    l, c, z, full = left
    r, d, w, other = right
    if not l+r:
        return left
    s = 5-x if full and other else max(z, w)
    b = gain(s)
    if full or other:
        b = max(b, 2-x)
    return l+r, c+d+b, s-b, full and other


def check_masks():
    count = 0
    for x, a in product(map(Q, ('0', '1/10', '1/3', '1/2', '3/5', '9/10', '1')), (3, 4)):
        states = {(0, Q(), Q(), False): 1, (1, Q(a-2), 3-x, True): 1}
        for height in range(1, 5):
            nxt = {}
            for left, right in product(states, repeat=2):
                state = step(left, right, x)
                k, c, z, full = state
                if full:
                    assert z == 3-x and c == a*k-2
                else:
                    assert a*k-c <= Q(2, 5)*(x*k+z)
                    assert 0 <= z <= 1
                nxt[state] = nxt.get(state, 0) + states[left]*states[right]
            states = nxt
            assert sum(states.values()) == 2**(2**height)
            count += sum(states.values())
    return count


def sharp():
    for x, start in ((Q(1), 1), (Q(1, 2), 2)):
        full = (1, Q(1), 3-x, True)
        cut = (0, Q(), Q(), False)
        for _ in range(start):
            cut = step(full, cut, x)
            full = step(full, full, x)
        for _ in range(18):
            k, c, z, _ = cut
            assert 3*k-c == Q(2, 5)*(x*k+z)
            cut = step(cut, cut, x)
    return 36


def peaks(x):
    loss = min(x, (1+x)/3)
    z = 1-x+loss
    ans = Q()
    for h in range(1, 81):
        d = 2**h-1
        top = h*loss
        first = (top-2*z/5)/d
        second = (top-4*z/15)/(4*d)
        ans = max(ans, first, second)
        assert first <= 2*x/5 and second <= 2*x/5
    return ans


def small():
    best = {}
    for i in range(301):
        x = Q(i, 300)
        bound = peaks(x)
        assert Q() <= bound <= 2*x/5
        if i and x <= Q(1, 2):
            # 右端的指数向下取整，以便逐项作有理数复算。
            assert bound <= 2*x / 2**int(Q(4, 15)/x)
        for key in (Q(1, 20), Q(1, 10), Q(1, 5), Q(3, 10)):
            if x-bound <= key:
                assert x <= 5*key/3
                assert x <= key + Q(10, 3)*key / 2**int(Q(4, 25)/key)
                best[key] = x
    assert all(x >= u for u, x in best.items())
    return 301*80


def batches():
    for j in range(1, 100):
        delta = Q(j, 100)
        k = 1
        while k <= 32/delta:
            k *= 2
        omega = delta/17
        assert 1+(2-omega)*(1-Q(2, k)) > 3-delta/4
        assert 4-delta-3+delta/2 < 1
    return 99


if __name__ == "__main__":
    print("叶批与内部行的概率预算检查数", batches())
    print("两种初值逐掩码核验总数", check_masks())
    print("等号掩码的递归复制次数", sharp())
    print("连续段和小指数的参数检查数", small())
