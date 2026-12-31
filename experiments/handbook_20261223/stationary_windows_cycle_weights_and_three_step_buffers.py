"""用不等度二部图核对切段后的概率密度、桥权和间隔。"""
from fractions import Fraction as F
from itertools import product


def build():
    sides = (tuple(range(4)), tuple(range(4, 9)))
    adj = {i: [] for side in sides for i in side}
    edges = ((4, 5, 8), (5, 7), (4, 5, 6, 7), (6, 8))
    for u, group in enumerate(edges):
        for v in group:
            adj[u].append(v)
            adj[v].append(u)
    total = sum(map(len, edges))
    pi = {i: F(len(a), total) for i, a in adj.items()}
    powers = [{(i, j): F(i == j) for i in adj for j in adj}]
    for _ in range(22):
        prev = powers[-1]
        powers.append({(i, j): sum(prev[z, j] for z in adj[i])/len(adj[i])
                       for i in adj for j in adj})
    return sides, pi, powers


def walk_checks():
    sides, pi, p = build()

    def kernel(t, x, y):
        return p[t][x, y]/pi[y]

    def moment(t, x):
        return sum(pi[y]*kernel(t, x, y)**2 for y in pi)

    cap = max(moment(3, x) for x in pi)
    assert cap >= 1
    for t in range(3, 23):
        for x in pi:
            assert moment(t, x) <= cap
            for y in pi:
                assert kernel(t, x, y) == kernel(t, y, x)
                if t >= 6:
                    assert kernel(t, x, y) <= cap
    count = 0
    for side, inner, outer in product(range(2), (0, 1, 2, 3), (6, 7, 8, 9)):
        length = inner+outer+6
        if length % 2:
            continue
        z = sum(p[length][a, a] for a in sides[side])
        assert 1 <= z <= cap
        totals = [F(0) for _ in range(4)]
        for a, b, x, y in product(sides[side], sides[(side+inner) % 2],
                                   sides[1-side], sides[1-(side+inner) % 2]):
            ratio = kernel(3, x, a)*kernel(3, b, y)
            base = pi[a]*p[inner][a, b]*pi[x]*pi[y]
            joined = pi[x]*p[3][x, a]*p[inner][a, b]*p[3][b, y]
            assert base*ratio == joined
            closed_base = pi[a]*p[inner][a, b]*pi[y]*p[outer][y, x]
            closed = p[inner][a, b]*p[3][b, y]*p[outer][y, x]*p[3][x, a]/z
            assert closed_base*ratio/z == closed
            totals[0] += joined
            totals[1] += base*ratio**2
            totals[2] += closed
            totals[3] += closed_base*(ratio/z)**2
            count += 1
        assert totals[0] == totals[2] == 1
        assert totals[1] <= cap**2 and totals[3] <= cap**3
    for v, w in product(sides[0], sides[1]):
        total, square = F(0), F(0)
        for x in sides[0]:
            left = sum(p[6][v, x]*p[3][x, a]*p[1][a, b]*p[3][b, y]*p[6][y, w]/pi[w]
                       for a, b, y in product(sides[1], sides[0], sides[1]))
            for a, b, y in product(sides[1], sides[0], sides[1]):
                density = kernel(3, x, a)*kernel(3, b, y)
                independent = p[6][v, x]*pi[a]*p[1][a, b]*p[6][w, y]
                mass = independent*density
                total += mass
                square += mass*density
                left -= mass
            assert left == 0
        assert total == kernel(19, v, w) and square <= cap**4
    return count


def pieces():
    count = 0
    for limit in range(3, 20):
        for n in range(180):
            upper = (n+limit+5)//(limit+3)-1
            for start in range(n+1):
                a, b = divmod(start, limit+3)
                c, d = divmod(n-start, limit+3)
                assert a+c <= upper
                assert b+d <= 2*limit+4
                assert b+d+(a+c)*(limit+3) == n
                assert (a+c)*(limit+2)+b+d+2 == n+2-(a+c)
                count += 1
            if n >= limit+12 and n % 2 == 0:
                j = (n+limit+2)//(limit+3)
                assert 0 <= n-3*j <= j*limit
                assert n-3*j+2*j == n-j
    return count


if __name__ == "__main__":
    print(f"开路和闭路的内外端点组合核对 {walk_checks()} 次。")
    print(f"指定根的分段数和自由坐标数核对 {pieces()} 次。")
    print("三步分段、闭路总权、固定两端桥权和整段选取核验通过。")
