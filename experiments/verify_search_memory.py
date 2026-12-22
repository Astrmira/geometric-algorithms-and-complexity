"""用精确算术核对第十五章的付费续搜和第十九章的整数扰动。"""
from fractions import Fraction
from itertools import combinations, product


def check(ok, message):
    if not ok:
        raise ValueError(message)


def unit(t, d):
    return Fraction(d*d-t*t, d*d+t*t), Fraction(2*d*t, d*d+t*t)


def distance(p, q):
    return sum((a-b)**2 for a, b in zip(p, q, strict=True))


def chain(m):
    """顶点用名称和下标组成的二元组标识，邻接表顺序与正文一致。"""
    pts, adj = {}, {}
    for i in range(1, m+1):
        f, l, r, a, j, b = [(name, i) for name in "flrajb"]
        h = 4*(m-i)+m+5
        x, y = unit(2*i, 20*(m+1))
        pts[f], pts[a] = (0, 0, h), (0, 0, h-2)
        pts[l], pts[r] = (-y, x, h-1), (y, -x, h-1)
        pts[j], pts[b] = (0, 0, 10*m+i), (0, 0, -10*m-i)
        adj[f] = [l, r] + ([("a", i-1)] if i > 1 else [])
        adj[l], adj[r] = [j, a, f], [b, a, f]
        adj[a] = [("g", 0) if i == m else ("f", i+1), l, r]
        adj[j], adj[b] = [l, ("g", i-1)], [r]
    for i in range(m+1):
        pts["g", i] = (0, 0, m+1-i)
        adj["g", i] = ([("j", i+1), ("g", i+1)] if i < m else [])
        adj["g", i].append(("g", i-1) if i else ("a", m))
    check(len(set(pts.values())) == len(pts) == 7*m+1, "三维点有重复或个数不符")
    check(all(len(xs) <= 3 and all(v in adj[w] for w in xs) for v, xs in adj.items()),
          "最大度或对称性不符")
    return pts, adj


def walk(adj, dist, budget, stop=False):
    current = ("f", 1)
    trace = {current: dist[current]}
    while True:
        if stop and current == ("g", 0):
            break
        best = current
        for nxt in adj[current]:
            if nxt in trace:
                continue
            if len(trace) == budget:
                return best, list(trace)
            trace[nxt] = dist[nxt]
            if trace[nxt] < trace[best]:
                best = nxt
        if best == current:
            break
        current = best
    return current, list(trace)


def histories(m):
    pts, adj = chain(m)
    previous, results, count = None, set(), 0
    for k in range(m+1):
        query = (*unit(2*k+1, 20*(m+1)), 0)
        dist = {v: distance(p, query) for v, p in pts.items()}
        state, prefix = walk(adj, dist, len(pts), True)
        check(state == ("g", 0) and len(prefix) == 5*m+1, "公共检查点错误")
        view = (state, len(prefix), dist[state],
                tuple((dist["j", i], dist["g", i]) for i in range(1, m+1)))
        check(previous is None or previous == view, "保留分数或后续查询读数不一致")
        previous = view
        check([i for kind, i in prefix if kind == "j"] == list(range(1, k+1)),
              "两侧的选择与圆弧不符")
        suffix = []
        for i in range(1, m+1):
            if i > k:
                suffix.append(("j", i))
            suffix.append(("g", i))
        for budget in range(2*m+1):
            best, trace = walk(adj, dist, len(prefix)+budget)
            check(trace == prefix + suffix[:budget], "实际扣费序列不符")
            wanted = min(m, budget, (budget+k)//2)
            check(best == ("g", wanted), "返回的路径端点不符")
            if budget == m:
                results.add(wanted)
            count += 1
    check(len(results) == m-m//2+1, "固定预算可区分端点数不符")
    return count


def orientation(a, b, c):
    return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])


def incircle(a, b, c, d):
    return (distance(a, d)*orientation(d, b, c) - distance(b, d)*orientation(d, a, c)
            + distance(c, d)*orientation(d, a, b))


def perturbation(sites):
    n = len(sites)
    radius = max(abs(z) for p in sites for z in p)
    factor = 1 + 16*n**9 + 32*(radius+1)*n**3
    out = [(factor*x+2*n*n*i, factor*y+i*i) for i, (x, y) in enumerate(sites, 1)]
    pairs = [(distance(sites[i], sites[j]), distance(out[i], out[j]))
             for i, j in combinations(range(n), 2)]
    ties = 0
    for (u, v), (r, s) in combinations(pairs, 2):
        check(v != s, "扰动后仍有平局")
        check(u == r or (r-u)*(s-v) > 0, "旧距离次序改变")
        ties += (r == u)
    for t in combinations(range(n), 3):
        before = orientation(*(sites[i] for i in t))
        after = orientation(*(out[i] for i in t))
        check(after and before*after >= 0, "定向被破坏")
    check(all(incircle(*four) for four in combinations(out, 4)), "仍有四点共圆")
    print(f"{n} 个输入标签，保留 {len(pairs)*(len(pairs)-1)//2-ties} 个严格比较，解除 {ties} 个平局。")


if __name__ == "__main__":
    total = sum(histories(m) for m in range(1, 17))
    print(f"三维续搜的 16 张图、152 个历史、{total} 种预算均符合公式。")
    perturbation(list(product(range(5), repeat=2)))
    perturbation([(0, 0)]*16)
    perturbation([((i*263) % 31-15, (i*i*19) % 37-18) for i in range(30)])
