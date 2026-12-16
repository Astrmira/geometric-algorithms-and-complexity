"""核对最终报告的单个拆分点算法、因子切线恒等式和有限信道反例。"""
from fractions import Fraction as F
from itertools import product


def best_score(points, counts, budget):
    # 目标为 1/3 + U G²/2。以未归一化质量为横坐标，先计算两个前缀和。
    n = len(points)
    total = sum(counts)
    assert sorted(points) == list(points) and sum(x*w for x, w in zip(points, counts, strict=True)) == 0
    W = [0]
    A = [0]
    for x, w in zip(points, counts, strict=True):
        W.append(W[-1]+w)
        A.append(A[-1]+w*x)

    def cross(i, j):
        return 2*(W[i]*A[j]-W[j]*A[i])

    # 连续区间的交叉贡献直接按两个端点的行列式相加。
    before = [{0: F(0)}]
    after = [{n: F(0)}]
    for k in range(1, min(budget, n)):
        before.append({j: max(v+cross(i, j) for i, v in before[-1].items() if i < j)
                       for j in range(k, n+1)})
        after.append({i: max(v+cross(i, j) for j, v in after[-1].items() if i < j)
                      for i in range(n-k+1)})

    winner = (F(1, 3), None)
    # 继续细分不降低目标，故只需遍历恰好填满的档数。
    for k in range(min(budget, n)-1):
        l = min(budget, n)-2-k
        for i, pre in before[k].items():
            for j, suf in after[l].items():
                for a in range(i, j):
                    # 被选中的尾和从第 a 个原子的 t 比例处开始。
                    u, du = -A[a], -counts[a]*points[a]
                    g = pre + cross(i, a) + cross(a, j) + suf
                    dg = cross(i, a+1)+cross(a+1, j)-cross(i, a)-cross(a, j)
                    candidates = [F(0), F(1)]
                    if du*dg:
                        t = -(du*g+2*dg*u)/(3*du*dg)
                        if 0 < t < 1:
                            candidates.append(t)
                    for t in candidates:
                        score = F(1, 3)+(u+t*du)*(g+t*dg)**2/(2*total**5)
                        if score > winner[0]:
                            winner = (score, (a, t))
    return winner


def direct(groups):
    # 三档报告直接按定义求值，不假设报告次序。
    total = sum(w for w, _ in groups)
    u = sum(max(a, 0) for _, a in groups)/total
    g = sum(abs(a*v-b*w) for w, a in groups for v, b in groups)/total**2
    return F(1, 3)+u*g*g/2


def deterministic(points, counts, budget):
    out = F(1, 3)
    for assignment in product(range(budget), repeat=len(points)):
        groups = [[F(0), F(0)] for _ in range(budget)]
        for j, x, w in zip(assignment, points, counts, strict=True):
            groups[j][0] += w
            groups[j][1] += w*x
        out = max(out, direct(groups))
    return out


def split_example():
    points = [F(x, 1000) for x in (-715, -85, 125, 335, 545)]
    counts = [10, 10, 4, 11, 7]
    optimal, cut = best_score(points, counts, 3)
    whole = deterministic(points, counts, 3)
    print("三档完整原子最优值", whole, "允许随机拆分的最优值与切点", optimal, cut)
    assert whole == F(6535, 18522) < optimal == F(52933607, 150028200)
    assert cut == (2, F(1, 9))
    hit = False
    for left in range(5):
        for split in range(5):
            for t in (F(0), F(1, 20), F(1, 3), F(1, 2), F(9, 10), F(1), cut[1]):
                cuts = sorted((0, sum(counts[:left]), sum(counts[:split])+t*counts[split], sum(counts)))
                groups = []
                for a, b in zip(cuts, cuts[1:]):
                    amt = [max(0, min(b, sum(counts[:i+1]))-max(a, sum(counts[:i]))) for i in range(5)]
                    groups.append((F(b-a), sum(x*z for x, z in zip(points, amt, strict=True))))
                value = direct(groups)
                assert value <= optimal
                hit |= value == optimal
    assert hit
    return optimal, cut


def gap_identity():
    # 逐个有理二元信道检验矩核二次比较，四叶排序间隙与独立副本直接对照。
    def loss(x):
        return 4*x**2+x**4
    for i, j, k in product(range(1, 5), repeat=3):
        masses = [F(i, i+j+k), F(j, i+j+k), F(k, i+j+k)]
        scores = [F(-k, 8), F(0), F(i, 8)]
        assert sum(a*b for a, b in zip(masses, scores, strict=True)) == 0
        g = sum(a*b*abs(x-y) for (a, x), (b, y) in product(zip(masses, scores, strict=True), repeat=2))
        gap = 0
        for row in product(zip(masses, scores, strict=True), repeat=4):
            x, y, z, t = sorted(u for _, u in row)
            gap += row[0][0]*row[1][0]*row[2][0]*row[3][0]*(z-x)*(t-y)
        assert gap == 3*g*g/2
        # 用平方与四次矩核模拟绝对收敛展开，验证固定另一侧时的切向恒等式。
        folded = [F(0), F(0), F(0)]
        for r, s in ((0, 1), (1, 2), (0, 2)):
            folded[:] = scores
            folded[r] = folded[s] = (scores[r]*masses[r]+scores[s]*masses[s])/(masses[r]+masses[s])
            def kernel(a, b):
                return sum(masses[u]*masses[v]*(1-loss(a[u]*b[v]))
                           for u, v in product(range(3), repeat=2))
            def moment(power):
                return sum(m*(x**power-y**power) for m, x, y in zip(masses, scores, folded, strict=True))
            assert 2*kernel(folded, scores)-kernel(scores, scores)-kernel(folded, folded) == 4*moment(2)**2+moment(4)**2
    print("64 个有限信道的双间隙恒等式和矩核切向恒等式已核对。")


if __name__ == "__main__":
    split_example()
    gap_identity()
