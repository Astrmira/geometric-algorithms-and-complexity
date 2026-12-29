"""手册第二问 1907 至 1910。有限核对首次分开、分块解码与实数网格。"""
from fractions import Fraction as Q
from itertools import combinations, product
from random import Random


def product_series(left, right, prime):
    """用卷积直接代入，不调用可能在小特征下失效的阶乘除法。"""
    out = [0] * (len(left) + len(right) - 1)
    for a, x in enumerate(left):
        for b, y in enumerate(right):
            out[a+b] = (out[a+b] + x*y) % prime
    return out


def substitution_counts():
    """固定若干不同的线性根，包含根的重数恰为特征及其倍数的例子。"""
    rng = Random(1907)
    count = multiple = 0
    for prime in (2, 3, 5, 7):
        for dim in (2, 3, 5):
            for _ in range(80):
                # 取第一条根与其他根在该特化处确实分开的系数向量。
                c = [1] + [rng.randrange(prime) for _ in range(dim-1)]
                root = [rng.randrange(prime) for _ in range(dim)]
                other = []
                for _ in range(3):
                    r = [rng.randrange(prime) for _ in range(dim)]
                    if sum((x-y)*u for x, y, u in zip(root, r, c)) % prime == 0:
                        r[0] = (r[0] + 1) % prime
                    other.append(r)
                for r in (1, prime, 2*prime):
                    for i in range(dim):
                        for z in range(prime):
                            f = [1]
                            for v in [root]*r + other:
                                d = sum((x-y)*u for x, y, u in zip(root, v, c))
                                f = product_series(f, [d, z-v[i]], prime)
                            first = next((j for j, a in enumerate(f) if a), None)
                            if z == root[i]:
                                assert first is None
                            else:
                                assert first == r
                                a = pow(z-root[i], r, prime)
                                for v in other:
                                    a *= sum((x-y)*u for x, y, u in zip(root, v, c))
                                assert f[r] == a % prime
                                multiple += int(r % prime == 0)
                            count += 1
    return count, multiple


def decoding_counts():
    """以二元向量作位置，构造后缀可消去的配对，再检查自适应读数。"""
    pairs = 0
    for k in range(2, 10):
        sites = range(1 << k)
        for i in range(k):
            jump = (1 << i) | (1 << (k-1))
            used = set()
            for p in sites:
                if p >> i & 1:
                    continue
                q = p ^ jump
                assert not ({p, q} & used)
                used.update((p, q))
                x = p ^ q
                assert (x & -x) == (1 << i)
                pairs += 1
            assert len(used) == 1 << k

    # 至多读两个位置，每次只看到三个消息中的一个。目标是三者之和。
    # 每个可查询集合各配一个不影响其内容但改变目标的独立方向。
    paths = runs = 0
    sites = range(3)
    for prime in (2, 3):
        sets = [frozenset(a) for j in range(3) for a in combinations(sites, j)]
        v = {a: min(set(sites)-a) for a in sets}
        counts = {}
        for xs in product(range(prime), repeat=len(sets)):
            message = [0, 0, 0]
            for a, x in zip(sets, xs):
                message[v[a]] = (message[v[a]] + x) % prime
            for p in sites:
                q = (p + message[p]) % 3
                read = frozenset((p, q))
                prediction = (message[p] + 2*message[q]) % prime
                key = p, read, message[p], message[q]
                tally = counts.setdefault(key, [0]*prime)
                tally[(sum(message)-prediction) % prime] += 1
                runs += 1
        assert all(len(set(t)) == 1 for t in counts.values())
        paths += len(counts)
    return pairs, paths, runs


def specializations():
    """整系数串先清分母，核对首项与实数余项的双向界。"""
    rng = Random(1909)
    n = 0
    for M in range(1, 13):
        B = 16*M*M + 2
        for j in range(8):
            for _ in range(40):
                a, b = rng.randint(-M, M), rng.randint(1, M)
                coeff = [0]*j + [b]
                for _ in range(7):
                    x, y, u, v = (rng.randint(-M, M) for _ in range(4))
                    coeff.append(b*(y-v)-a*(x-u))
                value = abs(sum(Q(z, B**i) for i, z in enumerate(coeff)))
                assert Q(3, 4) <= value * B**j <= 5 * M*M
                n += 1
    return n


def prefixes():
    """按分母为三的平移构造跨界样本，逐位判断首次不同的坐标。"""
    rng = Random(1910)
    count = fallback = 0
    for j in range(3, 19):
        for step in range(1, 14):
            for trial in range(30):
                high = Q(1, 2**j)
                low = high / 2**step
                start = rng.randint(1, 2**(j-1)) * high
                if trial % 2:
                    start += Q(1, 2) * high
                # 未扰动间距在大于下界三十二分之一和不超过上界五十分之一之间。
                a = start - high/100 + low/1000
                b = start + high/100 - low/1000
                assert b-a > low/40
                def cell(x, k):
                    return (x * 2**k) // 1
                options = [c for c in (Q(0), Q(1, 3)) if cell(a+c, j) == cell(b+c, j)]
                assert options
                c = options[0]
                fallback += int(c != 0)
                first = next(k for k in range(1, j+step+7)
                             if cell(a+c, k) % 2 != cell(b+c, k) % 2)
                assert j < first <= j + step + 6
                count += 1
    return count, fallback


if __name__ == "__main__":
    total, high = substitution_counts()
    print(f"变元代入 {total} 次，首个非零次数为特征的倍数 {high} 次。")
    pairs, paths, runs = decoding_counts()
    print(f"分层配对 {pairs} 对，自适应查询 {runs} 次，核对 {paths} 种记录的条件计数。")
    print(f"进位制实数读数 {specializations()} 组。")
    counts, used = prefixes()
    print(f"二进前缀 {counts} 对，其中 {used} 对需换用第二套网格。")
