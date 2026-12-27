"""核验四列共用矩阵的平均碰撞数、嵌套矩的熵展开和临界差额公式。"""
from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import combinations, product
from math import log


def collisions(counts):
    return sum(x*x for x in counts.values())


def projections():
    """给定负号和输出后，每个位置用一位在三类正号差向量上取值。"""
    prime = 5
    bits = list(product(range(2), repeat=6))
    # 两位改变第一和第三列，两位改变第二和第三列，另两位改变第一和第二列。
    def image(index, word):
        a, b, c = (index[j]*word[j] + index[j+1]*word[j+1] for j in (0, 2, 4))
        return (a+b+c) % prime, (a+c) % prime, (b-c) % prime

    single = pair = good = 0
    for index in product(range(prime), repeat=6):
        outputs = [image(index, word) for word in bits]
        u = collisions(Counter(v[0] for v in outputs))
        v = collisions(Counter(t[1:] for t in outputs))
        single += u
        pair += v
        # 负号词与平移词各用独立六位，及同一矩阵的单份读数。
        if u < 2*len(bits)**2/prime and v < 2*len(bits)**2/prime**2:
            good += 1

    ranks = Counter()
    for word, other in product(bits, repeat=2):
        used = sum(word[j:j+2] != other[j:j+2] for j in (0, 2, 4))
        ranks[min(2, used)] += 1
    assert ranks[0] == 64 and ranks[1] == 64*9
    assert single == 64*prime**6 + (64**2-64)*prime**5
    assert pair == sum(ranks[i]*prime**(6-i) for i in range(3))
    assert good
    print("共同矩阵总数", prime**6, "三组同时满足两倍碰撞界", good, "有序差对秩计数", sorted(ranks.items()))


def entropy(probabilities):
    return -sum(w*log(w) for w in probabilities if w)


def moments():
    """在小集合上直接构造嵌套幂和的极值分布，核对每一层熵。"""
    cases = 0
    for size in (2, 3, 4, 5):
        for values in combinations(range(6), size):
            groups = defaultdict(lambda: defaultdict(list))
            for x in product(values, repeat=4):
                f = sum(x[1:])-x[0]
                m = sum(all(i-u in values for i in x) for u in range(-5, 6))
                assert m > 0
                groups[f][x[0]].append(m)
            for p, q in ((1/3, 1/2), (1/2, 1/3), (11/24, 11/24)):
                beta = 3-p-2*q
                weights = {}
                for f, inner in groups.items():
                    weights[f] = {a: [m**(beta/q) for m in counts] for a, counts in inner.items()}
                middle = {f: {a: sum(v)**(q/p) for a, v in rows.items()} for f, rows in weights.items()}
                outer = {f: sum(row.values())**p for f, row in middle.items()}
                norm = sum(outer.values())
                check = entropy(w/norm for w in outer.values())
                for f, row in middle.items():
                    prob = outer[f]/norm
                    check += prob*p*entropy(w/sum(row.values()) for w in row.values())
                    for a, v in weights[f].items():
                        fraction = prob*row[a]/sum(row.values())
                        part = [w/sum(v) for w in v]
                        check += fraction*q*entropy(part)
                        check += fraction*beta*sum(t*log(m) for t, m in zip(part, groups[f][a]))
                assert abs(check-log(norm)) < 1e-11
                assert sum(max(max(v) for v in row.values())**beta for row in groups.values()) <= norm+1e-9
                cases += 1
    print("嵌套矩与三层条件熵展开一致的样例数", cases)


def identities():
    """用有理数交叉检查各段的系数和三角形的顶点，不以网格估计极值。"""
    critical = Q("1.94007526274943")
    p0, v0, d0 = Q(82, 100), Q(4, 10), Q(1057, 1000)
    cases = 0
    for b, x, y in product([Q(k, 16) for k in range(24, 33)], repeat=3):
        if b > min(critical, x, y):
            continue
        r = 1-x/3
        a = max(r, 1-y+2*x/3)
        extra = min(x, y)-b
        assert 3-b-a-2*r == extra
        for du, ds, dt in ((extra, 0, 0), (0, extra, 0), (0, 0, extra)):
            ratio = b/(b+du)
            p, q = 1+ratio*(a+ds-1), 1+ratio*(r+Q(dt)/2-1)
            assert b+p+2*q == 3 and min(p, q) >= Q(1, 3)
            assert min(x, y)*ratio >= b
        for s, t, h in product([0, 1, 3], repeat=3):
            d, m = s+2*t, min(s, t, h)
            assert a*s+2*r*t+extra*m >= r*d+(x-b)*m
            for u, v in ((-1, 1), (0, -1), (3, 2), (3, -2)):
                vv = v+Q(d, 3)
                diff = (critical-b)*h+(y-2)*u+(x-critical)*v+(x-critical)*d/3-(x-b)*m
                assert diff == (critical-b)*(h-vv)-(2-y)*u+(x-b)*(vv-m)
                cost = h-vv+d0*max(0, -u/p0, (vv-m)/v0)
                assert cost >= 0
                if (2-y)*p0+(x-b)*v0 <= (critical-b)*d0:
                    assert diff <= (critical-b)*cost
                cases += 1
    print("共同系数、截断项与指数差的有理恒等式样例数", cases)


if __name__ == "__main__":
    projections()
    moments()
    identities()
