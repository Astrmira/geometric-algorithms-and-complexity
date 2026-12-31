"""阶梯图、斜率分界和补点的计数。依赖 Python 标准库。"""
from functools import cache
from itertools import accumulate
from math import comb
from verify_shortcuts import require


def shape(K, cuts):
    """第 r 行的末格。每个 (a,b) 禁止 x>a 且 y>b 的格子。"""
    return tuple(min([K-1]+[a for a, b in cuts if b < r]) for r in range(1, K))


def ideals(widths):
    """普通序理想数，允许空行。"""
    if not widths:
        return 1
    dp = [1]*(widths[0]+1)
    for w in reversed(widths):
        dp = list(accumulate(dp[:w+1]))
        dp += [dp[-1]]*(widths[0]-w)
    return dp[-1]


@cache
def short_count(K, widths):
    """先固定首行，再把其余行限制在相应的宽与高内。"""
    if not widths[0]:
        return 1
    if widths[0]+sum(w > 0 for w in widths) <= K:
        return ideals(widths)
    return 1+sum(ideals(tuple(min(x, w) for w in widths[1:K-x]))
                 for x in range(1, widths[0]+1))


def capacity(K, cuts):
    return short_count(K, shape(K, cuts))


def diagrams(K, widths):
    """直接列出宽加高不超过 K 的序理想，记录非零行长。"""
    def extend(D):
        yield D
        if len(D)+D[0] == K:
            return
        for x in range(1, min(D[-1], widths[len(D)])+1):
            yield from extend(D+(x,))

    yield ()
    for x in range(1, widths[0]+1):
        yield from extend((x,))


def active(K, cuts):
    """只保留影响短图形的禁格及其原始编号。"""
    chosen = []
    low = K
    for i in sorted(range(len(cuts)), key=cuts.__getitem__):
        a, b = cuts[i]
        require(0 <= a < K and 0 <= b < K)
        if a+b <= K-2 and b < low:
            chosen.append(i)
            low = b
    return chosen


def split(K, cuts):
    """第一簇是原点集。每个附加簇对应第一次遇到的禁格。"""
    E = [cuts[i] for i in active(K, cuts)]
    H = [0]+[K-1-v for u, v in E]
    rows = [E]
    for j, (a, b) in enumerate(E):
        h = K-1-b
        height = h-1-a
        # 先看之后的簇和原簇，再看排在之前的各簇。
        row = [(0, height)]*(len(E)-j)
        row += [(K+u-h, min(height, h+v-K)) for u, v in E[:j]]
        rows.append(row)
    return H, rows


def ring(U):
    """K 个簇。U[i][g] 为间隔 g 个空位时分给出发簇的步数。"""
    K = len(U)
    require(K >= 3 and all(len(row) == K-1 for row in U))
    return list(range(K)), [
        [(U[i][g], K-2-g-U[(i+g+1) % K][K-2-g]) for g in range(K-1)]
        for i in range(K)]


def balanced(K, p):
    require(K >= 3 and 0 <= 2*p < K)
    return ring([tuple(max(0, g-p) for g in range(K-1))]*K)


def classical(K):
    return ring([tuple(min(g, K-1-i) for g in range(K-1)) for i in range(K)])


def uniform_size(K, p):
    require(0 <= 2*p < K)
    return (K-2*p)*comb(K, p)//K


def sizes(K, H, rows):
    m = len(H)
    require(K >= 2 and len(rows) == m and H == sorted(set(H)) and 0 <= H[0] <= H[-1] < K)
    for i, row in enumerate(rows):
        require(len(row) == m-1)
        require(all(0 <= x < K and 0 <= y < K for x, y in row))
        require(all(x <= u and y >= v for (x, y), (u, v) in zip(row, row[1:])))
        for g, (a, b) in enumerate(row):
            j = (i+g+1) % m
            require(a+rows[j][m-2-g][1] < (H[j]-H[i]) % K)
    return [capacity(K, row) for row in rows]


def code(K, i, D):
    """从索引 i 的短图形还原周期格路在坐标和零处的 K 步。"""
    h = len(D)
    w = D[0] if h else 0
    require(h+w <= K)
    word = [0]*(K-w-h)
    x = 0
    for r in reversed(D):
        word += [1]*(r-x)+[0]
        x = r
    full = word+[1-u for u in word]
    start = (-2*i-w) % (2*K)
    result = tuple((full+full)[start:start+K])
    require(sum(result) % 2 == 0)
    return result


def codes(K, H, rows):
    result = set()
    for i, row in zip(H, rows):
        for D in diagrams(K, shape(K, row)):
            w = code(K, i, D)
            require(w not in result)
            result.add(w)
    require(len(result) == sum(sizes(K, H, rows)))
    return result


def families(K):
    """枚举极小禁格反链，按横坐标严格递增、纵坐标严格递减。"""
    def extend(F, a, b):
        yield F
        for x in range(a, K-1):
            for y in range(min(b, K-1-x)):
                yield from extend(F+((x, y),), x+1, y)
    yield from extend((), 0, K-1)


def verify():
    count = literal = uniform = 0
    for K in range(2, 11):
        cnt = 0
        for F in families(K):
            H, rows = split(K, F)
            require(sum(sizes(K, H, rows)) == 1 << (K-1))
            if K <= 7:
                require(len(codes(K, H, rows)) == 1 << (K-1))
                literal += 1
            cnt += 1
        require(cnt == comb(2*K, K)//(K+1))
        count += cnt
    print("全部极小禁格反链核对", count, "组，逐条格路核对", literal, "组。")
    for K in range(3, 49):
        require(sizes(K, *classical(K)) == [comb(K-1, i) for i in range(K)])
        for p in range((K+1)//2):
            H, rows = balanced(K, p)
            n = uniform_size(K, p)
            require(sizes(K, H, rows) == [n]*K and K*n <= 1 << (K-1))
            if K <= 10:
                require(len(codes(K, H, rows)) == K*n)
            uniform += 1
    print("均匀分配核对", uniform, "组。二项式分配核对到 48 簇。")


if __name__ == "__main__":
    verify()
